---
name: keep-awake
version: 1.0.2
description: Keeps this session reachable from mobile by running a sleep in the background, which prevents the desktop app's idle pause (about 15 minutes). Use when the user says "keep this session awake", "I want to continue from my phone", "remote control keeps closing", "the session goes offline", or "/keep-awake". Stop with "/keep-awake stop".
allowed-tools:
  - Bash
  - TaskStop
---

## What it does

The Claude Code desktop app pauses a session whose tab is hidden after about 15 minutes of inactivity. A paused session cannot be woken from mobile; it resumes only when its tab becomes visible on the desktop again.

As observed, a session is paused only when it has no active scheduled jobs, no live background tasks and no pending loop wake-up. This skill satisfies the middle condition: a process sleeping in the background. It uses no model turns and costs no tokens.

## The only thing to do

Call the Bash tool with **`run_in_background: true`**:

```
sleep 604800
```

If a duration argument was given, use it (`1d` -> 86400, `1h` -> 3600, a bare number -> seconds). Otherwise use 604800 (7 days).

If this session already has a keep-awake sleep running, stop the old one with `TaskStop` once the new one has started, so the duration the user just asked for is the one that counts.

Then report in one line: the task ID and the duration. After that, give only the reminders listed at the end.

## Never do this

- Do not call the `/loop` skill
- Do not use `ScheduleWakeup`
- Do not use `CronCreate`
- Do not set up a cloud schedule or routine
- Do not plan periodic check-in turns

All of these spend real turns. What is wanted is a sleeping process, not periodic work.

A foreground `sleep` is blocked in this environment; that is normal and expected. It works when called with `run_in_background: true`. If you see the block message, you left the parameter out.

## Stopping

If the argument is `stop`: find the running sleep task and stop it with `TaskStop`.

## Remind the user

After setup, briefly remind the user of all four:

- The computer itself must not go to sleep: this keeps the session alive, not the machine. In the desktop app, turn on **Keep computer awake** (Settings > Desktop app, or Settings > This computer > System). Closing a laptop lid still puts it to sleep
- It is needed once per session (the guard is per session)
- It lives in memory; it is gone if the app updates and restarts
- `/remote-control` must also be on, otherwise mobile cannot reach the session even though it stays alive
