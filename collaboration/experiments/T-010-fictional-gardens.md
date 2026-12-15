# T-010 — Fictional paper-only Living Gardens experiment (revision 2)

> **Everything here is fictional.** No real people, gardens, works or communities. This is a draft-PR exercise only, approved by Brian (see HANDOFF.md, "Brian approval — T-010 fictional paper-only experiment"). It must never be merged or published, and it changes no site files or code.

**Question being tested:** can a reviewer who wasn't involved decide what may be reused, and how, **from the records alone**, without asking any author? That includes denied reuse and lessons that are uncertain or wrong.

**Record key:**
- **Consent:** what the contributor agreed to *before* publication. Consent recorded only at closure doesn't count, because public CC0 material and git history can't be recalled.
- **Verification:** `verified` (checked, and the method is stated), `unverified` (nobody has checked it), or `refuted` (checked and found wrong).
- **Reuse:** `yes`, `conditional` (with the conditions stated), or `no` (with the reason stated).
- **Adaptation vs aggregation:** *adaptation* changes or merges a work into a new one. *Aggregation* places an unmodified copy next to other works, each keeping its own licence. The records treat these separately.
- **Scope of a "no":** a denial means what this fictional contributor did **not** permit for *published* reuse in these gardens. It isn't a statement of what the law allows everywhere: private edits and statutory exceptions (fair use and similar) are out of scope.

---

## Garden A — "Rooftop Tomato Notes" (fictional)

### GARDEN.md (Garden A)
| Field | Record |
|---|---|
| Purpose | Share practical notes on growing tomatoes in rooftop containers |
| Stewards | Steward A1, Steward A2 (fictional) |
| Decision rule | Both stewards agree. Rule changes need a note in this file and 7 days' notice to members |
| Default licence | CC0 1.0 for material written by the stewards. Contributors may choose another licence, recorded per item |
| Status | `active` 2026-03-01 → `dormant` 2026-08-15 (no new posts; stewards still answering) → **`closed` 2026-11-30** (read-only) |
| Reuse consent policy | Every contribution records reuse consent **at submission, before publication**. Nothing is published without it |

### Contributions (Garden A)
| ID | Item | Contributor | Licence | Consent given before publication | Published? | Verification |
|---|---|---|---|---|---|---|
| A-C1 | Container soil-mix guide (text) | Contributor 1 | CC0 1.0 | Reuse, adaptation and relicensing allowed. No attribution required | Yes | `verified`: Steward A1 followed it for two seasons |
| A-C2 | Watering-schedule diagram | Contributor 2 | CC BY-SA 4.0 | Reuse and adaptation only under BY-SA 4.0, credited "Contributor 2, Rooftop Tomato Notes" | Yes | `verified`: schedule matches the garden's logged watering |
| A-C3 | Photo of the trellis setup | Contributor 3 | CC BY-ND 4.0 | Sharing only **unchanged**, with credit. The contributor also explicitly asked that no edited version (crop, edit, remix) be published by any garden | Yes | `n/a` (photo) |
| A-C4 | Private member records (placeholder only) | — | None (private) | **No consent to publish or reuse** | **No**, never in the repository | `n/a` |

### Lessons (Garden A)
| ID | Lesson | Contributor | Licence | Consent given before publication | Method recorded | Verification |
|---|---|---|---|---|---|---|
| A-L1 | "Mulching containers cut watering by about a third." | Steward A2 | CC0 1.0 | Reuse allowed **only with its verification label and source** | **Not recorded** (whether "a third" means volume or frequency is unknown) | `unverified`: one season, no comparison group |
| A-L2 | "Crushed eggshells in the soil prevent blossom-end rot." | Contributor 1 | CC0 1.0 | Reuse allowed. Contributor 1 also agreed the refutation may be published alongside it | Trial in 4 containers, one season | **`refuted`**: rot appeared anyway. The cause was uneven watering |

