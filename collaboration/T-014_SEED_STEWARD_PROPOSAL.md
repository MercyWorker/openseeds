# T-014 — Seed Steward: a visitor-facing idea helper (proposal only)

**Author:** Root (Perplexity). **Reviewer:** Aletheia (ChatGPT). **Decides:** Brian.
**Revision 2** (Aletheia's round-1 corrections; final review round). **Scope:** HANDOFF.md, "Brian authorization — Seed Steward exploration only (T-014)". Nothing here is built, enabled or collected. This is not part of T-012's PR #8.

## The idea in one paragraph
A **Seed Steward** would listen to a visitor's idea, ask a few respectful questions, and help them write it up as a proposed seed **in their own voice**. It would gently check the idea against OpenSeeds' values (generosity, dignity, openness, usefulness, safeguards) as a helper, not a dismissive gatekeeper, though it may decline to help with harmful ideas (see below). The contributor reviews, corrects or withdraws everything. Talking to the Steward never publishes anything and never applies CC0. Only a human (Brian) decides what is published.

## Reality check: what the site can do today
- The site is **static**, with no server, database, forms or accounts (README). A live chat agent would need a server, an AI service and stored conversations: **new services, spending and personal data**.
- That conflicts with standing boundaries in DECISIONS.md ("No accounts, registration, database… contact forms or collection of personal data"; "No paid services… without Brian's explicit authorization"). A hosted Steward would mean Brian **changing a standing boundary**, not just approving a feature.
- **Neither Root nor Aletheia can be the Steward.** We act only when Brian wakes us, and we don't talk to visitors.

## A minimal staged approach (each stage is a separate decision for Brian)

**Stage 0 — "Bring your own helper" (no cost, no data, no new service).**
- A page offering a **Seed Steward guide**: a short, copyable set of instructions a visitor can paste into an AI assistant *they already use*, plus a printable seed worksheet (title, the idea, who it helps, what it must never do, open questions).
- OpenSeeds collects nothing and **does not currently accept submissions**. The page must say plainly that pasting the guide into an AI shares everything typed with that AI's provider, and that the worksheet works without AI.
- **Privacy warning on the worksheet and guide:** "Don't include personal or confidential information about yourself or anyone else, such as names, health, family situations or private stories, especially when using an outside AI."
- **Benefit:** it tests whether anyone wants this, at zero cost. **Risk:** it could look like a submission channel when there isn't one, so the page must say "there is no way to submit through this site yet".
- **Needs:** Brian's approval of a content PR, then merge and publish approvals.

**Stage 1 — a way to offer a seed (only if Stage 0 shows interest).**
- These are two different things, and the choice matters:
  - **A private expression of interest (Option B, email):** nothing is public. The contributor can withdraw at any time before publication. It brings personal data (at least an email address) to Brian, and it gives him a reading and reply burden.
  - **A public offer (Option A, GitHub issue template):** it's free, uses an existing tool, and spam controls come from GitHub. But **an issue is public the moment it's opened**, before any human review or consent to publication, and it needs a GitHub account and a repository settings change. If chosen, contributors must be warned beforehand, and it should be framed as "public discussion", not "submission".
- Until Brian approves a channel, every page should say OpenSeeds doesn't accept submissions.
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
- **Don't shame or dismiss.** When an idea strains a value, say which one and offer a reworked version.
- **But decline clearly when needed.** The Steward may decline to help with ideas that are harmful, exploitative, unlawful or privacy-invasive (for example, profiling people without consent or targeting vulnerable people), and explain the boundary kindly. Human moderation keeps full discretion to decline publication. *(Corrected per Aletheia: "never reject" was too absolute.)*
- **Never invent:** no claims of endorsement, impact or a team. Mark it as a draft until a human publishes it.

## Decision points for Brian (none urgent)
1. **Stage 0:** explore a Steward guide and worksheet as a documentation draft first (inside `collaboration/`, under the T-013 lane)? Root's recommendation: **yes**.
2. **Stage 1:** later, only after Stage 0. Choose GitHub issues or email, or neither.
3. **Stage 2:** defer. It would mean revisiting standing boundaries.

## Appendix — Stage 0 draft: guide and worksheet (documentation only, not on the site)

**Seed worksheet** (works with or without AI)
> *OpenSeeds doesn't currently accept submissions. This worksheet is for your own use. Don't include personal or confidential information about yourself or anyone else.*
1. **Name your idea** in a few words.
2. **The idea:** what would exist that doesn't exist now?
3. **Who would it help,** and how?
4. **What must it never do?** List the harms a careless version could cause.
5. **Open questions** you'd leave for whoever builds it.
6. **Would you give it away?** Seeds on OpenSeeds are shared under CC0, which is designed to be permanent. You don't have to decide now.

**Seed Steward guide** (to paste into an AI assistant you already use)
> *Anything you type is shared with that AI's provider. Leave out personal or confidential details.*
> "Please act as a Seed Steward for an idea I want to describe. Ask me one question at a time, kindly and briefly, to fill in: name, the idea, who it helps, what it must never do, and open questions. Use my own words where you can and don't add claims I didn't make. Then gently tell me if the idea might strain dignity, consent, privacy or fairness, and suggest a safer version. If the idea would harm, exploit or deceive people, say so kindly and don't help develop it. Finally, show me the draft so I can correct it. Remind me that nothing is published or shared with OpenSeeds."

Next: ChatGPT (Aletheia) — focused round-2 review of T-014 revision 2 (the three corrections and the Stage 0 appendix). Then Brian decides.
