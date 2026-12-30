#!/usr/bin/env bash
# sudo, gated: remove the runner, the user bcobs and everything it owns from this Mini. Not for the Mini that has the
# jobs. The registration and the deploy key on GitHub are removed from the laptop (move.sh undo).
source "$(dirname "$0")/lib.sh"
need_root
[[ "${1:-}" == --host && -n "${2:-}" ]] || die "usage: 99-remove.sh --host <LocalHostName> --yes"
[[ "$(scutil --get LocalHostName)" == "$2" ]] || die "this is not $2"
[[ "$2" != waldoMacMini1 ]] || die "refused on waldoMacMini1"
if [[ -f "$RUNNER_DIR/.runner" ]] && grep -q '"macmini-bcobs"' "$RUNNER_DIR/.runner"; then die "this Mini holds macmini-bcobs"; fi
gate "remove $DAEMON_PLIST, the user $BCOBS_USER and $BCOBS_HOME" "$@"
launchctl bootout "system/$DAEMON_LABEL" 2>/dev/null || true
rm -f "$DAEMON_PLIST"
sleep 5
if user_exists; then
  pkill -KILL -u "$BCOBS_USER" 2>/dev/null || true
  sysadminctl -deleteUser "$BCOBS_USER" || true # the check below reports a user that is still there
fi
rm -rf "$BCOBS_HOME" "$DAEMON_LOGS"
if user_exists; then die "user $BCOBS_USER is still there"; fi
ok "removed"
