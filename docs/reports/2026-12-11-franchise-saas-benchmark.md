# Franchise SaaS — restaurant operations and product benchmark

Date: 2026-12-11. Task: TASK-0583. Read-only research; no production records changed.

## Product conclusion

DK's franchise landing should explain the complete growth lifecycle: evaluate a concept, standardize the business, and organize execution. Preserve the different journeys of a brand owner and a prospective franchise buyer, and add a clear path for existing operators. A premium SaaS presentation must distinguish free tools, AI assistance, plan-gated work and a sales-led demonstration. It must not imply that DK already provides an integrated ERP, autonomous restaurant agents or self-service OCAQ dashboards.

## Sources and transferable principles

Sources were opened on 2026-12-11. These observations describe the pages observed, not an independently verified release date.

The UI/UX specialist also inspected the rendered references with Playwright at 1440px and 390px. Evidence: `/private/tmp/dk-ux-hubspot-1440.png`, `/private/tmp/dk-ux-hubspot-390.png`, `/private/tmp/dk-ux-r365-1440.png`, `/private/tmp/dk-ux-r365-390.png`. Those reference captures had no horizontal overflow. At 390px, HubSpot's cookie notice and chat control compete for space; R365 keeps its demo header, hero actions and product preview readable, while a cookie overlay still consumes the lower viewport. DK should retain the clear mobile hierarchy without reproducing the overlapping overlays. Browser inspection succeeded through the approved Playwright workflow; availability of a separate CUA host was not a limitation on this evidence.

