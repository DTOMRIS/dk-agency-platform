# Franchise Studio — reference inspection and original asset

TASK-0585,12December2026. Owner rejects the previous cartoon/quiz-first composition and supplies Restaurant365 franchise Inventory/Accounting screenshots to clarify desired product art direction.

## Reference inspection
- Official sources: https://www.restaurant365.com/franchise-brands/ and https://www.hubspot.com/ . Previous real1440/390 captures and the independent Astra review were re-read.
- Read-only rendered Chromium inspection of R365 franchise Inventory, Accounting and Workforce sections at1440/390 recorded DOM, computed styles, bounding boxes, image URLs and current animation state. Evidence: /private/tmp/dk-0585-reference-inspection.json and /private/tmp/dk-r365-inspect-{inventory,accounting,staff}-{1440,390}.png.
- Measured section headings44px/800desktop,32pxmobile;1312pxdesktopinnercontainer,342pxmobile. Product pictures are composited PNG artworks: the backdrop, floating panel and shadows are inside the bitmap (computed image box-shadow:none). Elementor widget transition durations include0.3/0.4seconds. No active Web Animations appeared at the captured settled states; this does not prove the page has no entry effects.
- Adopt the alternating visual/text chapter rhythm, negative space, muted rear plates and purposeful result layers. Implement our own functional HTML controls and outputs; do not reuse their images, customer names, claims or integration logos.

## New visual direction
Original restaurant photography + concise product promise + working royalty/profit panel, followed by alternating assessment, manual and recipe-cost chapters. The chapters use existing functions and actual tool destinations. Every illustrative dataset is labeled; no POS, inventory synchronization or autonomous branch execution is implied. Entrance motion respects reduced-motion and the content remains visible without animation support.

## Original generated image
- Built-in image_gen mode; no API/CLI fallback.
- Final project asset: public/images/franchise/franchise-studio-service-v1.webp,1855×848,133226bytes. Format-only WebP encoding quality88; no crop or semantic edit. Original retained at /Users/Dogan/.codex/generated_images/01a26357-6b61-70f1-a13b-19a32df38659/exec-b1835d9d-3457-4488-a9a2-9c3dce5af780.png.
- Fictional representative restaurant scene. It is not a photograph of a DK customer and provides no testimonial evidence. Visible/accessible copy identifies the representative visual.

Final prompt used:

> Use case: photorealistic-natural. Asset type: original editorial restaurant service photograph for a premium B2B restaurant/franchise SaaS landing page, wide landscape composition, approximately 2.2:1, high resolution. Scene: a sophisticated working restaurant with an open kitchen during evening service, tactile olive ceramic tiles, copper pendant lights, practical warm kitchen lighting and very subtle steam, authentic premium hospitality atmosphere. Subject: fictional Azerbaijani female restaurateur in her mid-40s, natural confident and approachable expression, dark olive or black apron over an off-white linen shirt, observing service rather than posing for a corporate headshot. Do not depict any real identifiable person. Composition is critical: her face centered at approximately 51% of image width and 30% of image height, upper body and hands naturally visible in the middle zone, softly blurred staff/service in the distant background. The LEFT 38% must be calm, dark, moody negative space for white website copy; RIGHT edge also subdued to sit behind a separate real HTML product panel. Keep face clear in central 40–63% band. Cinematic but candid documentary photograph, natural skin texture, realistic anatomy, high-end hospitality brand art direction, restrained earthy palette, gentle film grain. Entire image is a photograph, no UI or charts, no floating symbols, no graduation or certificate motifs, no cartoon, no text, no lettering, no logos, no watermarks. Avoid glossy stock-photo smiling-to-camera staging. This is representative concept photography, not a client testimonial.
