# Sharing and layout completion report

## Result

Implemented the supplied copy, share-image metadata, service names, and targeted pre-call and booking layout corrections. Existing styleguide sections were updated in place; none were added, removed, or renamed. Primary buttons retain charcoal text on orange.

## Changed files

Paths below are relative to `artifacts/landed-local/`.

| File | Change |
| --- | --- |
| `src/config/site.ts` | Default description, share image and alt text; sample receptionist system name. |
| `src/config/services.ts` | Service 01 and 06 names only; numbers, outcomes, bodies and bullets preserved. |
| `src/layouts/BaseLayout.astro` | Existing title-suffix handling supports the exact requested home title. |
| `src/pages/index.astro` | Exact home title; approved FAQ and its structured data preserved. |
| `src/pages/before-our-call.astro` | Page-specific share image and alt; stretching tickets, pinned consultation total, exact fit copy, full-width questions. |
| `src/pages/styleguide.astro` | Existing typography, service, ticket and booking examples and usage notes updated. |
| `src/components/JobTicket.astro` | Opt-in consultation flex layout with pinned total; agenda last-baseline alignment. |
| `src/components/BookingEmbed.astro` | Full-width centered contact paragraph; calendar, fallback and guidance retain their existing maximum width. |
| `scripts/verify-static.mjs` | Exact metadata and FAQ checks, every-page image/alt checks, supplied PNG verification, legacy-image absence, names, fit copy, total, and contact-width guard. |
| `public/og-landed-local.png` | Supplied image added unchanged. |
| `public/og-before-our-call.png` | Supplied image added unchanged. |
| `public/og-image.png` | Deleted. |
| `scripts/render-og.mjs` | Obsolete generator deleted; supplied images were not regenerated. |
| `SHARING-LAYOUT-REPORT.md` | This report. |

Project wording constraints were also recorded in `.agents/memory/MEMORY.md` and `.agents/memory/seo-identity.md`.

`book.astro`, the shared service renderer, preparation checklist copy and behavior, booking destinations, and agenda-card geometry were not changed.

## Every non-FAQ wording change

1. **Home title**: replaced the old title beginning “AI Receptionist…” with **Landed Local | More Booked Jobs for Local Service Businesses**. This updates `<title>`, `og:title`, and `twitter:title`.
2. **Default description**: “builds the AI systems that fix it” became “builds the systems that fix it.” The home description and its Open Graph/Twitter equivalents now match the supplied description exactly.
3. **Default image alt**: removed “AI” from the shared description, now **Landed Local — Land more local jobs. Systems for local service businesses**, for both Open Graph and Twitter.
4. **Service 01**: “AI Receptionist” became **Virtual Receptionist** in shared configuration, updating desktop cards, phone accordions, and styleguide service examples.
5. **Service 06**: “Custom AI Tools” became **Custom Tools** across the same presentations.
6. **Sample result system**: “AI receptionist + speed-to-lead” became **Virtual receptionist + speed-to-lead**. This appears in the existing styleguide result-ticket examples; the optional home case-study section remains off.
7. **Styleguide typography samples**: “build the AI system that fixes it” became “build the system that fixes it,” on all three existing background examples.
8. **Styleguide service usage note**: “Custom AI Tools is no longer full width” became “Custom Tools is no longer full width.”
9. **Obsolete generator**: removed the old image-generation source containing “AI systems for local service businesses,” together with its obsolete output image.

The pre-call image alt is exactly **Before our call: a 5-minute video from Landed Local**.

The exact question **Will callers know it's AI?** and its original answer remain unchanged in the home and styleguide FAQs and their FAQ structured data. A built-output scan checks all HTML, including page heads, alt text, accessible labels, and JSON-LD, for any other standalone occurrence. Historical internal reports are not rendered website content and were left unchanged.

## Verification

- Static build passed.
- `verify:static` passed.
- Astro type checks passed with zero errors, warnings, or hints.
- `git diff --check` passed.
- Checked `/`, `/book`, `/before-our-call`, and the relevant existing `/styleguide` sections at **375px and 1440px** in a browser.
- Both service presentations show the new names. Phone accordions opened and displayed their existing bullets; no horizontal overflow was found.
- At 1440px, the pre-call tickets measured **585px each**, with the consultation total pinned at the bottom. At 375px, they stack at natural heights.
- All three good-fit statements stay on one line at 1440px; both fit columns end level.
- The pre-call FAQ measured **1096px wide**, matching the outside edges of the work-order pair.
- Preparation boxes toggle when their labels are clicked and were restored to unchecked. The browser test could not verify keyboard Space because its key simulation also failed on a temporary native checkbox; native checkbox keyboard semantics and existing focus styles were preserved.
- Agenda values remain non-wrapping and visually align with the final label line at both widths. Exact baseline measurements were inconclusive because the ticket is rotated; screenshots show the requested final-line placement. Size, tilt, position and desktop space below the ticket were left unchanged.
- The browser pass caught the global paragraph-width limit pulling the booking contact left. A targeted `max-width: none` override fixed it, confirmed with a final 1440px screenshot. Static checks now guard this override. The same shared fix applies to the styleguide booking examples; the 375px contact was already centered.
- The final screenshot's third-party calendar was still loading at capture time. The browser interaction pass independently reached the ready calendar; booking code was not changed and the fallback link remains available.

## Share images and hidden-page checks

Every full page uses the absolute shared image URL, except `/before-our-call`, which uses its dedicated absolute image URL. PNG type, 1200×630 dimensions, `summary_large_image`, and both alt tags are checked. Redirect stubs have no Open Graph head and do not reference the retired image.

Both supplied images return **HTTP 200, image/png** from the workspace server and match the supplied bytes, including in the static build. Their SHA-256 values are:

- Shared image: `90d98b3759439bd20605a3e11c103409a3df71dca42746b5c9e3d5039026828a`
- Pre-call image: `a62595af8995bee7484679298b41701eac75a59c6b47f2936a2252da9a257141`

**Published-site limitation:** direct requests to `https://www.landedlocal.com/og-landed-local.png` and `https://www.landedlocal.com/og-before-our-call.png` returned **404** during this work. The implementation and files are ready in the task branch, but these changes were not published. Public HTTP-200 confirmation must follow the normal merge/release process.

The hidden page remains **`noindex, nofollow`**, has no incoming navigation links, is absent from both sitemap outputs, and retains its phone link and footer without adding booking prompts.
