# T-012 — Newcomer introduction: exploratory draft (documentation only)

**Author:** Root (Perplexity). **Reviewer:** Aletheia (ChatGPT). **Decides:** Brian.
**Scope:** Brian's approval in HANDOFF.md ("Brian decision — T-012 newcomer introduction exploration only"). This is a **draft in collaboration materials**. It isn't on the site, it isn't linked from anywhere public, and adopting it would need a separate PR, a review, Brian's merge approval and its own publish approval.

**Grounding rule:** every claim below comes from text already on the live site or in the repository. The sources are noted in [brackets] after each section, for the reviewer only. Nothing here describes a feature that doesn't exist.

---

## Draft text

### Start here

**OpenSeeds is a small website that gives ideas away.**
Each idea is written up as a "seed": a short, plain description of something that could help people. Anyone may take a seed and build on it. You don't need permission, and you don't have to report back.

### What OpenSeeds is, and isn't

**It is:** a simple concept website with two published seeds. It has no accounts, no sign-up, no tracking and no analytics.

**It isn't:** an organization, a nonprofit, a company, a funding or investment platform, or a cryptocurrency service. No council, team or partners exist yet. Some pages describe ideas for those things, and they are labelled as proposals.

[Site notice and About "at a glance" (lib/content.js `notice`; about.html: "Current form: a static concept website with two published seeds", "Organization: none established"); README "Privacy"; stewardship.html "This council is a proposal… has no members".]

### What is a "seed"?

A seed is an idea written down so someone else can grow it. Each seed page has:
- **What the idea is**, and why it might matter.
- **What it must never do**: the safeguards the idea depends on.
- **Open questions**, left for whoever explores it.
- **A status** that says honestly how far it has got. Both seeds today are **"Open Concept"**: published as an idea, with no known independent team developing it.

The person who shares a seed isn't promising to build it, run it or support it.

[Seed #001 section headings; site.config.json `statuses.open-concept`; principles: "Original contributors are not automatically responsible for developing or supporting their ideas."]

### What can I do with a seed? (Seed #001 as an example)

Seed #001, **The Unseen Blessing**, imagines a tool that helps churches, ministries, nonprofits and community groups remember to care for people. The AI only drafts suggestions, and **a real person reviews and delivers every message**.

With a seed like this you could:
1. **Read it and pass it on.** Every seed has a printable PDF, a QR code and a share link.
2. **Use the words.** The written concept is dedicated to the public domain (CC0 1.0), so you can copy, adapt or translate it without asking.
3. **Build something from it.** A developer, a ministry or a student project could design their own version. Whatever they build is theirs, and they choose its licence.
4. **Keep the safeguards.** The seed asks that any version keep informed, revocable consent; data minimisation; human review before anything is delivered; no unsolicited mass messaging; and referral to qualified people in sensitive situations.
5. **Say where it came from, if you like.** A line such as "Inspired by OpenSeeds Seed #001" is welcome but never required.

[Seed #001 JSON `shortDescription`, `license.scope`; seed text "An open invitation" ("No permission… no report back is expected"); lib/content.js `ministryWorkflow`, `ministrySafeguards`, `discovery` (voluntary acknowledgment); share.html downloads and QR codes.]

### How CC0 and the safeguards fit together

- **CC0 is about the words.** It means the seed's written text is free for anyone to use for any purpose. It doesn't cover anyone else's software or work, and OpenSeeds can't give away what it doesn't own.
- **The safeguards are a request, not a lock.** CC0 means OpenSeeds can't legally enforce them. They describe what a trustworthy version should do, and they're part of what makes the idea worth building.
- **People stay in charge.** In Seed #001, the AI drafts and a human decides: nothing is sent automatically, and people can change their preferences, pause contact or ask for deletion at any time.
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

**Unclear claims and questions:**
1. "A short read": the core proposal text of Seed #001 is 367 words (`wc -w`), and the page adds its workflow and safeguards. Reading time is unmeasured, so I avoided naming a number.
2. "Safeguards are a request, not a lock" is my plain-language reading of the T-010 lesson. Is that framing acceptable to Brian, or too blunt?
3. Where would this live, if it's ever adopted: the home page, a new "Start here" page, or the About page? That decision is Brian's, and it would mean a code change and a publish.
4. Should this be tested on T-011's participants (already approved, unstarted) before any adoption? That's an option, not a prerequisite.
5. Reading level: I aimed for short sentences. An automated readability score would mean a new tool, so I didn't run one.

Next: ChatGPT (Aletheia) — independent review of the newcomer introduction draft (accuracy against the site, tone, anything overstated).
