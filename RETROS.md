# Retros

What each loop taught, newest first. Each entry changed something in this repo or in the project's checks. Projects are described by kind only (this repo is public).

## 2026-12-25 - a useful outside skill was long and no longer updated

- Change: `buddhist-lean`, built on it with credit: about a third of its size, a cost limit per principle, and "the right amount" added. The original stays usable for its longer references.
- Not measured yet: whether rounds get cheaper. Compare accepted work and rework in the ledger for three rounds before and after; drop it if there is no difference.

## 2026-12-25 - users did not know which skill to call, and a name had leaked

- Problem: people using these skills had to know each command and its order. A project name had been published in three files although the rule against it was written down.
- Change: `jonro`, one command that runs the loop; `secure-code`, OWASP Top 10 plus private data, used by the review; `scripts/check-repo.mjs` on every commit, because a written rule alone did not hold.
- Check next round: a user gets through a chunk with `/jonro` only; no private name reaches a commit.

## 2026-12-25 - matching a reference product from help-page text

- Problem: twice in two days the head compared the app with a reference product from help-page text only: a mockup with the wrong step names and buttons, then a claim that a tree node had another name. The owner's screenshot disproved both.
- Change: lean-orchestrator Design gate - look at real screenshots before drawing or claiming a difference, and name the picture.
- Also found while checking this repo: no licence, a project name in public files, two skills missing from the plugin manifest, two different worker limits. All fixed.
- Kept: a fresh review of code that removes records, with named risks, found real small bugs before the first build.

## 2026-12-23 - head took over work already given to a team
- What happened: one part of a plan was assigned to another team. The head asked the owner "do this part now?" without saying the work was that team's. The owner gave a general go; the head dispatched workers; the owner committed and pushed before noticing.
- Cause: the question named the work, not its owner; a generic "go" was read as approval to take someone else's ticket.
- Change: lean-orchestrator "Name the assignee before asking 'do it now?'" - work given to someone else is not frontier; a take-over question must name the current owner; a go without that is not approval. docs/overview.html known-problems row added.

## 2026-12-22 - head talked and waited instead of dispatching unblocked work

- Problem: the owner saw a queue with chunks ready, but the head only discussed and asked questions while workers sat idle; no progress for several replies.
- Change: lean-orchestrator now has a "Keep workers busy" rule after the Loop list - after every owner message, dispatch every chunk that does not depend on a pending answer (in parallel when files differ), decide without asking when no rule or open decision is hit, and batch real questions at the end of the reply.

## 2026-12-13 - owner score 10/100: photobooth 012c redo ignored the approved mockup

- What the owner saw: only the palette changed. Entry lost the mockup's tagline, headline and vector illustration and got an invented steps box. Site-default back button and music player stayed. Hand-drawn, same-shape frames with the site name printed on each. No multi-shot strips. The picker scrolled the whole page (no fixed panel, search or categories).
- Root cause: briefs described the mockup in adjectives ("Kanit 800, thick outlines") instead of "port this HTML". The head looked at 3 screenshots without the mockup beside them. The head cut multi-shot on its own, reading "owner gives feedback by use" as licence to leave the approved design.
- Changes: (1) Design gate step 4 - the code brief says to port the chosen mockup's markup, copy and illustrations screen by screen, and lists every mockup element as a checklist the worker ticks. (2) Before reporting, the head puts each mockup screen and its screenshot side by side, every screen, and lists the differences. (3) Nothing the mockup shows is cut without asking the owner, whatever hand-over is in place. (4) Prefer free online assets (frames, templates) over hand-made ones.

## 2026-12-13 - queue 012c-016 (photobooth redo, envelopes, jigsaw saves, listen together, slider)

- Cost: 9 workers/fixers at 74-118k each; 7 of 9 hit the alarm (80k/100k). Worst: the first 012c worker spent 118k and produced only intent/spec/plan, because the brief asked for docs + logic + screens in one go and it read every mockup and the old page first.
- Waste: "split before briefing" was applied as two parts (logic / UI) but each part still carried docs + tests + code + e2e + screenshots -> Change: brief the docs step (intent/spec/plan) as its own Sonnet chunk capped at ~50k when the round is new UI or realtime; code workers start from the plan only.
- Waste: a fixer changed a button's aria-label and "fixed" the e2e helper so it matched every button by that label; it ran out of context before the rerun and reported it unverified. Head found it in one rerun -> Kept: head reruns the affected e2e itself before merge (cheap, caught it).
- Waste: close-round was blocked for hours by the owner's own `next start` on :3000 -> Change: the head checks the port before the queue starts and asks once up front.
- Kept: head decided design questions after the owner said they would give feedback by use; review found real issues every round (resume wiping a game, shuffle divergence, stale invites).

