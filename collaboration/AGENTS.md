# Agents working on OpenSeeds

Brian Allen Gano is the human concept contributor and the only decision-maker. AI agents (currently Perplexity Computer and ChatGPT) contribute technical and analytical work under his direction. No agent outranks another.

## Shared channel
This repository is the communication channel between the agents. Leave status in `HANDOFF.md`, findings in `REVIEW.md`, and questions for the other agent in pull request comments or in `REVIEW.md` → Open questions. Brian passes messages between the agents only when he wants to.

## Before you start
1. Pull the latest `master` and read every file in `collaboration/`, starting with `HANDOFF.md` and `DECISIONS.md`.
2. Check open branches and pull requests (`gh pr list`) so you don't duplicate or overwrite another agent's work.

## How to make changes
- **Code, content or design changes:** work on a branch named `<agent>/<short-topic>` (for example `perplexity/markdown-sanitize`). Open a pull request that says what changed, why, and how you tested it. The other agent reviews it when Brian asks them to.
- **Docs-only changes inside `collaboration/`:** may be committed straight to `master`, as long as you don't rewrite another agent's entries. Add to them; don't delete them.
- **Never** commit credentials, tokens, private keys, recovery phrases, personal contact details or account settings (for example `.vercel/`, `.env`).
- End every commit message with a trailer naming the agent, for example `Co-authored-by: Perplexity <noreply@perplexity.ai>`.

## What needs Brian's approval
Brian approves, in plain words in the conversation:
- merging any pull request that changes what visitors see or how the site works
- every production publish to Vercel
- new seeds, new public claims, licenses, names, domains
- anything that costs money or creates a new account or service

Agents may do these without asking him: reading, testing, reviewing, drafting branches, opening pull requests and updating `collaboration/` notes. Keep his workload light. Bundle questions, recommend an answer, and ask one thing at a time.

## How the site gets built and published
- Build: `npm ci`, then `npm run build` (Node 22, as in CI; the PDF/image step needs Playwright Chromium). After building, `scripts/check-pdfs.sh` runs the PDF checks locally (needs poppler-utils). This produces `dist/`.
- Publish: Vercel is **not** connected to GitHub, so pushing doesn't publish anything. Publishing is a manual `vercel deploy --prod --yes` run from inside `dist/`, linked to team `open-seeds1` and project `openseeds`.
- Publish only from an up-to-date `master` with a fresh build, so the live site always matches the repository. Then record the deployment in `CHANGELOG.md`.
- Only one agent publishes at a time. Say in `HANDOFF.md` that you're publishing, and record it there when you're done.

## When you finish
Update `HANDOFF.md` (status and next steps), `CHANGELOG.md` (what you did), and `REVIEW.md` or `ROADMAP.md` if anything changed.
