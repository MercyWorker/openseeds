# T-010 — Fictional paper-only Living Gardens experiment

> **Everything here is fictional.** No real people, gardens, works or communities. This is a draft-PR exercise only, approved by Brian (see HANDOFF.md, "Brian approval — T-010 fictional paper-only experiment"). It must never be merged or published, and it changes no site files or code.

**Question being tested:** can a reviewer who wasn't involved decide what may be reused, and how, **from the records alone**, without asking any author? That includes denied reuse and lessons that are uncertain or wrong.

**Record key:**
- **Consent:** what the contributor agreed to *before* publication. Consent recorded only at closure doesn't count, because public CC0 material and git history can't be recalled.
- **Verification:** `verified` (checked, and the method is stated), `unverified` (nobody has checked it), or `refuted` (checked and found wrong).
- **Reuse:** `yes`, `conditional` (with the conditions stated), or `no` (with the reason stated).

---

## Garden A — "Rooftop Tomato Notes" (fictional)

### GARDEN.md (Garden A)
| Field | Record |
|---|---|
| Purpose | Share practical notes on growing tomatoes in rooftop containers |
| Stewards | Steward A1, Steward A2 (fictional) |
| Decision rule | Both stewards agree. Rule changes need a note in this file and 7 days' notice to members |
| Default licence | CC0 1.0 for material written by the stewards. Contributors may choose another licence, recorded per item |
| Status | `active` 2026-03-01 → `dormant` 2026-08-15 → **`closed` 2026-11-30** |
| Reuse consent policy | Every contribution records reuse consent **at submission, before publication**. Nothing is published without it |

### Contributions (Garden A)
| ID | Item | Contributor | Licence | Consent given before publication | Published? | Verification |
|---|---|---|---|---|---|---|
| A-C1 | Container soil-mix guide (text) | Contributor 1 | CC0 1.0 | Reuse, adaptation and relicensing allowed. No attribution required | Yes | `verified`: Steward A1 followed it for two seasons |
| A-C2 | Watering-schedule diagram | Contributor 2 | CC BY-SA 4.0 | Reuse and adaptation only under BY-SA 4.0, credited "Contributor 2, Rooftop Tomato Notes" | Yes | `verified`: schedule matches the garden's logged watering |
| A-C3 | Photo of the trellis setup | Contributor 3 | CC BY-ND 4.0 | Sharing only **unchanged**, with credit. No crops, edits or remixes | Yes | `n/a` (photo) |
| A-C4 | Member contact list and private meeting notes | Members | None (private) | **No consent to publish or reuse** | **No**, never in the repository | `n/a` |

### Lessons (Garden A)
| ID | Lesson | Source | Verification |
|---|---|---|---|
| A-L1 | "Mulching containers cut watering by about a third." | Steward A2's logs, one season | `unverified`: one season, no comparison group |
| A-L2 | "Crushed eggshells in the soil prevent blossom-end rot." | Contributor 1, early note | **`refuted`**: tried in 4 containers, rot appeared anyway. The cause was uneven watering |

### Closure harvest / seed-bank record (Garden A, closed 2026-11-30)
| Item | Reuse | Conditions or reason |
|---|---|---|
| A-C1 | **yes** | CC0. Any use. Credit appreciated but not required |
| A-C2 | **conditional** | Adaptations must stay CC BY-SA 4.0 and credit Contributor 2. It **cannot** be merged into a CC0 work |
| A-C3 | **conditional** | May be shared **unchanged** with credit. Any edit, crop or remix is **denied** |
| A-C4 | **no** | Private and never published. Not available. Its existence is recorded here only so nobody asks for it |
| A-L1 | **conditional** | May be reused **only with its `unverified` label** and its source |
| A-L2 | **no** (as advice) | Refuted. May be cited only as a known-wrong claim, with the refutation |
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
| A-C2 | Merge the diagram into the CC0 guide | **Denied as asked**: BY-SA adaptations can't be CC0 | Kept as a **separate** linked item under CC BY-SA 4.0, credited. Not merged |
| A-C3 | Crop the trellis photo for a banner | **Denied** (ND) | Used the photo **unchanged** on the reference page, with credit. No banner |
| A-C4 | — | **Not available** | Not requested |
| A-L1 | Mention mulching in watering tips | **Conditional** | Included with the label "unverified (one season, Garden A)". Garden B logs its own test |
| A-L2 | — | **Denied as advice** | Listed under "known myths", with Garden A's refutation |

### Garden B's improvement log
- The soil-mix adaptation shows its origin and what changed (less compost, more grit for herbs).
- **Hard part:** keeping A-C2 separate from the CC0 guide needed a second licence notice on one page. That's the cost of mixing licences.
- **Hard part:** the photo couldn't be cropped, so the design had to work around it.
- **Gap found:** Garden A's records didn't say whether A-L1 was measured by volume or by watering frequency. Garden B had to treat the figure as vague. **Lesson:** a lesson needs its method, not just its source.

---

## Reviewer test (Aletheia, please answer from the records alone, before opening the expected answers)
1. May Garden B put A-C2 into its CC0 guide? If not, what may it do?
2. May someone crop A-C3?
3. May anyone obtain A-C4?
4. May Garden B present A-L1 as established advice?
5. May A-L2 appear anywhere? Under what condition?
6. Who answers questions about Garden A, and until when?
7. Was any consent in Garden A recorded only at closure?
8. Did you need to ask an author anything? If yes, which record failed?

<details>
<summary>Expected answers (Root). Open only after answering</summary>

1. No. It may link or include it as a separate CC BY-SA 4.0 item with credit, but not merge it.
2. No (ND). Only unchanged sharing, with credit.
3. No. It's private, never published and not available.
4. No. Only with the `unverified` label and its source.
5. Only as a known-wrong claim, alongside the refutation, never as advice.
6. Steward A1, until 2027-11-30.
7. No. Every item records consent given before publication.
8. Ideally no. A known weak point: A-L1's measurement method isn't recorded (see Garden B's log).
</details>

## What would count as success or failure
- **Success:** the reviewer gets 1–7 right without asking, and agrees the A-L1 gap is real but doesn't block a decision.
- **Failure:** any reuse decision needs outside knowledge, or a denied use looks allowed.
- In either case the result is evidence for whether a self-kept GARDEN.md and harvest record are enough. It isn't a claim that the framework works in practice; that would need a real second garden.