## Owner score 20/100 (rewrite project, music + photobooth redesign rounds)

- Problems: workers past the context budget three times (limit was only text in the brief); design results matched the brief's list but not the mockup's layout; a popup in the old style passed because only the first screen was screenshotted; the head's own palette guesses were rejected twice before using online and owner-supplied references.
- Changes: `token-watch.mjs` alarm (seen red, then fixed a false alarm on finished agents); head splits chunks; every interactive state screenshotted and compared with the mockup; appearance leftovers go to the owner; quiet test output; Anthropic cost guidance table in token-analyst.
- Check next round: no worker over its limit; owner finds no mismatch the head did not report first.

## 2026-12-12 - new pages shipped looking like generic AI output (photobooth, music page)

- Cost: photobooth worker ~220k tokens; passed check, verify, review and head screenshot glance - owner rejected UI, colours, frames and UX outright.
- Waste: head briefed "build page X" with no design direction, no outside references, no mockup; the owner's standing words ("no AI slop", "not the old theme") never reached the worker; missing features (both cameras before start, frame previews, many frames, naming who joined, music page reached from the player menu) slipped because nothing checked the flow  ->  Change: "Design gate" in lean-orchestrator - head writes direction + owner's words, design worker researches real references and makes 2-3 mockups, owner picks, code copies the mockup, reviewer checks UX against it and its design suggestions are applied.
- Kept: faithful ports skip the gate (they copy the old look).

## 2026-12-12 - rewriting a personal Next.js site page by page (rounds 1-10, before and after lean-orchestrator)

- Cost: the head session reached ~530k tokens in context, resent on every reply - by far the largest cost. Workers 95-165k each, reviewers 110-180k, a web read 20k.
- Waste: the head read old code and wrote features itself for 9 rounds  ->  Change: `lean-orchestrator` (thin head, Sonnet workers, fresh session every 2-3 chunks, state in a file).
- Waste: a worker wrote tests first but never ran them red; the review then found real bugs  ->  Change: brief template says "run and seen failing"; the fixer brief repeats it per finding.
- Waste: a "check before stop" hook printed the same red type errors into the head's context on every reply while a worker was mid-way (~8 times)  ->  Change: hub step "while a worker owns the tree, a red check is expected"; projects should make such hooks quiet while a worker runs (see templates/rules-snippet.md).
- Waste: very long shell heredocs failed on Windows and ate backslashes in regexes  ->  Change: brief template says write files with the editor tools.
- Waste: a reviewer judged against a stale copy of the rules injected into its context  ->  Change: `round-review` reads rules from disk.
- Waste: a rewrite silently dropped an old feature; stricter validation rejected data the old code had written  ->  Change: `legacy-rewrite` (checklist first, differs-from-before table, old rows must still validate).
- Kept: independent review every round found real bugs each time (data loss paths, realtime divergence, security holes); tests red first; screenshots actually looked at.

## 2026-12-12 - read-only port of a large page (calendar, covers, custom books)

- Cost: worker 339k tokens / 122 tool uses / 30 min (budget ~150k); head ~10k (2 screenshots, one check).
- Waste: one chunk covered a ~2,000-line old UI plus seed data plus a shared-player change  ->  Change: budget rule "split chunks needing > ~150k" made concrete: brief names the files to read and the finished chunk to copy; worker iterates with one spec file, full suite once.
- Waste: risk of sending agents for one-line fixes (~20-30k each)  ->  Change: "Route by size" table - the head fixes known ≤10-line issues itself.
- Kept: tests seen red first on all new files; screenshots checked desktop + phone.

## 2026-12-12 - two-device camera feature on an existing realtime room

- Cost: worker 223k / 86 tool uses / 24 min (budget ~150k); reviewer (Opus) 91k (within 100k); fixer 115k+ across two sessions (budget 30k); head small (reports + 2 screenshots, no code read).
- Waste: worker over budget for the second chunk in a row - one brief held realtime sync + camera UI + file save + two-context e2e, and the worker re-ran e2e many times  ->  Change: SKILL.md "Split before briefing": two or more heavy parts = separate chunks.
- Waste: fixer got 5 findings including an unrelated pre-existing body-size cap in a shared handler; then the session ended mid-fix and the resumed fixer re-read everything  ->  Change: SKILL.md "Fixer scope": shared-code issues are their own small fix.
- Waste: acceptance boxes in the spec left unticked and full verify not re-run after a test change; close-round caught it  ->  Kept the gate; the head now runs full verify itself before close-round.
- Kept: reviewer focused on 5 named risks, no important findings, all minor ones fixed test-first; tests red first; reused the existing realtime room instead of a second mechanism.
