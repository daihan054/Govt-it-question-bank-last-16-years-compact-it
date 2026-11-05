#!/bin/bash
# Auto-resume driver for the written-answers elaboration task.
#
# Runs from cron. Every tick it asks: is the usage limit still in effect?
#   - yes -> exit quietly
#   - no  -> launch a headless claude run that resumes the work where it paused
# If that run hits the usage limit, the reset time is parsed out of the output
# and stored, so the next tick after that time starts the work again by itself.

set -u

REPO="/Users/daihan/Documents/Learning projects/Govt-it-question-bank-last-16-years-compact-it"
CLAUDE="/Users/daihan/.local/bin/claude"
# State and logs live OUTSIDE the repo: macOS protects ~/Documents (TCC), and a
# scheduled job that cannot write there would fail silently with no trace.
HOME_DIR="${HOME:-/Users/daihan}"
RUNDIR="$HOME_DIR/.claude-resume"
STATE="$RUNDIR/state"
LOCK="$RUNDIR/lock"
LOGDIR="$RUNDIR/logs"
TRACKER="prompts/elaborate-written-answers-progress.md"

mkdir -p "$LOGDIR"

now=$(date +%s)
stamp=$(date '+%Y-%m-%d %H:%M:%S')
log="$LOGDIR/run-$(date '+%Y%m%d-%H%M%S').log"

note() { echo "[$stamp] $*" >> "$LOGDIR/driver.log"; }

if ! cd "$REPO" 2>/dev/null; then
  note "cannot enter $REPO - if this job runs from cron/launchd, grant Full Disk Access to it"
  exit 1
fi

# ---- 0. kill switch -------------------------------------------------------
if [ -f "$RUNDIR/off" ]; then
  note "paused by $RUNDIR/off"; exit 0
fi

# ---- 1. one run at a time -------------------------------------------------
# flock is not on macOS, so use an atomic mkdir as the lock.
if ! mkdir "$LOCK" 2>/dev/null; then
  # stale lock (older than 6 h) gets cleared
  if [ -d "$LOCK" ]; then
    age=$(( now - $(stat -f %m "$LOCK") ))
    if [ "$age" -gt 21600 ]; then
      note "clearing stale lock (${age}s old)"; rm -rf "$LOCK"; mkdir "$LOCK" 2>/dev/null || exit 0
    else
      note "a run is already in progress - skipping"; exit 0
    fi
  else
    exit 0
  fi
fi
trap 'rm -rf "$LOCK"' EXIT

# ---- 1b. is a claude session already working here? ------------------------
# An interactive session in this repo must not be duplicated by a cron run.
if pgrep -f "$CLAUDE" >/dev/null 2>&1 || pgrep -x claude >/dev/null 2>&1; then
  note "a claude session is already running - skipping"; exit 0
fi

# ---- 2. are we still inside a usage-limit window? -------------------------
reset_at=0
[ -f "$STATE" ] && reset_at=$(grep -E '^reset_at=' "$STATE" 2>/dev/null | tail -1 | cut -d= -f2)
[ -z "${reset_at:-}" ] && reset_at=0

# Claude Code caches its own usage figures in ~/.claude.json. If a window is at
# 100% with a reset time still in the future, take that reset time directly -
# it is exact, and we learn it without spending a request.
live=$("$REPO/scripts/usage-limit-status.sh" 2>/dev/null | grep -oE 'LIMIT_REACHED reset_epoch=[0-9]+' | tail -1 | cut -d= -f2)
if [ -n "${live:-}" ] && [ "$live" -gt "$now" ] && [ "$live" -gt "$reset_at" ]; then
  note "~/.claude.json reports a maxed-out window resetting $(date -r "$live" '+%Y-%m-%d %H:%M')"
  reset_at=$live
  printf 'reset_at=%s\nstatus=limit-hit\nsource=claude-json\nlast_change=%s\n' "$live" "$stamp" > "$STATE"
fi

if [ "$reset_at" -gt "$now" ]; then
  left=$(( (reset_at - now + 59) / 60 ))
  note "usage limit still active - ${left} min left (resets $(date -r "$reset_at" '+%Y-%m-%d %H:%M'))"
  exit 0
fi

if [ "$reset_at" -gt 0 ]; then
  note "limit window passed (reset was $(date -r "$reset_at" '+%Y-%m-%d %H:%M')) - resuming"
  printf 'reset_at=0\nstatus=resuming\nlast_change=%s\n' "$stamp" > "$STATE"
