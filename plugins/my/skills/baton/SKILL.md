---
name: baton
description: >
  Pass work to a fresh agent in a new Herdr pane instead of telling the user to
  start a new session. Works in the herdr TUI and the Herdr desktop app. Use for /my:baton, "baton this", "hand this off to a new
  pane", "fresh session", "fresh context", "start this in a new pane", or when
  a workflow ends with "run X in a fresh session". Harness selectable (claude,
  codex, any kind Herdr knows). Requires HERDR_ENV=1 or HC_TERMINAL_ID.
---

# Baton

## Purpose
Spawn a sibling Herdr pane, start a coding agent in it, hand it the prompt plus
a one paragraph brief, confirm it started, report back. The parent stays put.
Both agents know each other's address and can talk through `herdr agent`.

## When to use
- The user asks to baton, hand off, or continue in a fresh pane or session.
- A workflow's last step says "run `<command>` in a fresh session". Offer baton;
  run it when the user says so.
- The user names a harness: "baton this to codex".

## When not to use
- "Write a handoff doc" or "pause here, I'll pick up later". That is a document,
  not a pane. Do not spawn anything.
- Background parallel work, reviews, subagents. Use the Herdr skill or the
  harness's own subagent tool.
- Anything the user did not ask for. Baton never fires on its own judgment.

## Workflow

### 1. Guard
```bash
test -n "${HC_TERMINAL_ID:-}" || test "${HERDR_ENV:-}" = 1
```
`HC_TERMINAL_ID` set: the Herdr desktop app. Follow "Desktop app (hc)" below
instead of steps 2 to 8. `HERDR_ENV=1`: the herdr TUI, steps 2 to 8. Neither:
say "Not inside Herdr." Print the harness command and the prompt for the user
to paste into a new terminal, then stop.

### 2. Pick the harness
Kind named in the request wins. Otherwise use the caller's own kind:
```bash
herdr agent get "$HERDR_PANE_ID"   # .result.agent.agent is the kind
```
Valid kinds come from `herdr agent` (the `kinds:` line). Never hardcode the
list. Native args the user asked for ("with --model opus") go after `--` in
`agent start`. Add none of your own. Codex: a model goes in `-m`; never pass
`-c`/`--config` (see Gotchas). A reasoning effort the user names comes from
`~/.codex/config.toml` if it already matches, else a profile, `-p <name>`.

### 3. Split
Inspect `herdr pane layout --current`. Wide pane (width more than about twice
height) splits right, otherwise down. "new tab" in the request means
`herdr tab create --cwd "$PWD" --focus` and use its `.result.root_pane` instead.
```bash
herdr pane split --current --direction right --cwd "$PWD" --focus \
  --env BATON_FROM="$HERDR_PANE_ID"
```
New pane id is `.result.pane.pane_id`. Focus moves on purpose: baton means
"continue over there".

### 4. Name
Slug from the prompt, lowercase, `[a-z][a-z0-9_-]{0,31}`, no `baton` prefix,
e.g. `execute-42`, `fix-login-test`. If `agent start` reports the name taken,
append `-2`, `-3`. Label the pane the same:
```bash
herdr pane rename <pane-id> <name>
```

### 5. Start
```bash
herdr agent start <name> --kind <kind> --pane <pane-id> [-- <native-args>]
```
Returns when the agent is ready. `agent_not_ready` means a dialog is up (trust
prompt, update prompt, login). Read it with `herdr agent read <name>`, report
what it shows, stop. Never answer a dialog for the user.

### 6. Prompt
Send the user's prompt, then one paragraph, then the address block. Nothing
else crosses: fresh context is the point.

Brief, one paragraph, hard cap: what is done, where the relevant files are, open
gotchas. No history, no transcript.

Address block, verbatim shape, always last in the message:
```
Parent agent: <parent pane id> (also in $BATON_FROM). Ask it with
`herdr agent prompt <parent pane id> "<question>" --wait --timeout 120000`,
peek with `herdr agent read <parent pane id> --source recent-unwrapped`.
Final step, after the task above and whatever it says about stopping: if
`herdr agent get <parent pane id>` still shows an agent, run
`herdr agent prompt <parent pane id> "done from <name>: <one line>"`.
```
Submit as one message:
```bash
herdr agent prompt <name> "<prompt>

<brief>

<address block>"
```
Always submit. The user asked for baton, so the human gate is already passed.
Slash commands submit too.

