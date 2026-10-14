# auto-resume.ps1 - one tick of the 30-minute auto-resume poll.
#
# WHY A POLL AND NOT A ONE-SHOT TIMER
# CronCreate jobs live in Claude's memory only - its own docs say "nothing is
# written to disk, and the job is gone when Claude exits", and the `durable` flag
# "has no effect". They also fire only while the REPL is idle. A session limit
# usually ends the session, so the cron job is destroyed before its fire time.
# That is why auto-resume kept being missed. The Windows Task Scheduler runs this
# script instead: it is on disk, owned by the OS, and survives Claude exiting,
# VSCode closing and a reboot.
#
# Polling beats a single alarm set to the reset time, because it does not depend
# on parsing that time correctly. Every 30 minutes it simply tries again:
#
#   every 30 minutes:
#       if the work is finished            -> unregister the task, stop for good
#       else if claude is ALREADY RUNNING  -> do nothing, retry in 30 min
#       else if claude says it is LIMITED  -> do nothing, retry in 30 min
#       else (it was limited and the session has since reset)
#                                          -> AUTO RESUME where it paused
#
# So ten limits in a row means ten automatic restarts, with nothing to get wrong.
#
# Run by: the "ClaudeAutoResume" scheduled task (see schedule-resume.ps1)

$ErrorActionPreference = 'Continue'

$Repo     = 'E:\Govt job\Daihan GOVT Job\last 16 years question'
$Log      = Join-Path $Repo 'prompts\auto-resume.log'
$Lock     = Join-Path $Repo 'prompts\.auto-resume.lock'
$Session  = '75e8be6a-fad9-4127-b2aa-1861a05de913'
$TaskName = 'ClaudeAutoResume'

function Log($m) {
    $line = "[{0}] {1}" -f (Get-Date -Format 'yyyy-MM-dd HH:mm:ss'), $m
    Add-Content -Path $Log -Value $line -Encoding utf8
}

# --- 1. don't let two ticks overlap (a real run can take longer than 30 min) ---
if (Test-Path $Lock) {
    $age = (Get-Date) - (Get-Item $Lock).LastWriteTime
    if ($age.TotalHours -lt 6) { Log "skip - a run started $([int]$age.TotalMinutes) min ago is still going"; exit 0 }
    Log 'stale lock older than 6h - taking over'
}
New-Item -Path $Lock -ItemType File -Force | Out-Null

try {
    # --- 2. is the job already finished? then stop polling for good -----------
    $left = (Select-String -Path (Join-Path $Repo 'hand-note\*.md'),(Join-Path $Repo 'hand-note\*\*.md') `
                           -Pattern '^```mermaid' -ErrorAction SilentlyContinue | Measure-Object).Count
    Log "mermaid blocks left: $left"
    if ($left -eq 0) {
        Log 'TASK COMPLETE - unregistering the scheduled task, no more polling'
        Unregister-ScheduledTask -TaskName $TaskName -Confirm:$false -ErrorAction SilentlyContinue
        exit 0
    }

    # --- 2a. is Claude ALREADY RUNNING? then do nothing this tick -------------
    # The direct signal, checked before the commit-time proxy below: if any
    # claude.exe is alive (the user's interactive session, or a child of an
    # earlier tick that outlived its lock), a second one on the same repo would
    # fight it for the same files. Nothing to do but wait for the next tick.
    $running = @(Get-Process -Name 'claude' -ErrorAction SilentlyContinue)
    if ($running.Count -gt 0) {
        Log ("skip - claude is ALREADY RUNNING ({0} process(es), pid {1}) - retry in 30 min" -f `
             $running.Count, ($running.Id -join ','))
        exit 0
    }

    # --- 2b. is a live session already working? then stay out of its way ------
    # Second line of defence, in case Claude runs under another process name:
    # if a commit landed recently, work is plainly still moving, so launching a
    # second Claude on the same repo would only cause conflicting edits.
    Push-Location $Repo
    $lastCommit = & git log -1 --format=%ct 2>$null
    Pop-Location
    if ($lastCommit) {
        # git's %ct is a UTC epoch. Get-Date -UFormat %s is NOT reliably UTC on
        # PowerShell 5.1, which made this read ~6 h (the +06 offset) too old and
        # stopped the guard ever firing. DateTimeOffset is unambiguous.
        $nowEpoch = [DateTimeOffset]::UtcNow.ToUnixTimeSeconds()
        $mins = ($nowEpoch - [int64]$lastCommit) / 60
        if ($mins -lt 25) {
            Log ("skip - last commit was {0:N0} min ago, a session is still working" -f $mins)
            exit 0
        }
        Log ("last commit {0:N0} min ago - work looks stalled, resuming" -f $mins)
    }

    # --- 3. locate the bundled claude.exe (folder name changes on update) -----
    $exe = Get-ChildItem (Join-Path $env:USERPROFILE '.vscode\extensions') -Directory -ErrorAction SilentlyContinue |
           Where-Object { $_.Name -like 'anthropic.claude-code-*' } |
           Sort-Object Name -Descending |
           ForEach-Object { Join-Path $_.FullName 'resources\native-binary\claude.exe' } |
           Where-Object { Test-Path $_ } | Select-Object -First 1
    if (-not $exe) { Log 'FAILED: no claude.exe found'; exit 1 }

    $prompt = @'
Continue the mermaid-replacement task. Do not ask any questions.

Read prompts/mermaid-replacement-progress.md first - it is regenerated from the
repo itself, so trust it over any recollection. Then carry on with the file it
names under "Where to pick up": replace every ```mermaid block with a real
downloaded image (open it with the Read tool to verify it before using it), or,
where no suitable image exists anywhere, with a markdown table or ASCII diagram.
Commit per file with
  git commit -m "<file>.md" -m "Committed by Daihan"
- no AI or Claude reference anywhere, per CLAUDE.md RULE 2 - then push and rerun
prompts/mermaid-replacement-progress.py. Keep going until nothing is left.
'@

    # --- 4. try it -----------------------------------------------------------
    Log "tick: launching $exe"
    Push-Location $Repo
    $out = & $exe --resume $Session -p $prompt --dangerously-skip-permissions 2>&1 | Out-String
    if ($LASTEXITCODE -ne 0 -or $out -match 'No conversation found|Invalid session') {
        Log 'resume by session id failed - falling back to --continue'
        $out = & $exe --continue -p $prompt --dangerously-skip-permissions 2>&1 | Out-String
    }
    Pop-Location

    # --- 5. limited, or did it actually work? --------------------------------
    if ($out -match '(?i)(session limit|rate limit|usage limit|limit reached|resets? (at|in))') {
        Log 'STILL LIMITED - doing nothing, the next tick retries in 30 minutes'
    } else {
        $after = (Select-String -Path (Join-Path $Repo 'hand-note\*.md'),(Join-Path $Repo 'hand-note\*\*.md') `
                                -Pattern '^```mermaid' -ErrorAction SilentlyContinue | Measure-Object).Count
        Log "RESUMED - mermaid blocks $left -> $after"
    }
    Add-Content -Path $Log -Value ($out.Trim() -split "`n" | Select-Object -Last 25) -Encoding utf8
}
catch { Log "ERROR: $_" }
finally { Remove-Item $Lock -Force -ErrorAction SilentlyContinue }
