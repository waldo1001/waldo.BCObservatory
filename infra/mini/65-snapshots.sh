#!/usr/bin/env bash
# sudo, gated: carry the full W1 snapshots of the diff-only majors (BC23 to BC27, D62) from one Mini to another. They
# exist only in the runner's cache; without them the diff of the newest of them against BC28 stays as committed, with
# no more than a warning in the log. Everything else in the cache is fetched again by the nightly.
#   on the old Mini:  65-snapshots.sh export --yes     writes code-snapshots.tgz next to this script, for the caller
#   on the new Mini:  65-snapshots.sh import --yes     reads it from the same place
source "$(dirname "$0")/lib.sh"
need_root
file="$HERE/code-snapshots.tgz"
cache="$OBS_DIR/cache"
list() { local m; for m in "$cache"/code-snapshots/code/*/w1/manifest.json; do ok "$(as_bcobs /usr/bin/jq -r '"BC\(.major) \(.objects) objects, commit \(.commit[0:12]), extractor \(.extractor)"' "$m")"; done; }
case "${1:-}" in
  export)
    [[ -d "$cache/code-snapshots" ]] || die "no $cache/code-snapshots"
    gate "pack $cache/code-snapshots into $file (read-only on the cache)" "$@"
    list
    umask 077
    # packed by bcobs, who can only read its own files; root only writes the result
    rm -f "$file"
    as_bcobs tar -C "$cache" -czf - code-snapshots > "$file"
    chown "${SUDO_USER:-root}" "$file"
    ok "$(du -h "$file" | cut -f1) in $file" ;;
  import)
    if [[ -e "$cache/code-snapshots" ]]; then ok "$cache/code-snapshots is already there; nothing changed"; list; exit 0; fi
    [[ -f "$file" ]] || die "no $file"
    gate "unpack $file into $cache as $BCOBS_USER" "$@"
    # through a temporary folder: an import that breaks off must not look complete to the next run
    as_bcobs bash -c "rm -rf '$cache/.import' && mkdir '$cache/.import' && tar -C '$cache/.import' -xzf - && mv '$cache/.import/code-snapshots' '$cache/' && rmdir '$cache/.import'" < "$file"
    list ;;
  *) die "usage: 65-snapshots.sh export|import --yes" ;;
esac
