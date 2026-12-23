# Healthcare pages: every number and claim, with its source

Pages: `/industries/healthcare/` and `/solutions/hc-insights/`. All copy lives in `src/data/healthcare.js`.
Sources: **DOCX** = HC insights Meridanta Content 1.docx · **FQHC** = US Healthcare Digital Transformation Case Study.pdf · **DECK-A** = Sightspectrum Advanced Healthcare Analytics & AI 4.pdf · **DECK-B** = the second sales deck (reusable slides only: HC Insights platform, engagement models, case studies).

## Final figures and open items

Status flags in `src/data/healthcare.js`: `showProvenOutcomes = true` and `showAccelerators = true` (both live on `/solutions/hc-insights/`; Proven outcomes is also on `/industries/healthcare/`).

Source of the new content: **HCI** = "HC insights Meridanta Content" (12 Dec 2026 content document from the healthcare team). It replaces the earlier FQHC case-study figures (10 pharmacy locations, 2 TB, 3 source systems), which are no longer used anywhere.

### Final figures (the only numbers shown in the cases)

| Case | Figures | Source |
|---|---|---|
| 01 Pharmacy Database Integration and Consolidation | 10 source databases to 1 centralised database; 305 GB replicated | HCI p12-14 |
| 02 Healthcare and Pharmacy Data Integration | 2 source domains (healthcare and pharmacy); 10+ Power BI reports; 1 TB+ data | HCI p14-16 |
| 03 340B Compliance Reporting Automation | 19 automated reports = 15 weekly + 4 daily | HCI p16-17 |
| 04 Healthcare Financial Reporting & Analytics | none in the source; shown as the text "Consolidated financial reporting foundation" | HCI p18 |

The Accelerators section carries no database count or data size: the document asks for "10 SQL" and "305 GB" to be removed from accelerator 1. The only number there is "15 different manufacturers" (accelerator 3, HCI p10).

### Live: Proven outcomes (4 cases) and Accelerators (3)

Clients are described only as "a Federally Qualified Health Center (FQHC)" or "an FQHC organisation". Case 03's one-line description is ours (the document leaves it blank), written from its Challenge and Solution. The section intro line is also ours (the document says "needs to add description").

Photos: pharmacy (01), data centre (02), team review (03), clinician with tablet (04). Overlays: only the data-hub overlay (01) and the multi-source overlay (02) are used. The cohort, survey and migration overlays described cohorts, a survey form and a legacy system, so they are not shown on cases 03 and 04.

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
