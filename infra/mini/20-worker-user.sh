#!/usr/bin/env bash
# sudo, gated: hidden standard user bcobs (no GUI login, random password discarded), its directories,
# and the ed25519 deploy key for the private vault. Prints the public key for the owner to add.
source "$(dirname "$0")/lib.sh"
need_root
gate "create hidden standard user $BCOBS_USER, $OBS_DIR/{repo,vault,cache,logs}, ~/.ssh/bcobs_vault" "$@"
if user_exists; then
  ok "user $BCOBS_USER exists"
else
  pw="$(openssl rand -base64 32)"
  sysadminctl -addUser "$BCOBS_USER" -fullName "BC Observatory" -password "$pw" -home "$BCOBS_HOME" -shell /bin/zsh
  unset pw
  user_exists || die "sysadminctl did not create $BCOBS_USER"
  ok "created $BCOBS_USER (hidden, standard, password discarded)"
fi
# outside the block above, so that a re-run repairs a user that was made only half
dscl . -create "/Users/$BCOBS_USER" IsHidden 1
[[ -d "$BCOBS_HOME" ]] || createhomedir -c -u "$BCOBS_USER" >/dev/null
[[ -d "$BCOBS_HOME" && ! -L "$BCOBS_HOME" ]] || die "no home folder $BCOBS_HOME"
dseditgroup -o checkmember -m "$BCOBS_USER" admin >/dev/null 2>&1 && die "$BCOBS_USER must not be an admin"
chmod 700 "$BCOBS_HOME"
admin_home="$(dscl . -read "/Users/${SUDO_USER:-root}" NFSHomeDirectory | awk '{print $2}')"
if as_bcobs /bin/ls "$admin_home" >/dev/null 2>&1; then die "$BCOBS_USER can list $admin_home (make it mode 700)"; fi
if as_bcobs /usr/bin/sudo -n /usr/bin/true >/dev/null 2>&1; then die "$BCOBS_USER can use sudo"; fi
ok "$BCOBS_USER cannot read $admin_home and has no sudo"
for d in "$OBS_DIR" "$OBS_DIR/repo" "$OBS_DIR/vault" "$OBS_DIR/cache" "$OBS_DIR/logs" "$BCOBS_HOME/.config" "$ENV_DIR" "$BCOBS_HOME/.ssh"; do
  as_bcobs /bin/bash -c 'mkdir -p "$1" && chmod 700 "$1"' _ "$d"
done
ok "directories under $OBS_DIR"

key="$BCOBS_HOME/.ssh/bcobs_vault"
as_bcobs test -f "$key" || as_bcobs ssh-keygen -q -t ed25519 -N "" -C "bcobs@$(scutil --get LocalHostName) vault deploy key" -f "$key"
bcobs_write "$BCOBS_HOME/.ssh/config" <<CFG
Host github-vault
  HostName github.com
  User git
  IdentityFile $key
  IdentitiesOnly yes
CFG
# pin GitHub's host keys from the meta API over HTTPS instead of trusting first use
curl -fsSL https://api.github.com/meta | "$NODE" -e 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>console.log(JSON.parse(s).ssh_keys.map(k=>"github.com "+k).join("\n")))' | bcobs_write "$BCOBS_HOME/.ssh/known_hosts"
ok "ssh config + pinned github.com host keys"
say "vault deploy key (add with write access to waldo1001/waldo.BCObservatory-vault):"
as_bcobs cat "$key.pub"