- [Restaurant365 homepage](https://www.restaurant365.com/): organizes accounting, inventory and workforce around operational outcomes, supported by product screens and demo actions. DK should connect its tools to decisions, rather than present an undifferentiated directory.
- [Restaurant365 franchise](https://www.restaurant365.com/franchise-brands/): frames its offering around repeatable standards and location performance. Its integration, accounting, training and payroll claims belong to R365; they are not evidence of DK capabilities.
- [R365 AI](https://www.restaurant365.com/ai/): illustrates specific operational tasks and labels AI Advisor and AI Scheduling Early Access. Capability status should be explicit on DK too.
- [R365 mobile](https://www.restaurant365.com/mobile-app/): explains different employee and manager actions. Mobile communication should describe the user's task, not merely a smaller dashboard screenshot. DK should not claim a native app from this reference.
- [HubSpot homepage](https://www.hubspot.com/): shows a coherent product family with distinct demo and product-entry paths. Adopt clear entry choices and consistent module presentation; do not transfer its customer counts or success metrics.
- [HubSpot Agent Hub](https://www.hubspot.com/products/artificial-intelligence): ties AI to customer context. For DK, name the input and output of each existing AI assistant; do not call it an autonomous agent platform without execution and monitoring capabilities.

## Current DK capabilities verified in source

| Capability | Source evidence | Honest landing language / destination |
|---|---|---|
| Brand readiness | `lib/data/franchiseReadiness.ts`; `components/franchise/ReadinessQuiz.tsx` | 12-question self-assessment at `/franchise/hazirliq-testi`; not certification |
| Buyer diligence | `lib/data/franchiseBuyer.ts`; `components/franchise/BuyerChecklist.tsx` | Nine areas of self-reported checks at `/franchise/alici-cheklisti`; not document verification |
| Franchise economics | `lib/data/franchiseRoi.ts`; `components/franchise/RoiCalculator.tsx` | User-input scenario at `/franchise/roi-kalkulyatoru`; annual revenue/profit and payback in months, not guaranteed returns |
| Operating manual draft | `lib/data/franchbookOutline.ts`; `components/franchise/FranchbookGenerator.tsx`; `app/api/franchise/franchbook/route.ts` | 20-section AI draft, editable and downloadable; auth and plan access apply; `/franchise/francbuk-generatoru` |
| Franchise research | `lib/data/franchiseDirectory/brands.ts`; `components/franchise/FranchiseRadarCatalog.tsx` | Research catalog at `/franchise/radar`; not an authorized-brand sales marketplace |
| Restaurant assistance | `components/kazan-ai/KazanAiChatClient.tsx`; `lib/kazan-ai/knowledge-base.ts` | KAZAN AI chat and tool guidance at `/kazan-ai`; not automatic operational execution |
| Free decision tools | `lib/toolkit/tool-directory.ts` | 17 unique catalog tools; relevant direct links include food cost, P&L, delivery, menu matrix and staffing |
| OCAQ | `components/home/PlatformCards.tsx`; `components/home/v2/QuickAccess.tsx` | Sales-led demonstration/contact. Source explicitly notes it is not self-served. `/dashboard` is admin-only and must not be a visitor's product-entry CTA |

Franchbook's source outline includes operating procedures, staffing, training, accounting, targets, opening, chain management, brand identity, quality controls and audits. These are generated manual sections, not evidence that the platform executes all those workflows.

## Recommended page content and workflows now

1. Explain the outcome: establish whether the brand can scale, calculate one unit's economics, and prepare a first operating-standard draft. Give one clear free starting action and a separate demonstration/contact action.
2. Offer three goals: grow my brand; investigate buying a franchise; organize existing branches. Keep every route available without forcing visitors into a generic account or sales funnel.
3. Brand-owner path: readiness answers → weak areas → manual draft → human review. Buyer path: brand research → supporting-document questions → own ROI scenario → consultation. Operator path: cost and margin tools → operational plan → OCAQ demonstration.
4. For each module, show purpose, output, access requirement and an actual destination. Labels such as free, AI report, plan access and demonstration should appear before a long form.
5. Tie operational education to real books, published articles and franchise news. If live resources are unavailable, do not substitute invented content or activity.
6. Give financial units and periods explicitly. The ROI function uses annual revenue and profit, while payback is expressed in months. Royalty and advertising contributions are calculated from revenue. Example values must be marked as examples and must not be presented as customer performance.
7. Collect contact requests through the existing real message flow. WhatsApp is an alternative channel; opening it is not proof of message delivery. Only show success after a server-confirmed save or delivery.

## Restaurant expert: missing features to consider for later product work

The following are recommendations requiring separate implementation and verification. They must not appear as currently available features on the landing page.

| Proposed capability | Restaurant/franchise need | Minimum implementation before a live claim |
|---|---|---|
| Royalty and advertising-fund ledger | Avoid disputed calculations and unexplained deductions | Contract-specific rate/base, period close, supporting sales input, adjustments, review and auditable statement; no bank collection claim without integration |
| Territory management | Track exclusivity and proposed locations | Agreement-linked boundaries, approval process, overlap warnings and source records; no legal rights inferred from a map |
| Franchise onboarding | Turn an approved partner into a repeatable opening | Owner, due date, dependencies, required evidence and documented sign-off for each opening milestone |
| SOP versioning and acknowledgement | Ensure every branch follows the approved recipe/service process | Published versions, effective dates, authorized editor/reviewer, staff acknowledgement and historical record |
| Multiunit exceptions | Show where an operator must act today | Per-branch data access, comparable periods/units, explicit missing-data handling, responsible person, resolution and audit history |
| Operational checks and evidence | Make opening/closing and food-safety routines traceable | Role assignments, checklist completion, photos/documents where justified, escalation, review and retention policy |
| Training records | Reduce inconsistent execution and onboarding gaps | Assigned material, completion and competence assessment; do not label reading a guide as certification |
| Compliance support | Keep obligations visible without pretending automatic legal compliance | Locally reviewed requirements, jurisdiction/version, evidence and responsible person. AQTA source-of-truth wording must be preserved |
| Recipe and purchasing controls | Find ingredient-price drift, yield loss and waste | Standardized units/yields, dated supplier prices, actual counts and traceable changes before claiming actual-vs-theoretical cost |
| Data imports/integrations | Reduce repeated entry | Named supported source, consent, mapping, reconciliation, error/retry and data freshness before displaying a connector logo |

Recommended sequence: traceable operational exceptions and SOP ownership first; validated imports and location comparisons next; contractual royalty/territory workflows after the data and authorization foundation exists.

## Claims and content guardrails

- Do not reuse HubSpot/R365 customer logos, reduction percentages, customer counts, testimonials or business results as DK proof.
- Do not imply POS, bank, payroll, inventory or accounting synchronization. The investigated DK tools provide user-input decision support, not those integrations.
- Name KAZAN and Franchbook as assistants with a defined task. Continuous monitoring, automatic outreach, contract approval and autonomous scheduling require separate real systems.
- An AI-generated manual is an initial draft requiring human operational and legal review; it is not a franchise contract, certification or validated operating standard.
- Radar is research. Some source notes reference 2024–2025; without revalidating each brand, avoid “2026 verified opportunities,” territorial availability and official-partner language.
- Keep OCAQ demonstration separate from member access and the admin dashboard. Do not show fabricated live branches, alerts, completions or profit signals.
- A polished landing is not a completed new franchise SaaS backend. Existing and proposed capabilities must remain visibly distinct.

## Independent findings outside the requested design

1. `app/api/franchise/readiness-report/route.ts` contains a legacy Gemini fallback, while the current canonical architecture describes DeepSeek + Claude. This is existing provider-contract debt, not authorization to refactor it during this visual task.
2. Radar's static source notes are not sufficient to claim current territorial availability. Keep the research disclaimer and do not turn the catalog into implied representation.
3. The most important OCAQ access constraint is documented directly in `components/home/PlatformCards.tsx`: an admin dashboard is not an end-user self-service product. Preserve that boundary in all page CTAs.

## Independent review of emerging TASK-0583 source

Reviewed `components/franchise/FranchiseSaasLanding.tsx` and the updated route composition while translations were still being prepared. This is a product/source review, not the final browser or claim-language sign-off.

The proposed hierarchy matches the brief: three user goals, four real tool modules with access/output descriptions, interactive workflow previews, operating process, live resource composition, FAQs and concrete tool/contact actions. No new integration or autonomous execution is implemented by this component.

Three targeted checks before release:

1. ROI is a deterministic calculator. Its position in the AI workbench must not suggest AI valuation or AI-generated economics. Explicitly identify the calculation or use KAZAN as the actual assistant example.
2. The operator path opens `/toolkit`. Its text should name relevant cost/P&L/staffing decisions and explain the sales-led OCAQ demonstration separately so it does not imply a live multiunit control panel.
3. The hero uses check icons for every preview step and a floating check. Nearby copy must identify this as a workflow example rather than a completed analysis, verified readiness or approval.

Follow-up AZ copy review: PASS for product correctness. The copy distinguishes annual calculator outputs from AI assistance, labels the interactive preview as a workflow example rather than a real result, states Franchbook's Usta access, and explains OCAQ's sales-led demonstration. It contains no imported customer results, fake integrations or autonomous management claims. Optional editorial polish: identify the hero diagram as an example too, and express FAQs around what users can accomplish rather than leading several answers with negation.
