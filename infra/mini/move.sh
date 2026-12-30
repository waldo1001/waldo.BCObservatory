#!/usr/bin/env bash
# Laptop side: set up a second Mini for the runner, next to the one that has the jobs. The new runner gets a waiting
# label, so no job reaches it; the label moves later, by hand (docs/RUNBOOK.md, "Moving the runner to another Mini").
#   infra/mini/move.sh setup    asks the sudo password of each Mini and, on the new one, the Claude token (hidden)
#   infra/mini/move.sh undo     removes all of it from the new Mini and from GitHub; the old Mini is not touched
# Re-running `setup` after a stop is safe: every step skips what is already there.
set -euo pipefail
OLD=mac-mini OLD_HOST=waldoMacMini1
NEW=mac-mini2 NEW_HOST=waldoMacMini2 NEW_RUNNER=macmini2-bcobs WAIT_LABEL=bcobs-new
REPO=waldo1001/waldo.BCObservatory VAULT=waldo1001/waldo.BCObservatory-vault
KEY_TITLE="bcobs@$NEW_HOST"
here="$(cd "$(dirname "$0")" && pwd)"
dir=/Users/waldo/bcobs-provision
say()  { printf '\n\033[1m==> %s\033[0m\n' "$*"; }
stop() { printf '\033[31mSTOP\033[0m %s\n' "$*" >&2; exit 1; }

