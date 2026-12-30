#!/usr/bin/env bash
# sudo, on the new Mini, started by move.sh: the numbered scripts in order, in two halves, because the vault's deploy
# key has to be added on GitHub in between.
#   setup-new.sh first <runner> <label>    restart after power loss, user, Claude, tools, runner (waiting label), daemon
#   setup-new.sh second                    vault, snapshots, end-to-end check
source "$(dirname "$0")/lib.sh"
need_root
[[ "$(scutil --get LocalHostName)" != waldoMacMini1 ]] || die "refused on waldoMacMini1: it has a runner already"
run() { say "$1"; /bin/bash "$HERE/$1" "${@:2}"; }
case "${1:-}" in
  first)
    [[ $# -eq 3 && "$3" != bcobs ]] || die "usage: setup-new.sh first <runner> <waiting label, not bcobs>"
    run 70-power.sh --yes
    run 20-worker-user.sh --yes
    as_bcobs cat "$BCOBS_HOME/.ssh/bcobs_vault.pub" > "$HERE/bcobs_vault.pub"
    chown "${SUDO_USER:?run with sudo}" "$HERE/bcobs_vault.pub"
    run 30-claude.sh --yes
    run 35-tools.sh --yes
    run 40-runner.sh --name "$2" --label "$3" --yes
    run 50-daemon.sh --yes ;;
  second)
    run 60-vault.sh --yes
    run 65-snapshots.sh import --yes
    run 80-verify.sh ;;
  *) die "usage: setup-new.sh first <runner> <label> | second" ;;
esac
