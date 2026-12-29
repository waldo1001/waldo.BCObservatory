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

hosts() {
  [[ "$(ssh "$OLD" scutil --get LocalHostName)" == "$OLD_HOST" ]] || stop "$OLD is not $OLD_HOST"
  [[ "$(ssh "$NEW" scutil --get LocalHostName)" == "$NEW_HOST" ]] || stop "$NEW is not $NEW_HOST"
}
copy_scripts() { # $1 = ssh host
  ssh "$1" "mkdir -p $dir && chmod 700 $dir"
  scp -q "$here"/*.sh "$here"/*.plist "$here/../../config/tooling.json" "$1:$dir/"
}
runner_id() { gh api "repos/$REPO/actions/runners" --jq ".runners[] | select(.name == \"$NEW_RUNNER\") | .id"; }
key_id()    { gh api "repos/$VAULT/keys" --jq ".[] | select(.title == \"$KEY_TITLE\") | .id"; }

setup() {
  say "Checks (nothing changes yet)"
  hosts
  local active mode
  active="$(gh run list -R "$REPO" -w nightly.yml -L 10 --json status --jq '[.[] | select(.status != "completed")] | length')"
  [[ "$active" == 0 ]] || stop "a nightly is running or queued; try again when it is finished"
  mode="$(ssh "$NEW" stat -f %Lp /Users/waldo)"
  [[ "$mode" == 700 ]] || stop "/Users/waldo on $NEW_HOST is mode $mode, expected 700"
  copy_scripts "$NEW"

  if ssh "$NEW" "test -f $dir/code-snapshots.tgz"; then say "Snapshots are already on $NEW_HOST"; else
    say "1 of 3: $OLD_HOST, read only: pack the BC23 to BC27 snapshots (sudo password of $OLD_HOST)"
    copy_scripts "$OLD"
    ssh -t "$OLD" "sudo /bin/bash $dir/65-snapshots.sh export --yes"
    # through a temporary name: a copy that breaks off must not look complete to the next run
    ssh "$OLD" "cat $dir/code-snapshots.tgz" | ssh "$NEW" "umask 077; cat > $dir/code-snapshots.part && mv $dir/code-snapshots.part $dir/code-snapshots.tgz"
    ssh "$OLD" "rm $dir/code-snapshots.tgz"
  fi

  say "2 of 3: $NEW_HOST: user, tools, Claude, runner (sudo password of $NEW_HOST, then the Claude token)"
  LC_BCOBS_REG_TOKEN="$(gh api -X POST "repos/$REPO/actions/runners/registration-token" --jq .token)" \
    ssh -t -o SendEnv=LC_BCOBS_REG_TOKEN "$NEW" "sudo --preserve-env=LC_BCOBS_REG_TOKEN /bin/bash $dir/setup-new.sh first $NEW_RUNNER $WAIT_LABEL"

  if [[ -z "$(key_id)" ]]; then
    say "Vault: add the new deploy key on GitHub (public half)"
    gh api -X POST "repos/$VAULT/keys" -f title="$KEY_TITLE" -f key="$(ssh "$NEW" cat "$dir/bcobs_vault.pub")" -F read_only=false --jq '"  ok   key \(.id)"'
  fi

  say "3 of 3: $NEW_HOST: vault, snapshots, full check (sudo password of $NEW_HOST)"
  ssh -t "$NEW" "sudo /bin/bash $dir/setup-new.sh second"

  say "Runners on GitHub"
  gh api "repos/$REPO/actions/runners" --jq '.runners[] | "  \(.name) \(.status) \([.labels[].name] | join(","))"'
  say "DONE. $NEW_RUNNER waits with the label $WAIT_LABEL; $OLD_HOST still has the jobs."
}

undo() {
  hosts
  local id labels
  id="$(runner_id)"
  if [[ -n "$id" ]]; then
    labels="$(gh api "repos/$REPO/actions/runners/$id" --jq '[.labels[].name] | join(",")')"
    [[ ",$labels," != *",bcobs,"* ]] || stop "$NEW_RUNNER has the label bcobs: move it back to $OLD_HOST first (docs/RUNBOOK.md)"
  fi
  copy_scripts "$NEW"
  say "$NEW_HOST: remove the runner, the user bcobs and its files (sudo password of $NEW_HOST)"
  ssh -t "$NEW" "sudo /bin/bash $dir/99-remove.sh --host $NEW_HOST --yes"
  if [[ -n "$id" ]]; then gh api -X DELETE "repos/$REPO/actions/runners/$id"; fi
  id="$(key_id)"
  if [[ -n "$id" ]]; then gh api -X DELETE "repos/$VAULT/keys/$id"; fi
  ssh "$NEW" "rm -rf $dir"
  say "DONE. $NEW_HOST is as it was. Revoke the Claude token made for it in the Claude account settings."
}

case "${1:-}" in setup) setup ;; undo) undo ;; *) stop "usage: move.sh setup|undo" ;; esac
