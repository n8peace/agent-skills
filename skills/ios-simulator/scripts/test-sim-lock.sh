#!/bin/bash

set -u
TOOL="$(cd "$(dirname "$0")" && pwd)/sim-lock.sh"
TEST_HOME=$(mktemp -d "${TMPDIR:-/tmp}/sim-lock-test.XXXXXX") || exit 1
trap 'rm -rf "$TEST_HOME"' EXIT
export HOME=$TEST_HOME
passed=0

pass() { echo "ok - $1"; passed=$((passed + 1)); }
fail() { echo "not ok - $1" >&2; exit 1; }

"$TOOL" acquire alpha --pid $$ >/dev/null || fail "acquire"
"$TOOL" release alpha --pid $$ >/dev/null || fail "release"
[ "$("$TOOL" status)" = "simulator lock is free" ] || fail "acquire/release status"
pass "acquire and release"

"$TOOL" acquire alpha --pid $$ >/dev/null || fail "setup timeout"
output=$("$TOOL" acquire beta --wait 2 --pid $$ 2>&1); result=$?
[ "$result" -eq 2 ] || fail "timeout exit code"
echo "$output" | grep -q "held by alpha" || fail "timeout holder message"
"$TOOL" release alpha --pid $$ >/dev/null || fail "timeout cleanup"
pass "second acquire waits and times out"

dead_pid=999999
while kill -0 "$dead_pid" 2>/dev/null; do dead_pid=$((dead_pid - 1)); done
"$TOOL" acquire abandoned --pid "$dead_pid" >/dev/null || fail "setup stale lock"
output=$("$TOOL" acquire rescuer --pid $$ 2>&1) || fail "stale takeover"
echo "$output" | grep -q "taking over stale lock" || fail "stale takeover message"
"$TOOL" release rescuer --pid $$ >/dev/null || fail "stale cleanup"
pass "stale dead-pid takeover"

"$TOOL" acquire alpha --pid $$ >/dev/null || fail "setup non-holder"
"$TOOL" release beta --pid $$ >/dev/null 2>&1; result=$?
[ "$result" -eq 3 ] || fail "non-holder exit code"
"$TOOL" release alpha --pid $$ >/dev/null || fail "non-holder cleanup"
pass "release by non-holder refused"

"$TOOL" run runner -- /bin/sh -c 'exit 7' >/dev/null 2>&1; result=$?
[ "$result" -eq 7 ] || fail "run exit code"
[ "$("$TOOL" status)" = "simulator lock is free" ] || fail "run cleanup"
pass "run releases after command failure"

echo "$passed tests passed"
