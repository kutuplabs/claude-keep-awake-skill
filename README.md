# claude-keep-awake-skill

<img src="https://github.com/kutuplabs.png?size=96" width="48" alt="Kutup Labs"> **By Kutup Labs** · free and open source

A one-file [Claude Code skill](https://docs.claude.com/en/docs/claude-code/skills) that stops the desktop app from pausing an idle session, so you can keep driving it from your phone through remote control.

It works by starting `sleep 604800` as a background task. A session with a live background task is not idle-paused. No model turns, no tokens.

**It keeps the session alive, not the computer.** If the computer goes to sleep, your phone loses the session until it wakes up. Before you leave, turn on **Keep computer awake** in the desktop app (Settings > Desktop app, or Settings > This computer > System). Closing a laptop lid [still puts it to sleep](https://code.claude.com/docs/en/desktop-scheduled-tasks).

## Sample output

The self-check (real run):

```text
$ node check.mjs
keep-awake skill: OK
```

## Install

In Claude Code 2.1.275 or later:

```
/plugin install keep-awake --marketplace kutuplabs/claude-keep-awake-skill
```

From a terminal (2.1.292 or later): `claude plugin install keep-awake --marketplace kutuplabs/claude-keep-awake-skill`. Then start a new session and type `/keep-awake:keep-awake`. To remove it: `claude plugin uninstall keep-awake`.

### Manual install

This gives the shorter command `/keep-awake`. Copy the `keep-awake` folder into your skills directory (create it first, otherwise the file lands in the wrong place).

macOS, Linux or Git Bash:

```
git clone https://github.com/kutuplabs/claude-keep-awake-skill
mkdir -p ~/.claude/skills
cp -r claude-keep-awake-skill/keep-awake ~/.claude/skills/
```

Windows PowerShell:

```powershell
git clone https://github.com/kutuplabs/claude-keep-awake-skill
New-Item -ItemType Directory -Force "$HOME\.claude\skills" | Out-Null
Copy-Item -Recurse -Force claude-keep-awake-skill\keep-awake "$HOME\.claude\skills\"
```

Start a new session and type `/keep-awake`.

## Usage

In a session (with the plugin, write `/keep-awake:keep-awake` instead of `/keep-awake`):

- `/keep-awake` - keep the session awake for 7 days
- `/keep-awake 1d`, `/keep-awake 2h`, `/keep-awake 600` - custom duration; replaces the one already running in this session
- `/keep-awake stop` - stop the background sleep

or just say "keep this session awake".

## Check

```
node check.mjs
```

Validates the skill file's frontmatter and content. It cannot test the app's pause behaviour.

## Limits

- Relies on observed, undocumented behaviour of the Claude Code desktop app (idle pause is skipped while a background task is alive). An app update can change it.
- Per session: run it in each session you want to keep.
- In memory only: an app restart or update ends the sleep.
- Remote control must be enabled separately; this skill only keeps the session alive.
- Needs a `sleep` command (Git Bash on Windows, any POSIX shell elsewhere).

## Price

| Edition | Price |
|---|---|
| This repository (MIT) | Free |

## More from Kutup Labs

Other tools: [github.com/kutuplabs](https://github.com/kutuplabs). Turkish finance and regulation data APIs: [apify.com/kutuplabs](https://apify.com/kutuplabs).

## License

MIT