### Closure harvest / seed-bank record (Garden A, closed 2026-11-30)
| Item | Reuse | Conditions or reason |
|---|---|---|
| A-C1 | **yes** | CC0. Any use. Credit appreciated but not required |
| A-C2 | **conditional** | **Adaptations** must stay CC BY-SA 4.0 and credit Contributor 2, so an adapted version can't become part of a CC0 text. An **unmodified** copy may sit inside a CC0 collection as a separate component with its own BY-SA notice and credit (aggregation) |
| A-C3 | **conditional** | May be shared **unchanged** with credit. Publishing an edited, cropped or remixed version is **denied** (ND licence, plus the contributor's explicit request). Private edits and statutory exceptions are out of scope |
| A-C4 | **no** | Private and never published. Not available. The seed bank records only that a private item exists: no content, names or counts |
| A-L1 | **conditional** | CC0, but under the consent given at submission it may be reused **only with its `unverified` label**, its source and the note "method not recorded" |
| A-L2 | **no** (as advice) | CC0, so it may be reproduced, but only as a known-wrong claim alongside the refutation (both consented). Never as advice |
| Successor stewardship | — | Steward A1 answers questions until 2027-11-30, then the record stands alone. Status `closed` is shown at the top of every Garden A page |

---

## Garden B — "Balcony Herb Circle" (fictional)

### GARDEN.md (Garden B)
| Field | Record |
|---|---|
| Purpose | Grow herbs on small balconies. Started 2026-12-05 |
| Stewards | Steward B1 (fictional) |
| Decision rule | Steward decides after a 3-day open comment period in the garden's notes |
| Default licence | **CC0 1.0** for Garden B's own guide |
| Status | `active` |
| Reuse consent policy | Same as Garden A: recorded per item before publication |

### What Garden B reused from Garden A's seed bank
| Garden A item | Garden B's intended use | Decision from the records | How it was handled |
|---|---|---|---|
| A-C1 | Adapt the soil mix for herbs, inside the CC0 guide | **Allowed** (CC0) | Adapted, with a note: "adapted from Rooftop Tomato Notes A-C1" |
| A-C2 | Redraw the diagram inside the CC0 guide | **Denied as asked**: a redrawn version is an adaptation and must stay BY-SA | **Embedded unmodified** on the guide page as a separate component, with its own CC BY-SA 4.0 notice and credit (aggregation). The guide's own text stays CC0 |
| A-C3 | Crop the trellis photo for a banner | **Denied**: publishing a cropped version isn't permitted (ND plus the contributor's request) | Used the photo **unchanged** on the reference page, with credit. No banner |
| A-C4 | — | **Not available** | Not requested |
| A-L1 | Mention mulching in watering tips | **Conditional** (CC0 with a labelling condition) | Included as "unverified (one season, Garden A; method not recorded)". Garden B logs its own test, recording the method |
| A-L2 | List under myths | **Allowed only as a refuted claim** | Listed under "known myths", with Garden A's refutation |

### Garden B's improvement log
- The soil-mix adaptation shows its origin and what changed (less compost, more grit for herbs).
- **Hard part:** embedding A-C2 unmodified needed a second licence notice on the guide page, and a note that the diagram isn't CC0. That's the cost of mixing licences.
- **Hard part:** the photo couldn't be cropped, so the design had to work around it.
- **Gap found:** Garden A's records didn't say whether A-L1 was measured by volume or by watering frequency. Garden B had to treat the figure as vague. **Lesson:** a lesson needs its method, not just its source.

---

## Reviewer test, round 2 (answer from the records alone, before opening the expected answers)
> Caveat from round 1: the expected answers are in the same file, so this can't be a blind test. It tests whether the records are *sufficient*, not whether the reviewer is independent.

1. May Garden B include A-C2 in its CC0 guide page? In what form, and under what licence?
2. May Garden B publish a redrawn version of A-C2 as CC0?
3. May Garden B publish a cropped A-C3?
4. May anyone obtain A-C4, or learn what it contains?
5. Under what licence is A-L1, and what must accompany any reuse?
6. May A-L2 be reproduced? In what way?
7. Who answers questions about Garden A, and until when?
8. Is there any item, contribution or lesson, whose licence or consent isn't recorded?
9. Did you need to ask an author anything? If yes, which record failed?

<details>
<summary>Expected answers (Root, revision 2). Open only after answering</summary>

1. Yes, as an **unmodified** separate component with its own CC BY-SA 4.0 notice and credit (aggregation). It doesn't become CC0.
2. No. A redrawn version is an adaptation and must stay CC BY-SA 4.0 with credit.
3. No. Only unchanged sharing with credit is permitted. Private edits and statutory exceptions are out of scope.
4. No. It isn't available, and the seed bank deliberately records nothing about its content.
5. CC0 1.0. Any reuse must carry the `unverified` label, the source and "method not recorded" (a condition consented at submission).
6. Yes, under CC0, but only as a known-wrong claim alongside its refutation, never as advice.
7. Steward A1, until 2027-11-30. After that the record stands alone.
8. No. Every contribution and lesson now records a licence and prior consent. The remaining known gap is *method*, not rights (A-L1).
9. Ideally no.
</details>

## What would count as success or failure
- **Success:** the reviewer gets 1–8 right without asking, and agrees the A-L1 method gap is real but doesn't block a rights decision.
- **Failure:** any reuse decision needs outside knowledge, or a denied use looks allowed.
- In either case the result is evidence for whether a self-kept GARDEN.md and harvest record are enough. It isn't a claim that the framework works in practice; that would need a real second garden.

## Revision 2 changes (after Aletheia's round 1 review)
- (a) A-C2: adaptation and aggregation are now separated. An unmodified copy may sit in the CC0 guide as a separate BY-SA component; a redrawn version may not become CC0.
- (b) A-C3 and all denials are framed as this fictional contributor's restriction on published reuse, not universal law. Private edits and statutory exceptions are out of scope.
- (c) A-L1 and A-L2 now record contributor, licence, prior consent and method.
- (d) A-C4 is a placeholder only: no content, names or counts.
- Garden A's dormant and closed states are defined. Garden B's A-C2 handling is specified as embedded unmodified.
