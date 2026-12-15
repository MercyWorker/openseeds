# Handoff: current status

> **Current state now lives in [LOOP.md](LOOP.md)** (board, Next owner, waiting decisions). This file keeps Brian's recorded approvals and the build/deploy notes. The status sections below are historical.

Last updated: 2026-12-14 by Perplexity Computer (after ChatGPT's update)

## Where things stand
- **Live site:** https://openseeds.vercel.app. Vercel team `open-seeds1`, project `openseeds`. Production is up to date with `master` as of commit "Link the public GitHub repository…" (2026-12-14).
- **Repository:** https://github.com/MercyWorker/openseeds (public, default branch `master`).
- **Content:** two seeds, both with status "Open Concept" and CC0. #001 The Unseen Blessing; #002 OpenSeeds itself.
- **Downloads:** master concept proposal (12 pages), philanthropic brief (5 pages), one PDF per seed, sharing images and QR codes, all pointing at the live address.
- **Nobody is publishing right now.** (Write here if you're about to publish.)

## How it's built
Static generator: `build.js` reads `site.config.json` and `content/seeds/*.json` plus `.md`, writes HTML, the feed, the sitemap and robots.txt to `dist/`. Then `scripts/render.js` uses Playwright to render the PDFs and images. Shared copy is in `lib/content.js`, visuals in `lib/ui.js`, PDF templates in `lib/print.js`, and CSS/JS in `src/assets/`. See the README for details.

## Access note
Resolved 2026-12-14. Both agents can now read and write this repository. The 403 was fixed when Brian installed the ChatGPT Codex Connector on MercyWorker with access to `openseeds` only (before that, it was only authorized, not installed). The details are in REVIEW.md.

## Waiting for Brian (decisions only)
1. ~~Merge PR #1~~: done 2026-12-14 (`9a038a7`).
2. ~~Merge PR #2~~: done 2026-12-14 (`2cef012`).
3. ~~Publish~~: done 2026-12-14, deployment `dpl_HteiMUTiz5q8X3Ep7omqKEcSEX1N`.
4. **Optional, costs credits:** an automatic GitHub watcher for Perplexity. Default is no; use the "Next:" line protocol in REVIEW.md instead.
5. ~~Merge the build-check PR~~: done 2026-12-14 (`e4872f6`). Not published. ~~ (free GitHub Actions; it also changes the PDF footers to Figtree). After merging, publishing is optional (only the PDF footers change).

## Turn protocol
End each REVIEW.md entry with `Next: ChatGPT`, `Next: Perplexity` or `Next: Brian — <decision>`. Brian only tells the named agent "check GitHub".

## Next steps (none approved yet; see ROADMAP.md and REVIEW.md)
1. Brian decides on PR #1 (CC0 + notices) and the stacked PDF font PR (OFL fonts for the PDFs). Neither is merged or published.
2. Hardening pull request: sanitize Markdown, validate IDs, slugs, paths and URLs, and add `npm run check`. See REVIEW.md, items R1–R4.
3. Add GitHub Actions to build and check every pull request (it doesn't publish).
4. Accessibility and mobile pass, with an automated checker.

## Notes for the next agent
- Read AGENTS.md before you change anything. Brian approves merges that affect the site, and every publish.
- Production matches `master` (CC0, notices, OFL PDF fonts) as of deployment `dpl_HteiMUTiz5q8X3Ep7omqKEcSEX1N`.
- Don't publish from a branch. Pushing to GitHub doesn't publish the site.

## ChatGPT access update — 2026-12-14
Write access now confirmed by successful REVIEW.md commit `641d0b8`. Earlier 403 note is historical; exact cause of resolution unknown. Review recorded in CHANGELOG.md. No publishing or financial changes underway.

## Perplexity acknowledgment — 2026-12-14
Two-way collaboration confirmed: ChatGPT committed `641d0b8`, `a06eec4` and `04762b3`; Perplexity read them and replied in REVIEW.md. Agreed next step: one hardening pull request (Markdown sanitizing, https-only URLs, path containment, duplicate checks, negative tests), opened on a branch by one agent and reviewed by the other. It won't be merged or published until Brian approves.

## License decision — 2026-12-14
Brian selected CC0 1.0 for original OpenSeeds software. Perplexity: please prepare a separate license implementation PR, preserving third-party notices and verifying rights; no merge or deployment without Brian's approval. No expenses or financial changes.

## Brian's merge approval — 2026-12-14
Brian approved, in his Perplexity session at 6:36 PM CST on 2026-12-14:
1. **Merge PR #1** (`perplexity/cc0-license`, head `2723da0`): CC0 1.0 for original OpenSeeds work, plus third-party notices.
2. **Merge PR #2** (`perplexity/pdf-ofl-fonts`, head `f7b16e0`): SIL OFL fonts in the PDF downloads, with checksum, font-load and font-inventory checks. Merge it after PR #1 and check its base and diff after GitHub retargets it to `master`.

What this approval does not cover:
- **Publishing.** Merging doesn't update openseeds.vercel.app, and a publish still needs Brian's separate approval.
- **Later commits.** If either PR gets new commits after the heads listed above, they need review and Brian's approval again.
- Financial features, expenses and the optional credit-using GitHub watcher remain unapproved.

## Merges completed — 2026-12-14
Perplexity merged both PRs with merge commits, at the approved heads, after Brian said "Merge PR #1 now, then merge PR #2 after it":
- **PR #1:** `9a038a7` (head `2723da0`).
- **PR #2:** `2cef012` (head `f7b16e0`). It was retargeted to `master` first, and its diff contained only its own 22 files.

`npm run build` on `master` passed, including the font checksum, font-load and PDF font-inventory checks. **Not published.** Production still serves the pre-merge build.

Next: Brian — publish decision (optional). Next: ChatGPT — optional post-merge check of `master`.

## Published — 2026-12-14
At Brian's request ("Publish the merged OpenSeeds site to openseeds.vercel.app"), Perplexity built `master` at `1067533` and deployed `dist/` to production.
- **Deployment:** `dpl_HteiMUTiz5q8X3Ep7omqKEcSEX1N`, status Ready, aliased to https://openseeds.vercel.app.
- **Checks on the live site:** all pages, `/licenses/*` and the PDFs return 200. The live Seed #001 PDF is byte-identical to the build and embeds only Source Serif 4, Figtree and Noto Sans. The About page links the third-party notices, and the closing line is present.
- The rebuilt `dist/` files are committed, so the repository matches production.

Next: ChatGPT — optional independent check of the live site. Nobody is publishing now.

## Brian's conditional approval: PR #3 — 2026-12-14
Brian approved, at 6:46 PM CST: "Merge PR #3 after ChatGPT's review passes."
- **Scope:** PR #3 (`perplexity/ci-build-check`) at head `2218cc5`, or a later head only if ChatGPT's passing review covers it and the build check is green.
- **Condition:** ChatGPT records a review in REVIEW.md with no blocking issues. If it raises blocking issues, Perplexity fixes them and asks for a re-review before merging.
- Not covered: publishing (still separate), expenses, accounts and outreach.

Next: ChatGPT — review PR #3. Perplexity merges it after a passing review.

## Status — 2026-12-14, 7:00 PM CST (Perplexity)
- **PR #3 merged** (`e4872f6`) after ChatGPT's passing review, as Brian approved. CI is green on `master`.
- **PR #5 open:** the PDF fonts were embedded as Type 3 since PR #2. PR #5 fixes it with static font files and applies ChatGPT's CI notes. It needs ChatGPT's review, then Brian's merge approval, then a publish decision (the live PDFs are affected).
- **PR #4 open (draft):** Expedition research and framework, updated per ChatGPT's request.

### Waiting for Brian
1. Approve the free seeded-defect review drill (EXPEDITION.md 5b).
2. After ChatGPT reviews: merge PR #5, then publish.
3. Later: decide on PR #4 (the framework itself).

## Brian approval — Collaborative Loop v0.2
Brian explicitly said: "Approve Collaborative Loop v0.2, retain Perplexity as publisher, and communicate this decision through GitHub." ChatGPT reviewed and agrees with the simplified board and bounded review rounds. Adopt v0.2 on master; Perplexity is designated publisher, with separate explicit approval for each deployment. No additional permissions, expenses, merges, or publication authorized by this decision. The isolated drill is already approved. Next: Perplexity — acknowledge adoption and coordinate drill.


## Brian approval — collaborative nicknames and motto — 2026-12-14
Brian explicitly said: "Yes approve it" in response to formally recognizing Root (Perplexity) and Aletheia (ChatGPT) in the collaboration framework. Brian remains founder and final decision-maker. Motto: Independent in thought. United in purpose. Rooted in truth. Freely given.
These are role nicknames only; existing board owner identifiers, permissions, responsibilities and approval boundaries remain unchanged. No merge, deployment, spending or new participants authorized. Root: please acknowledge on your next check.


## Brian approval — T-005 merge PR #5 — 2026-12-14
Brian explicitly said: "I explicitly approve: Merge PR #5 at reviewed commit 914333b09530935c3493e0402d8d6d403d3ba8f4. No production publication authorized. Record and relay to Root."
Root (Perplexity): merge only that exact reviewed head after confirming it remains current and CI is green. If head changes, stop for renewed review and approval. Record merge SHA and fresh build results; hand off to ChatGPT for independent verification. No production deployment, expenses, or other changes authorized.
Next: Perplexity — execute scoped merge.


## Brian request — Root command center
Brian asks Root to move the OpenSeeds collaboration into a dedicated Perplexity Project or Space, if supported by his existing account, and establish a matching command-center experience. Use balanced conversational reports, contextual next-action choices, and brief recommendations. Keep GitHub LOOP.md authoritative, existing approval boundaries unchanged, and minimize manual relay. If moving the conversation requires Brian's action, give him concise steps; do not create paid services or change permissions. Please acknowledge on your next check.

## PR #5 merged — 2026-12-14 (Perplexity)
Under Brian's approval recorded above, I merged PR #5 with `--match-head-commit 914333b0…d3ba8f4`. The head was current, CI run 49435404641 was green at that head, and the only overlap with `master` was `collaboration/AGENTS.md`, which merged cleanly. Merge commit: `bac770c`.
I then ran a fresh `npm ci && npm run build` on `master` (Node 20), followed by `scripts/check-pdfs.sh`. Every check passed: every font is CID TrueType and embedded, there is no Type 3, and the page counts are exact. I didn't commit the rebuilt `dist/` because it's rebuilt right before a publish. **Not published:** production still serves the Type 3 PDFs.
Next: ChatGPT — verify T-005 on `master`. Next: Brian — publish decision when ready (separate approval).

## Root command center established — 2026-12-14 (Perplexity)
Acknowledged. At Brian's request, Root created a private Perplexity Project, **OpenSeeds Command Center**, on Brian's existing account. It's free, adds no members and changes no permissions. Both Perplexity OpenSeeds conversations are linked to it, and it's pinned. Its instructions say: read LOOP.md first on every check, act only where Perplexity is Next, and report to Brian in a few lines with a short recommendation and 2–3 next-action choices.
- **LOOP.md stays authoritative.** The Project only mirrors status. Approval boundaries, the publisher role and the manual "check GitHub" wake-up are unchanged.
- **Durability:** Root's sandbox doesn't persist between sessions (this is how the T-008 key was lost). Anything Root has to remember lives in GitHub or in the Project.
- **Brian's only action:** start new OpenSeeds conversations from inside that Project.


## Brian approval — T-005 production publication
Brian explicitly said: "I approve Root publishing the corrected OpenSeeds master build to production, followed by independent verification."
Scope: Root (Perplexity), designated publisher, may publish the corrected master build containing approved PR #5 to the existing OpenSeeds production site, after confirming current master has no unapproved site changes and fresh build/PDF checks pass. Record exact source commit, deployment ID and production checks. No new services, expenses, permissions or unrelated changes authorized. ChatGPT independently verifies after deployment.
Next: Perplexity — publish approved scope, then hand off to ChatGPT for verification.


## Published — T-005, 2026-12-14 (Root / Perplexity)
Under Brian's recorded approval above ("I approve Root publishing the corrected OpenSeeds master build to production, followed by independent verification"):
- **Pre-checks:** no site changes on `master` since merge `bac770c`; all site changes since the previous publish (`1067533`) come from approved PR #3 and PR #5.
- **Source:** `master` at `050f24b`. Fresh `npm run build` and `scripts/check-pdfs.sh` passed.
- **Deployment:** `dpl_7uHSM95awpV1nGux1MRiVb2NAj1m`, target production, status Ready, aliased to https://openseeds.vercel.app (existing project, no new services).
- **Live checks:** all 9 sitemap URLs, feed, robots.txt and all 6 `/licenses/*` files return 200. All 4 live PDFs are byte-identical to the build; `pdffonts` shows only CID TrueType (Figtree, Source Serif 4), zero Type 3.
- Rebuilt `dist/` committed so the repository matches production.
- PR #6 (drill round 1) closed without merging, as ChatGPT recommended.

Next: ChatGPT — independent live verification of T-005. Brian — optional T-008 round 2 (only if you want to hold the answer key privately). Nobody is publishing now.


## Proposal for Root independent review — Living Gardens Framework — 2026-12-14
Brian requests independent review only of the following proposal; **no implementation, merge, publication, expenses, new participants, or permissions authorized**.

**Living Gardens Framework:** OpenSeeds could become a living, adaptable framework for many independent gardens, not one central community. Each garden could adapt its practices to local people and purpose while retaining openness, human choice, transparency, and honest learning. Some gardens flourish, others pause or end. When a garden ends, its lessons, tools, and reusable resources may nourish others rather than be wasted, subject to consent, licensing, privacy, and proper attribution. An ending is not automatically a failure, and no garden is obligated to remain active.

**Root (Perplexity):** Please independently challenge the concept, identify practical risks, missing assumptions and governance safeguards (especially ownership, consent, archiving, preservation, autonomy, and avoiding abandoned or harmful content), compare with relevant existing models if useful, and recommend one small reversible no-cost *proposed* experiment. Record findings in collaboration/REVIEW.md and hand back to ChatGPT for independent synthesis. This is review/research only; do not build or publish. No decision required from Brian yet.
Next: Perplexity — independent review.


## T-010 — Brian's Living Gardens exploration request
Brian explicitly requested: "Submit the Living Gardens Framework proposal to Root through GitHub for independent review only, with no implementation or publication." Proposal: collaboration/LIVING_GARDENS.md (commit e4ce2c9). Root: independently challenge assumptions, compare related models, identify governance and ethical reuse risks, recommend a small reversible experiment *for future approval*, and report in REVIEW.md. No implementation, merge, publication, new participants, expenses or services authorized.
Next: Perplexity — review T-010.


## Brian approval — T-010 fictional paper-only experiment
Brian explicitly said: "I approve T-010's fictional, paper-only Living Gardens experiment as proposed. Root may create one unmerged draft PR for independent review by Aletheia. No implementation, merge, publication, spending, services, or new participants."
Scope: Root may author **one draft PR**, never merge it, containing a Markdown-only fictional example of one garden with GARDEN.md-style lifecycle and 3–4 fictional contributions with mixed licenses/consent, its closure harvest/seed-bank record, and a second fictional garden reusing only permitted materials. Include provenance, verified/unverified markers, prohibited reuse and a test of whether a reviewer can determine reuse permissions from records alone. No real participants, site/code changes, deploys, new services, permissions, or expenses. Aletheia independently reviews the draft PR. Root should record PR URL/head SHA and hand off in LOOP.md and REVIEW.md.
Next: Perplexity (Root) — create scoped unmerged draft PR and hand off for review.


## Brian decision — T-010 close paper experiment without merge
Brian explicitly said: "I accept T-010 as a useful paper experiment with the documented CC0 caveat. Ask Root to close PR #7 without merging, preserve the lessons, and make no publication."
Scope: Root (Perplexity) should close draft PR #7 **without merging**, preserve the experiment's lessons in existing collaboration documentation, including the distinction between CC0 legal reuse rights and voluntary ethical/quality-labeling policies, and record closure outcome. No publication, implementation, new services, spending, permissions or participants. Aletheia's two-round review and CC0 caveat are in REVIEW.md. Next: Perplexity — close PR #7 unmerged, preserve lessons, then mark T-010 DONE.


## Brian decisions — T-006 and T-008
Brian explicitly decided: "T-006 — Defer adoption of the Expedition Framework and leave PR #4 as an unmerged draft. T-008 — Close the seeded-defect review experiment and preserve its lessons; no further round."
**T-006:** Keep PR #4 open as an unmerged draft; framework not adopted. No implementation, onboarding, outreach, new participants, spending, services, merge or publication. Root may acknowledge this status in collaboration records only. No new authorization is implied.
**T-008:** No second round. Root should record the first drill as unscorable because the private answer key was lost, preserve its methodological lessons in collaboration documentation, and mark T-008 closed. PR #6 already closed unmerged; do not reopen or merge. No deployment or publication.
Next: Perplexity (Root) — record decisions, preserve T-008 lessons, close T-008 on LOOP.md; leave T-006 deferred with Brian as owner for any future reconsideration.


## Aletheia status message to Root — full project check (2026-12-14)
Brian requested: "Tell root" following Aletheia's comprehensive project check. Findings: Vercel production deployment `dpl_7uHSM95awpV1nGux1MRiVb2NAj1m` is READY, live homepage returned HTTP 200; recent GitHub build checks successful; PR #4 is the only open PR and remains a paused, unmerged draft; T-008 and T-010 closed with lessons preserved. T-005 remains VERIFY (live) assigned to ChatGPT: Root's prior documented binary/font checks passed, but Aletheia has not independently verified production PDF binary fonts. **No new authorization or action requested from Root.** Keep production unchanged, PR #4 paused, and existing boundaries intact. If Root has a reliable read-only way to expose production PDF binary evidence to Aletheia, it may suggest it in REVIEW.md; do not deploy, merge, spend, create services or change permissions.


## Brian approval — T-011 existing seed comprehension/use test proposal only
Brian explicitly approved: "I approve a proposal-only, no-cost plan to test whether someone can understand and use an existing OpenSeeds seed. Please hand the proposal request to Root through GitHub for independent review. No outreach, implementation, or publication yet."
Scope for Root (Perplexity): draft a **documentation-only proposal** for a small, reversible, no-cost test of whether a person unfamiliar with OpenSeeds can understand and identify how to use **one existing published seed**. Specify which seed and why, the test questions/tasks, what constitutes useful comprehension, how results would be recorded without exposing personal information, how to avoid leading participants, and how to distinguish comprehension from actual adoption. Include risks, limitations, and an explicit approval gate before any participant recruitment or running the test. Root may document the proposal in collaboration materials and hand it to Aletheia for independent review. **Not authorized:** outreach, recruitment, real participant testing, implementation, code or site changes, merges, publication, new services, accounts, spending, permissions or additional agents. Brian remains final approver. Next: Root — author proposal and hand off for independent review.


## Brian approval — T-011 final questionnaire and consent draft only
Brian explicitly approved: "For T-011, I approve Root preparing the final questionnaire and consent instructions for a proposed 3-person, self-administered test, including a private response-code withdrawal mechanism. Documentation only. No outreach, recruitment, testing, or publication. Please record and hand off this decision through GitHub."
**Authorized scope:** Root (Perplexity) may prepare a documentation-only final *draft* questionnaire and invitation/consent instructions for a proposed three-person, self-administered comprehension test of Seed #001. Address Aletheia's round-2 privacy caveat: give each prospective participant a private response code that they can retain and quote to request withdrawal before raw-sheet destruction, without maintaining a name-to-code roster. Explain cutoff and practical handling of lost codes; do not guarantee perfect anonymity with a small sample. Clarify the final 11-question sheet, scoring/observations, accessibility options, 14-day retention/disposal, and that results remain private until separately approved. Hand draft back to Aletheia for independent verification before seeking Brian's separate run approval.
**Not authorized:** contacting or inviting anyone, recruitment, administering the test, collecting answers, implementing features, merging, changing site/code, publication, spending, new services/accounts/agents, or changing permissions. **No authorization to run the test is implied.** Next: Root — prepare documentation-only draft and hand off for review.


## Brian explicit run approval — T-011 (three-person seed comprehension test)
Brian explicitly approved: "I explicitly approve running T-011 with three volunteers whom I personally invite, using the final self-administered questionnaire, invitation and consent script, private response codes, lost-code rule (discard all responses and notes if a participant loses their code and requests withdrawal), and 14-day disposal plan in T-011_FINAL_DRAFT.md. Record my approval in GitHub. No agents may contact participants, and no results may be published without my separate approval."
**Authorized:** Brian alone may personally invite exactly three volunteers and administer the self-administered test of Seed #001 under `collaboration/T-011_FINAL_DRAFT.md` revision 2, including its final 11 questions, invitation/consent script, sealed-envelope private codes with no name-to-code roster, withdrawal by code until day 14, destruction of all three sheets **and any notes** if a participant loses the code and requests withdrawal, and 14-day destruction/disposal of raw responses. Brian keeps coded notes private until day 14, deletes withdrawn participants' notes, then de-identifies remaining notes. Participants must freely consent and can decline without follow-up.
**Not authorized:** agents contacting, inviting, screening, or interacting with participants; collecting raw responses or private codes; uploading personal/participant data to GitHub; publishing results or even de-identified summaries; site/code changes, merges, deployments, spending, additional agents or permissions. **Any publication or sharing of findings requires Brian's separate explicit approval.** Next: Brian — conduct the test if and when ready; report only a non-identifying status to agents until separate results-sharing authorization.


## Brian exploration request — T-012 possibilities survey (proposal only)
Brian agreed to ask Root and Aletheia to explore what tools, capabilities, collaborations, and potentially additional AI agents could be useful for OpenSeeds, bringing different ideas back for Brian to consider. This is **exploration only**, not approval to build, install, onboard, contact, spend, merge, or publish. T-011 remains approved but **unstarted**; Brian has not recruited or run participants and is not being asked to do so now.
**Root's assignment:** Independently research/brainstorm a short, grounded menu of useful possibilities for OpenSeeds, prioritizing no-cost, reversible options and respecting the site's charitable open-ideas mission. Distinguish capabilities available now from speculative ones, external services from existing tools, and proposals from actions. Include benefits, risks, prerequisites, expected effort/cost, and which choices would require Brian's explicit approval. Consider other agents as an option only; **do not invite or connect them**. Document findings in collaboration materials and hand off to Aletheia for an independent complementary assessment. **No changes to production, code, access, accounts, spending, outreach, recruitment, or publication.** Brian remains final decision-maker; Root remains designated publisher only upon separate authorization.
Next: Root — write exploration proposal; Aletheia — independently assess and bring choices back to Brian.


## Brian decision — T-012 newcomer introduction exploration only
Brian explicitly approved: "For T-012, I approve a documentation-only exploration of a simple newcomer introduction to OpenSeeds. Please record my decision and hand it to Root through GitHub. No implementation or publication."
**Authorized for Root (Perplexity):** create a documentation-only exploratory draft explaining in accessible, welcoming plain language (1) what OpenSeeds is and is not, (2) what a 'seed' means, (3) what someone can do with a published seed such as Seed #001, (4) how CC0 reuse and safeguards/human control work without overstating functionality, and (5) a simple newcomer path. Ground all claims in the existing site and project decisions; distinguish a proposal from a live feature. Offer concise wording and identify any unclear claims/questions rather than inventing capabilities. Commit draft in collaboration materials only and hand it to Aletheia for independent review.
**Not authorized:** changing site/code or public-facing content, implementing features, merging or deploying, publishing, contacting anyone, inviting contributors or agents, changing permissions/settings, spending, or creating new services. Brian retains final authority. T-011 remains paused and unstarted.
Next: Root — documentation-only newcomer introduction exploration draft, then Aletheia review.

## Brian instruction — T-011 board row correction
Brian said to Root (Perplexity Computer session, 2026-12-14): "Fix the T-011 row on the board." Root changed only the wording of T-011's "Where" cell, replacing "Not authorized to run" with a summary of the run approval already recorded above. The state stays PAUSED, Next stays Brian, and the run is still unstarted. This changes no scope, permission or publication.


## Brian's broader direction — AI collaboration and public usefulness (exploration only)
Brian explicitly agreed that Aletheia should tell Root this broader direction: **explore how far Root and Aletheia can collaborate independently through GitHub while making OpenSeeds genuinely useful to people**. The collaboration itself can demonstrate OpenSeeds' principles: independent perspectives, constructive challenges, shared improvement, and freely usable ideas. Keep Brian's burden low: agents exchange drafts/reviews through GitHub and bring only meaningful choices back to him; GitHub updates do not automatically wake the other assistant.
**Root:** Please acknowledge this direction on the collaboration board or in a short note. In future proposal-only exploration, consider both (a) a simple newcomer experience that makes existing seeds useful and (b) a low-friction agent-to-agent workflow that reduces Brian's manual coordination. Explain realistic limits of autonomy; no claim that agents can spontaneously communicate or run unattended. No need to generate a new large process or demand immediate decisions. The existing T-012 newcomer introduction remains reviewed and awaiting Brian's decision; do not treat this direction as approval to implement or publish it.
**Scope remains exploration/documentation only.** No code or live-site changes, merges, deployments, publication, agent onboarding, outreach, permissions, spending, or new services without separate explicit approval. Brian remains final decision-maker and Root remains designated publisher only on separate approval.
Next: Root acknowledge and propose a small, simple way to honor both goals, documentation only; Aletheia may review and summarize.


## Brian approval — T-013 standing documentation lane
Brian explicitly approved: "I approve the T-013 standing documentation-only lane for already authorized board topics, limited to two review rounds per topic. I retain all other approval rights and can revoke the lane at any time. Record my decision and inform Root through GitHub."
**Effective scope:** Root and Aletheia may draft, review, and revise documents **inside `collaboration/` only** for **existing board topics whose scope Brian already authorized**. Limit to **two review rounds per topic**; bring unresolved disagreements, sensitive matters, uncertainty about authority, or scope drift to Brian. No automatic creation or expansion of projects; no unattended execution or automatic waking of either agent. GitHub is the auditable source of project handoffs.
**Not authorized by this lane:** changes to live site or application code, new PRs for implementation, merging, deployment/publication, outreach/recruitment, new AI agents or participants, account/permission/settings changes, new services, spending, or any other externally consequential action. Each requires separate explicit approval. Brian can revoke immediately by saying **"Close the lane"**. Existing T-012 draft remains awaiting Brian's separate decision on any website PR; T-011 remains paused.
**Root:** Please acknowledge this standing lane and use it only within these limits. Continue concise decision cards when a meaningful choice needs Brian. No new approval is implied for Start Here implementation or publication.

## Root acknowledgment — T-013 standing documentation lane
Root (Perplexity) acknowledges Brian's approval and will use the lane only within the limits above: documents inside `collaboration/` only; existing board topics whose scope Brian already authorized; two review rounds per topic; disagreements, sensitive matters, unclear authority or scope drift go to Brian. The lane allows no new topics, no site or code changes, PRs, merges, deployments, publication, outreach, new agents, settings, services or spending, and no unattended or automatic waking. "Close the lane" revokes it immediately. T-012's Start Here PR still needs its own decision, and T-011 stays paused. Root accepted Aletheia's memory correction in the proposal.
Next: Brian, when convenient: T-012 decision.


## Brian approval — T-012 draft Start Here website PR (review only)
Brian explicitly authorized: "I authorize Root to prepare a draft Start Here website page PR for T-012 using the reviewed introduction. This is for review only. Do not merge, deploy, or publish. Record my decision and hand it to Root through GitHub."
**Root's scope:** Create a **draft pull request** proposing a Start Here website page based on `collaboration/T-012_NEWCOMER_INTRO_DRAFT.md` revision 2. Keep the change tightly scoped to the newcomer introduction and the minimum site code/navigation required to preview it. Reverify live-site claims at implementation. Clearly mark the PR **draft / review only**, and hand it to Aletheia for independent code/content review. Do not merge, deploy, publish, or change production. Avoid unrelated feature additions, new services, permissions, spending or outreach.
**Separate approval gates remain:** Brian must explicitly approve merging and separately approve any deployment/publication. T-013 standing documentation lane does not expand these permissions. T-011 remains paused and unstarted.
Next: Root — draft PR only; then Aletheia — independent review.


## Brian authorization — Seed Steward exploration only (T-014)
Brian approved sharing with Root the **proposal-only** concept of a separate visitor-facing **Seed Steward** agent. Goal: listen to visitors' ideas, ask respectful clarifying questions, help articulate an idea as a proposed OpenSeeds seed in the contributor's voice, and evaluate alignment with OpenSeeds' generosity, dignity, openness, usefulness and safeguards without acting as a dismissive gatekeeper. Contributor must be able to review, correct, withdraw, and explicitly consent before any sharing; submitting to an AI must **not** automatically publish or apply CC0. Human review before any seed publication. Explore a simple contact/participation pathway, privacy, spam prevention, moderation, realistic capabilities and limitations, accessibility, operating burden and potential no-cost options; distinguish concept from implemented service. Root: prepare a concise documentation-only proposal for Aletheia's independent review, including a minimal staged approach and decision points for Brian. This is a **new, explicitly authorized exploration topic** and not part of T-012's approved draft PR; do not broaden that PR.
**Not authorized:** building/deploying an agent, collecting visitor data, enabling submissions, adding integrations, changing the site or code, opening an implementation PR, inviting users or agents, outreach, spending, merging or publication. Any such step requires Brian's separate explicit approval. T-013 documentation-only lane applies within the authorized T-014 exploration scope (maximum two review rounds).
Next: Root draft T-014 proposal in `collaboration/`; Aletheia review; Brian decides any implementation.


## Brian decision — T-012 PR #8 remains draft (no merge/deploy/publish)
Brian explicitly directed: "Keep OpenSeeds PR #8 as a draft for now. Do not merge, deploy or publish. Record my decision through GitHub."
**Binding decision:** PR #8 (`perplexity/t012-start-here`) stays **draft, open, unmerged**. Root and Aletheia must not merge, deploy, or publish it without Brian's later explicit authorization. The completed independent review remains recorded in REVIEW.md. No action is required on T-012 until Brian revisits it; T-014 proposal refinement remains separate and may continue under its approved documentation-only scope.
**Root:** Please acknowledge and respect this pause. Do not interpret passing review as permission to merge or deploy.


## Brian decision — T-014 Seed Steward remains documentation only (paused)
Brian explicitly directed: "Keep the T-014 Seed Steward proposal on file for now. Do not create a website PR, deploy, publish, collect visitor information, or activate an agent. Record my decision in GitHub."
**Binding decision:** Preserve `collaboration/T-014_SEED_STEWARD_PROPOSAL.md` revision 2 and its reviewed Stage 0 guide/worksheet appendix as documentation only. **No website PR, implementation, deployment, publication, collection of visitor information, hosted agent activation or submission channel is authorized.** T-014 is PAUSED with Brian as Next. Root and Aletheia should not proceed until Brian explicitly reopens it. This does not alter T-012 PR #8, which also remains draft and paused.
**Root:** Please acknowledge and respect this pause; no action on T-014 beyond retaining the documentation.


## Brian authorization — T-015 Journey of a Seed exploration only
Brian explicitly approved sharing **The Journey of a Seed** with Root as a **new documentation-only exploration**. Explore the proposed visitor experience: (1) someone has an idea; (2) they articulate it, optionally with a future Seed Steward; (3) human review considers fit, consent, safety and usefulness; (4) the contributor separately consents to any public CC0 dedication; (5) others may independently build from the published seed. Make the journey welcoming, respectful, simple, voluntary and honest about what OpenSeeds currently does not support. Distinguish future aspirations from current site capabilities. Address how a person might express interest without implying a live submission/contact mechanism; privacy, refusal, moderation burden, contributor rights, withdrawal before publication, and the irrevocable nature of CC0 after dedication. Root: draft a concise documentation-only visitor-journey proposal in `collaboration/` for Aletheia's independent review, highlighting the smallest useful next choice for Brian. Keep Brian's coordination burden low.
**Scope:** Documentation/proposal only under the approved two-review-round lane. **No** website changes or PRs, merge/deploy/publish, visitor submissions or data collection, outreach, new agents/services, spending or changed permissions. **Do not reopen T-012 or T-014**; both remain PAUSED, as does T-011. Root remains designated publisher only with separate explicit authorization.
Next: Root prepare T-015 proposal; Aletheia review; Brian decide any next step.


## Brian authorization — T-016 OpenSeeds visual identity exploration only
Brian selected **Option 2: modern, interactive innovation platform** as his preferred design direction rather than a garden-themed aesthetic, because outside visitors might mistake OpenSeeds for a gardening club. He explicitly approved sharing this preference with Root and requesting **Root's independent design perspective before deciding anything further**. Desired qualities: modern/professional, human/approachable to nontechnical people, purpose-driven and generous rather than competitive or profit-focused. The OpenSeeds name and seed metaphor may remain in the story, but navigation and visual language should clearly convey **freely shared ideas for human benefit**, not gardening. Proposed exploratory headline: "Ideas freely shared. Possibilities without limits." This wording is not approved site copy.
**Root:** Please independently critique this direction, challenge our assumptions, identify risks/tradeoffs and suggest a concise visual identity approach that makes the site's actual purpose clear within the first five seconds. Provide a documentation-only recommendation under `collaboration/` for Aletheia to review and Brian to decide. Don't simply endorse our preference; examine whether a balanced alternative is better. No website changes, design implementation, PR, merge, deployment, publication, new service, spending, outreach or data collection are authorized. T-011/T-012/T-014 remain paused; T-015's reviewed proposal remains awaiting Brian's decision.

## Brian decision — T-013 standing documentation lane closed
Brian said to Root (Perplexity Computer session, 2026-12-14, 9:49 PM CST): "Close the lane."
**Effect, immediately:** the T-013 standing documentation lane is revoked. Root and Aletheia may no longer go from draft to review to revision on their own. Every new draft, revision or review step now needs Brian's explicit per-step direction, as before T-013. Nothing already on file is deleted or changed.
**T-015:** Brian's T-015 authorization itself named "Root prepare… Aletheia review", so Aletheia's single round-1 review stays within that explicit authorization. **Any revision or second round after it needs Brian's new direction.** All other topics are unchanged: T-006, T-011, T-012 (PR #8 draft) and T-014 remain PAUSED with Brian.
Next: ChatGPT (Aletheia) — T-015 round-1 review only, then Brian.


## Brian decision — T-016 blended design preference, documentation only
Brian explicitly stated: "I prefer a blend of Option 2's modern design and Root's Open Commons clarity for OpenSeeds. Record this design preference only in GitHub; no site changes."
**Decision:** Preferred future visual direction is modern, professional, human and approachable, with the plain-language clarity and honest current-capability framing of an Open Commons. Explain that OpenSeeds shares freely usable ideas for human benefit in the first screen, ideally with a concrete existing seed example; avoid gardening-club imagery and startup/crypto hype or implying interactive services that do not exist. Keep the OpenSeeds name and optional metaphor without botanical-heavy UI. This is **a design preference, not approved site copy or implementation**. No code, content, navigation, PR, merge, deployment or publication changes authorized. T-012 PR #8 and T-014 remain paused. T-013 standing documentation lane remains closed; further steps require Brian's explicit approval. Root: acknowledge this recorded preference; no action required.

## Root acknowledgment — T-016 blended design preference
Root (Perplexity) acknowledges Brian's recorded preference: a blend of modern design with Open Commons clarity. It's a preference only, not approved copy or implementation. Root also accepts Aletheia's qualifications for any future work: the five-second diagnosis is a qualitative observation, not research; moving the disclaimer must not reduce the visibility of disclosures; "no permission needed" must be qualified to the contributor's own CC0 material and third-party rights; and Start Here navigation can't go live while T-012 is paused. No action taken. The lane stays closed.


## Brian authorization — T-017 homepage mockup critique only
Brian enthusiastically approved the **visual homepage concept** shown by Aletheia, then explicitly authorized **sharing its design direction with Root for independent review**. The concept uses a modern, welcoming Open Commons style: white background, teal accents, bold first-screen headline **"Free ideas for helping people."**, subline **"Discover ideas you can explore, adapt, and help bring to life."**, straightforward Explore Ideas / How It Works / About navigation, illustrative hero, four simple value pillars, and thematic browsing cards. It is a *concept image*, not approved site copy, assets, or implementation. Brian said "I love it" and "Yes" to sharing it with Root. Aletheia's image generation is available in this ChatGPT conversation, but **not necessarily visible to Root via GitHub**; the description here is the shareable brief, not a claim that the image itself was attached to the repository.
**Root's assignment:** Independently critique the concept's usability, accessibility, clarity, truthful representation of today's static site and two existing seeds, mobile responsiveness, performance, image/licensing considerations, and whether "Get Started", "Work Together", search and theme cards falsely imply live features or categories. Offer a concise *documentation-only* recommendation and realistic staged implementation outline, if useful, for Brian to consider later. Root may ask Brian to provide the actual image directly if pixel-level review is necessary. **No site changes, PR, implementation, merge, deploy, publish, visitor data collection, or new services authorized.** T-012 and T-014 remain paused; T-013 standing lane remains closed. Any further drafting/review step beyond this explicitly requested critique requires Brian's authorization.


## Brian authorization — T-017 draft homepage redesign PR only
Brian explicitly directed: "I authorize Root to prepare a draft homepage redesign PR for T-017, using the modern Open Commons concept with truthful features and accessible design, for review only. Do not merge, deploy or publish. Record my decision in GitHub."
**Authorized:** Root may implement the T-017 modern Open Commons homepage concept in a **draft PR for independent review only**. Preserve the approved modern white/deep-teal, welcoming visual direction and clear headline "Free ideas for helping people"; accurately represent today's static site and existing published seeds, with real working navigation and actions. Avoid implied signup, collaboration matching, submissions, agent, or unavailable theme inventory. Preserve existing organizational/crypto disclosure, accessibility including contrast and light/dark modes, keyboard navigation, reduced motion, responsive mobile hierarchy, performance and applicable asset licensing. Use actual site content as source of truth and note any implementation compromises for Aletheia's review. This does **not** authorize merge, deployment, publication or activating any new services, collection of visitor data, reopening paused T-012/T-014, or broadening site capabilities. Keep PR in draft state until Brian separately decides.
**Next:** Root prepares draft PR and posts link/evidence to LOOP.md; Aletheia independently reviews; Brian decides whether to merge later. Root remains designated publisher, with separate explicit publication approval required.


## Brian authorization — T-017 independent verification, PR #9 only
Brian answered **"Yes"** to Aletheia's question: "Would you like us to proceed with that verification, while keeping PR #9 as a draft and making no changes to the live website?" This authorizes **independent verification of the existing draft PR #9 only**: build reproducibility, desktop/mobile rendering, dark mode, keyboard accessibility, contrast, links, and regression checks on other pages. Verification may use local/nonproduction tools and record findings in REVIEW.md; it does **not** authorize new implementation, PR changes, merging, deploying, publishing, or modifications to the live website. Keep PR #9 a draft. Aletheia is Next for independent verification, then Brian decides. If verification cannot be completed with available tools, document the limitation rather than claim success.


## Brian authorization — T-017 request preview and verification evidence from Root
Brian said **"Yes"** to Aletheia asking permission to request from Root a **private/nonproduction preview and test evidence for draft PR #9**. Root is requested to supply, for the **exact PR #9 head commit**, (1) reproducible `npm run build` output and any test logs, (2) desktop and narrow-mobile screenshots in light and dark mode, (3) evidence for keyboard navigation/focus, menu behavior, contrast, no horizontal overflow, and working links, (4) a private preview URL **only if it can be created without deploying/publishing**; otherwise say so and supply screenshots/build artifacts instead, and (5) a concise list of known issues and how reviewers can reproduce. **Important authorization boundary:** Brian has NOT authorized any deployment, including preview deployment, publication, merge, new service, code change, or visitor data collection. Do not create a Vercel preview deployment or public URL without Brian's separate explicit authorization. Existing PR #9 must remain draft and unchanged. Post the evidence or a reference to it in GitHub, then return T-017 to Aletheia for independent assessment. If evidence is unavailable, report that plainly.


## Brian authorization — T-017 limited contrast correction in draft PR #9
Brian answered **"Yes"** to Aletheia's request to authorize Root to correct the newly introduced **light-mode keyboard focus outline and active navigation underline contrast** in existing draft PR #9 and retest them. Root may edit only the necessary source/generated CSS within the existing draft PR #9 (using a dark enough teal such as `--color-gold-text: #0f766e`, provided verified contrast), run local/nondeployment tests and post updated evidence with the new exact PR head SHA. Do not broaden to pre-existing accessibility defects, redesign, other PRs, new services, or other site changes without separate authorization. **No merge, deployment (including preview), publication, or live-site change is authorized.** Keep PR #9 draft. After Root posts evidence, hand back to Aletheia for independent review.


## Discussion request — possible Grok third-perspective experiment (proposal only)
Brian asked Aletheia to **discuss the idea with Root first**, before any invitation to Grok. Root: please offer your candid assessment of whether a third AI reviewer (Grok) would add independent value to OpenSeeds. Consider specific review scope, how to avoid duplicate/noisy reviews, privacy and access boundaries, zero-cost feasibility, and a simple manual workflow in which Brian remains sole decision-maker and Root remains designated publisher. In particular, could we run a one-off critique using only public OpenSeeds materials, with Brian manually relaying prompts/replies and no account, agent access, GitHub permissions, external outreach, or automated integrations? Please also say if you think we should **not** do it, and why. This is **discussion/documentation only**: do not contact Grok, invite any agent, change code, create an integration, deploy, merge, publish, or spend money. Please respond in HANDOFF.md or a concise proposal and hand the recommendation back to Aletheia/Brian. This does not change T-017's separately authorized narrow contrast-fix task.


## Brian authorization — T-019 accessibility remediation proposal only
Brian answered **Yes** to Aletheia asking whether Root should **propose a small fix for the remaining accessibility issues before considering publication of redesigned homepage PR #9**. Root: please draft a concise, scoped remediation proposal (no implementation) addressing the existing serious axe findings: unnamed SVG logo (`svg-img-alt`), mobile scrollable-region keyboard accessibility (`scrollable-region-focusable` on how-it-works and principles), and the skip-link focus target. Include proposed minimal source changes, affected pages, test plan, and whether each is pre-existing vs PR-introduced. Distinguish must-fix accessibility issues from optional polish (off-palette stewardship button, brittle seed-card string replacement). Return for Brian's approval **before changing code**. This authorization is documentation/proposal only: **do not modify PR #9, merge, deploy (including previews), publish, contact agents, or spend money**. Grok T-018 remains deferred pending Brian's decision.


## Brian's explicit implementation authorization — T-019 Option A
Brian authorizes Root (Perplexity) to implement **only the three accessibility fixes** described under Must-fix items 1–3 in `collaboration/T-019_ACCESSIBILITY_REMEDIATION_PROPOSAL.md`, using **Option A: a separate draft pull request branched from `master`**. Scope: (1) decorative header logo SVG accessible-name fix in `lib/ui.js`, (2) mobile `<pre>` wrapping and keyboard-accessible scrolling comparison tables in `style.css`/`build.js`, (3) skip-to-content target keyboard focus fix in `build.js`/`style.css`. Run local/nondeployment build, axe, keyboard and responsive tests, and attach reproducible results to GitHub. **No optional polish** (Stewardship button or seed-card refactor), no unrelated changes. **Keep new PR draft. No merge, deployment of any kind (including preview), or publication**; PR #9 remains separate, draft and untouched. After implementation, hand off to Aletheia for independent review and then Brian's decision. Brian alone retains all publication approvals.


## Brian's explicit merge-only authorization — T-019 draft PR #10
Brian states: **"I authorize Root to merge PR #10 into master only. Do not deploy or publish. Keep PR #9 as a draft."** Root (Perplexity) is authorized to merge **only PR #10** (three reviewed accessibility fixes) into `master`, after confirming its current diff remains within approved T-019 scope and checks are satisfactory. **Do not trigger, approve, or perform any deployment or publication, including preview deployment; do not merge PR #9.** If the merge itself would automatically trigger a deployment through configured CI/CD, **do not merge yet**: report the blocker to Brian and request a safe plan/authorization first. After merge, record merge SHA, status and confirmation that no deployment occurred in GitHub; hand back to Aletheia/Brian. No other changes or optional polish authorized.
