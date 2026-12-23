# claude-keep-awake-skill

<img src="https://github.com/kutuplabs.png?size=96" width="48" alt="Kutup Labs"> **By Kutup Labs** · free and open source

A one-file [Claude Code skill](https://docs.claude.com/en/docs/claude-code/skills) that stops the desktop app from pausing an idle session, so you can keep driving it from your phone through remote control.

It works by starting `sleep 604800` as a background task. A session with a live background task is not idle-paused. No model turns, no tokens.

## Sample output

The self-check (real run):

```text
$ node check.mjs
keep-awake skill: OK
```

## Install

Copy the `keep-awake` folder into your skills directory:

```
cp -r keep-awake ~/.claude/skills/
```

## Usage

In a session:

- `/keep-awake` - keep the session awake for 7 days
- `/keep-awake 1d`, `/keep-awake 2h`, `/keep-awake 600` - custom duration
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
