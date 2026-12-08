# Voice (example)

Template for your private voice file. Copy it to `~/.claude/writer/voice.md` and fill it with your
own writing. The writer skill loads that path, never this example. Keep the real file out of any
repo: the corpus is your own sent mail, and the "Learned preferences" section grows with names
and details from every draft you correct.

Calibration layer for prose that goes out under your name. It loads on top of
[surface-rules.md](surface-rules.md), never instead of it. Surface rules strip the AI tells. This
file makes what's left sound like one specific person. Where the two disagree, this file wins.

---

## Signature traits

List five to eight habits that make your writing yours, each with a short quote from the corpus.
For example:

- **Specific details carry the emotion.** Real names, real places, real moments.
- **Parenthetical asides for candor or dry humor.** Used to deepen or undercut, never to hedge.
- **Simple sign-offs.** Name the ones you actually use, and the ones you never would.

## Tone by context

| Context | Tone |
|---|---|
| Cards, close friends, family | |
| Professionals | |
| Cover letters, job applications | |
| Slack, texts | |
| Recruiters, post-interview notes | |

---

## Email-register purge list

Surface rules catch the essay tells. These are the email tells it misses.

**Openers and closers:** "I wanted to reach out", "I hope this finds you well", "Please don't
hesitate to reach out", "I look forward to connecting", "As per my last email", "Per our
conversation".

**Meeting-speak:** "touch base", "circle back", "loop in", "move the needle", "at the end of the
day", "going forward", "in terms of", "bandwidth" (meaning capacity), "it goes without saying".

**Product-brochure words:** "dive into", "seamless", "robust", "unlock" (metaphorical),
"cutting-edge", "state-of-the-art", "game-changer", "ecosystem" (unless literally ecology),
"synergy", "transformative".

**Performed feeling:** "Really excited to share", "I'm thrilled to announce", "Truly honored",
"I'm passionate about", "I've always believed that", "In today's world", "Now more than ever".

**Ellipses for drama.** Just end the sentence.

---

## Calibration, not blanket bans

Note every place where a surface rule would damage your voice. Common ones:

**Intensifiers.** If words like "genuinely" or "really" run through your corpus, keep them. Cut
only the AI intensifier stacked on a weak adjective ("very significant"). The test: does a single
stronger word say it better? Then use the word. Does the intensifier carry conversational rhythm?
Then it stays.

**Dashes.** Surface rules cap em-dashes. If you use a spaced hyphen for a mid-sentence turn, say
so here and set the limit.

---

## The corpus

Three to five pieces you actually wrote and sent, across registers (a card, a cover letter, a
family update, a thank-you note). After each, two or three lines on what makes it work, then the
rules it teaches.

### <Register> (<context>, <date>)

> Paste the real text here.

What makes it work.

**Rules:**
- ...

---

## When you're not sure

Present the finished draft with nothing appended to it. It should be ready to copy and send.

Then, if a phrasing choice is genuinely uncertain, ask through AskUserQuestion: up to three options,
each structurally different, with "leave as written" included whenever the original might be right.
Recommended option first. Never pad with near-identical variants.

**Ask when:** a banned phrase has no clean replacement; two rewrites land differently in tone; the
register is ambiguous (professional or personal); a stronger word changes the meaning.

**Don't ask when:** the fix is obvious; the passive rewrites cleanly with a real subject; the
original was already fine.

Never announce that this file ran, and never explain what changed unless asked.

---

## Learned preferences

Populated by the [self-update-skills](../../self-update-skills/SKILL.md) loop when you correct a
draft. Capture the pattern, not the instance ("prefer a shorter close in recruiter notes," not
"use this exact sentence").
