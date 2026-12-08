#!/bin/bash

LOCK_DIR="${SIM_LOCK_DIR:-${XDG_CACHE_HOME:-$HOME/.cache}/agent-skills/sim-lock.d}"
INFO_FILE="$LOCK_DIR/info"

usage() {
  echo "usage: sim-lock.sh acquire <owner-label> [--wait SECONDS] [--pid PID]" >&2
  echo "       sim-lock.sh release <owner-label> [--pid PID]" >&2
  echo "       sim-lock.sh status" >&2
  echo "       sim-lock.sh run <owner-label> [--pid PID] -- <command...>" >&2
  exit 1
}

read_info() {
  HOLDER_OWNER=$(sed -n '1s/^owner=//p' "$INFO_FILE" 2>/dev/null)
  HOLDER_PID=$(sed -n '2s/^pid=//p' "$INFO_FILE" 2>/dev/null)
  HOLDER_START=$(sed -n '3s/^start=//p' "$INFO_FILE" 2>/dev/null)
}

is_stale() {
  case "$HOLDER_PID" in ''|*[!0-9]*) return 1;; esac
  if ! kill -0 "$HOLDER_PID" 2>/dev/null; then return 0; fi
  case "$HOLDER_START" in ''|*[!0-9]*) return 1;; esac
  [ $(( $(date +%s) - HOLDER_START )) -gt 5400 ]
}

write_info() {
  printf 'owner=%s\npid=%s\nstart=%s\n' "$1" "$2" "$(date +%s)" > "$INFO_FILE"
}

try_acquire() {
  if mkdir "$LOCK_DIR" 2>/dev/null; then write_info "$1" "$2"; return 0; fi
  read_info
  if is_stale; then
    old="$LOCK_DIR.stale.$$"
    if mv "$LOCK_DIR" "$old" 2>/dev/null; then
      echo "taking over stale lock held by ${HOLDER_OWNER:-unknown} (pid ${HOLDER_PID:-unknown})"
      if mkdir "$LOCK_DIR" 2>/dev/null; then
        write_info "$1" "$2"
        rm -f "$old/info"; rmdir "$old" 2>/dev/null
        return 0
      fi
      rm -f "$old/info"; rmdir "$old" 2>/dev/null
    fi
  fi
  return 1
}

acquire_lock() {
  owner=$1; wait_seconds=$2; owner_pid=$3
  mkdir -p "$(dirname "$LOCK_DIR")" || return 1
  started=$(date +%s)
  while ! try_acquire "$owner" "$owner_pid"; do
    read_info
    now=$(date +%s); elapsed=$(( now - started ))
    if [ "$elapsed" -ge "$wait_seconds" ]; then
      echo "timed out waiting for simulator lock" >&2
      return 2
    fi
    echo "simulator lock held by ${HOLDER_OWNER:-unknown} (pid ${HOLDER_PID:-unknown}); waiting"
    remaining=$(( wait_seconds - elapsed )); nap=10
    [ "$remaining" -lt "$nap" ] && nap=$remaining
    sleep "$nap"
  done
  echo "acquired simulator lock for $owner"
}

release_lock() {
  read_info
  if [ "$HOLDER_OWNER" != "$1" ] || [ "$HOLDER_PID" != "$2" ]; then
    echo "refusing release: lock held by ${HOLDER_OWNER:-nobody} (pid ${HOLDER_PID:-unknown})" >&2
    return 3
  fi
  rm -f "$INFO_FILE"
  rmdir "$LOCK_DIR" || return 1
  echo "released simulator lock for $1"
}

command=${1:-}; [ -n "$command" ] || usage
case "$command" in
  acquire)
    [ $# -ge 2 ] || usage; owner=$2; shift 2; wait_seconds=1800; owner_pid=$PPID
    while [ $# -gt 0 ]; do
      case "$1" in --wait) [ $# -ge 2 ] || usage; wait_seconds=$2; shift 2;; --pid) [ $# -ge 2 ] || usage; owner_pid=$2; shift 2;; *) usage;; esac
    done
    case "$wait_seconds:$owner_pid" in *[!0-9:]*|:*|*:) usage;; esac
    acquire_lock "$owner" "$wait_seconds" "$owner_pid";;
  release)
    [ $# -ge 2 ] || usage; owner=$2; shift 2; owner_pid=$PPID
    if [ $# -gt 0 ]; then [ "$1" = --pid ] && [ $# -eq 2 ] || usage; owner_pid=$2; fi
    case "$owner_pid" in ''|*[!0-9]*) usage;; esac
    release_lock "$owner" "$owner_pid";;
  status)
    [ $# -eq 1 ] || usage
    if [ ! -d "$LOCK_DIR" ]; then echo "simulator lock is free"; else read_info; echo "simulator lock held by ${HOLDER_OWNER:-unknown} (pid ${HOLDER_PID:-unknown}, since ${HOLDER_START:-unknown})"; fi;;
  run)
    [ $# -ge 4 ] || usage; owner=$2; shift 2; owner_pid=$PPID
    if [ "${1:-}" = --pid ]; then [ $# -ge 3 ] || usage; owner_pid=$2; shift 2; fi
    [ "${1:-}" = -- ] || usage; shift; [ $# -gt 0 ] || usage
    acquire_lock "$owner" 1800 "$owner_pid" || exit $?
    trap 'release_lock "$owner" "$owner_pid" >/dev/null 2>&1 || true' EXIT
    "$@"; result=$?; exit "$result";;
  *) usage;;
esac