is_host() { [[ "$(ssh "$1" scutil --get LocalHostName)" == "$2" ]] || stop "$1 is not reachable, or not $2"; }
copy_scripts() { # $1 = ssh host
  ssh "$1" "mkdir -p $dir && chmod 700 $dir"
  scp -q "$here"/*.sh "$here"/*.plist "$here/../../config/tooling.json" "$1:$dir/"
}
runner_id() { gh api "repos/$REPO/actions/runners" --jq ".runners[] | select(.name == \"$NEW_RUNNER\") | .id"; }
runner_state() { gh api "repos/$REPO/actions/runners" --jq ".runners[] | select(.name == \"$NEW_RUNNER\") | .status + \" \" + ([.labels[].name] | join(\",\"))"; }
has_jobs()  { local s; s="$(runner_state)" || stop "GitHub does not answer"; case ",${s#* }," in *,bcobs,*) return 0 ;; *) return 1 ;; esac; }
key_id()    { gh api "repos/$VAULT/keys" --jq ".[] | select(.title == \"$KEY_TITLE\") | .id"; }
key_body()  { gh api "repos/$VAULT/keys" --jq ".[] | select(.title == \"$KEY_TITLE\") | .key"; }
sum_of()    { ssh "$1" "shasum -a 256 $2" | cut -d' ' -f1; }

remove_key() { local id ids; ids="$(key_id)" || stop "GitHub does not answer; run this again"; for id in $ids; do gh api -X DELETE "repos/$VAULT/keys/$id"; done; }

setup() {
  say "Checks (nothing changes yet)"
  is_host "$OLD" "$OLD_HOST"; is_host "$NEW" "$NEW_HOST"
  local active mode token pub state="" sum
  # the nightly starts between 00:00 and 00:15 UTC and must not start while the snapshots are being packed
  case "$(date -u +%H)" in 23|00) stop "too close to the start of the nightly; run this after it has finished" ;; esac
  if has_jobs; then stop "$NEW_RUNNER has the label bcobs already: setup would restart the runner that has the jobs"; fi
  active="$(gh run list -R "$REPO" -w nightly.yml -L 10 --json status --jq '[.[] | select(.status != "completed")] | length')"
  [[ "$active" == 0 ]] || stop "a nightly is running or queued; try again when it is finished"
  mode="$(ssh "$NEW" stat -f %Lp /Users/waldo)"
  [[ "$mode" == 700 ]] || stop "/Users/waldo on $NEW_HOST is mode $mode, expected 700"
  ssh "$NEW" "test -x /opt/homebrew/opt/node@22/bin/node && test -x /opt/homebrew/bin/uv" \
    || stop "node@22 or uv is missing on $NEW_HOST: run 'brew install node@22 uv' there first"
  [[ "$(ssh "$NEW" fdesetup status)" == *"Off"* ]] || stop "FileVault is on on $NEW_HOST: it would not come back by itself after a power cut"
  copy_scripts "$NEW"

  if ssh "$NEW" "test -f $dir/code-snapshots.tgz"; then say "Snapshots are already on $NEW_HOST"; else
    say "1 of 3: $OLD_HOST, read only: pack the BC23 to BC27 snapshots (sudo password of $OLD_HOST)"
    copy_scripts "$OLD"
    ssh -t "$OLD" "sudo /bin/bash $dir/65-snapshots.sh export --yes"
    # through a temporary name: a copy that breaks off must not look complete to the next run
    ssh "$OLD" "cat $dir/code-snapshots.tgz" | ssh "$NEW" "umask 077; cat > $dir/code-snapshots.part"
    sum="$(sum_of "$OLD" "$dir/code-snapshots.tgz")"
    [[ -n "$sum" && "$sum" == "$(sum_of "$NEW" "$dir/code-snapshots.part")" ]] || stop "the copy of the snapshots is not complete; run setup again"
    ssh "$NEW" "mv $dir/code-snapshots.part $dir/code-snapshots.tgz"
  fi
  ssh "$OLD" "rm -f $dir/code-snapshots.tgz"

  say "2 of 3: $NEW_HOST: user, tools, Claude, runner (sudo password of $NEW_HOST, then the Claude token)"
  token="$(gh api -X POST "repos/$REPO/actions/runners/registration-token" --jq .token)"
  [[ -n "$token" ]] || stop "GitHub gave no registration token"
  LC_BCOBS_REG_TOKEN="$token" \
    ssh -t -o SendEnv=LC_BCOBS_REG_TOKEN "$NEW" "sudo --preserve-env=LC_BCOBS_REG_TOKEN /bin/bash $dir/setup-new.sh first $NEW_RUNNER $WAIT_LABEL"

  token=""
  pub="$(ssh "$NEW" cat "$dir/bcobs_vault.pub" | cut -d' ' -f1-2)"
  [[ "$pub" == "ssh-ed25519 "* ]] || stop "no public key from $NEW_HOST"
  if [[ "$(key_body)" != "$pub" ]]; then
    remove_key # an older key with this title belongs to a user that is gone
    say "Vault: add the new deploy key on GitHub (public half)"
    gh api -X POST "repos/$VAULT/keys" -f title="$KEY_TITLE" -f key="$pub" -F read_only=false --jq '"  ok   key \(.id)"'
  fi

  say "3 of 3: $NEW_HOST: vault, snapshots, full check (sudo password of $NEW_HOST)"
  ssh -t "$NEW" "sudo /bin/bash $dir/setup-new.sh second"

  say "Runners on GitHub"
  for _ in {1..12}; do state="$(runner_state)"; [[ "$state" == online* ]] && break; sleep 5; done
  gh api "repos/$REPO/actions/runners" --jq '.runners[] | "  \(.name) \(.status) \([.labels[].name] | join(","))"'
  [[ "$state" == online* && "$state" == *"$WAIT_LABEL"* ]] || stop "$NEW_RUNNER is not online with $WAIT_LABEL (state: ${state:-unknown}). If it is unknown: run move.sh undo, then setup"
  say "DONE. $NEW_RUNNER waits with the label $WAIT_LABEL; $OLD_HOST still has the jobs."
}

undo() {
  is_host "$NEW" "$NEW_HOST"
  local id
  if has_jobs; then stop "$NEW_RUNNER has the label bcobs: move it back to $OLD_HOST first (docs/RUNBOOK.md)"; fi
  id="$(runner_id)"
  copy_scripts "$NEW"
  say "$NEW_HOST: remove the runner, the user bcobs and its files (sudo password of $NEW_HOST)"
  ssh -t "$NEW" "sudo /bin/bash $dir/99-remove.sh --host $NEW_HOST --yes"
  if [[ -n "$id" ]]; then gh api -X DELETE "repos/$REPO/actions/runners/$id"; fi
  remove_key
  ssh "$NEW" "rm -rf $dir"
  say "DONE. $NEW_HOST is as it was. Revoke the Claude token made for it in the Claude account settings."
}

case "${1:-}" in setup) setup ;; undo) undo ;; *) stop "usage: move.sh setup|undo" ;; esac
