# Installing personal-skills on a new machine

Tested end to end on macOS with Claude Code 2.1.246 and codex-cli 0.149.1.

## 0. Prerequisites

This is a public repo, and the two clients fetch it differently:

* **Claude Code clones over SSH** (`git@github.com:dodecasphere/personal-skills.git`)
* **Codex clones over HTTPS** (`https://github.com/dodecasphere/personal-skills.git`)

HTTPS needs no credentials. The SSH clone needs a key registered with any
GitHub account:

```
ssh -T git@github.com          # must greet you by a GitHub username
```

If it fails, add an SSH key to GitHub before going further.

## 1. Claude Code

```
claude plugin marketplace add dodecasphere/personal-skills
claude plugin install my@personal-skills
```

Inside a session the slash command form works identically:

```
/plugin marketplace add dodecasphere/personal-skills
/plugin install my@personal-skills
```

Verify:

```
claude plugin list                                    # 1 plugin, enabled
claude plugin details my@personal-skills              # component inventory
```

## 2. Codex

```
codex plugin marketplace add https://github.com/dodecasphere/personal-skills
codex plugin add my@personal-skills
```

Verify:

```
codex plugin list                                     # 1 installed, enabled
```

Codex normalizes some commands into generated skills under
`plugins/my/.codex-plugin/migrated-command-skills/`. That is expected, not a packaging fault.

## 3. Fully restart both apps

Quit and reopen. Plugins are read at startup only. A new tab, a `/clear`, or a
reload is not enough. Nothing you installed above is active until you do this.

## 4. Confirm the skills actually loaded

Plugin skills are namespaced `plugin:skill`. After restarting, they should be
reachable as `my:writer`, `my:caveman`, `my:prompt-improver`, and so on.

Headless check without opening the TUI:

```
claude -p "Reply with only the names of every skill available to you, one per line."
```

You should see 3 `my:` skills (write, caveman, prompt-improver) plus the
`my:caveman` command. self-update-skills and writing-great-skills set
`disable-model-invocation`, so they never list; `claude plugin details
my@personal-skills` shows all five.

## 5. Machine local settings that are not part of this repo

The plugin carries skills and commands only. These stay in Dotfiles and are
installed by `install.sh`:

* the five hooks builder does not ship (auto-format, context-recovery,
  settings-drift-check, herdr-agent-state, standing-behaviors), wired through
  `settings.json` (Codex cannot run hooks at all)
* `rules/`, `templates/`, `statusline/`, `mcp/`, `memory/`
* the `skillOverrides` map, which must use the namespaced `plugin:skill` keys

## Uninstalling

```
claude plugin uninstall my@personal-skills
claude plugin marketplace remove personal-skills

codex plugin remove my@personal-skills
codex plugin marketplace remove personal-skills
```
