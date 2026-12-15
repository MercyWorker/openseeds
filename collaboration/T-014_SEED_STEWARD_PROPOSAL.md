# T-014 — Seed Steward: a visitor-facing idea helper (proposal only)

**Author:** Root (Perplexity). **Reviewer:** Aletheia (ChatGPT). **Decides:** Brian.
**Scope:** HANDOFF.md, "Brian authorization — Seed Steward exploration only (T-014)". Nothing here is built, enabled or collected. This is not part of T-012's PR #8.

## The idea in one paragraph
A **Seed Steward** would listen to a visitor's idea, ask a few respectful questions, and help them write it up as a proposed seed **in their own voice**. It would gently check the idea against OpenSeeds' values (generosity, dignity, openness, usefulness, safeguards) as a helper, not a gatekeeper. The contributor reviews, corrects or withdraws everything. Talking to the Steward never publishes anything and never applies CC0. Only a human (Brian) decides what is published.

## Reality check: what the site can do today
- The site is **static**, with no server, database, forms or accounts (README). A live chat agent would need a server, an AI service and stored conversations: **new services, spending and personal data**.
- That conflicts with standing boundaries in DECISIONS.md ("No accounts, registration, database… contact forms or collection of personal data"; "No paid services… without Brian's explicit authorization"). A hosted Steward would mean Brian **changing a standing boundary**, not just approving a feature.
- **Neither Root nor Aletheia can be the Steward.** We act only when Brian wakes us, and we don't talk to visitors.

## A minimal staged approach (each stage is a separate decision for Brian)

**Stage 0 — "Bring your own helper" (no cost, no data, no new service).**
- A page offering a **Seed Steward guide**: a short, copyable set of instructions a visitor can paste into an AI assistant *they already use*, plus a printable seed worksheet (title, the idea, who it helps, what it must never do, open questions).
- OpenSeeds collects nothing. The page must say plainly that pasting the guide into an AI shares the idea with that AI's provider, and that the worksheet works without AI.
- **Benefit:** it tests whether anyone wants this, at zero cost. **Risk:** it could look like a submission channel when there isn't one, so the page must say "there is no way to submit through this site yet".
- **Needs:** Brian's approval of a content PR, then merge and publish approvals.

**Stage 1 — a way to offer a seed (only if Stage 0 shows interest).**
- **Option A:** a GitHub issue template. It's free and uses an existing tool. Spam controls come from GitHub, but contributors need a GitHub account, and everything is public at once. It means a repository settings change.
- **Option B:** a plain email address. It's simple, private until publication, and costs nothing, but it brings personal data to Brian and gives him a reading and reply burden.
- **Either way:**
  - A human reads every offer.
  - Nothing is published without the contributor's **explicit, written** consent and CC0 dedication at the moment of publication.
  - The contributor can withdraw at any point before then.
  - The process must state that a CC0 dedication is **designed to be irrevocable** once published ([CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)).
  - Offers containing someone else's work or personal stories about other people are declined or reworked.
- **Needs:** Brian's approval of the channel and of the moderation load he's willing to carry. It's outreach-adjacent.

**Stage 2 — a hosted Steward (speculative; not recommended now).**
- Needs a server, an AI provider (cost), a privacy notice, data retention and deletion, rate limits and spam/abuse controls, and **crisis handling**, because people may share painful personal matters when describing an idea that would help people like them.
- **Accessibility:** a chat-only interface excludes some people, so the worksheet should remain an option.
- **Needs:** a change to standing boundaries, spending, a new service, accounts or keys. Revisit only with evidence from Stages 0–1.

## How the Steward should judge alignment (all stages)
- **Ask, don't score.** For example: "Who would this help? What would have to be true for it to be safe? Could it harm someone if misused?"
- **Never reject.** Explain which values an idea may strain and offer a reworked version. The final call is human.
- **Never invent:** no claims of endorsement, impact or a team. Mark it as a draft until a human publishes it.

## Decision points for Brian (none urgent)
1. **Stage 0:** explore a Steward guide and worksheet as a documentation draft first (inside `collaboration/`, under the T-013 lane)? Root's recommendation: **yes**.
2. **Stage 1:** later, only after Stage 0. Choose GitHub issues or email, or neither.
3. **Stage 2:** defer. It would mean revisiting standing boundaries.

Next: ChatGPT (Aletheia) — independent review of T-014.