### 7. Confirm
```bash
herdr agent wait <name> --until working --timeout 10000
```
Then `herdr agent read <name> --source visible` once. The prompt text must be
echoed on screen. A first-run dialog (codex hooks review, trust prompt) can
swallow the prompt while Herdr still reports `idle` or `working`. Dialog up:
report it, let the user clear it, resend the prompt once they say so.
Then report in one line: pane id, name, kind, state. `timeout` or
`agent_prompt_stalled`: same read, report what is on screen, do not resend.

### 8. Parent
Stay idle until the child's `done from <name>:` ping. Wait until the child is
idle (its Stop hooks finish after the ping), then check what it claims (read the
files or state it says it changed), and **paste its final message verbatim** in
your reply: closing the pane deletes it, and the user wants to read it. Get it
with `herdr agent read <name> --source recent-unwrapped`, or from the child's
transcript (below). Then close the child's pane yourself:
```bash
herdr pane close <child pane id>
herdr pane layout --current   # confirm it is gone
```
Never close your own pane; the user closes that one.

## Desktop app (hc)
`hc` runs and talks to terminals; `herdr-app do` only changes what the window
shows. Your address is `$HC_TERMINAL_ID` (a terminal, not a pane id).

1. Harness: kind named in the request wins, else the caller's own:
   `hc get "$HC_TERMINAL_ID" --json` (`.status.app`: `claude-code` means `claude`,
   `codex` means `codex`). Native args the user asked for go after the binary.
   Codex: `-m <model>`, no `-c` (same rule as step 2).
2. Name: same slug rule as step 4 (`--name`, unique among live terminals).
3. Start with the task in `run` (claude and codex take it as their first
   prompt argument, so nothing is sent to a booting agent):
   ```bash
   hc run --bg --outlive-parent --name <name> --cwd "$PWD" \
     /usr/bin/env "PATH=$PATH" "$(command -v <binary>)" [<native-args>] \
     "<prompt>

   <brief>

   Parent agent: terminal $HC_TERMINAL_ID. Ask it with
   \`hc send --wait $HC_TERMINAL_ID \"<question>\"\`.
   Final step, after the task above and whatever it says about stopping: run
   \`hc send $HC_TERMINAL_ID \"done from <name>: <one line>\"\`."
   ```
   New terminal is `.address`. Brief: same one paragraph cap as step 6.
   The `env PATH` wrapper hands the child your PATH: `hc run` starts the
   program from the core's own environment, without your login shell.
4. Show it: first `herdr-app do pane.focus --terminal "$HC_TERMINAL_ID"`,
   then `herdr-app do terminal.keep --terminal <t> --place right`
   (`down` if the user asks; `tab` for "new tab"). It places beside the
   focused pane, which may not be yours (see Gotchas). Prints `.pane` and
   `.tab`; check `.tab` is your tab, and keep `.pane` for closing. Straight after `hc run` it can
   fail with `no running terminal "<t>"`; retry about 1.5 seconds apart.
   No `herdr-app` on PATH (a remote box whose core the window connects to):
   copy your own tab labels onto the child instead, and the window places it
   beside you:
   `hc label <t> herdr.space=<yours> herdr.tab=<yours>` (yours from
   `hc get "$HC_TERMINAL_ID" --json`, `.labels`). There is no `.pane` then.
5. Confirm: `hc read <t> --lines 0` shows the prompt echoed. Not there:
   report what the screen shows (a dialog), never answer it. Report one line: terminal, pane, name,
   kind.
6. Parent: the ping arrives as `<hc from="<t> <name>">done from ...</hc>` in
   your input. Wait until `hc get <t> --json` shows it idle or done, check its
   claims, then **paste its final message verbatim** in your reply, from its
   transcript (below); `hc read <t> --lines 2000` is the fallback, never
   `--lines 0`, which holds only the visible screen. Then close the child's pane:
   `herdr-app do pane.close --pane <pane>`, then `herdr-app ls` to confirm.
   Without `herdr-app`: `hc kill <t>`, then `hc rm <t>`, and `hc ls` to confirm.

