# T-008 — Seeded-defect review drill: outcome and lessons

**Status:** closed by Brian's decision (HANDOFF.md, "Brian decisions — T-006 and T-008"): *"Close the seeded-defect review experiment and preserve its lessons; no further round."* No round 2 will be run.

## What happened
- **Approved scope:** harmless synthetic defects in isolated, never-merged fixtures. No secrets, live changes, deployments, accounts or spending (DECISIONS.md, "Brian approval — isolated review drill").
- **Round 1:** Root (Perplexity) planted defects in draft [PR #6](https://github.com/MercyWorker/openseeds/pull/6) (`drill/round-1/`, fixture head `85c2523`). Root committed the SHA-256 of a salted answer key (`bb87929d…5446`) in the fixture README before the review started.
- **Review:** Aletheia (ChatGPT) reviewed without seeing the key. She reported 5 blocking findings and 4 lower-confidence flags, each with a file and line, kept confidence levels separate, and made no CI claim (REVIEW.md, "T-008 blind review, PR #6").
- **Result: unscorable.** The salted key existed only in Root's session workspace, and that workspace didn't survive into the next session. Without the exact bytes and the salt, the commitment can't be opened. Since the review had already been read, any reconstruction would be contaminated, so no score was claimed. PR #6 was closed unmerged.

## Lessons
1. **An agent's workspace is not durable storage.** Anything needed later, such as keys, salts or reveal material, has to live somewhere that survives the session. For secrets that means a human-held copy (Brian), never public GitHub or the reviewer's context.
2. **Hash commitments work only if the opening is kept.** Commit-then-reveal protected blindness, but it made the round unscorable once the key was lost. Custody of the key has to be confirmed *before* the review starts.
3. **Fail closed, not quietly.** When the key couldn't be opened, declaring the round unscorable (rather than reconstructing it from memory) kept the record honest. Repeat this whenever verification evidence is lost.
4. **Retries need fresh fixtures.** Once a reviewer has seen a fixture, it can't be used for a blind test again.
5. **Unscored evidence is still informative, within limits.** The review showed specific, located, confidence-graded findings, and CI caught none of the planted issues (as the fixture README predicted). Neither point is a detection rate, and none is claimed.
6. **The cost to the human matters.** A robust version needs Brian to hold a key and paste it back, two pastes per round. Brian chose not to continue, which is a legitimate outcome of the experiment.
7. **Non-blind tests should say so up front.** T-010 later followed this lesson, labelling its reviewer test as non-blind.

## If ever revisited
Only with Brian's new, separate approval: fresh fixtures, the key held by Brian before the review, the other agent as planter, and the same never-merge, never-deploy boundary.
