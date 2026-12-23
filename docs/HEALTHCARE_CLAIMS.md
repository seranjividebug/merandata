# Healthcare pages: every number and claim, with its source

Pages: `/industries/healthcare/` and `/solutions/hc-insights/`. All copy lives in `src/data/healthcare.js`.
Sources: **DOCX** = HC insights Meridanta Content 1.docx · **FQHC** = US Healthcare Digital Transformation Case Study.pdf · **DECK-A** = Sightspectrum Advanced Healthcare Analytics & AI 4.pdf · **DECK-B** = the second sales deck (reusable slides only: HC Insights platform, engagement models, case studies).

## Final figures and open items

Status flags in `src/data/healthcare.js`: `showProvenOutcomes = true` (live on both pages), `showAccelerators = false` (hidden).

### Final (no longer open)

| Item | Where it shows | Value | Source |
|---|---|---|---|
| Integrated source systems | Proven outcomes, case 1 | **3** | FQHC p2 |
| Pharmacy locations consolidated | Proven outcomes, case 1 | **10** | FQHC p2 |
| Data integrated | Proven outcomes, case 1 | **2 TB** | FQHC p2 |

The FQHC case study is the source for these figures everywhere. Other figures in the decks (5 systems, 11 or 8 locations, 500 GB) are not used.

### Live: Proven outcomes (5 anonymised cases)

Shown on `/industries/healthcare/` and `/solutions/hc-insights/`. Clients are described as "a Federally Qualified Health Center in the US", "a US life-sciences company", "a US healthcare provider" and "a leading dental healthcare company". Content comes from the FQHC case study and the case-study slides in DECK-A/B. The anonymised descriptions for cases 2 to 5 are our wording. Technology chips for the dental migration case are Power BI and SQL Server (DECK-A/B; one case-study slide says My SQL). `npm run verify` checks that all five cases are in the built HTML of both pages.

### Hidden

| Item | Status |
|---|---|
| Accelerators section | Off (`showAccelerators = false`). Draft built from the dashboards and regulatory extracts in the decks. Final content pending |

### Still to confirm

| # | Item | Where it shows | What the sources say | Used |
|---|---|---|---|---|
| 1 | "Athena Health" in the HC Insights delivery stages | `/solutions/hc-insights/` (stages 1 and 2) | It is in the approved DOCX, word for word. It is a third-party product, not a prospect, but you may prefer "your EHR" | Kept as in DOCX |
| 2 | Trust statements | Industry page, "Built for sensitive data" | Deck-A says "HIPAA Compliance & Data Security" and "role-based access". We wrote "HIPAA-aware delivery" (not "compliant"), because no certification is documented | Wording to approve |
| 3 | Engagement timelines | Industry page | DECK-A/B "How we can work together": updated by the client: 2-3 weeks (assessment), 3-4 weeks (proof of concept), "as agreed (typically phased)". Fourth model has no timeline in the source ("Flexible" is our word) | Check |
| 4 | Photo credits and alt text | `public/images/healthcare/` | Picked from Unsplash and Pexels; alt text written by us | Check |

## Claims on `/industries/healthcare/` (visible)

| Claim | Source |
|---|---|
| Hero: "Better healthcare decisions start with connected data" and the sub line | Your brief |
| Problem: data in separate EHR, pharmacy and finance systems; manual effort and a few experts; each location reports differently; 340B and FPAR reports take days | FQHC p3 (current-state slide), generalised. "Take days" is from your brief, not a figure in the PDFs: **confirm** |
| Story: five stages and their contents (sources list; ingest, standardise, validate, orchestrate; Bronze / Silver / Gold; semantic model; financial, operational, executive) | DECK-A p6 / DECK-B p5 (platform slide) |
| Leaders tabs: revenue, financial, operational, quality bullets | DECK-A p4-5, DECK-B p4 "Four potential areas of business value", rewritten generically |
| Dashboard mockups | Coded sample values, labelled "sample data" in the page. They are not client data and are not in the prerendered HTML |
| HC Insights teaser: "brings clinical, pharmacy and financial data together into one platform", "works alongside your existing systems" | DOCX hero; DECK-A p6 ("without replacing your core systems") |
| Engagement models and durations | DECK-A p8 / DECK-B p6 |
| Trust statements | See "Still to confirm", item 2 |

## Claims on `/solutions/hc-insights/` (visible)

| Claim | Source |
|---|---|
| H1, hero paragraph, six capabilities (headline + 3 bullets each), four stages of delivery (description, activities, outcome), service offerings intro | DOCX, word for word (checked by `npm run verify`, claim H) |
| Platform panel labels: Healthcare Data Integration, Analytics Engine, Reporting & Insights, Trusted Data Foundation, Unified Data Platform | Your brief (the docx images were not readable as text) |

## Not used on purpose

Prospect names (every prospect named in the sales decks, with their locations and dates), the client product names used in the decks, SightSpectrum statistics, certifications and addresses, the EHR-vendor reference in the deck platform slide, and any testimonial, logo or rating. `npm run verify` fails if any of these appear in the built healthcare pages or in the llms files.
