# Marketplace design review — TASK-0582

Owner screenshot: oversized assessment precedes discovery; snow crosses text, global KAZAN covers form. Books exist/live but lack visible home/marketplace entry.

Reference: https://www.smergers.com/foodservice-outlets-for-sale-and-investment-in-azerbaijan/c477s413b/ . Useful principles: listing-first discovery, filters, compact business facts and clear contact. We do not copy their listings or numerical profile scores. Their FAQ clarifies the limits of platform diligence: https://www.smergers.com/faq/what-level-of-due-diligence-does-smergers-conduct-on-the-businessesmember/28/ .

DK implementation: current asking price and seller-entered monthly facts only; absent facts stay absent. Desktop sidebar and row cards, mobile filters with URL/back behavior. Optional three-step preliminary check opens as an accessible dialog; calculation logic unchanged. No static verification badge. Decorative/global overlays are suppressed in marketplace flows. Real TQTA catalog reused for home discovery and marketplace resource links.

No protected files, live listing data or schema changed. Runtime/visual validation recorded in task card.


## Validation/evidence
17/17 targeted Chromium scenarios passed; dk-validator8/8 PASS; no new strict TypeScript diagnostics. Direct SELECT found20submitted listings and no visible approved listings. Real empty-state screenshot and explicitly labeled sample-layout screenshots were both inspected. Samples were injected only in browser test responses, never written to production. Home cover images were checked complete/naturalWidth>0 before screenshot.
