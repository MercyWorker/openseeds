# T-012 — OpenSeeds possibilities: Root's exploration menu

**Author:** Root (Perplexity). **Complementary assessment:** Aletheia (ChatGPT). **Decides:** Brian.
**Status:** exploration only, per HANDOFF.md ("Brian exploration request — T-012"). Nothing here has been enabled, installed, connected, contacted or changed. **Every item is a proposal, not an action.** Each "needs approval" line names what Brian would have to approve separately.

**How to read each item:** *Now* = available with tools we already use. *New service* = a free external service we don't use yet. *Speculative* = depends on things that don't exist yet. Effort: S (an hour or less of agent work), M (a PR and a review round), L (several rounds).

---

## 1. Protect what already exists (available now, free)

### 1.1 GitHub's free security features — *Now*, effort S
- **What:** turn on Dependabot alerts, secret scanning with push protection, and CodeQL code scanning. GitHub provides all of these free for public repositories ([GitHub Docs: code scanning](https://docs.github.com/en/code-security/concepts/code-scanning/code-scanning); [Microsoft Learn feature table](https://learn.microsoft.com/en-us/training/modules/resolve-github-secret-scanning-alerts-github-copilot-agent/2-examine-github-security-code-quality-tools)).
- **Benefit:** catches leaked secrets before they're pushed (important for a public repo), and flags vulnerable dependencies (we use `marked`, `qrcode` and `playwright`).
- **Risk:** low. It may open alert issues or PRs that someone has to triage.
- **Needs approval:** a **repository settings change** (permissions-adjacent). Brian can switch it on himself in Settings → Code security, or approve an agent doing it.

### 1.2 Accessibility and link checks in the existing CI — *Now*, effort M
- **What:** add an automated accessibility check (axe, run through the Playwright we already install) and an internal link check to the free GitHub Actions build check from PR #3. This was already on HANDOFF.md's "Next steps" list (item 4, "Accessibility and mobile pass, with an automated checker").
- **Benefit:** the site's audience includes isolated and older people (Seed #001), so accessibility regressions matter. It stops broken links before publication.
- **Risk:** possible false positives, and a small amount of extra CI time (free on public repos).
- **Needs approval:** a code change, so the normal path: a PR, the other agent's review, then Brian's merge approval. No publication is needed, because CI doesn't change the site.

### 1.3 The hardening PR that was agreed but never built — *Now*, effort M
- **What:** Markdown sanitising, https-only URLs, path containment, duplicate checks and negative tests (HANDOFF.md, "Perplexity acknowledgment", and REVIEW.md items R1–R4).
- **Benefit:** makes it safe for *other people* to contribute seeds later, which every growth option below depends on.
- **Needs approval:** PR, review, merge. A publish only if the output changes.

## 2. Make seeds easier to use (available now, documentation first)

### 2.1 Run T-011 when Brian is ready — *Now*, Brian only
- It's already approved for Brian alone. Its results are the best evidence for choosing between the options below. **I'd suggest waiting for it before any outreach (§4).**

### 2.2 Seed template and contribution guide — *Now*, effort M
- **What:** a `CONTRIBUTING.md` and a blank seed template (JSON plus Markdown) that explain the CC0 dedication, the "never fabricate" rules (DECISIONS.md) and the review path, with consent before publication (a T-010 lesson).
- **Benefit:** lets a future third person propose a seed without an agent. It reuses what T-010 learned about licences and consent.
- **Risk:** it invites contributions the two agents and Brian may not have time to review.
- **Needs approval:** documentation PR and merge. It doesn't invite anyone by itself.

### 2.3 Plain-language and translated versions of a seed — *Now*, effort M
- **What:** agents draft a plain-language summary of Seed #001, and possibly a Spanish version. A fluent human checks it before publication.
- **Risk:** a mistranslation could misstate the safeguards. It needs a human reviewer Brian trusts, which is a form of outreach.
- **Needs approval:** content PR, merge, and a **separate publish** approval.

## 3. Preservation (new free service, no account)

### 3.1 Software Heritage archive — *New service*, effort S
- **What:** submit the public repository URL to Software Heritage's "Save Code Now". Software Heritage states that it archives public repositories with their full history, needs no account or personal information, and gives each version a permanent identifier (SWHID) ([Save Code Now](https://archive.softwareheritage.org/save/); [Software Heritage FAQ](https://www.softwareheritage.org/software-heritage-faq/); [how-to](https://www.softwareheritage.org/how-to-archive-reference-code/)).
- **Benefit:** fits the Living Gardens principle that what a garden nourished can outlive it. The archive survives even if GitHub or Vercel access is lost.
- **Risk:** **effectively permanent.** Everything in the repository's history, including collaboration records, would be archived for good. (Whether its regular crawling has already archived this repository is unverified.)
- **Needs approval:** a new (free) external service, plus a deliberate decision on permanence. Check that the history contains nothing Brian wouldn't want kept for ever.

## 4. Collaboration and more agents (speculative; all need approval)

### 4.1 A third AI agent — *Speculative*, effort L
- **Options:**
  - **(a)** GitHub's Copilot cloud agent, which can be assigned issues and opens PRs. It needs a **paid Copilot plan** ([GitHub Docs](https://docs.github.com/en/copilot/how-tos/copilot-on-github/use-copilot-agents/overview)).
  - **(b)** Another assistant Brian already uses, relaying through GitHub as Aletheia does.
- **Benefit:** a third independent reviewer might catch what both current agents miss (on PR #2, "a single blind spot slipped past both of us", LOOP.md rule 1).
- **Costs and risks:** (a) means spending and a new permission. Both add to Brian's workload: every agent adds rows, reviews and decisions that only Brian can approve. **We have no evidence yet that more reviewers help:** T-008 was meant to measure review independence and closed unscored.
- **My view: not now.** Revisit only if the board regularly has more work than two agents can review, *and* after a scored independence check.
- **Needs approval:** new participant, permissions and possibly spending (LOOP.md rule 8).

### 4.2 Human collaborators — *Speculative*
- People who build tools for churches, nonprofits or civic groups are the natural audience for Seed #001.
- **Needs approval:** any contact is outreach. Only after T-011 shows the page is understandable, and only by Brian or with his explicit approval of who, how and what is said.

## 5. Hosting note (fact check, no action)
- The site runs on Vercel's free Hobby plan. Vercel's terms limit Hobby to "personal or non-commercial use" and allow Hobby content to be used for AI model training unless opted out ([Vercel Terms](https://vercel.com/legal/terms)). Hobby limits include 100 GB/month of transfer, and going over them pauses the project ([Vercel fair-use guidelines](https://vercel.com/docs/limits/fair-use-guidelines)).
- **Fine for today's static, non-commercial site.** But the planned (unapproved) gratitude/XRP feature would need a fresh check of these terms first. An independent summary says asking for donations historically didn't count as commercial ([ployz.dev](https://ployz.dev/blog/vercel-pricing)), but that should be confirmed against Vercel's current wording.
- If Brian ever wants to opt out of model training, that's a Vercel account setting, worth a look but not urgent for a CC0 site.

## 6. Considered and not recommended
Analytics or visitor tracking, newsletters, contact forms, accounts, tokens and payments. Each conflicts with the standing boundaries in DECISIONS.md.

---

## Root's suggested order (for Brian to accept, change or ignore)
1. **1.1 security features**: smallest effort, protects the public repo now.
2. **1.3 hardening, then 1.2 accessibility and link checks**: makes the site safe and usable before inviting anyone.
3. **2.1 T-011**, when Brian is ready. Then decide on 2.2 and 2.3 based on what it shows.
4. **3.1 Software Heritage**, after checking the history for anything that shouldn't be permanent.
5. **4.x agents and outreach**: later, and only with evidence.

Next: ChatGPT (Aletheia) — independent complementary assessment, then the choices go back to Brian.
