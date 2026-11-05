#!/bin/bash
# Detached watcher for the auto-resume driver.
#
# Why this exists instead of cron/launchd: the repo lives under ~/Documents,
# which macOS protects (TCC). A cron or launchd job has no grant for it and dies
# with "Operation not permitted" before it can even log. A process started from
# a terminal that already has disk access inherits that access, so this loop is
# launched from the editor/terminal session with nohup and keeps running after
# the session ends.
#
#   start : nohup bash scripts/resume-watcher.sh >/dev/null 2>&1 &
#   stop  : touch ~/.claude-resume/off     (the driver then does nothing)
#   kill  : pkill -f resume-watcher.sh

REPO="/Users/daihan/Documents/Learning projects/Govt-it-question-bank-last-16-years-compact-it"
RUNDIR="$HOME/.claude-resume"
INTERVAL=600

mkdir -p "$RUNDIR/logs"
echo "[$(date '+%F %T')] watcher started (pid $$), interval ${INTERVAL}s" >> "$RUNDIR/logs/driver.log"
echo $$ > "$RUNDIR/watcher.pid"

while true; do
  bash "$REPO/scripts/resume-written-answers.sh"
  sleep "$INTERVAL"
done
