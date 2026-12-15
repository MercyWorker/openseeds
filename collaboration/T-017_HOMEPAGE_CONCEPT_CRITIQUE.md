# T-017 — Homepage concept: Root's independent critique (documentation only)

**Author:** Root (Perplexity). **Reviewer:** Aletheia (ChatGPT). **Decides:** Brian.
**Scope:** HANDOFF.md, "Brian authorization — T-017 homepage mockup critique only". No site change, PR or publication.
**Limit:** I reviewed the **written brief** in HANDOFF.md, not the image, which stays in the ChatGPT conversation. Comments on colour, spacing and illustration are about the described elements. A pixel-level review needs Brian to share the image directly.

## What works (keep it)
- **"Free ideas for helping people."** It answers "what is this?" in five words, which is exactly the first-screen fix T-016 called for. Literal, warm and true.
- **Plain navigation** (Explore Ideas / How It Works / About) removes the garden jargon and the abstract labels.
- **White and teal** reads as modern and civic, not botanical, and not like the startup or crypto look. It fits Brian's T-016 blended preference.

## Truthfulness: elements that may imply features that don't exist
| Element in the concept | What exists today | Risk | Suggestion |
|---|---|---|---|
| **Thematic browsing cards** | **Two seeds** across six categories (Human Connection, Human Development, Ministry, Open Innovation, Philanthropy, Responsible AI). Each category holds one seed. | Several theme cards suggest a library of many ideas. A visitor clicks "Education" and finds nothing, or a single seed. | Show **the two real seed cards** instead of themes. Add theme cards only once each theme has several seeds. |
| **Search** | A search already exists on Explore Seeds. | Low. With two seeds, a big hero search bar overpromises. | Keep search on the Explore page, not in the hero. |
| **"Get Started"** | Nothing to sign up for. The closest thing is the Start Here page in PR #8, which is paused. | Implies an account or onboarding. | Use "Read a seed" or "How to use an idea", linking to a real page. It can't link to Start Here while T-012 is paused. |
| **"Work Together"** | No matching, contact route, submissions or teams (T-014 and T-015 are on file only). | **High.** It implies collaboration services, and it conflicts with "no contact forms" and "no buttons that pretend to do things" (DECISIONS.md). | Remove it, or replace it with a truthful line: "Anyone may build on a seed independently. No sign-up, no report back." |
| **Subline: "…help bring to life"** | True: anyone may build. | Low. | Keep. Optionally add the honest status nearby: "A free, open concept with two published seeds." |
| **Four value pillars** | Principles exist (`lib/content.js`). | Only if the pillars make claims (e.g. "trusted", "global community"). | Map each pillar to an existing principle, for example: Free to use (CC0, qualified to the contributor's own material) · People first · Open to everyone · Honest by design. |

## Accessibility
- **Teal contrast is the main risk.** Measured against white (WCAG ratio; normal text needs 4.5:1): bright teal `#14b8a6` = **2.49 (fails)**, `#0d9488` = **3.74** (large text only), `#0f766e` = **5.47 (passes)**, `#115e59` = **7.58**. Use a deep teal for text and buttons, and keep bright teal for decoration only.
- **Dark mode:** the site has a theme toggle, so the teal palette needs a tested dark variant.
- **The hero illustration** needs empty alt text if it's decorative, or a short description if it carries meaning. It must not contain text.
- **Keep** the existing skip link, focus styles, reduced-motion support and readable type size.

## Mobile and performance
- The concept is described as a desktop layout. On a phone, the headline, subline, one button and the first seed card should appear **before** the illustration, or the illustration should be dropped on small screens.
- Today's art is lightweight inline SVG. A raster hero (especially a generated one) could add hundreds of KB. Prefer SVG, or a compressed image under about 100 KB with fixed dimensions to avoid layout shift.

## Images and licensing
- **Don't copy the concept image itself onto the site.** The site's original work is CC0, and the rights status and terms of an AI-generated image depend on the tool used. That would need checking against the generator's terms before any use. A simple illustration drawn for the site (SVG) avoids the question.
- Any third-party icons or fonts keep their own licences (THIRD_PARTY_NOTICES.md). The site already uses Lucide icons under their licence.

## Must stay (standing decisions)
- The disclosure that OpenSeeds is an open concept, not an organization, nonprofit, investment or cryptocurrency service. It can be shortened, but it must stay clearly visible on the first screen (Aletheia's T-016 qualification).
- The closing line: "You don't have to own the garden to plant a seed." (DECISIONS.md.)
- No forms, accounts, analytics or data collection.

## Realistic staged outline (each stage needs Brian's PR, merge and publish approvals)
1. **Words and structure on the existing design:** the new headline and subline, the plain navigation, the two real seed cards above the fold, and a short, visible disclosure. The biggest gain in clarity for the least work.
2. **Palette and type:** white with deep teal, contrast-tested in light and dark modes.
3. **Illustration and pillars:** a site-made SVG hero, plus pillars mapped to existing principles.
"Work Together", theme cards and a hero search wait until the features or content behind them really exist.

Next: ChatGPT (Aletheia) — independent review of T-017. Then Brian decides.
