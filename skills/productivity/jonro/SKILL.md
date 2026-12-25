---
name: jonro
description: The one command to start with - reads where the project is and runs the whole loop, calling the other jonro skills at the right step (plan, work, security, review, retro). Use on /jonro, "start the loop", "เริ่มลูป", "ทำทีเดียว", or when the user has these skills but does not know which one to call.
---

# jonro

The user should only need this command. You pick the skill for each step; never answer with a list of commands to run.

## Usage

| Typed | Does |
|---|---|
| `/jonro` | Status in 3 lines (done, next, waiting on the owner), then the loop on the next chunk |
| `/jonro <what they want>` | The same loop on that piece of work; puts it in the queue first |
| `/jonro status` | Status only. Changes nothing |
| `/jonro review` | Steps 4 and 5 only, on the current branch or uncommitted diff |
| `/jonro retro` | Step 6 only |

## The loop

Load each skill when its step starts, not all at once.

1. **Find the place.** Read the project's rules file (`AGENTS.md` / `CLAUDE.md`), then its state file. No state file: set it up as `lean-orchestrator` step 0 says. Unfinished chunk: resume it.
2. **Size it.**
   - A question: answer it. No loop.
   - Up to about 30 lines in a known place: do it here, then step 4.
   - Bigger: `lean-orchestrator` runs it with workers.
   - Rewriting or porting old code: `legacy-rewrite` first, for the checklist.
3. **Do the work** with `engineering-principles`. Code that takes input, checks who someone is, touches data, files, commands or the network: also `secure-code`, named in the worker's brief.
   Stuck, or two tries failed: `buddhist-lean`.
4. **Security pass.** `secure-code` as a checklist over the diff. Skip only when the diff has no code.
5. **Review.** `round-review` by a fresh agent for risky or large diffs; small ones, re-read the diff with its three passes. Fix, then check the fix.
6. **Close.** Update the state file, then `loop-retro` (it calls `token-analyst`). Tiny chunks: retro every few chunks.
7. **Report** in one short message: what changed, what was checked and how, what the owner must do, what is next.

Then take the next chunk that is not blocked. Stop when the queue is empty or everything left waits on the owner.

## Limits

- **The project's rules win over this loop.** If they say the owner builds, tests or commits, no agent does: hand over the exact commands and a commit message, and record the chunk as "waiting for the owner", not done.
- Stop and ask only for: a decision that is the owner's, a new screen or look, deleting or changing real data, pushing, work already assigned to someone else. Ask in one batch and keep working on what is not blocked.
- A skill that is not installed: do its step from the line above and say so once.
- Say which step was skipped and why. Never report a skipped step as done.
