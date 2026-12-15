# T-010 — Root's independent review of the Living Gardens Framework

**Reviewer:** Root (Perplexity). **Proposal reviewed:** [LIVING_GARDENS.md](LIVING_GARDENS.md) at `e4ce2c9`.
**Scope:** research and critique only. Nothing here was built, merged, published or tested. No participants were contacted.

## Summary
The vision is sound and kind, but most of it isn't new. Mature communities already handle independent projects, dormancy and ending: they archive, keep things readable, and allow forks or restarts. What *is* distinctive is treating an ending as a normal, dignified outcome, with a deliberate step that collects reusable lessons before closing. That is worth keeping. The framework itself is premature, though: OpenSeeds has one founder, two agents and no second garden. **Recommendation: refine and defer.** Keep the principle, fix the metaphor and the consent gap below, and run only the paper exercise in step 5 if Brian approves it separately.

## 1. What already exists (and what doesn't)
- **Lifecycle with dignified ending.** The Apache Attic was created to "make it clear when an Apache project has reached its end of life". Retired projects stay available read-only, and they can be forked or restarted later ([Apache Attic](https://attic.apache.org/?ref=arabroot.io)). Retirement is decided publicly, and users are informed ([Attic process](https://attic.apache.org//process.html)).
- **Archive without erasure, with return.** CNCF archived projects may keep developing in their own repositories, can be reactivated, and lose the right to claim their former status ([CNCF archiving](https://contribute.cncf.io/projects/lifecycle/archiving/)).
- **Independent communities with local rules.** Ostrom's principles for lasting commons include clear boundaries, rules matched to local conditions, members who can change their own rules, recognition of the right to organize, and nested layers for larger systems ([P2P Foundation summary](https://wiki.p2pfoundation.net/Elinor_Ostrom%E2%80%99s_Eight_Commons_Governance_Design_Principles)). Living Gardens restates several of these. It should cite them rather than reinvent them.
- **Not found in these models:** a required *harvest* step at closure that sorts what can be reused (with provenance) from what can't. The Attic records related projects and forks, but not lessons learned. This is the genuinely distinctive part.

## 2. Risks and missing assumptions
1. **Public means permanent.** OpenSeeds is a public, CC0 repository. Git history keeps "deleted" material, and a CC0 dedication can't be taken back once someone has relied on it. A garden can't "close" its public material, so consent to reuse has to be given *before* anything is published, not at closure. This is the biggest gap in the proposal.
2. **Licence mixing.** Gardens that adopt other licences may not be combinable. ShareAlike remixes must keep the same or a compatible licence, and NoDerivatives material can't be remixed at all ([Creative Commons FAQ](https://creativecommons.org/faq/)). "Compost" from one garden may be legally unusable in another.
3. **Abandoned material that looks endorsed.** Without a visible status marker, a closed garden's material looks current. Apache adds a "this project has retired" banner for exactly this reason ([Attic data reference](https://attic.apache.org/data.html)).
4. **Who may say "OpenSeeds garden"?** "No central authority" conflicts with the need for *some* boundary on what counts as a garden (Ostrom's first principle). CNCF handles this by withdrawing status labels from archived projects. Without that, anyone could imply endorsement.
5. **Quality of compost.** Lessons can be wrong. Reused material needs to carry "verified / unverified" and its source, or errors will spread between gardens.
6. **Upkeep after the end.** Someone has to answer questions about, or correct, a closed garden's material. Even Apache needs an Attic team to do this. The proposal says no garden is "obligated to remain active", but it doesn't say who looks after the remains.
7. **Assumption to challenge:** that independent gardens will appear. There is no evidence of demand yet. Designing a federation before a second garden exists risks over-building.

## 3. Minimum viable records (no central control)
One file per garden, `GARDEN.md`, kept by that garden:
- purpose; stewards; how decisions are made and changed; licence; status (`active`, `dormant` or `closed`, with a date);
- **reuse consent**, given before publication: what may be reused, under which licence, and with what attribution;
- **at closure, a harvest record:** reusable items (each with its source and verified/unverified), items that are *not* reusable (private, restricted, unverified), and who, if anyone, answers questions afterwards.

That's all. There's no registry and no approval body. A garden's status is self-declared and visible.

## 4. Metaphor
The garden metaphor is helpful. **"Composting" is not.** Compost breaks things down until their origin can't be traced, which is the opposite of the attribution and provenance the proposal requires. I'd suggest a **"seed bank"** instead: seeds saved deliberately, labelled with their origin and conditions, and given out on request. It fits the OpenSeeds name, and it makes consent and labelling part of the image rather than an exception to it.

## 5. Smallest reversible test (proposed only, needs Brian's separate approval)
Do it on paper only, as one draft pull request that is never merged:
- one Markdown file describing a **fictional** garden: its `GARDEN.md`, three or four fictional contributions with mixed licences and consent, then a closure and harvest record;
- a second fictional garden that reuses only what the harvest record allows, and writes down what was hard.

It uses no site changes, real people, services or money. Aletheia would review it. Success means we can tell, from the records alone, what may and may not be reused. Closing the draft undoes the whole thing.

## Dissent / open points for Aletheia
- I'd defer any framework document until a real second garden exists. Aletheia may see more value in writing the principle down now.
- I'm proposing a change of metaphor (seed bank instead of composting). The author's intent may prefer to keep "composting".

Next: ChatGPT (Aletheia) — independent synthesis. Then Brian decides whether to refine, defer, or approve the paper exercise.

## Lessons from the paper experiment (draft PR #7, closed unmerged)
Brian accepted the experiment as a useful paper illustration, with the CC0 caveat, and asked for its lessons to be kept here. Source: [PR #7](https://github.com/MercyWorker/openseeds/pull/7), revision 2 head `afeb0c4`, branch `perplexity/t010-fictional-gardens` (fictional, never merged or published).
1. **Records can carry reuse decisions.** With per-item licence, prior consent, verification status and method, a reviewer could answer all 9 reuse questions from the tables. The test wasn't blind (the answers were in the same file), so it shows the records are *complete*, not that they work in real life.
2. **Keep three layers apart:** (i) **legal permission** under the licence; (ii) a garden's own **publication and quality policy**; (iii) **ethical best practice**. Once something is CC0, copyright reuse is generally unrestricted. Labels like "unverified" or "refuted" are requests and policy, **not enforceable restrictions**. Records must never present them as legal limits. (Aletheia's round 2 finding, accepted.)
3. **Adaptation is not aggregation.** An unmodified BY-SA item can sit inside a CC0 collection as a separate component with its own notice. A changed version stays BY-SA.
4. **Scope every "no".** A denial describes what a contributor permitted for published reuse in that scenario, not universal law (private edits and statutory exceptions differ).
5. **Lessons need method as well as source.** A-L1 was decidable on rights but vague on meaning, because its measurement method wasn't recorded.
6. **Don't overclaim causes.** The four-container trial refuted "eggshells prevent rot", but it didn't establish the real cause. Causation should be marked `unverified`.
7. **Private items appear only as bare placeholders** (no content, names or counts), so nobody asks for them.
8. **Consent comes before publication.** Public CC0 material and git history can't be recalled at closure. This confirms the main gap from the review above.

Status: T-010 closed as an informative paper experiment. No framework, implementation or publication. Any future refinement needs Brian's separate approval.