## The child's final message
Every harness keeps a transcript; the child's final message is its last
assistant text there. For claude: the newest `*.jsonl` under
`~/.claude/projects/<cwd with / and . as ->/` other than the parent's own
session, last `assistant` entry with a `text` block. Read it after the child is
idle, before closing the pane; it survives the close, so a message missed is
still recoverable there.

## Things to avoid
- Never close a pane you did not create. Never close your own. Do close the
  child pane you created once its done ping is checked; never tell the user to
  close it for you.
- Never carry more than one paragraph across. If the child needs more, it asks
  the parent through `herdr agent prompt`.
- Never use `--wait` on the handoff prompt. The child may run for hours and the
  parent would hang.
- Never fall back to a subagent when outside Herdr. A subagent is not a fresh
  interactive session.
- Never depend on another plugin's skills or commands. Baton knows Herdr and
  the harness, nothing else.

## Quality checklist
- [ ] `HERDR_ENV` checked before any `herdr` call.
- [ ] Kind came from the request or `agent get`, not a guess.
- [ ] Split carried `--cwd "$PWD"` and `--env BATON_FROM=...`.
- [ ] Pane renamed to the agent name.
- [ ] Prompt included the address block and the done ping line.
- [ ] `agent wait --until working` ran and the one line report went out.
- [ ] After the done ping: claims checked, final message pasted verbatim, child pane closed, layout confirmed.

## Gotchas
- The parent may close the child pane it created. Step 8 once read "The user
  closes it", and a parent took that as covering the child pane and told the
  user to close it; the user called that a lie (2026-10-06). `herdr pane close`
  on the child returned ok and the layout showed only the parent's pane.
- A child's done ping lands in the parent as if the user typed it. The parent
  cannot tell them apart except by the `done from <name>:` prefix. Keep the
  prefix. Verified 2026-10-05: ping arrived mid-turn as a user message.
- `BATON_FROM` set with `pane split --env` reaches the agent process. Verified
  2026-10-05 with a claude child.
- A harness with broken auth fails at `agent start`, not at prompt time. Codex
  on 2026-10-05: "Your access token could not be refreshed because your refresh
  token was revoked." `agent start` returned `agent_name_not_found` after about
  34 seconds. Read the pane, report the error, do not retry.
- Codex first run after `codex login` shows a hooks review screen for the herdr
  SessionStart hook. Herdr classed it `idle`, not `blocked`, and the prompt
  vanished into it. Verified 2026-10-05. The screen read in step 7 catches it.
- A task that says "and nothing else, then stop" beats the done ping unless the
  ping is phrased as the final step after the task. Codex obeyed the task,
  claude pinged anyway. Verified 2026-10-05.
- Startup times seen 2026-10-05: claude 4.4 seconds, codex 3.6 seconds, both
  through the interactive shell with a `claude` zsh wrapper present.
- `agent start` runs the kind through the pane's interactive shell. A shell
  function wrapping the binary (one that runs `claude update` first, for
  example) runs too and eats into the 30 second start timeout. Pass
  `--timeout 60000` when that wrapper exists.
- `agent start` needs an idle shell prompt in the pane. The split pane is one.
  Do not run anything in it first.
- `agent start` straight after `pane split` can return `agent_pane_busy`
  ("not an available shell") while the new shell is still starting. Retry a
  few times about 1.5 seconds apart. Seen 2026-11-03: first try busy, a retry
  a few seconds later started claude.
- Agent names and pane ids are per server. With `--machine`, discover ids on
  that machine; `$HERDR_PANE_ID` and `--current` do not resolve there.
- Not in v1, add when first needed: worktree spawning (`herdr worktree
  create`), thin wrappers for listing or closing spawned panes, a richer
  parent child protocol.

- Desktop app: `hc run` takes a program and args, not a shell string.
  `hc run --bg 'echo x; sleep 30'` failed with `spawn_failed` (2026-11-09).
