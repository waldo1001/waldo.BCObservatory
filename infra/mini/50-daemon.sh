#!/usr/bin/env bash
# sudo, gated: install and start the runner LaunchDaemon (UserName bcobs).
source "$(dirname "$0")/lib.sh"
need_root
[[ -f "$RUNNER_DIR/.runner" ]] || die "run 40-runner.sh first"
gate "install $DAEMON_PLIST and bootstrap it in the system domain" "$@"
plutil -lint "$HERE/$DAEMON_LABEL.plist" >/dev/null
install -o root -g wheel -m 644 "$HERE/$DAEMON_LABEL.plist" "$DAEMON_PLIST"
[[ ! -L "$DAEMON_LOGS" ]] || die "$DAEMON_LOGS is a link"
mkdir -p "$DAEMON_LOGS"
for l in runner.out.log runner.err.log; do touch "$DAEMON_LOGS/$l"; chown "$BCOBS_USER":staff "$DAEMON_LOGS/$l"; done
launchctl bootout "system/$DAEMON_LABEL" 2>/dev/null || true
# bootstrap fails while the old instance is still stopping
for _ in {1..30}; do launchctl print "system/$DAEMON_LABEL" >/dev/null 2>&1 || break; sleep 2; done
launchctl bootstrap system "$DAEMON_PLIST"
launchctl enable "system/$DAEMON_LABEL"
sleep 5
launchctl print "system/$DAEMON_LABEL" | awk '/state =/{print "  state: "$3; exit}'
tail -3 "$DAEMON_LOGS/runner.out.log" 2>/dev/null | sed 's/^/  /' || true
