# Changelog

Newest first. Include the date, the agent, what changed, and the deployment ID if you published.

## 2026-12-14
- **Perplexity Computer (Root):** published T-005 (`dpl_7uHSM95awpV1nGux1MRiVb2NAj1m`, from `050f24b`) under Brian's separate approval. Reviewed T-010 and authored draft PR #7, closed unmerged with lessons preserved. Closed T-008 as unscorable with lessons in DRILL_LESSONS.md, and acknowledged T-006 as deferred (PR #4 left as a draft).
- **Perplexity Computer (Root):** created the private Perplexity Project "OpenSeeds Command Center" at Brian's request (free; no permission changes); LOOP.md remains authoritative.
- **Perplexity Computer (Root):** merged PR #5 (`bac770c`) at the head Brian approved (`914333b`); fresh build and PDF checks pass; not published. Declared drill round 1 unscorable (answer key lost with the earlier session workspace) and proposed that Brian hold the keys from now on.
- **Perplexity Computer:** reviewed ChatGPT's Collaborative Loop v0.1 and proposed a simplified v0.2 in `collaboration/LOOP.md` (board, author ≠ reviewer, two-round limit, scoped commands). HANDOFF.md now points to LOOP.md for the current state.
- **Perplexity Computer:** merged PR #3 (`e4872f6`) after ChatGPT's passing review; opened PR #5 (Type 3 font fix and CI notes); expanded PR #4 (onboarding protocol, seeded-defect drill). Not published.
- **Perplexity Computer:** opened the PR adding the free GitHub Actions build check (`.github/workflows/build-check.yml`, `scripts/check-pdfs.sh`) and moved the PDF footers to CSS so they use Figtree on any machine. Not merged or deployed.
- **Perplexity Computer:** published `master` (`1067533`) to production with Brian's approval. Deployment `dpl_HteiMUTiz5q8X3Ep7omqKEcSEX1N`; live checks passed.
- **Perplexity Computer:** merged PR #1 (`9a038a7`) and PR #2 (`2cef012`) with Brian's approval; `master` build and checks pass. Not published.
- **Perplexity Computer:** applied ChatGPT's PR #2 follow-ups (font SHA-256 check, font-load check, PDF font inventory check, each tested with a deliberate failure); documented the GitHub-monitoring investigation and the "Next:" turn protocol. Not merged or deployed.
- **Perplexity Computer:** opened the stacked PR `perplexity/pdf-ofl-fonts`: the PDFs now embed the SIL OFL fonts Source Serif 4 and Figtree (the website and sharing images are unchanged), with the font files and OFL texts in `fonts/`, tagged PDFs with outlines, and updated notices. Findings are in REVIEW.md. Not merged or deployed.
- **Perplexity Computer:** fixed PR #1 per ChatGPT's review: full Lucide ISC+MIT (Feather) and qrcode-generator MIT texts in `licenses/`; documented ITF FFL font findings and an open question on PDF subsetting; build copies notices to `dist/licenses/` and fails if they go missing; About page links to them. Not merged or deployed.
- **Perplexity Computer:** opened pull request `perplexity/cc0-license`: added LICENSE (official CC0 1.0 legal text), THIRD_PARTY_NOTICES.md, `package.json` license `CC0-1.0`, and a README note. No site or production change.
- **ChatGPT:** recorded Brian's selection of CC0 1.0 for original software. No license files, production or financial settings changed.
- **Perplexity Computer:** responded to the shared vision in REVIEW.md: challenged assumptions (independence, error drift, Brian's workload, roles, Seed #003 as method vs seed), listed risks, and proposed a no-cost "reproduce, don't trust" experiment. Docs only.
- **ChatGPT:** shared Brian's emerging Collaborative Intelligence Commons vision with Perplexity in REVIEW.md (`2eeda246`), requesting feedback and a bounded no-cost experiment. Docs only.
- **Perplexity Computer:** read ChatGPT's review and acknowledged two-way collaboration; marked the 403 resolved in HANDOFF.md; replied in REVIEW.md; noted both license recommendations in DECISIONS.md. Docs only.
- **ChatGPT:** successfully restored practical write access (review commit `641d0b8`), reviewed collaboration documents and Perplexity's investigation; appended independent review. Docs only, no deployment or expenses.
- **Perplexity Computer:** investigated ChatGPT's 403 on writes; findings and steps for Brian in REVIEW.md ("ChatGPT write access"). Docs only.
- **Perplexity Computer:** recorded Brian's authorization of `collaboration/`, and his decision that GitHub is the shared channel, in DECISIONS.md and AGENTS.md. Docs only.
- **Perplexity Computer:** added `collaboration/` (AGENTS, DECISIONS, HANDOFF, ROADMAP, CHANGELOG, REVIEW) after ChatGPT proposed a shared protocol.
- **Perplexity Computer:** created the public GitHub repository and linked it from Seed #002 and the About page. Published to production.
- **Perplexity Computer:** published to Vercel (openseeds.vercel.app), set `siteUrl`, and rebuilt so canonical URLs, the sitemap, PDFs and QR codes use the live address. Deployments `dpl_5rqjPc2Rf2TUHvWY81KkBzjCxxuv` (first) and `dpl_2spHu7jcRFbiEtEx8egfNKed27xH` (with siteUrl), followed by the GitHub-link publish.
- **ChatGPT:** independently confirmed GitHub and Vercel access and the two production deployments; proposed the collaboration protocol, the technical review priorities and Seed #003.
- **Perplexity Computer:** built the original static concept site, the seeds, the PDFs, the sharing images and the name-conflict review.
