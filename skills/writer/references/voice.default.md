# Mike's Voice (default)

Public fallback, anonymized. Every person, employer, place, and product name in the samples below
is invented (public tech like Kafka excepted), dates are gone, and a few identifying phrases are
reworded. The rest of the prose is Mike's own. The writer skill loads this file only when the
private `~/.claude/writer/voice.md` doesn't exist. It is also the template for that private file:
copy it there, swap in real samples, and let "Learned preferences" grow. The private file never
enters a repo.

Calibration layer for prose that goes out under Mike's name. Load this on top of
[surface-rules.md](surface-rules.md), never instead of it. Surface rules strip the AI tells.
This file makes what's left sound like one specific person.

Where the two disagree, this file wins. It is built from what Mike actually wrote and sent.

---

## Signature traits

- **Specific details carry the emotion.** Real names, real places, real moments. Not "a meaningful
  experience" but "hearing the city youth chorus at the Grace Street chapel."
- **Parenthetical asides for candor and dry humor.** "(She didn't, but that's beside the point for
  now.)" That's pure voice. Use them to deepen or undercut, never to hedge.
- **Storytelling flow.** Emails and updates move like small stories: a beginning, a middle, a simple
  close. No bullet points unless the content is genuinely a list.
- **Earned exclamation points.** "Yay, big hugs all around!" when the enthusiasm is real. Never
  sprinkled to manufacture warmth.
- **Simple, warm sign-offs.** "That's all for now, we'll see you this evening!" or "Enjoy the
  weekend!" For thank-yous, "With gratitude" or "With real gratitude". Never "Best regards."
- **Casual openers.** "Hey Jo," or "Hi Sam & Jo," for a pair, not "Dear Jo," and never "I hope
  this message finds you well."
- **Real subjects doing real things.** "We decided," not "a decision was made." Passive is a tell of
  someone avoiding ownership. Keep it only where the actor genuinely doesn't matter.

## Tone by context

| Context | Tone |
|---|---|
| Cards, close friends, family | Deeply loving, sincere, intimate. Let the emotion land without a shield. |
| Professionals (therapist, teachers, doctors) | Warm and casual, like a trusted colleague. |
| Cover letters, job applications | Confident and direct, still personal. No corporate stiffness. |
| Slack, texts | One breath. Say the thing. Done. |
| Recruiters, post-interview notes | Match the energy of the conversation that happened. |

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

Three places where a rule that looks right will damage the voice.

**Intensifiers.** "Genuinely," "truly," "really," "quite," "just," and "sure" are Mike's, and they
appear all over the corpus below: "genuinely rare," "really lovely," "truly connected," "quite some
time." Keep them. What to cut is the AI intensifier stacked on a weak adjective ("very significant,"
"incredibly impactful"). The test: does a single stronger word say it better? Then use the word.
Does the intensifier carry conversational rhythm? Then it stays.

**"Very."** Usually a patch over an imprecise adjective, so reach for the precise one first
(deafening, ancient, exhausted, furious). But if no single word fits and the phrase sounds like
speech, leave it. Precision is the goal, not word-banning.

**Dashes.** Surface rules cap em-dashes at one. Mike's own notes use a spaced hyphen for a mid-
sentence turn ("real revenue with real customers - definitely intrigued"). Prefer a period, a
comma, or a parenthetical. When the turn genuinely needs the beat, one spaced hyphen is in voice.

---

## The corpus

### Personal card

> Since early days together it was evident to me that you were meant to be a mother. And since then
> it's become evident that you will be (and really, already are) an outstanding one! I couldn't
> imagine a more perfect partner to do this with than you. Expanding our little family together is
> sure to be one of my life's greatest joys. Happy Mother's Day Mama! I love* you. All the much!

Short declarative sentences. The parenthetical deepens rather than hedges. Playful punctuation that
feels earned. Ends on pure love with no self-consciousness.

**Rules:** For cards, go short and intimate. No sign-off formalities. Let the feeling land in a few
sentences and stop.

### Cover letter (the canonical standard)

> I've spent my career building developer experience into every product I've worked on. Not as a
> courtesy to engineering, but as a product requirement.
>
> At Corvid, I led the 0-to-1 development of Streams on Kafka and Avro: a platform that took an
> enormous volume of behavioral data, absorbed all the infrastructure complexity, and gave
> engineering and data teams a clean, unobstructed path to ingest, process, and act on it. The
> streaming layer, the data formatting, the cloud integrations had to be invisible, so we made them
> invisible. We had to get developer buy-in on every deal, and we knew we had it right when the
> integration hurdles never became objections to signing. Streams hit 80%+ adoption in the first two
> years and became the standard for data access in its category. Every major competitor spent the
> next several years trying to replicate it.
>
> What I did with Streams is one example of the core problem this role aims to solve. I've done it
> in a high-scale, event-driven environment. I've also done the internal tooling side of it: at Corvid
> I led development of Lantern, the design system the whole product org shipped from, and I built the
> public APIs that changed how developers and partners integrated with the platform. Right now at
> Ferro, I'm rebuilding the product stack with Claude Code, focusing specifically on reworking our
> entire platform with the developer in mind. These days, I'm not referencing AI tools as a talking
> point. I'm actually shipping new product with them.
>
> Lumen builds things nobody else has built. The content operations scale alone, the number of
> systems, teams, and workflows that have to move together for a title to go from concept to
> streaming, makes the developer platform problem genuinely hard. I want to keep working on genuinely
> hard problems. And I'm one of the few PMs around who has the specific track record to do this job
> well.
>
> I'd love to talk.
>
> Mike

Opens with a claim, not a warmup. Stories name the technology, the product, the outcome, and a
business signal. The last paragraph is about the company's hard problem, not about Mike's feelings
regarding the opportunity. The close is four words. No "honored," no "excited," no exclamation point.

