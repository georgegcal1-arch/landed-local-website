# Pre-call booking flow update

## Status

The page, booking, styleguide and automated-check changes are implemented. Browser verification at 375px and 1440px passed for layout, keyboard activation, calendar jumps, reduced-motion scrolling, copy, hidden-page rules and simulated booking redirects.

**Video verified:** the user supplied replacement video ID `qAN-nmc-kUE`. Its 1280×720 thumbnail loads, the YouTube player starts on activation, the video continues playing, and the “Sound familiar?” chapter seeks to about 1:53. The YouTube link opens in a new tab at `https://www.youtube.com/watch?v=qAN-nmc-kUE`.

## Copy occurrences changed

The standalone word “AI” was removed from these three body-copy occurrences on `/before-our-call`:

1. Consultation: “Whether AI can fix it, and what that would look like” → “Whether it's something we can fix, and what that would look like”.
2. Fit guidance: “You're only curious about AI in general” → “You're not looking to fix anything right now”.
3. Sales-call answer: “No. It's a diagnosis. If AI isn't the right fix yet, I'll tell you.” → “No. It's a diagnosis. If we're not the right fix yet, I'll tell you.”

Two additional metadata occurrences were changed **only on the pre-call page**:

4. `og:image:alt`: “AI systems for local service businesses” → “Systems for local service businesses”.
5. `twitter:image:alt`: the same scoped replacement.

The page title and description had no standalone “AI” occurrences. Other pages keep their existing shared image-alt metadata.

The “if you can” qualification was removed from the computer-joining step. The separate technical FAQ answer “No. If you can text and email, you can use what we build.” is preserved because the brief explicitly requires the other three FAQ answers to stay unchanged.

## Booking behavior

- Namespace: `landed-local-0`, the existing inline calendar namespace on `/book`.
- Events: `bookingSuccessfulV2` and legacy `bookingSuccessful`, registered before the inline calendar instruction.
- Listener attachment and each event firing produce short console messages without booking data.
- Only a new booking in the `/book` embed redirects the top-level tab, once, to `/before-our-call` without query data.
- Reschedules and cancellations are ignored. Styleguide calendars do not redirect.
- The direct Cal.com fallback is unchanged and still opens a new tab.
- The desktop header jumps to `#pick-a-time` only on `/book`; other pages continue to link to `/book`. Mobile header visibility is unchanged.

## Verification

Passed:

- `pnpm --filter @workspace/landed-local run typecheck` — no errors or warnings.
- `pnpm --filter @workspace/landed-local run build`.
- `pnpm --filter @workspace/landed-local run verify:static`.
- `pnpm --filter @workspace/landed-local run verify:booking-redirect`.
- `pnpm --filter @workspace/landed-local run verify:precall-video`.
- Browser inspection of `/before-our-call`, `/book`, and the affected `/styleguide` examples at 375px and 1440px.
- On `/before-our-call`, the replacement thumbnail loaded at both widths, playback advanced in the live YouTube player after click, and the chapter seek landed at 113.78 seconds.
- Desktop first-screen video layout; thumbnail-first behavior and keyboard activation; chapter-first activation at 1:53; the before/after-ready seek logic in isolated player tests.
- Calendar jump without reloading, visible heading below the sticky header, instant reduced-motion scrolling, outlined after-booking numbers, preparation-note placement, four consultation items and six preparation boxes.
- Simulated namespaced event redirects, duplicate suppression, and non-redirecting reschedule/cancellation payloads. No real appointments were created.
- `noindex, nofollow`, no incoming navigation/footer links, and exclusion from the sitemap. Existing styleguide sections were not added, removed or renamed.

## Changed files

Paths below are relative to `artifacts/landed-local/`.

Pages:
- `src/pages/before-our-call.astro` — introduction, editable video constants, copy, work orders, contact and scoped metadata.
- `src/pages/styleguide.astro` — matching examples and usage notes within existing sections.

Components and layout:
- `src/components/PreCallVideo.astro` — responsive thumbnail-first video and chapters.
- `src/components/PreCallSteps.astro` — shared preparation step cards.
- `src/components/PreparationChecklist.astro` — note before the six interactive rows.
- `src/components/BookSection.astro` — primary calendar jump and stable destination.
- `src/components/BookingEmbed.astro` — larger outlined after-booking numbers.
- `src/components/shell/Header.astro` — page-specific booking destination.
- `src/layouts/BaseLayout.astro` — optional page-scoped social image-alt override.

Configuration and behavior:
- `src/config/pre-call.ts` — shared pre-call card and work-order copy.
- `src/config/site.ts` — after-booking step 02 and obsolete Loom setting removal.
- `src/scripts/precall-video.ts` — activated playback, thumbnail fallback and chapter seeking.
- `src/scripts/shell.ts` — calendar jump with reduced-motion support.
- `src/scripts/booking-embed.ts` — page-scoped namespaced listener registration and top-level navigation.
- `src/scripts/booking-success.ts` — both event variants, duplicate and non-new-booking guards.

Checks:
- `scripts/verify-static.mjs` — copy, metadata, hidden-page rules and example parity.
- `scripts/verify-booking-redirect.mjs` — event variants, guards, logging and privacy.
- `scripts/verify-precall-video.mjs` — player lifecycle, thumbnails, empty state and chapter seeking.
- `package.json` — video verification command.
- `BOOKING-FLOW-REPORT.md` — this report.
