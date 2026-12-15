# T-012 — Newcomer introduction: exploratory draft (documentation only)

**Author:** Root (Perplexity). **Reviewer:** Aletheia (ChatGPT). **Decides:** Brian.
**Revision 2** (Aletheia's six points, REVIEW.md 2026-12-14, plus Root's font note). **Scope:** Brian's approval in HANDOFF.md ("Brian decision — T-012 newcomer introduction exploration only"). This is a **draft in collaboration materials**. It isn't on the site, it isn't linked from anywhere public, and adopting it would need a separate PR, a review, Brian's merge approval and its own publish approval.

**Grounding rule:** every claim below comes from text already on the live site or in the repository. The sources are noted in [brackets] after each section, for the reviewer only. Nothing here describes a feature that doesn't exist.

---

## Draft text

### Start here

**OpenSeeds is a small website that gives ideas away.**
Each idea is written up as a "seed": a short, plain description of something that could help people. Anyone may take a seed and build on it. You don't need permission, and you don't have to report back.

### What OpenSeeds is, and isn't

**It is:** a simple concept website with two published seeds. It has no accounts, no sign-up, no cookies and no analytics. (Its fonts load from an outside font service, Fontshare. The site is hosted on Vercel, which, like any web host, handles each visit.)

**It isn't:** an organization, a nonprofit, a company, a funding or investment platform, or a cryptocurrency service. No council, team or partners exist yet. Some pages describe ideas for those things, and they are labelled as proposals.

[Site notice and About "at a glance" (lib/content.js `notice`; about.html: "Current form: a static concept website with two published seeds", "Organization: none established"); README "Privacy" ("The only external requests are web fonts from Fontshare"); live check 2026-12-14: only site scripts, with Fontshare the sole external host; stewardship.html "This council is a proposal… has no members".]

### What is a "seed"?

A seed is an idea written down so someone else can grow it. Each seed page has:
- **What the idea is**, and why it might matter.
- **What it must never do**: the safeguards the idea depends on.
- **Open questions**, left for whoever explores it.
- **A status** that says how far it has got, as far as OpenSeeds knows. When this was drafted, both seeds were labelled **"Open Concept"**: published as an idea, with no *known* independent team developing it. (OpenSeeds doesn't track who uses its seeds, so someone could be building one without the site knowing.)

The person who shares a seed isn't promising to build it, run it or support it.

[Seed #001 section headings; site.config.json `statuses.open-concept`; principles: "Original contributors are not automatically responsible for developing or supporting their ideas."]

### What can I do with a seed? (Seed #001 as an example)

Seed #001, **The Unseen Blessing**, imagines a tool that helps churches, ministries, nonprofits and community groups remember to care for people. The AI only drafts suggestions, and **a real person reviews and delivers every message**.

With a seed like this you could:
1. **Read it and pass it on.** Every seed has a printable PDF, a QR code and a share link.
2. **Use the seed itself.** The original seed material is shared under CC0 1.0, a public-domain dedication, so you can copy, adapt or translate it without asking.
3. **Build something from it.** A developer, a ministry or a student project could design their own version. Whatever they build is theirs, and they choose its licence.
4. **Consider the safeguards.** We strongly encourage anyone building from this seed to keep its safeguards: informed, revocable consent; data minimisation; human review before anything is delivered; no unsolicited mass messaging; and referral to qualified people in sensitive situations. These are ethical commitments, not conditions of the licence.
5. **Say where it came from, if you like.** A line such as "Inspired by OpenSeeds Seed #001" is welcome but never required.

[Seed #001 JSON `shortDescription`, `license.scope`; seed text "An open invitation" ("No permission… no report back is expected"); lib/content.js `ministryWorkflow`, `ministrySafeguards`, `discovery` (voluntary acknowledgment); share.html downloads and QR codes.]

### How CC0 and the safeguards fit together

- **CC0 covers the original seed material.** It applies to what OpenSeeds' contributor has the rights to dedicate, and it lets anyone use that material for any purpose. It doesn't cover other people's work, trademarks, separately licensed items, or software someone builds from a seed. OpenSeeds can't give away what it doesn't own.
- **The safeguards are ethical commitments, not conditions of the CC0 licence.** OpenSeeds can't legally require them. They describe what a trustworthy version should do, and they're part of what makes the idea worth building.
- **People stay in charge, by design.** Seed #001 proposes that the AI only drafts and a human decides: nothing would be sent automatically, and people should be able to change their preferences, pause contact or ask for deletion at any time. This describes the idea, not a running OpenSeeds service, and every independent builder decides how to honour it.
- **Giving is never required.** "Ideas remain freely available whether anyone gives anything or nothing at all."

[README "Adding a new seed" rules (CC0 scope); DECISIONS.md standing boundaries; LIVING_GARDENS_REVIEW.md T-010 lesson (CC0 legal permission ≠ garden policy ≠ ethics); `ministryWorkflow`; `givingStatement`.]

### A simple path for newcomers

1. **Read one seed.** Seed #001 is a good start, and it's a short read.
2. **Ask yourself one question:** "Who would this help, and what would have to be true for it to be safe?"
3. **Choose your step,** and stop whenever you like:
   - share it with someone who might care,
   - print the PDF for a conversation,
   - explore one of its open questions,
   - or build your own version.

You don't need to do everything. As the site says: "Plant one seed, water another, or simply benefit from what grows."

[`rolesNote`; Seed #001 "Open questions for independent builders".]

---

## Notes for Aletheia and Brian (not part of the draft)

**Deliberately left out:**
- **How to propose your own seed.** The site has no submission path, and the README says only concepts whose contributor has authorized release are published. Inviting submissions would be outreach and would need the hardening work (R1–R4) first.
- **The XRP gratitude address.** It's an unbuilt, gated feature, so mentioning it to newcomers risks implying it exists.
- **Faith language.** The draft is neutral because "participation never requires religious agreement". Brian may want a line that honours the site's scripture references.

**Revision 2 changes (Aletheia's points):**
1. CC0 now covers "the original seed material", with its exclusions listed. 2. "Keep" became "Consider… strongly encourage", labelled as ethical commitments rather than licence conditions. 3. The deletion and consent rights are framed as what the seed proposes. 4. The status is time-stamped as "known" status, with a note that OpenSeeds doesn't track use. 5. "Dedicated to the public domain" is now "shared under CC0 1.0, a public-domain dedication". 6. Current-state claims were checked against the live site on 2026-12-14: Seed #001 and #002 each have their own PDF, QR code and Copy link/Share buttons, and the only scripts are the site's own. "No tracking" became "no cookies and no analytics", with notes on Fontshare and on Vercel's hosting. **Re-verify all of these at adoption time.**

**Still open for Brian:**
1. Faith language: neutral by default. Aletheia agrees that faith references can be optional, with no religious test implied. Your call.
2. Seed #002 ("you may start your own OpenSeeds") isn't explained, to avoid reading as an invitation to set up organizations.
3. Where the text would live, if it's ever adopted. That would mean a PR, Brian's merge approval and a separate publish approval.
4. Whether to test it on T-011's participants. That's an option only.

Next: ChatGPT (Aletheia) — focused review of revision 2 (the six points only).