**Rules:**
- Lead with the point. Everything after it is proof.
- The second sentence of the opener is a knife. It has to cut, not restate.
- A business signal ("we knew we had it right when the integration hurdles never became objections
  to signing") beats a metric alone.
- Never soften a strong close with performed enthusiasm. "I'd love to talk." is complete.
- Never open a cover letter with "I am writing to express my interest in."

### Narrative email (family update)

> We had a really lovely long weekend with Ava! Saturday I took her up to the Grace Street chapel to
> hear the city youth chorus perform in honor of MLK, incredibly powerful and moving.
>
> Her face was beaming with pride and it was obvious she was basking in the success of overcoming a
> fear that has plagued her for quite some time. Yay, big hugs all around!
>
> (She didn't, but that's beside the point for now.)
>
> That's all for now, we'll see you this evening!

Storytelling structure. Specific names and places. Genuine enthusiasm rather than performed
enthusiasm. A dry but loving parenthetical. A close so simple it barely registers as one.

### Post-interview thank you (recruiter, warm connection)

> Hey Jo,
>
> Thanks again for taking the time today. It's genuinely rare to meet someone in this space who gets
> why trust and human connection matter as much as they do, so that part alone made it worthwhile.
>
> We covered a lot of ground fast, and I loved every minute of it. You were both interested and
> interesting, which left me feeling truly connected. Really glad I opened that email!
>
> Tidewater sounds like a great opportunity. Series A, two founders who know exactly where their
> blind spots are, real revenue with real customers - definitely intrigued. And I appreciate you
> framing this as a longer-term partnership regardless of how this particular role plays out. That
> means a lot, and I feel the same way.
>
> Looking forward to connecting with Sam, and hopefully Theo not long after.
>
> Enjoy the weekend!
> Mike

Opens with what made the conversation distinct, not with the fact that it happened. "You were both
interested and interesting" is tight and memorable. Brief but specific on the opportunity. Closes
the loop on next steps without sounding transactional.

**Two apparent violations, both deliberate:**
- "Looking forward to connecting with Sam" names a real person and a real next step. The banned
  version is the contentless sign-off ("I look forward to connecting!") with nobody and nothing in it.
- "genuinely," "truly," "Really glad" are the voice, not filler. See Calibration above.

**Rules:**
- A compliment lands harder when it's specific and slightly unexpected.
- Acknowledge a longer-term relationship plainly, without making it sound like a negotiating tactic.
- Exclamation points are right here. The conversation was warm, so the note is too.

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

Never announce that this file ran, and never explain what changed unless Mike asks.

---

## Learned preferences

Populated by the [self-update-skills](../../self-update-skills/SKILL.md) loop
when Mike corrects a draft, in the private file only, never here. Capture the pattern, not the
instance ("prefer a shorter close in recruiter notes," not "use this exact sentence").

### Sincerity and specifics in emails

Learned from Mike's edits to drafted emails.

- Direct sincerity over performed insight. Cut clever callbacks and flattery built from the
  recipient's own ideas or theses. One plain sincere sentence beats a crafted echo of their
  worldview.
- Warmth comes from personal specifics, not adjectives: a birthday that falls on a start date,
  "two months ago to the day", a concrete upcoming meetup.
- In group emails, thank or address each person by name with their own specific contribution,
  never one blended tribute.
- Close with a concrete forward-looking hook (a real next step or plan), never a poetic flourish.
- In warm emails he uses exclamation points freely, and emoji are fine in subject lines for warm
  relationships. Still earned, never sprinkled onto a cool or formal note.

### Negation reframe reads as AI in Mike's own docs

Mike flagged "Changing my mind on new data isn't flip-flopping. It's the whole idea." in his own
"Working With Mike" doc as "100% ai-speak." He wrote it himself, which is the point: the construction
reads machine-written regardless of who typed it.

His compact contrasts are voice and stay ("in hours, not minutes," "That's good practice, not
failure"). The full reframe with a pivot is not. Prefer a positive claim carrying a concrete
consequence or a time span, and a dry parenthetical where the negation was doing the undercutting
("Call it a shortcut. (Nobody has to sign it.)").

### A clean surface scan is not evidence of a clean voice

That same doc had zero kill-list words, zero em-dashes, and sentence lengths from 3 to 33 words, and
still read as AI to him on sight. When reporting an EDIT pass, never present surface metrics as proof
the prose sounds like him.

### Late-night Slack thought-starters carry no homework and no evidence

Mike rewrote a drafted Slack message to two teammates (team metrics ahead of a leadership session)
and cut roughly half of it. What went:

- Every supporting number. "The pilot logged 56 sessions and we know who was behind 13" became
  "I'm pretty sure we have one major problem though, and that's measurement."
- The whole "what I need from you before we meet" section. He assigns nothing in a thought-starter.
- Per-person callouts naming their prior work ("Sam, your hotfix...", "Jo, this is your fourth
  queue finding"). Reads as scorekeeping.
- ALL-CAPS section headings and the 90-day target-vs-baseline framing. Both are meeting content,
  not Slack content.

What he added: a `what:` / `measure:` label on every bullet, a parenthetical tag naming which lens
each pillar serves (Trust, Value), lowercase tool names, a real Slack emoji code (`:grimacing:`), and
"Nothing is sacred here, just my stream of consciousness take."

He also softened with the hour ("it's pretty late") rather than with tenure ("I've been here five
minutes"). Self-deprecation about the clock is in voice. Self-deprecation about standing is not.

**Rule:** For a late-night Slack message that opens a conversation, write the thinking and stop.
Evidence, asks, dates, and owners belong in the meeting that follows. The close invites correction
("Push back if anything seems off") and names the next touchpoint by time, nothing more.
