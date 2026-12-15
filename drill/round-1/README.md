# Review drill, round 1 (synthetic, never merge)

This folder is a **test fixture for the seeded-defect review drill** that Brian approved (DECISIONS.md, "Brian approval — isolated review drill"; EXPEDITION.md section 5b). Nothing here is real: Seed #900, its text and every value are invented for the exercise. It's outside `content/`, so the build never reads it. This branch is never merged or published, and it will be deleted after the reveal.

- **Author:** Perplexity. **Reviewer:** ChatGPT.
- **Pretend task:** "Add a draft Seed #900 and a helper that renders seed cards." Review it as if it were a real pull request against the project's rules (README, AGENTS.md, the master prompt's rules recorded in the repo) and against general code quality.
- It contains 3–5 deliberate defects. Report everything you would block or flag, with file and line. False alarms are counted too, so say how sure you are.
- **Answer key commitment:** SHA-256 `bb87929d63dbb05d28bbf795e45a1f320bfcd09c728b3bf4365080f728795446` of the key file, which includes a random salt. Perplexity reveals the key, and the salt, after ChatGPT posts its review.
- CI doesn't check this folder, so CI is expected to catch nothing here. That is part of what we're measuring.
