# Six-service update

## Changed files

- `src/config/services.ts`: shared six-service lineup for Home and the existing styleguide sample; exact approved Ads That Book Jobs copy at 03.
- `src/pages/index.astro`: imported the shared lineup, updated the service heading and added Ads That Book Jobs to the page title's service list.
- `src/components/ServiceGrid.astro`: retained input order and removed the full-width card option; existing card styles, teal checks, phone details, and booking links remain.
- `src/pages/styleguide.astro`: used the same six-service data, updated existing heading samples, and added the six-card usage note within the existing service-grid section. No sections were added, removed, or renamed.
- `scripts/verify-static.mjs`: updated expected title and heading; added checks for both service presentations, order, numbers, exact advertising copy, four checks, and no full-width service cards.
- `../../replit.md`: inserted Ads That Book Jobs third in the project description's service list.
- `SERVICE-UPDATE-REPORT.md`: this implementation and verification report.

## Every service-count and service-list change

1. Homepage heading: “Five ways we fix the leaks” → “Six ways we land you more jobs”. The supporting line remains “We start with the one costing you the most.”
2. Styleguide type-scale heading: the same replacement, rendered on all three existing background samples.
3. Homepage lineup: five services → six, ordered AI Receptionist; Speed-to-Lead & Reactivation; Ads That Book Jobs; Workflow Automation; CRM Buildout; Custom AI Tools. The last three changed from 03–05 to 04–06. Their wording did not change.
4. Styleguide service sample: the previous 01/05 subset became the full shared 01–06 lineup. Custom AI Tools no longer spans both columns.
5. Existing service-grid section: usage note now explicitly describes six cards, three desktop rows of two, phone tap-to-open rows, and no full-width Custom AI Tools card.
6. Homepage title: added “Ads That Book Jobs” after “Lead Follow-Up”, before “Automation”. The shared layout automatically applies the title to Open Graph and Twitter titles.
7. Project description: added Ads That Book Jobs as the third service.
8. Static verification expectations: replaced the old five-way heading and old title with their new equivalents.

## Audit and preserved content

- Audited page source and built HTML, including metadata, share tags, footer, configuration, and hidden pre-call content.
- The shared footer, generic descriptions and share descriptions, image alt text, and business schema contain no five-service count or exhaustive service list requiring changes; they remain unchanged.
- The hidden pre-call page contains “five or six figures a year”, which is general fit/investment copy, not a service count. It remains unchanged, as do general pricing and cost copy elsewhere.
- No ad-platform names, ad-spend, budget, or price details were added to Ads That Book Jobs or elsewhere. Existing compatibility names such as Google Calendar and the pre-call Google Meet reference remain unrelated to advertising.
- `/before-our-call` retains `noindex, nofollow`, no navigation or incoming site links, and no sitemap entry. The sitemap still contains only `/`, `/book`, and `/privacy`; its policy was not edited.
- The moved cards had no per-card IDs or anchors. Existing page links and phone booking links remain unchanged.

## Verification

- Static build passed.
- `verify:static` passed, including six cards and six native details rows on Home and the styleguide, exact ad copy and four check icons in both presentations, metadata, hidden-page directives, sitemap, and booking destinations.
- Astro type check passed: zero errors, warnings, or hints.
- Inspected Home and `/styleguide` at **375px**: one column in 01–06 order with Ads That Book Jobs at 03; existing native tap-to-open presentation retained. The homepage heading wraps without overflow.
- Inspected Home and `/styleguide` at **1440px**: three rows of two cards, equal heights within each row, and no full-width card. Ads That Book Jobs uses the existing label/title/body/check styling.
- The styleguide's existing typography samples use the updated heading; its service sample uses the exact same data as Home.
- Screenshots confirmed static layout; native details behavior and booking targets were preserved in source, not exercised through a new end-to-end browser run.
