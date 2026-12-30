#!/usr/bin/env bash
# sudo, gated: repo-scoped Actions runner for bcobs. Name and label are arguments, because more than one Mini can hold
# a registration: the one with the label `bcobs` gets the jobs. Register a new Mini with a waiting label (bcobs-new)
# and move the label later (docs/RUNBOOK.md, "Moving the runner to another Mini"). Never replaces a registration:
# config.sh refuses a name that is taken.
# The registration token is short-lived and minted on the laptop:
#   gh api -X POST repos/waldo1001/waldo.BCObservatory/actions/runners/registration-token -q .token
# It comes from the environment (LC_BCOBS_REG_TOKEN: sshd accepts LC_*, sudo needs --preserve-env), never an argument.
source "$(dirname "$0")/lib.sh"
need_root
user_exists || die "run 20-worker-user.sh first"
usage="usage: LC_BCOBS_REG_TOKEN=... 40-runner.sh --name <runner> --label <label> --yes"
name="" label="" all="$*"
while [[ $# -gt 0 ]]; do
  case "$1" in
    --name) name="${2:-}"; shift 2 || die "$usage" ;;
    --label) label="${2:-}"; shift 2 || die "$usage" ;;
    --yes) shift ;;
    *) die "$usage" ;;
  esac
done
[[ "$name" =~ ^[a-z0-9-]+$ && "$label" =~ ^[a-z0-9-]+$ ]] || die "$usage"
token="${LC_BCOBS_REG_TOKEN:-}"; unset LC_BCOBS_REG_TOKEN
ver="$(tooling actions_runner.version)"
gate "install actions runner $ver in $RUNNER_DIR, register as $name (labels self-hosted,$label)" "$all"
if [[ -f "$RUNNER_DIR/.runner" ]]; then ok "runner already configured"; exit 0; fi
[[ -n "$token" ]] || die "no registration token in LC_BCOBS_REG_TOKEN"
pkg="actions-runner-osx-arm64-$ver.tar.gz"
url="https://github.com/actions/runner/releases/download/v$ver/$pkg"
expected="$(curl -fsSL "https://api.github.com/repos/actions/runner/releases/tags/v$ver" | "$NODE" -e 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>{const m=JSON.parse(s).body.match(/BEGIN SHA osx-arm64 -->([0-9a-f]{64})/);console.log(m?m[1]:"")})')"
[[ -n "$expected" ]] || die "no published sha256 for $pkg"
as_bcobs /bin/bash -c 'mkdir -p "$1" && chmod 700 "$1"' _ "$RUNNER_DIR"
as_bcobs bash -c "cd '$RUNNER_DIR' && curl -fsSLo '$pkg' '$url' && echo '$expected  $pkg' | shasum -a 256 -c - && tar xzf '$pkg' && rm '$pkg'"
ok "runner $ver downloaded, sha256 verified"
# the runner reads any config.sh option from ACTIONS_RUNNER_INPUT_<NAME>, so the token stays out of the process list
ACTIONS_RUNNER_INPUT_TOKEN="$token" sudo -u "$BCOBS_USER" -H --preserve-env=ACTIONS_RUNNER_INPUT_TOKEN \
  bash -c 'export PATH="$1"; cd "$2" && ./config.sh --unattended --url "$3" --name "$4" --labels "$5" --work _work' \
  register "$BCOBS_PATH" "$RUNNER_DIR" "$REPO_URL" "$name" "$label" \
  || die "config.sh failed. If it says the runner already exists: GitHub knows $name but this Mini has no registration; run move.sh undo, then setup"
unset token
[[ -f "$RUNNER_DIR/.runner" ]] || die "config.sh did not register $name"
echo "$BCOBS_PATH" | bcobs_write "$RUNNER_DIR/.path"
printf 'LANG=en_US.UTF-8\nTZ=Europe/Brussels\n' | bcobs_write "$RUNNER_DIR/.env"
ok "registered $name ($label); start it with 50-daemon.sh"
