# personal-skills

Version-controlled store of my AI skills and commands, packaged as a
single plugin, `my`, that installs into **both Claude Code and OpenAI Codex**.
Install once per machine, and updates arrive on the next refresh.

This repo is the canonical home for these skills. It replaced the copies that
used to live in `Dotfiles/claude/skills/` and `Dotfiles/claude/commands/`. It
was previously split into four plugins (`product-discovery`, `engineering`,
`writing`, `workflow`); flattened to one on 2026-08-26 since the version number
was already shared across all four and the split bought no independent
installs (every machine installed all four anyway) while costing double the
manifest files and creating dead cross-plugin links.

## Skills and commands

6 skills, 1 command, referenced as `my:<name>` (e.g. `my:writer`, `my:caveman`).

- **Writing.** Skills: writer, prompt-improver, writing-great-skills. The writer
  skill's voice layer reads a private `~/.claude/writer/voice.md` that never enters
  this repo, and falls back to an anonymized copy, `plugins/my/skills/writer/references/voice.default.md`.
- **Workflow.** Skills: baton, caveman, self-update-skills. Command: `/caveman`.

The product discovery, engineering, and lifecycle skills and commands moved to
the builder plugin (`dodecasphere/product-builder-plugin`) in 2.0.0;
`resolving-merge-conflicts` was dropped. The hooks and agents that lived in
Dotfiles also moved to builder. The Laravel commands (`/api-sync`,
`/deps-audit`, `/factory`, `/quality`) left too and may come back in builder's
stacks plugin.

## Install

### Claude Code

```
/plugin marketplace add dodecasphere/personal-skills
/plugin install my@personal-skills
```

### Codex

```
codex plugin marketplace add https://github.com/dodecasphere/personal-skills
codex plugin add my@personal-skills
```

**Fully quit and reopen the app after installing.** Plugins are read at startup
only. A reload or a new tab is not enough.

**Claude Code clones over SSH; Codex clones over HTTPS.** The repo is public, so
HTTPS needs no credentials, but the SSH clone needs a key registered with GitHub.
See `INSTALL.md`.

**Migrating from the old four-plugin install:** uninstall all four first
(`claude plugin uninstall product-discovery@personal-skills`, etc., and the
Codex equivalents), then install `my` as above. This is not a silent upgrade.

## House rules

1. **Edit skills here and push. Never edit an installed copy.** Installed
   plugins live in machine local caches (`~/.claude/plugins/marketplaces/`,
   `~/.codex/.tmp/plugins/`) that get overwritten on every update. Any edit you
   make there is silently destroyed on the next refresh.

2. **Adding a skill.** Drop the folder into `plugins/my/skills/<skill-name>/`, confirm
   `SKILL.md` frontmatter has a `name:` that exactly matches the folder name
   plus a `description:`, add a `## Self-Improvement` pointer to
   `self-update-skills` (see `_TEMPLATE/SKILL.template.md`), then bump the
   shared version in both manifests (see "Versioning"). Run
   `claude plugin validate .` before pushing.

3. **Adding a command.** Drop the `.md` file into `plugins/my/commands/`.

4. **A full restart is required after any plugin update**, not just after the
   first install.

5. **Never commit secrets or API keys.** Skills are prose instructions. If a
   skill needs a credential, it reads it from the environment at runtime. It
   never contains one.

6. **Codex cannot run hooks.** No official Codex plugin ships a `hooks/`
   directory, so hooks stay in `Dotfiles/claude/hooks/` and are wired through
   `settings.json`. Do not try to move them here expecting cross client parity.
   The guardrail hooks and the agents now ship in the builder plugin.

## Mods

Claude Code mods (hooks modules, Claude Code only, so Codex ignores them) live in `mods/<name>/`, each its own plugin with its own version, listed in `.claude-plugin/marketplace.json`. Install one with `/plugin install <name>@personal-skills`. Today: `agent-mods`, which tags each row in the agent list with the agent's model and effort, for example `[opus 5.5 · high]`. Check a change with `claude plugin validate mods/<name>` and `claude plugin test mods/<name>`, and bump that mod's own version.

## Versioning

One version number. It appears in two files:

```
plugins/my/.claude-plugin/plugin.json
plugins/my/.codex-plugin/plugin.json
```

**Bump on every skill or command change, not just on additions.** Editing a
`SKILL.md`, adding or changing a reference file, or touching a command counts.
Bump both together in the same commit. Codex treats `version` as required.
Claude Code treats it as optional but we keep it in sync so `claude plugin tag`
can validate that the manifest and the marketplace entry agree.

## Verifying a change before you push

```
claude plugin validate .                  # the marketplace catalog and plugin manifest
codex plugin list                         # confirms the Codex catalog parses
```

## Note for anything that keys off the plugin name

Plugin skills are namespaced `plugin:skill` by Claude Code itself, so this
plugin's name (`my`) is load-bearing wherever a skill is referenced by that
namespaced key outside this repo (e.g. a `skillOverrides` map). Renaming the
plugin breaks those references silently.
