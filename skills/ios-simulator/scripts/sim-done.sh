#!/bin/zsh
# Run when your simulator work ends: sim-done.sh <udid> [derived-data-path] [bundle-id]
# Quits your app, deletes a per-task build folder (never the shared ~/Library/Caches/<project>-build one), and shuts the simulator down
# unless another build or a lock holder is still using it.
UDID=$1; DD=$2; BID=$3
[ -z "$UDID" ] && { echo "usage: sim-done.sh <udid> [derived-data-path] [bundle-id]"; exit 1; }
[ -n "$BID" ] && xcrun simctl terminate "$UDID" "$BID" 2>/dev/null
if [ -n "$DD" ]; then
  case "$DD" in */Xcode/DerivedData|/|~|"$HOME") echo "refusing to delete $DD";; "$HOME"/Library/Caches/*-build/*|"$HOME"/Library/Caches/*-build) echo "keeping shared build folder $DD";; *) rm -rf "$DD" && echo "deleted $DD";; esac
fi
if pgrep -x xcodebuild >/dev/null; then echo "another xcodebuild is running; leaving simulator booted"; exit 0; fi
LOCK_DIR="${SIM_LOCK_DIR:-${XDG_CACHE_HOME:-$HOME/.cache}/agent-skills/sim-lock.d}"
if [ -f "$LOCK_DIR/info" ]; then
  P=$(sed -n '2s/^pid=//p' "$LOCK_DIR/info")
  if [ -n "$P" ] && kill -0 "$P" 2>/dev/null && [ "$P" != "$$" ] && [ "$P" != "$PPID" ]; then
    echo "simulator lock held by live pid $P; leaving simulator booted"; exit 0
  fi
fi
xcrun simctl shutdown "$UDID" 2>/dev/null && echo "shut down $UDID"
xcrun simctl list devices booted | grep -q '(' || { osascript -e 'quit app "Simulator"' 2>/dev/null; echo "no simulators booted; quit Simulator app"; }