- Desktop app: `hc run` children end with their parent unless
  `--outlive-parent`. A baton child must survive the parent session.
- Desktop app: a terminal started with `hc run` stays hidden (a sub-agent
  under its parent in the sidebar) until `terminal.keep` gives it a pane.
  Verified 2026-11-09: claude child shown right of the parent, prompt
  delivered as claude's argv (`hc get` shows no `first_message` for a
  non-template launch), `done from` ping arrived tagged `<hc from="t8 ...">`.
- Desktop app: `pane.close` hangs up the child, so the parent then gets
  `<hc>... exited (exit 129)</hc>` (SIGHUP). Expected after a close, not a
  failure. The terminal is removed too; `hc ls` no longer lists it.
- Desktop app: `terminal.keep --place right` goes beside the window's focused
  pane, not beside the parent. A parent that had just made a space
  (`space.new` shows it and takes focus) got "A terminal's pane must stay on
  its own machine" (the focused pane was on a remote machine), then on retry a
  new tab instead of a split, and reported it as done (2026-12-16). Fix:
  `pane.focus --terminal "$HC_TERMINAL_ID"` right before `terminal.keep`. A
  child already in the wrong place moves without dying: `terminal.park`, focus
  your pane, `terminal.keep` again.
- Desktop app: `terminal.keep` chained straight onto `hc run` failed with
  `no running terminal "t9"`; one retry 1.5 seconds later gave the pane
  (2026-11-09). `hc get --json` has no `.agent`; the kind is `.status.app`
  (`hc ls` rows do carry `.agent`).
- Desktop app: the herdr TUI skill and `herdr` CLI do not drive it. Use the
  `herdr-core` skill (`hc --skill`) and `herdr-app --skill`.
- Pasting the final message lived only in one project's memory until
  2026-11-09, so a parent in another context skipped it, and in the desktop app
  `hc read --lines 0` cut a long message to the visible screen. Both missed
  messages were recovered from the child transcripts.
- Desktop app: `hc run` passes every argument after the binary to it, so an
  `hc` flag placed after the prompt (`--json`) reached claude, which exited
  with `unknown option '--json'` (2026-11-09). Put `hc` flags before the binary.
- Desktop app: a claude child given a multi line prompt starting with a slash
  command as argv showed the prompt in its input box but stayed `idle`,
  unsubmitted (2026-11-09, claude 2.1.321, a startup notice was on screen).
  Confirm `hc get <t> --json` reaches `working`; if it sits `idle` with the
  prompt in the box, `hc send <t> ""` presses Enter and submits it.
- Desktop app: `terminal.keep --terminal <name>` failed five times with
  `no running terminal "<name>"`; the address (`t14`) worked first try
  (2026-11-09). Pass the `.address` from `hc run`, not the name.
- Desktop app, remote core: on a box the window reaches over the network,
  only `herdr-core` is installed, so `herdr-app do terminal.keep` fails with
  `command not found` and the child stays hidden. Setting the child's
  `herdr.space` and `herdr.tab` labels to the parent's made the window split
  it right of the parent (2026-11-11, hc 0.1.20). Untested: whether a
  `down` or `tab` placement can be asked for this way.
- Desktop app: `hc run` starts the program from the core's environment, not
  your login shell. `hc run --bg claude` failed `spawn_failed: No such file`;
  with the full path claude started, but its node and jq hooks failed
  `not found`, and `hc` itself was missing in the child (2026-11-11).
  `/usr/bin/env "PATH=$PATH" <full path>` fixed all three.
- Codex: `-c model_reasoning_effort="medium"` started fine but showed a startup
  warning, "Running without the shared background server: a command-line
  configuration override (-c, --enable, or --disable) requires embedded
  mode", and `codex --help` marks `-c` deprecated (2026-12-14). Codex has no
  dedicated effort flag. Drop `-c`: the effort in `~/.codex/config.toml`
  applies; for another one, `-p <name>` layers `~/.codex/<name>.config.toml`
  (untested).

## Self-Improvement

Before ending the turn, run the [self-update-skills](../self-update-skills/SKILL.md) loop.