fi

# ---- 3. anything left to do? ---------------------------------------------
if ! grep -qiE '^\|[^|]*\|[^|]*\|[[:space:]]*(todo|doing|next|in progress|pending)' "$TRACKER" 2>/dev/null \
   && ! grep -qiE '(todo|doing|next|in progress)' "$TRACKER" 2>/dev/null; then
  note "tracker shows nothing left to do - stopping"
  printf 'reset_at=0\nstatus=all-done\nlast_change=%s\n' "$stamp" > "$STATE"
  exit 0
fi

# ---- 4. resume the work ---------------------------------------------------
note "launching claude run -> $log"
printf 'reset_at=0\nstatus=running\nlast_change=%s\nlog=%s\n' "$stamp" "$log" > "$STATE"

PROMPT='Resume the written-answers elaboration loop without asking me anything.

1. Read /Users/daihan/.claude/plans/write-in-detailed-plan-starry-stearns.md and follow its MASTER RULE for every answer: search the question on the internet, read all the GeeksforGeeks docs covering it, learn, then write in very easy English in your own words. Never write from memory, never copy GfG text. Stay inside the question boundary. Zero ```mermaid. Images download into all-previous-year-answer/written-answers/images/.
2. Read prompts/elaborate-written-answers-progress.md to find where the work paused (the first file that is not done, and the section inside it).
3. Continue from exactly there. One file at a time: elaborate -> verify -> commit -m "<chapter>.md" -m "Committed by Daihan" -> push -> update the tracker -> start the next file. No Claude or AI attribution in any commit.
4. Do not stop between files and do not wait for my input. Keep going until the usage limit stops you or every file is done.'

"$CLAUDE" -p "$PROMPT" \
  --add-dir "$REPO" \
  --permission-mode acceptEdits \
  > "$log" 2>&1
rc=$?

# ---- 5. did it stop because of the usage limit? ---------------------------
tail_out=$(tail -c 20000 "$log" 2>/dev/null)

if printf '%s' "$tail_out" | grep -qiE 'usage limit reached|limit will reset|limit resets|rate.?limit'; then
  # The CLI emits "Claude AI usage limit reached|<epoch>" ; also handle a clock time.
  epoch=$(printf '%s' "$tail_out" | grep -oE 'usage limit reached\|[0-9]{10,}' | tail -1 | cut -d'|' -f2)

  if [ -z "$epoch" ]; then
    # fall back to a printed clock time, e.g. "resets at 3pm" / "resets at 15:00"
    clock=$(printf '%s' "$tail_out" | grep -oiE 'reset[s]?( at| )+[0-9]{1,2}(:[0-9]{2})?[[:space:]]*([ap]m)?' | tail -1)
    if [ -n "$clock" ]; then
      hhmm=$(printf '%s' "$clock" | grep -oE '[0-9]{1,2}(:[0-9]{2})?')
      ampm=$(printf '%s' "$clock" | grep -oiE '[ap]m' | tr 'A-Z' 'a-z')
      h=${hhmm%%:*}; m=${hhmm#*:}; [ "$m" = "$hhmm" ] && m=00
      h=$((10#$h)); m=$((10#$m))
      [ "$ampm" = "pm" ] && [ "$h" -lt 12 ] && h=$((h+12))
      [ "$ampm" = "am" ] && [ "$h" -eq 12 ] && h=0
      epoch=$(date -j -f '%Y-%m-%d %H:%M:%S' "$(date '+%Y-%m-%d') $(printf '%02d:%02d:00' "$h" "$m")" +%s 2>/dev/null)
      # if that moment already passed today, it must mean tomorrow
      [ -n "$epoch" ] && [ "$epoch" -le "$now" ] && epoch=$(( epoch + 86400 ))
    fi
  fi

  # nothing parseable -> retry in an hour
  [ -z "${epoch:-}" ] && epoch=$(( now + 3600 ))

  printf 'reset_at=%s\nstatus=limit-hit\nlast_change=%s\nlog=%s\n' "$epoch" "$stamp" "$log" > "$STATE"
  note "USAGE LIMIT hit - will resume automatically at $(date -r "$epoch" '+%Y-%m-%d %H:%M')"
  exit 0
fi

printf 'reset_at=0\nstatus=idle\nlast_change=%s\nexit=%s\nlog=%s\n' "$stamp" "$rc" "$log" > "$STATE"
note "run finished (exit $rc)"
exit 0
