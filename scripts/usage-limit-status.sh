#!/bin/bash
# Reads Claude Code's own cached usage figures and prints, for each limit window:
#   kind  percent-used  severity  active  reset-time(local)  minutes-until-reset
# Exit code 1 means a limit is currently maxed out (100%).
python3 -I - "$@" <<'PY'
import json, os, sys, time, datetime
p = os.path.expanduser('~/.claude.json')
try:
    u = json.load(open(p)).get('cachedUsageUtilization') or {}
except Exception as e:
    print('cannot read %s: %s' % (p, e)); sys.exit(2)
util = u.get('utilization') or {}
fetched = u.get('fetchedAtMs')
if fetched:
    age = (time.time()*1000 - fetched)/60000.0
    print('cache fetched %s (%.0f min ago)' %
          (datetime.datetime.fromtimestamp(fetched/1000).strftime('%Y-%m-%d %H:%M'), age))
now = datetime.datetime.now(datetime.timezone.utc)
blocked = False
for lim in (util.get('limits') or []):
    r = lim.get('resets_at')
    when = mins = '-'
    if r:
        t = datetime.datetime.fromisoformat(r)
        when = t.astimezone().strftime('%Y-%m-%d %H:%M')
        mins = '%d' % max(0, (t - now).total_seconds()//60)
    pct = lim.get('percent')
    print('%-14s %3s%%  %-8s active=%-5s resets %s  (in %s min)' %
          (lim.get('kind'), pct, lim.get('severity'), lim.get('is_active'), when, mins))
    if pct is not None and pct >= 100 and r:
        t = datetime.datetime.fromisoformat(r)
        if t > now:
            blocked = True
            print('LIMIT_REACHED reset_epoch=%d' % int(t.timestamp()))
sys.exit(1 if blocked else 0)
PY
