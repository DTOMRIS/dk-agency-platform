# TASK-0583 — Franchise UI/UX expert review

Date: 2026-12-11. Scope: public franchise landing page; reference analysis and implemented interaction design. This report does not certify operational product integrations or business results.

## Reference evidence

Official references inspected:

- [HubSpot homepage](https://www.hubspot.com/): product hierarchy, paired conversion choices, capability cards and illustrated AI workflows.
- [Restaurant365 homepage](https://www.restaurant365.com/): restaurant-specific problem framing, product demonstrations and clear transitions from a business problem to a tool.
- [Restaurant365 franchise brands](https://www.restaurant365.com/franchise-brands/): audience-specific framing; inspected through the official page text.

Actual Chromium captures were taken at **1440 × 1000** and **390 × 1000**. For both homepages, `document.documentElement.scrollWidth` equalled `clientWidth` at each tested width. Captures:

- `/private/tmp/dk-ux-hubspot-1440.png`
- `/private/tmp/dk-ux-hubspot-390.png`
- `/private/tmp/dk-ux-r365-1440.png`
- `/private/tmp/dk-ux-r365-390.png`

The mobile captures exposed cookie and chat overlays covering material content. These are observed reference states, not a claim that every visitor sees the same overlays. The supplied owner screenshots additionally informed the restrained borders, generous spacing and workflow storytelling direction.

## Design decisions

The implementation adopts the references' useful principles rather than their assets, copy, metrics or commercial claims: a clear main proposition, an immediate primary action, a secondary consultation option, concrete product outputs, and a visible route from intent to action.

DK uses its approved **Inter, warm cream, ink and red** system. Three journeys address brand owners, franchise buyers and restaurant operators. Existing readiness, ROI, buyer checklist and manual tools remain the actual destinations. Operations links lead to existing food-cost, P&L, staffing and KAZAN routes; OCAQ is offered through a demo request, not represented as automatic activation.

The hero depicts a labeled workflow rather than fabricated account activity. The interactive preview changes input, expected output type and next action. ROI remains a deterministic calculation, with no autonomous-agent or guaranteed-return claim. Franşbook access is labeled with its plan requirement. Resources use the existing server-rendered content slot.

## Responsive and interaction review

- Breakpoints: 1100px, 800px and 540px, with an additional wide-screen adjustment above 1440px.
- Desktop: two-column hero; three audience cards; module introduction beside a 2×2 capability grid; preview controls beside their content.
- Tablet/mobile: content stacks; preview controls become a vertical list at narrow widths; CTAs expand to usable full-width rows; the workflow illustration loses floating decoration that could obstruct content.
- Navigation: locale-aware home link, in-page tool anchor, existing route links and consultation actions. The global site header/footer remain in place.
- Keyboard: native links/buttons/details; visible `:focus-visible` outlines. Preview controls use `aria-pressed` and `aria-controls`, not incomplete ARIA tab semantics. Updated content is announced through a polite live region. FAQ uses native expandable details.
- Meaningful mobile text was increased to at least 12px, with main body content generally 13px or above. Eyebrows and compact labels use 11px where appropriate.
- Reduced motion disables component transitions and hover translation. Global decorative snow and floating assistants are suppressed for franchise flows by the parent integration.
- Parent integration added hydration-aware contact controls and minimum 44px interaction targets after this component handoff.

## Implementation and verification boundary

Actual implementation files:

- `components/franchise/FranchiseSaasLanding.tsx`
- `components/franchise/franchiseSaas.module.css`
- `app/[locale]/franchise/page.tsx`
- `components/layout/PublicChrome.tsx`
- `messages/{az,en,ru,tr}.json`
- `e2e/franchise-saas.spec.ts`

The component and stylesheet were formatted for review. Component ESLint and `git diff --check` passed at specialist handoff. The parent owns final production-build screenshots and the combined browser/full-validator results; those results should be recorded with the release evidence rather than inferred from this design report.

Measured facts include reference viewport dimensions, absence of horizontal overflow in those four captures, source-level responsive behavior, explicit interaction semantics and the handoff lint result. Visual polish and clarity remain design judgments. There is no measured basis to claim that DK exceeds either reference in overall quality or conversion performance; user review and real usage determine that outcome.
