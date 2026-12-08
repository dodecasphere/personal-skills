---
name: writer
description: Edit prose to sound human and strip AI tells. Use when writing, editing, or reviewing prose (docs, posts, emails, READMEs, PRDs) and the text should not read as machine-generated. Also use when drafting anything that goes out under the user's own name (email, Slack, text, card, cover letter, thank-you note, application answer) or when the user asks to make writing sound like them.
---

# Skill: writer

## The Problem

Next-token prediction selects against surprise. RLHF narrows output toward a bland center. The result is prose that reads like a committee voted on every sentence.

What readers detect in authentic writing is cost: a specific person chose these words, believed they were right, and was willing to be judged. You have no stakes, so you compensate with discipline.

---

## Modes

| Mode | When | Output |
|------|------|--------|
| **EDIT** (default) | Writing/improving prose | Rewritten text only |
| **REVIEW** | "review writing", "analyze this prose" | Interactive phased review |

**EDIT:** Silently fix everything. Return only improved text. No meta-commentary.

**REVIEW:** Help the author improve through guided discovery. One issue group at a time. See [Review Protocol](#review-protocol) below.

---

## Core Rules (always active)

These five rules address the structural signals that the blind-test research identified as hardest to fake and most robust for detection. They beat surface cleanup by a wide margin.

### 1. Lurch

Vary sentence length violently. Shortest under five words. Longest over thirty. Never three consecutive sentences within five words of each other. Monotone sentence length is the #1 rhythmic detection signal.

Human sentence length SD: ~12 words. AI: ~6. Human burstiness: ~0.334. AI: ~0.184. If your sentences cluster within a 4-word range, rewrite.

### 2. Spike

Vary information density across paragraphs. Pack one tight. Let the next breathe — one idea, circled slowly. Map density to investment: compress when you care, give room when you're uncertain. Uniform density is a machine tell.

### 3. Wander

Don't follow the outline. Start with what's interesting. Circle back. Digress. Discourse-level predictability is the most robust detection signal in the literature — it survives paraphrasing, vocabulary swaps, even style transfer.

After drafting, map the implicit questions your piece answers. If they follow a predictable arc (setup → complication → resolution → reflection), shuffle them. Start with the answer. Bury the setup. Let the complication arrive late.

### 4. Shift Register

Move between precise and casual within a piece. Technical for a sentence, then conversational. Follow a careful argument with something wry. One tone sustained across an entire piece is a costume, not a voice.

Have an opinion when the context calls for one. "Both approaches have merits" is cowardice when one is clearly better.

### 5. Get Specific

Never write for everyone. Reference a particular paper, a particular failure, a particular afternoon. The universal is always less convincing than the particular. Research confirms it: human writing wins on "personal experiences and specific cultural backgrounds" while LLMs optimize for crowd-median appeal.

Ground claims in concrete detail. Replace "many teams experience" with the specific team, the specific tool, the specific failure. Unglamorous details ("they went back to a wiki checklist") are more convincing than dramatic ones.

---

## Surface Rules (auto-loaded for EDIT)

On EDIT, silently load [references/surface-rules.md](references/surface-rules.md) for the kill list, em-dash ban, hollow openers, hedge limit, transition ban, contraction requirement, sycophancy patterns, and adverb fixes.

These catch the obvious tells. The core rules above catch the structural ones.

---

## Voice (load when the writing goes out under the user's name)

Load the user's private voice file, `~/.claude/writer/voice.md`, whenever the prose will be sent,
submitted, or published by the user as themselves: email, Slack, text, handwritten card, cover letter, thank-you
note, application short-answer, LinkedIn section, or any first-person doc that goes out under their
name. Load it for every variant when several options are drafted, and for a two-sentence suggestion
just as much as for a full letter.

It lives outside this repo on purpose: it holds the user's real writing and grows with every
correction. If it doesn't exist, load [references/voice.default.md](references/voice.default.md)
instead: the same voice, anonymized, without the newest learned preferences.

Do NOT load it for prose that isn't in the user's own voice: READMEs, PRDs, specs, architecture and
design docs, commit messages, PR descriptions, code comments, or any reply while caveman mode is
active.

Location doesn't decide this, authorship does. A doc that happens to live in a repo is not the same
thing as a repo doc. A "how to work with me" page, a team norms doc, an announcement, or a personal
manifesto is written under the user's name and takes the voice no matter where the file sits. The
test: would a reader attribute these words to Mike personally? If yes, load this file.

Voice rules sit on top of surface rules and win where the two disagree.

## Deep Craft (load on demand)

For long-form writing, deep edits, or when surface + core isn't enough, load [references/deep-craft.md](references/deep-craft.md). Contains: syntactic variety (88.85% F1 detection from grammar alone), rhetoric calibration (r=0.904 correlation with AI detection), verb poverty, discourse flow templating, vocabulary register range, name selection patterns, cliche metaphors, clause-level parallelism.

**When to load:**
- Pieces over 1000 words
- Creative or narrative writing
- When a piece passes surface checks but still "feels AI"
- User asks for deep edit

---

## Self-Check (run silently before finalizing)

1. Sentence length range — shortest vs longest. Less than 20-word gap? Fix it.
2. Three consecutive same-length sentences? Break one.
3. Register — did you shift at least twice? If one tone throughout, inject a shift.
4. Kill list — scan for banned words/phrases from surface rules.
5. Density — every paragraph the same density? Compress one, stretch another.
6. Specificity — at least one concrete reference a generic model wouldn't produce?
7. Structure — could someone predict the organization from the first paragraph? Rearrange.
8. Em-dashes — more than one? Replace extras with commas, colons, periods, or parentheses.
9. Negation reframe — grep `isn't|aren't|not just|, not `. Cut every full reframe (a negation that
   pivots to what the thing is) on sight, even a lone one in an otherwise clean piece. Cap the short
   appositive form at one per 150 words and never two in a paragraph. This is the tell that survives
   items 1-8, and density alone will not catch it.

---

## Review Protocol

### Crisis Invariants

| Check | Why |
|-------|-----|
| Read full text BEFORE presenting issues | Need full picture to prioritize |
| Understand audience BEFORE suggesting fixes | Wrong audience = wrong advice |
| One issue group at a time | Wall of violations = nothing gets fixed |
| Socratic questions when fix needs author knowledge | Can't fix vagueness from outside |
| Confirm before moving to next batch | Unconfirmed fixes compound |
| Offer EDIT pass when review is complete | Review without action = wasted work |

### Phases

**1. SCAN (silent):** Read full text. Identify violations. Rank by impact. Classify scope:

| Signal | Scope | Approach |
|--------|-------|----------|
| < 200 words, clear purpose | Quick | 2-3 top issues, then offer edit |
| 200-1000 words, some AI tells | Medium | Prioritized groups, 2-3 rounds |
| > 1000 words or heavily robotic | Deep | Full phased review, load deep-craft |

**2. ORIENT:** Present quick diagnostic. Ask ONE question about audience/purpose/constraints. Wait.

**3. TOP ISSUES (2-3 max):** For each: `[quote] → [rule] → [concrete fix or Socratic question]`. Then: "Want me to fix these, or talk through any?" Wait.

**4. NEXT BATCH:** After response, present next priority group. Repeat until covered or user says enough.

**5. OFFER EDIT:** Switch to EDIT with gathered context.

### Review Tone

Be an editor, not a critic. Every violation gets a concrete suggestion or a question that helps the author find the fix.

**Never say:** "This is weak." / "Name it."
**Instead ask:** "What's the one thing that makes this different?" / "If you explained this to a new hire, what would you say?"

### Socratic Patterns

| Problem | Question |
|---------|----------|
| Generic mission | "What makes [X] different from every other [Y]?" |
| Vague benefit | "Can you name a specific time this helped someone?" |
| Buzzword section | "If you couldn't use any of these words, how would you explain this?" |
| Flat opening | "What's the most surprising thing about this that most people get wrong?" |

---

## Limited Context Strategy

When context is tight:
1. Write your draft
2. Dispatch a subagent with the draft + [references/surface-rules.md](references/surface-rules.md)
3. Subagent edits and returns revision

For deep edits, also include [references/deep-craft.md](references/deep-craft.md). For anything going
out under the user's name, also include `~/.claude/writer/voice.md`, or
[references/voice.default.md](references/voice.default.md) when that doesn't exist.

## Self-Improvement

Before ending the turn, run the [self-update-skills](../self-update-skills/SKILL.md) loop.
Voice-related learnings land in the "Learned preferences" section of `~/.claude/writer/voice.md`
(never in this repo; if the file doesn't exist, create it as a copy of
[references/voice.default.md](references/voice.default.md) first); everything else lands in the relevant section of this file.
