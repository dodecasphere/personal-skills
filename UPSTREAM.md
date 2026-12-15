# Skill provenance (upstream tracking)

Some skills in this store are vendored from other people's repos. We do not use
their installers (they write into machine local `~/.claude`, which fights this
repo's model where skills are distributed as versioned plugins). Instead we copy
the chosen skill directories in by hand and apply local edits.

`upstreams.json` is the machine readable list: one entry per upstream repo with
its URL, the pinned SHA we last pulled, and the upstream paths we vendor
(`:(exclude)` pathspecs allowed). This file records the human side: why we took
what we took, and the local edits a refresh must re-apply.

## Refreshing from upstream

This is automated. `.github/workflows/upstream-refresh.yml` runs every Monday
(and on manual dispatch), once per `upstreams.json` entry. It diffs that entry's
paths between the pinned SHA and upstream HEAD and, only when they changed, has
Claude run the steps below and open an `upstream-refresh-<name>` PR, with taste
calls listed under "Needs review". Review that PR before merging. To add or drop
a vendored skill or upstream, edit `upstreams.json` and the section below. The
workflow needs no change. The steps also work by hand.

1. Clone the upstream to a scratch dir; note its HEAD.
2. `git -C <scratch> diff <pinned sha> HEAD -- <paths>` to see what changed, then
   apply it to our copy. Every vendored skill lives flat under `plugins/my/skills/<name>/`
   here regardless of where upstream files it.
3. Re-apply the local edits listed in that upstream's section below. Watch for
   the `## Self-Improvement` footer on every `SKILL.md`: a straight upstream copy
   will clobber it. Reference and detail files do NOT get this footer, only the
   skill's own `SKILL.md`.
4. Set the entry's `sha` in `upstreams.json` to the new HEAD and update the
   refreshed date in this file.
5. `claude plugin validate .`, bump the shared version in both manifests, then
   commit and push.

Parallel refresh PRs from different upstreams will conflict on the version
bump. Merge one, then rebase the next.

## Forked, no upstream: writing-great-skills

`plugins/my/skills/writing-great-skills` was vendored from
[github.com/mattpocock/skills](https://github.com/mattpocock/skills) (first
fetched 2026-07-09). Upstream later deleted the skill, so our copy is the
authority and a fork, not a mirror; there is nothing to refresh. The other
skills from that upstream left this store in 2.0.0 (most moved to the builder
plugin), so its `upstreams.json` entry is gone.

## Upstream: ndpvt-web/prompt-improver

`prompt-improver` is vendored from
[github.com/ndpvt-web/prompt-improver](https://github.com/ndpvt-web/prompt-improver)
(MIT), entry `prompt-improver`. The whole repo is the skill. Tracking started
2026-09-25 at upstream HEAD, which matched our copy exactly apart from the footer.

**Local edits.** Added the `## Self-Improvement` footer. Nothing else.

## Upstream: JuliusBrussee/caveman

`plugins/my/skills/caveman` is vendored from
[github.com/JuliusBrussee/caveman](https://github.com/JuliusBrussee/caveman)
(`skills/caveman/SKILL.md` only), entry `caveman`. Refreshed 2026-12-15 to
`c5fea1e`. Tracking started 2026-09-25 at `f06348c` (2026-06-01), the
upstream commit closest to our copy, since there was no recorded pull.

The 2026-09-25 refresh took upstream's rewrite as is. It reverses the old
**ultra** advice: no prose abbreviations (cfg/req/fn) and no causal arrows,
because upstream measured zero token savings. It also adds an STE100 clarity
register, a "no preamble between tool calls" rule, a `/caveman off` switch,
and a wider Boundaries list (memory files and issue text stay normal prose).
Upstream also stripped most em dashes, so a few sentences now run together.
We kept that wording verbatim.

The 2026-12-15 refresh took upstream's second rewrite as is. The skill is now
a single caveman voice in nine numbered rules, with no intensity levels: the
lite/full/ultra/wenyan table, examples and switch line are gone. Upstream moved
`/caveman ultra` and `/caveman wenyan` into separate `ultracave` and `megacave`
skills, which we do not vendor, so those aliases point at skills this store
lacks. It also adds `/caveman status`, a "Why" list, a bounded-status rule for
tool runs (one line per phase, replacing "no text between calls"), a diff-only
rule for code shown in chat, a "never delete existing comments" rule, a
"When to break the rules" list that now covers harness status lines and
questions to the user, and a pre-send check.

**License.** Upstream moved to Apache-2.0 at its 3.0.0. Since the 2026-12-15
refresh, `plugins/my/skills/caveman/` carries upstream's Apache-2.0 `LICENSE`,
its `NOTICE`, and its `LICENSE-MIT` (which `NOTICE` cites for the pre-3.0.0 MIT
contributions) as of the pinned SHA. Copy all three again on each refresh.

We did NOT vendor upstream's other caveman skills. `plugins/my/commands/caveman.md` is
our own and is not tracked.

**Local edits.**
- Added the "Standing session default (all projects): **ultra**" paragraph that
  points at the Dotfiles `standing-behaviors.sh` hook and names this file as
  the single authority for caveman rules. Keep it through every refresh. It
  sits at the end of `## Persistence`. Upstream no longer defines an ultra
  level in this skill (ultra is the unvendored `ultracave` skill), so this
  paragraph needs an owner decision.
- The old "Default: **full**" to "Default when invoked bare: **full**" edit
  lapsed in 2026-12-15: upstream removed the levels and that line.
- Added the `## Self-Improvement` footer.
