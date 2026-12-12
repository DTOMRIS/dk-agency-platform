# Franchise subpage audit — TASK-0589

Scope: five subpages only. Approved /franchise main-page source and design were not edited. Review conducted 12 December 2026. No claim of winning a design award is made; the standard is a coherent, usable and verifiable product experience.

## Findings and implemented response

| Page | Existing problem | Implemented response |
| --- | --- | --- |
| Radar | Ten unsupported `not_present` Azerbaijan claims; old secondary investment estimates; source notes not exposed; small rounded catalog | Searchable research catalog, official-source links and check dates, a clearly labeled US-reference comparison and filters. All AZ territory/availability remains unconfirmed. Four source-supported US investment ranges updated; others withheld. No logo/endorsement claims. Keyboard-safe interest modal with actual API contract, focus return and retry. |
| Owner readiness | Generic card/letter introduction, dense circular result, ambiguous high-score readiness wording | Role-specific introduction and decision path; focused one-question workspace, retained direct start and validated resume, visible self-assessment boundary and unresolved minimum-answer areas. Clear numeric score and category bars; no approval claim. AZ spelling corrected. |
| Buyer checklist | Generic growth/trust wording, unclear difference between answering and due diligence | Same mobile workflow with buyer-specific content and no owner-manual recommendation. Network-health and written contract/territory/exit checks plus current/former franchisee conversations replace blind growth/trust indicators. High overall scores do not erase low-answer issues. No US legal timing is imposed on Azerbaijan. |
| ROI | Weak visual hierarchy; annual/monthly relationship hard to read; arbitrary invalid entries could leave misleading output | Financial workbench: annual inputs beside a result sheet, monthly-average breakdown switch while annual ROI/payback retain units. Invalid/negative/out-of-range/unreadable/overflow input suppresses old results. Zero investment is not treated as a real zero return. Pre-tax and simple-payback assumptions explicit. Reset/example/undo and royalty URL continuity retained. |
| Françbuk | Unchecked saved wizard state, unsafe storage access, operation min-length mismatch, thrown network requests, failed saves stuck in progress, English export headers | Validated resumable six-stage intake with 20-character operation minimum, optional storage, preserved inputs after lock/failure, guarded generated content, retryable network/save states, local-language Markdown export. USTA access disclosed before input; login link returns to tool. Saving edits retains generated status instead of silently marking the document reviewed. Human review remains explicit. |

## International references: what to adapt

[Restaurant365 Franchise Brands](https://www.restaurant365.com/franchise-brands/) presents modules by operator need: finance, inventory, staffing and training. Adapt clear problem → product evidence → next action, layered compositions and readable mobile workspaces. Do not copy its customer counts, saving claims or integrations.

[HubSpot CRM](https://www.hubspot.com/products/crm) groups a larger product into understandable tasks and records. Adapt a shared navigational frame, progressive disclosure and consistent actions. The Radar is a research directory, not a fictional CRM or proof that a territory can be purchased.

The [FTC Consumer’s Guide to Buying a Franchise](https://www.ftc.gov/business-guidance/resources/consumers-guide-buying-franchise) supports questions about resources, fees/restrictions, evidence for earnings claims, current/former franchisees and specialist review. This is a due-diligence reference. US disclosure law and waiting periods are not presented as Azerbaijan requirements; no legal or investment approval is produced by these quizzes.

## Official brand evidence

All values below are US reference-market figures, not an Azerbaijan quote or territory offer. Local construction/import costs, working capital, tax, rights and actual contracting terms require direct confirmation. Check date is the research date, not a promise that a page will remain unchanged.

| Brand | Verified publication / treatment | Official source |
| --- | --- | --- |
| Five Guys | Current page seeks selected markets; $25,000 fee is not total startup investment. Old total range withheld. AZ territory unknown. | https://www.fiveguys.com/support-hub/franchise/ |
| Wendy’s | $50,000 US fee; published financial eligibility thresholds differ across official pages, so no automatic eligibility gate or old total range shown. | https://www.wendys.com/franchising/becoming-a-franchisee |
| Taco Bell | Experience/financial requirements are not total setup cost. Old total range withheld. | https://www.tacobell.com/franchise |
| Shake Shack | International licensing model; no verified public investment total used. Missing country listing does not establish available rights. | https://shakeshack.com/international-licensing |
| Dunkin’ | US reference $443,000–$1,832,500; fee $40,000. | https://www.franchising.inspirebrands.com/dunkin |
| Baskin-Robbins | US reference $307,400–$626,700; fee $25,000. | https://www.franchising.inspirebrands.com/baskin-robbins |
| Arby’s | US reference $651,550–$2,456,600; fee $37,500. Additional development fees are not represented as a local total. | https://www.franchising.inspirebrands.com/arbys |
| Kumon | US reference $101,630–$233,780; fee $2,000. | https://www.kumonfranchise.com/investment-fees |
| Gönül Kahvesi | Official application by country/city/concept; no current public total used. | https://gonulkahvesi.com/franchise-firsatlari/ |
| 7-Eleven | No readable current total/territory confirmation obtained in this audit; historical amount withheld. | https://corp.7-eleven.com/corp/franchising |

A lack of positive official Azerbaijan evidence is not proof that a brand is absent or that its territory is available. All ten records therefore remain under research. Stale global unit counts were removed.

## Implementation boundaries

Four-language Pattern A, Inter/cream/ink/red, explicit interactive colors, mobile touch targets, shared back/neighbor navigation, member gating unchanged. No protected files, new API routes, dependencies or production-data writes. Generated-document and contact requests are intercepted in tests; anonymous API gating is tested against the actual local server. Existing hotel/OTA consumers keep their scoring style and behavior.
