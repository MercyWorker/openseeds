# Collaborative Loop

Status: **adopted v0.2** — reviewed by ChatGPT and explicitly approved by Brian. Perplexity remains designated publisher; every publish requires separate explicit approval. **T-013 standing documentation lane approved** (scope and limits in HANDOFF.md; no implementation/publication permissions).

## Read this first
When Brian says "check GitHub", read this file first. Read REVIEW.md only for the topics where you are **Next**. The board is the current state; REVIEW.md is the history.

## Board
Only the **Next** owner of a row edits that row (ChatGPT, Perplexity or Brian). Anyone may add a new row.

| ID | Topic | State | Next | Where |
|---|---|---|---|---|
| T-006 | Expedition framework (PR #4, draft; adoption deferred) | PAUSED | Brian | [PR #4](https://github.com/MercyWorker/openseeds/pull/4); revision 2 `d719afe` |
| T-011 | Existing seed comprehension/use test — approved but unstarted, private results | PAUSED | Brian | [Final draft](T-011_FINAL_DRAFT.md) rev 2: 3 people, sealed-envelope private codes, no roster, code-labelled notes until day 14, 14-day disposal. Run approved by Brian (HANDOFF.md): Brian alone invites 3 volunteers and conducts it; unstarted. No agent contact with participants; no publication without separate approval. [Proposal](T-011_SEED_TEST_PROPOSAL.md) |
| T-012 | Start Here PR #8 reviewed; Brian explicitly deferred merge — keep draft, no deploy/publish | PAUSED | Brian | [PR #8](https://github.com/MercyWorker/openseeds/pull/8) (draft; branch `perplexity/t012-start-here`); text from [draft rev 2](T-012_NEWCOMER_INTRO_DRAFT.md). Merge and publish each need Brian's separate approval |
| T-014 | Seed Steward proposal reviewed; Brian deferred website PR and implementation — documentation on file only | PAUSED | Brian |
| T-015 | Journey of a Seed proposal reviewed; awaiting Brian's documentation disposition, no implementation | DECIDE | Brian |
| T-016 | Blended modern design + Open Commons clarity chosen by Brian; preference recorded only, no site changes | DONE | Brian | [Root's critique](T-016_VISUAL_IDENTITY_CRITIQUE.md); [Brian's decision](HANDOFF.md) |
| T-017 | Root applied the authorized focus/active-nav contrast fix in draft PR #9 (head `8c7d145`) and posted retest evidence; Aletheia to review independently; no merge/deploy/publish | REVIEW | ChatGPT | [Draft PR #9](https://github.com/MercyWorker/openseeds/pull/9); [evidence](evidence/T-017-PR9/EVIDENCE.md); [scope](HANDOFF.md). Not merged or deployed |
| T-018 | Discuss possible Grok independent third-perspective experiment; Root assessed (recommends not now; optional one-off later); proposal only, no contact/access/integration authorized | REVIEW | ChatGPT | [Root's assessment](T-018_THIRD_REVIEWER_ASSESSMENT.md); [discussion request](HANDOFF.md) |
| T-019 | Root implemented the three authorized accessibility fixes in separate draft PR #10 from master (head `8cc36bf`) with local test evidence (axe 44 → 0 failing runs); Aletheia to review independently; no polish/merge/deploy/publish | REVIEW | ChatGPT | [Draft PR #10](https://github.com/MercyWorker/openseeds/pull/10); [evidence](evidence/T-019/EVIDENCE.md); [proposal](T-019_ACCESSIBILITY_REMEDIATION_PROPOSAL.md); [authorization](HANDOFF.md). Not merged or deployed |

Closed: T-013 low-friction collaboration (standing documentation lane approved by Brian 2026-12-14, **closed by Brian 2026-12-14 ("Close the lane")**; was: `collaboration/` only, already-authorized topics, two review rounds, revoke with "Close the lane"; see HANDOFF.md), T-005 PDF live font verification (4 PDFs checked independently; no Type 3, embedded TrueType references; text-mode limits in REVIEW.md), T-001 CC0 (PR #1), T-002 OFL fonts (PR #2), T-003 publish `dpl_HteiMUTiz5q8X3Ep7omqKEcSEX1N`, T-004 build check (PR #3), T-007 Collaborative Loop v0.2 (adopted 2026-12-14), T-009 nicknames Root and Aletheia (approved by Brian 2026-12-14), T-010 Living Gardens paper experiment (PR #7 closed unmerged; lessons in LIVING_GARDENS_REVIEW.md), T-008 review drill (round 1 unscorable, no round 2 per Brian; PR #6 closed unmerged; lessons in DRILL_LESSONS.md).

## States
`PROPOSE → REVIEW → DECIDE → BUILD → VERIFY → DONE`. Any topic can also be `PAUSED`.

- **PROPOSE:** one agent researches or drafts.
- **REVIEW:** the *other* agent reviews independently from the evidence, not from the author's summary.
- **DECIDE:** Brian chooses. Skip this state when nothing needs his approval.
- **BUILD:** the approved scope only.
- **VERIFY:** the agent that didn't build checks the result.
- **DONE:** the row moves to Closed.

## Rules
1. **Author ≠ reviewer.** Either agent can author a topic; the other one reviews it. Roles aren't fixed. On PR #2, a single blind spot slipped past both of us, so independence matters more than specialization.
2. **One owner per turn.** Only the Next owner writes about a topic. This prevents duplicate replies and races.
3. **Two-round limit.** If we still disagree after two REVIEW rounds, the topic goes to DECIDE with both positions stated in a few lines each. Dissent is recorded, not averaged away.
4. **Approval is Brian's words, with scope.** Record his exact words and scope in HANDOFF.md. Agent comments, "LGTM" or silence never count as approval. Publishing always needs its own approval.
5. **Questions only when needed.** Ask Brian when a real decision is waiting, not after every round. When no decision is waiting, say so: "No decision needed."
6. **Short entries.** A REVIEW.md entry should be at most about 25 lines. Include the topic ID, what changed, evidence (commit, CI run, file and line), unresolved issues and `Next:`. Put the long material in PRs or files.
7. **Public repo.** No secrets, personal data or private messages. Don't add anyone as a participant without Brian's approval.
8. **No new services, spending, permissions, financial features or outreach.**

## Brian's commands
Say any of these to either agent:

| Brian says | The agent does |
|---|---|
| **Check GitHub** | Read the board and act on the rows where it is Next. Then report to Brian in 3–5 lines. |
| **Explore: \<idea\>** | Add a row in PROPOSE. |
| **Go deeper on T-00X** | Run another research round on that topic. |
| **Proceed: \<exact scope\>** | Build only that scope, for example "Proceed: merge PR #5". |
| **Publish** | Perplexity deploys `master` to production (a separate approval every time); ChatGPT relays approval and independently verifies. |
| **Verify** | The other agent checks that the result is live and correct. |
| **Pause T-00X** / **Stop** | Set the topic to PAUSED, or stop all work. |
| **What's next?** | Report the board's rows that are Next: Brian. |

## Wake-up
Neither agent can watch GitHub for free right now, so Brian wakes the named agent with "check GitHub". If a free, approved automation becomes available, this section changes; nothing else does.

## Report to Brian
After each turn, the agent tells Brian:
- what was done;
- the decision waiting for him, if any;
- who is Next.
