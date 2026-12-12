# Product page reference map — TASK-0586

Owner approved the franchise studio and asks to carry the same quality into other DK pages. Read current routes and functionality before mapping visual references. Official pages inspected 12 December 2026.

| DK page | Official reference | Adaptation and execution |
| --- | --- | --- |
| /toolkit | https://www.hubspot.com/free-business-tools and https://www.restaurant365.com/resource-category/calculators/ | Implemented in this task: compact search-first product hero, canonical working food-cost example on layered plates, featured outcomes, existing filterable catalog, real Excel previews. Search removes promotional distractions; native keyboard tabs preserve discoverability. |
| /tanitim | https://www.restaurant365.com/operations/ | Next contained redesign: operating margin → staffing → shift control chapters, existing food-cost calculator and one diagnosis action. This route serves standalone HTML with its own chrome, not the App Router page design; migrate deliberately rather than duplicate shared navigation. |
| OCAQ within /tanitim | https://www.restaurant365.com/workforce/logbook/ | Shift handover example and request-demo story. No separate /ocaq route exists. Current #p-ocaq tab requires a click to activate; do not advertise a hash link into a hidden panel until initial hash activation works. Do not imply available POS/payroll or automatic inventory sync. |
| /pricing and /qiymet | https://www.hubspot.com/pricing/suite and https://www.restaurant365.com/pricing/ | Consolidate two current implementations onto one plan source and shared presentation, then align current/coming features, access conditions and quote-only help. Financial/product policy requires source reconciliation before visual rollout; no invented fees. |
| /kazan-ai | https://www.hubspot.com/products/artificial-intelligence/breeze-ai-assistant | Put actionable example prompts beside composer; preserve existing query/P&L/readiness context. Actual tool links alongside desktop and below mobile. No implied access to the visitor's private data or autonomous operations. |

## Book source
New shared catalog entry Markanı çoxalt verified at https://tqta.az/kitablar/markani-coxalt (HTTP 200, 12 December 2026). Visible catalog: 52 fəsil, 99 AZN; representative descriptions avoid the unsupported comparative “first in Azerbaijani” claim. Sample https://tqta.az/kitab/fr-101 also HTTP 200. Author Doğan Tomris. Original cover copied without edits from the TQTA source repository `egitim-sistemi/public/kitab-qapaq/markani-coxalt.webp`; no generated imitation. Reading, payment and subsequent editions remain on TQTA. No production writes.

## Practical findings
- Existing franchise recommendation selected the opening book because `franchise` was grouped with opening keywords. Franchise-specific recommendation now takes priority and targets Markanı çoxalt.
- Toolkit's previous 45% hero was a static illustration; the replacement uses the same food-cost example and formula as the real tool, not a pricing promise.
- Toolkit and franchise are same-app pages, while /tanitim is standalone HTML. Reusing JSX components there directly would fail without route migration.
