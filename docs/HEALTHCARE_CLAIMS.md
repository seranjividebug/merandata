# Healthcare pages: every number and claim, with its source

Pages: `/industries/healthcare/` and `/solutions/hc-insights/`. All copy lives in `src/data/healthcare.js`.
Sources: **DOCX** = HC insights Meridanta Content 1.docx · **FQHC** = US Healthcare Digital Transformation Case Study.pdf · **DECK-A** = Sightspectrum Advanced Healthcare Analytics & AI 4.pdf · **DECK-B** = the second sales deck (reusable slides only: HC Insights platform, engagement models, case studies).

## Needs confirming with Sai before launch

| # | Item | Where it shows | What the sources say | Used |
|---|---|---|---|---|
| 1 | Integrated source systems | Case card figures (hidden, flag off) | FQHC p2: 3. DECK-A Patient 360: 5 | **3** |
| 2 | Pharmacy locations consolidated | Case card figures (hidden) | FQHC p2: 10. DECK-A: 11. DECK-B / Patient 360 case study: 8 | **10** |
| 3 | Data integrated | Case card figures (hidden) | FQHC p2: 2 TB. DECK-A: 500+ GB. DECK-B: 500 GB | **2 TB** |
| 4 | Technology of the dental migration case | Case card chips (hidden) | DECK-A/B: Power BI + SQL Server. Case study slide: Power BI + My SQL | Power BI, SQL Server |
| 5 | "Athena Health" in the HC Insights delivery stages | `/solutions/hc-insights/` (stages 1 and 2) | It is in the approved DOCX, word for word. It is a third-party product, not a prospect, but you may prefer "your EHR" | Kept as in DOCX |
| 6 | Accelerators section | Off (`showAccelerators = false`) | Draft built from the dashboards and regulatory extracts in the decks. Final content pending | Hidden |
| 7 | Proven outcomes section | Off (`showProvenOutcomes = false`) | Draft from FQHC and the case study slides. Final content pending. Anonymised client descriptions for cases 2 to 5 are my wording, please check them | Hidden |
| 8 | Trust statements | Industry page, "Built for sensitive data" | Deck-A says "HIPAA Compliance & Data Security" and "role-based access". I wrote "HIPAA-aware delivery" (not "compliant"), because no certification is documented | Wording to approve |
| 9 | Engagement timelines | Industry page | DECK-A/B "How we can work together": 6-8 weeks, 8-12 weeks, "as agreed (typically phased)". Fourth model has no timeline in the source ("Flexible" is my word) | Check |
| 10 | Photo credits and alt text | `public/images/healthcare/` | Picked from Unsplash and Pexels; alt text written by us | Check |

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
| Trust statements | See item 8 above |

## Claims on `/solutions/hc-insights/` (visible)

| Claim | Source |
|---|---|
| H1, hero paragraph, six capabilities (headline + 3 bullets each), four stages of delivery (description, activities, outcome), service offerings intro | DOCX, word for word (checked by `npm run verify`, claim H) |
| Platform panel labels: Healthcare Data Integration, Analytics Engine, Reporting & Insights, Trusted Data Foundation, Unified Data Platform | Your brief (the docx images were not readable as text) |

## Not used on purpose

Prospect names (every prospect named in the sales decks, with their locations and dates), the client product names used in the decks, SightSpectrum statistics, certifications and addresses, the EHR-vendor reference in the deck platform slide, and any testimonial, logo or rating. `npm run verify` fails if any of these appear in the built healthcare pages or in the llms files.
