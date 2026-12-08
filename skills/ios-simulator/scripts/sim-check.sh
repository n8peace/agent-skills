#!/bin/zsh
# Read-only simulator health report. Safe to run any time.
D=~/Library/Developer/CoreSimulator/Devices
echo "== Booted"; xcrun simctl list devices booted | grep -E '\(' || echo "none"
echo "== All devices (size, state)"
xcrun simctl list devices | sed -n 's/^ *\(.*\) (\([0-9A-F-]\{36\}\)) (\(.*\)).*/\2|\1|\3/p' | while IFS='|' read id name state; do
  printf "%6s  %-14s %-10s %s\n" "$(du -sh $D/$id 2>/dev/null | cut -f1)" "$name" "$state" "$id"
done
echo "== Biggest folders inside devices (cache bloat check)"
du -sh $D/*/data/Library/{Caches,"Application Support"/*} 2>/dev/null | sort -h | tail -3
echo "== Runtimes"; xcrun simctl runtime list 2>/dev/null | grep -E 'iOS|Total'
echo "== Unavailable devices (safe to delete)"; xcrun simctl list devices unavailable | grep -c '(' 
echo "== Builds and locks"
pgrep -lx xcodebuild || echo "no xcodebuild"
bash "${0:A:h}/sim-lock.sh" status
echo "== Mac"
df -h /System/Volumes/Data | awk 'NR==2{print "disk free: "$4" of "$2}'
memory_pressure 2>/dev/null | tail -1
ps -axo rss,comm | grep -i -E 'Simulator|launchd_sim|SpringBoard|backboardd' | awk '{s+=$1} END {printf "simulator memory: %.1f GB\n", s/1048576}'
command -v simslim >/dev/null && simslim status 2>/dev/null | head -5; true
