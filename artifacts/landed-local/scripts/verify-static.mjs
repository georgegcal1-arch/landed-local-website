// Run after `pnpm --filter @workspace/landed-local run build`.
import assert from "node:assert/strict";
import { readFile, readdir, access } from "node:fs/promises";

const root = new URL("../", import.meta.url);
const dist = new URL("dist/", root);
const read = (path) => readFile(new URL(path, dist), "utf8");
const decode = (text) => text.replace(/&#39;|&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
const visible = (html) => decode(html.replace(/<(script|style|svg)\b[^>]*>[\s\S]*?<\/\1>/g, "").replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").replace(/\s+([,.!?;:])/g, "$1").trim();
const meta = (html, name) => html.match(new RegExp(`<meta (?:name|property)="${name}" content="([^"]*)"`))?.[1];
const pages = {
  "index.html": "Landed Local | More Booked Jobs for Local Service Businesses",
  "book/index.html": "Book a Consultation | Landed Local",
  "privacy/index.html": "Privacy | Landed Local",
  "terms/index.html": "Terms | Landed Local",
  "calculator/index.html": "What&#39;s Slipping Through the Cracks? | Landed Local",
  "before-our-call/index.html": "Before Our Consultation | Landed Local",
};
for (const [file, title] of Object.entries(pages)) {
  const html = await read(file);
  assert.equal(html.match(/<title>(.*?)<\/title>/)?.[1], title, file);
  assert.equal((html.match(/<h1\b/g) || []).length, 1, `${file}: single h1`);
  assert.ok(meta(html, "description")?.length > 50, `${file}: description`);
  assert.equal(decode(meta(html, "og:title")), decode(title));
  assert.equal(meta(html, "og:image:width"), "1200");
  assert.equal(meta(html, "og:image:height"), "630");
}
const home = await read("index.html");
const book = await read("book/index.html");
const bookStyles = book + (await Promise.all(
  [...book.matchAll(/<link rel="stylesheet" href="([^"]+)"/g)]
    .map(match => read(match[1].replace(/^\//, ""))),
)).join("\n");
const preCall = await read("before-our-call/index.html");
const privacy = await read("privacy/index.html");
const terms = await read("terms/index.html");
const homeDescription = "Landed Local finds where local service businesses lose jobs and time, then builds the systems that fix it. Book a 30-minute consultation with George.";
const bookDescription = "Book a 30-minute consultation with George to find where jobs slip through, what that costs, and what to fix first.";
for (const [html, title, description] of [
  [home, pages["index.html"], homeDescription],
  [book, pages["book/index.html"], bookDescription],
]) {
  assert.equal(meta(html, "description"), description);
  assert.equal(decode(meta(html, "og:title")), decode(title));
  assert.equal(meta(html, "twitter:title"), title);
  assert.equal(meta(html, "og:description"), description);
  assert.equal(meta(html, "twitter:description"), description);
  const imageAlt = "Landed Local — Land more local jobs. Systems for local service businesses";
  assert.equal(meta(html, "og:image:alt"), imageAlt);
  assert.equal(meta(html, "twitter:image:alt"), imageAlt);
}
const schema = [...home.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
const business = schema.find((item) => item["@type"] === "ProfessionalService");
assert.ok(business);
for (const field of ["name", "legalName", "url", "logo", "image", "telephone", "email", "address", "areaServed"]) assert.ok(business[field], field);
assert.ok(!/price|founder|owner/i.test(JSON.stringify(business)));
assert.ok(!/free|roofing|hvac|missed-jobs review|ohio[\s\u00a0]+state/i.test(JSON.stringify(schema)));
assert.equal(schema.filter((item) => item["@type"] === "ProfessionalService").length, 1);
assert.ok(schema.some((item) => item["@type"] === "FAQPage"));
assert.equal(meta(preCall, "robots"), "noindex, nofollow");
assert.ok(!preCall.includes("FAQPage"));
assert.ok(!/<a\b[^>]*class="[^"]*\bhdr__booking\b/.test(preCall));
assert.ok(!/<\w+\b[^>]*\sdata-action-bar(?:\s|=|>)/.test(preCall));
assert.ok(!preCall.includes("data-booking-embed"));
assert.ok(preCall.includes('class="hdr__phone'));
assert.ok(preCall.includes("<footer"));
assert.equal((preCall.match(/<details\b/g) || []).length, 4);
const preCallVisible = visible(preCall);
assert.ok(preCallVisible.includes("You’re booked. Watch this before our call."));
assert.ok(preCallVisible.includes("About 5 minutes. It'll make our 30 minutes far more useful."));
assert.ok(preCallVisible.includes("BEFORE OUR CALL"));
assert.ok(preCallVisible.includes("Join from a computer."));
assert.ok(preCallVisible.includes("I'll be sharing my screen. The Google Meet link is in your invite."));
assert.ok(!/\bAI\b|live demo|computer if you can/i.test(preCallVisible), "no retired pre-call copy; preserved technical FAQ is unchanged");
for (const key of ["description", "og:title", "twitter:title", "og:description", "twitter:description", "og:image:alt", "twitter:image:alt"]) {
  assert.ok(!/\bAI\b/i.test(meta(preCall, key)), `${key} is scoped to pre-call without AI`);
}
assert.ok(preCall.includes('data-video-id="qAN-nmc-kUE"'), "video ID appears in the player");
assert.ok(preCall.includes("https://i.ytimg.com/vi/qAN-nmc-kUE/maxresdefault.jpg"));
assert.match(preCall, /aria-label="Play the video: Before our call"/);
assert.match(preCall, /href="https:\/\/www.youtube.com\/watch\?v=qAN-nmc-kUE" target="_blank" rel="noopener noreferrer"/);
assert.ok(preCall.indexOf("data-precall-video") < preCall.indexOf('class="pc-cards"'), "video precedes cards");
assert.deepEqual([...preCall.matchAll(/data-video-seek="(\d+)"/g)].map((m) => Number(m[1])), [0, 36, 64, 113, 239, 287]);
assert.ok(!preCallVisible.includes("Video coming soon"));
assert.ok(!preCall.includes("<iframe"));
const prepCards = preCall.match(/<ol\b[^>]*\bclass="pc-cards"[^>]*>([\s\S]*?)<\/ol>/)?.[1];
assert.ok(prepCards, "pre-call preparation cards");
const prepCardText = [...prepCards.matchAll(/<li\b[\s\S]*?<\/li>/g)].map((match) => visible(match[0]));
assert.ok(prepCardText[0]?.includes("Accept the calendar invite so it's on your calendar, and mark the email as 'I know this sender' so reminders don't go to spam."));
assert.ok(prepCardText[1]?.includes("Watch the video."));
assert.ok(prepCardText[1]?.includes("About 5 minutes: who we are, what we build and how the call works."));
assert.equal(prepCardText.length, 3);
const workOrdersStart = preCall.indexOf('class="pc-work-orders"');
const workOrdersEnd = preCall.indexOf("</section>", workOrdersStart);
assert.ok(workOrdersStart >= 0 && workOrdersEnd > workOrdersStart, "pre-call work orders");
assert.ok(/\.pc-work-orders\[data-astro-cid-[\w-]+\]\{[^}]*grid-template-columns:minmax\(0,1fr\)/.test(preCall), "work orders stack by default");
assert.ok(/@media \(width>=768px\)\{\.pc-work-orders\[data-astro-cid-[\w-]+\]\{grid-template-columns:repeat\(2,minmax\(0,1fr\)\)\;align-items:stretch\}/.test(preCall), "work orders stretch side by side on desktop");
const workOrders = preCall.slice(workOrdersStart, workOrdersEnd);
const workOrderHTML = [...workOrders.matchAll(/<article\b[\s\S]*?<\/article>/g)].map((match) => match[0]);
assert.equal(workOrderHTML.length, 2, "two preparation work orders");
const workOrderText = workOrderHTML.map(visible);
assert.ok(workOrderText[0].includes("Work order No. 0001 Your Consultation"));
assert.ok(workOrderText[0].endsWith("30 min With George"), "consultation bottom line");
assert.match(workOrderHTML[0], /ticket--consultation/, "consultation uses pinned-total layout");
assert.ok(workOrderText[1].includes("Work order No. 0002 Bring to the call"));
assert.deepEqual(
  [...workOrderHTML[0].matchAll(/<span class="ticket__label"[^>]*>([\s\S]*?)<\/span>/g)].map((match) => visible(match[1])),
  [
    "Where your leads come from and what happens when the phone rings",
    "How you follow up on new leads and open estimates",
    "Where jobs slip through and where your time goes",
    "Whether it's something we can fix, and what that would look like",
  ],
);
assert.equal((workOrderHTML[0].match(/class="ticket__check"/g) || []).length, 4, "exactly four checked review items");
assert.ok(!workOrderHTML[0].includes("ticket__stamp"), "review work order has no stamp");
assert.ok(workOrderHTML[1].includes("checklist--preparation"), "bring-to-call uses the shared interactive preparation checklist");
assert.ok(!workOrderHTML[1].includes("ticket__check"), "bring-to-call items have no checkmarks");
assert.ok(!workOrderHTML[1].includes("ticket__stamp"), "bring-to-call work order has no stamp");
assert.deepEqual(
  [...workOrderHTML[1].matchAll(/data-prep-item="([^"]*)"/g)].map((match) => decode(match[1])),
  [
    "About how many calls and new leads you get a week",
    "Your average job value",
    "Who answers the phone now, and what happens after hours",
    "About how many open estimates or old leads are sitting there",
    "The software you run on (scheduling, CRM, invoicing)",
    "The 2–3 things eating your time or costing you jobs right now",
  ],
);
const afterCall = preCall.match(/<section\b[^>]*>[\s\S]*?<h2[^>]*>What happens after the call<\/h2>([\s\S]*?)<\/section>/)?.[1];
assert.ok(afterCall?.includes('class="wos__list"'), "post-call work order steps");
for (const copy of [
  "No. 01 Proposal What we'd build, how it fits your business, the timeline and the investment. QUOTED",
  "No. 02 Build Usually 2–4 weeks. We handle setup, testing and training. BUILT",
  "No. 03 Launch and support I stay your point of contact and send you a monthly report on results. LIVE",
]) assert.ok(visible(afterCall).includes(copy), copy);
assert.equal(meta(await read("styleguide/index.html"), "robots"), "noindex");

const main = (html) => html.match(/<main\b[\s\S]*?<\/main>/)?.[0] ?? "";
const homeMain = main(home);
const bookMain = main(book);
const mobileBar = home.match(/<div class="bar"[^>]*data-action-bar[^>]*>([\s\S]*?)<\/div>/)?.[1];
assert.ok(mobileBar && visible(mobileBar).includes("Call Book a Consultation"), "mobile bar retains Call and the full consultation CTA");
assert.equal((homeMain.match(/<section\b/g) || []).length, 7, "hero, tools, costs, services, steps, about/FAQ, CTA");
assert.equal((bookMain.match(/<section\b/g) || []).length, 2, "booking details followed by full-width calendar");
assert.ok(!/data-phone-demo|data-proof|id="proof"|id="book"|data-booking-embed|home-proof/.test(homeMain), "Home has no live demo, proof or calendar");
assert.ok(!/href=["'][^"']*#(?:book|proof)/.test(home), "no obsolete Home anchors");
assert.ok(!home.includes("data-home-booking"), "sticky bar uses normal page navigation");
const homeBookingLinks = [...home.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/g)]
  .filter((m) => /Book a Consultation|See if this fits your business/.test(visible(m[2])));
assert.ok(homeBookingLinks.length >= 11, "header, hero, costs, services, mobile service links, CTA and sticky bar");
for (const [, attrs] of homeBookingLinks) assert.match(attrs, /href="\/book"/, "every Home booking destination");
assert.ok(home.includes('class="svc__grid"') && home.includes('class="svc__rows"'), "both service presentations retained");
for (const copy of [
  "More Landed Jobs.", "No New Hires.",
  "We build systems that answer calls, follow up on leads and clear the admin off your plate, so you get your evenings back.",
  "30 minutes · With George · No pitch deck", "What it's costing you",
  "Six ways we land you more jobs", "Three work orders, start to finish",
  "Takes the repeat office work off your plate: invoices, estimates, follow-up texts, review requests and reports. Connected to the tools you already use.",
  "Follow-ups and review requests on autopilot",
  "The person you'll work with", "Straight answers",
  "Find out what missed calls are costing you.",
  "30-minute consultation. You'll leave with a dollar number, whether we work together or not.",
]) assert.ok(visible(homeMain).includes(copy), copy);
const tools = [...homeMain.matchAll(/<section\b[^>]*>[\s\S]*?<\/section>/g)].map((m) => m[0]).find((section) => section.includes("Works with the tools you already run"));
assert.ok(tools, "tools band exists");
const accessibleTools = tools.replace(/<ul\b[^>]*aria-hidden="true"[^>]*>[\s\S]*?<\/ul>/g, "");
for (const name of ["GoHighLevel", "Jobber", "ServiceTitan", "Housecall Pro", "QuickBooks", "Google Calendar"]) {
  assert.equal(visible(accessibleTools).split(name).length - 1, 1, `${name} appears once accessibly`);
}
assert.ok(tools.includes("data-tool-toggle"), "loop has a pause/play control");
assert.match(tools, /<ul\b[^>]*aria-hidden="true"/, "loop repeat is decorative");
assert.ok(!visible(tools).includes("Trusted by"), "no trust claim");
const homeHeadline = homeMain.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/)?.[1];
assert.ok(homeHeadline, "Home headline");
assert.ok(homeMain.includes("draft-sheet") && homeMain.includes("hero-intro"), "Home composes the reusable drafting components");
assert.equal((homeHeadline.match(/class="[^"]*\bpencil\b/g) || []).length, 1, "only one headline underline");
assert.match(homeHeadline, /pencil__text[^>]*>Landed Jobs\.<\/span>/, "underline belongs to Landed Jobs.");
assert.ok(!/pencil__text[^>]*>No New Hires\./.test(homeHeadline), "No New Hires has no underline");
const cta = [...homeMain.matchAll(/<section\b[^>]*>[\s\S]*?<\/section>/g)].map((m) => m[0]).find((section) => section.includes("cta-band--ticket"));
assert.ok(cta, "Home ticket CTA");
for (const copy of ["NEXT STEP", "No. 0001", "Consultation", "How calls and leads move today", "What slips through, in dollars", "The one fix to start with", "30 min", "With George"]) {
  assert.ok(visible(cta).includes(copy), `CTA: ${copy}`);
}
assert.equal((cta.match(/class="ticket__check"/g) || []).length, 3, "CTA uses checked ticket items");
assert.match(cta, /href="\/book"[^>]*>[\s\S]*?Book a Consultation/, "ticket action navigates to booking");
const calendarSection = [...bookMain.matchAll(/<section\b[^>]*>[\s\S]*?<\/section>/g)].map((m) => m[0]).find((section) => section.includes("data-booking-embed"));
assert.match(calendarSection, /sec--charcoal/);
assert.match(calendarSection, /sec--blueprint/);
for (const copy of ["Pick a time that works", "30-minute video call. Times show in your time zone."]) {
  assert.ok(visible(calendarSection).includes(copy), `calendar: ${copy}`);
}
assert.ok(calendarSection.includes("booking-embed--card"), "calendar uses the bounded light-card variant");
assert.ok(!/Systems built by our partner developers|Past builds by our partner development team/.test(visible(homeMain)), "proof copy removed");
for (const copy of [
  "BOOK A CONSULTATION", "Let’s see if we’re a good fit.", "30 minutes · No pressure · Clear numbers",
  "No. 0001", "Consultation",
  "How leads come in, and where jobs and hours slip through",
  "A dollar number on what it’s costing you",
  "What fixing it looks like, and what it would take",
  "An honest yes, or “not yet”", "~10 min", "~5 min",
  "30 min", "With George", "Have these handy",
  "About how many calls and new leads you get a week", "Your average job value",
  "Who answers the phone now, and what happens after hours",
  "About how many open estimates or old leads are sitting there",
  "The software you run on (scheduling, CRM, invoicing)",
  "The 2–3 things eating your time or costing you jobs right now", "Ballpark is fine.",
  "I only take on a few new companies at a time.",
  "Questions? Call or text George: 614-321-8001",
  "Confirm the invite", "Accept the calendar invite and click ‘I know this sender’ so reminders don’t land in spam.",
  "Watch the short video", "It opens right after you book, and it's in your confirmation email: who we are, what we build and how the call works.",
  "Join from a computer", "On time, with 30 minutes free. I’ll be sharing my screen.",
]) assert.ok(visible(bookMain).toLowerCase().includes(copy.toLowerCase()), copy);
assert.ok(!/\bFREE\b|\$0|Run a different home-service business/.test(visible(bookMain)), "no free offer or other-trades note");
assert.equal((bookMain.match(/type="checkbox"/g) || []).length, 6, "six native preparation checkboxes");
assert.equal((bookMain.match(/class="ticket__check"/g) || []).length, 0, "booking agenda has no checks");
assert.equal((bookMain.match(/class="ticket__leader"/g) || []).length, 4, "four dotted agenda leaders");
assert.ok(bookMain.indexOf("data-cal-fallback") < bookMain.indexOf("Questions?"), "contact follows fallback");
assert.ok(bookMain.indexOf("Questions?") < bookMain.indexOf('aria-label="After booking"'), "guidance follows contact");
assert.ok(bookMain.includes("data-booking-embed"), "calendar is on /book");
const event = "https://cal.com/george-at-landed-local-u6v7fc/missed-jobs-review";
assert.match(bookMain, /data-cal-link="george-at-landed-local-u6v7fc\/missed-jobs-review"/);
assert.ok(bookMain.indexOf("data-cal-host") < bookMain.indexOf("data-cal-fallback"), "fallback is below calendar");
assert.ok(bookMain.includes(`href="${event}"`), "fallback uses same event");
assert.ok(visible(bookMain).includes("Open the booking calendar"));
assert.match(bookStyles, /\.booking-embed__contact\[data-astro-cid-[\w-]+\]\{max-width:none;[^}]*text-align:center/, "contact paragraph overrides the global prose-width limit");
const styleguide = await read("styleguide/index.html");
const serviceNames = ["Virtual Receptionist", "Speed-to-Lead & Reactivation", "Ads That Book Jobs", "Workflow Automation", "CRM Buildout", "Custom Tools"];
for (const [page, html] of [["home", home], ["styleguide", styleguide]]) {
  const cards = [...html.matchAll(/<article class="svc__card"[^>]*>[\s\S]*?<\/article>/g)].map((m) => m[0]);
  const rows = [...html.matchAll(/<details class="svc__row"[^>]*>[\s\S]*?<\/details>/g)].map((m) => m[0]);
  for (const [presentation, items] of [["cards", cards], ["rows", rows]]) {
    assert.equal(items.length, 6, `${page}: six service ${presentation}`);
    items.forEach((item, i) => {
      assert.ok(visible(item).includes(serviceNames[i]), `${page}: service ${i + 1}`);
      assert.match(item, new RegExp(`svc__num[^>]*>0${i + 1}</span>`), `${page}: numbering`);
      assert.equal((item.match(/class="svc__tick"/g) || []).length, 4, `${page}: four teal checks`);
    });
    const ads = visible(items[2]);
    for (const copy of [
      "FILL THE SLOW MONTHS",
      "Ads aimed at homeowners in your service area who need the work now. Every lead gets called back within a minute, so the ads turn into booked jobs, not just forms.",
      "Ads in your service area, aimed at people who need the work now",
      "Every ad lead called within a minute",
      "See which ads turned into booked jobs",
      "Turned up in slow months, down when you're booked out",
    ]) assert.ok(ads.includes(copy), `${page}: exact ad copy`);
    assert.ok(!/\b(?:Google|Facebook|Meta|budget|price|pricing)\b|ad spend|\$/i.test(ads), `${page}: platform-neutral ad copy`);
  }
  assert.ok(!html.includes("svc__card--wide"), `${page}: no full-width service`);
  assert.ok(!visible(html).includes("Five ways we fix the leaks"), `${page}: no old heading`);
}
assert.ok(visible(styleguide).includes("six cards in three equal-height, two-card rows"));
assert.ok(visible(styleguide).includes("Custom Tools is no longer full width."));
const prepLabels = (html) => [...html.matchAll(/data-prep-item="([^"]*)"/g)].map((match) => decode(match[1]));
assert.deepEqual(prepLabels(book), prepLabels(preCall), "same six preparation items on both booking surfaces");
assert.deepEqual(prepLabels(styleguide), Array(5).fill(prepLabels(book)).flat(), "06b, three ticket grounds, and rendered booking example use live preparation");
for (const html of [book, preCall, styleguide]) {
  for (const preparation of html.matchAll(/<p class="preparation-note"[\s\S]*?<\/ul>/g)) {
    assert.ok(preparation[0].indexOf("Ballpark is fine.") < preparation[0].indexOf("data-prep-item"), "note precedes interactive rows");
  }
}
for (const title of ["Have these handy", "Bring to the call"]) {
  assert.match(title === "Have these handy" ? book : preCall, new RegExp(`${title}</h[23]>\\s*<p class="preparation-note"`), "note is directly under preparation heading");
}
assert.match(book, /<a\b[^>]*href="#pick-a-time"[^>]*class="[^"]*hdr__booking/);
assert.match(bookMain, /<section\b[^>]*id="pick-a-time"/);
assert.ok(visible(bookMain).includes("Pick a time ↓"));
assert.match(home, /<a\b[^>]*href="\/book"[^>]*class="[^"]*hdr__booking/);
assert.match(privacy, /<a\b[^>]*href="\/book"[^>]*class="[^"]*hdr__booking/);
const videoMarkup = (html) => html.match(/<div class="precall-video"[\s\S]*?<\/ul>\s*<\/div>\s*<\/div>/)?.[0];
assert.equal(videoMarkup(styleguide), videoMarkup(preCall), "styleguide video and all six chapters match live page");
assert.ok(visible(styleguide).includes("Video block: lazy-loaded YouTube embed; VIDEO_ID and VIDEO_CHAPTERS at the top of the page file."));
const videoScript = await readFile(new URL("src/scripts/precall-video.ts", root), "utf8");
assert.ok(videoScript.includes("hqdefault.jpg") && videoScript.includes('addEventListener("error",'), "thumbnail error fallback (behavior covered by verify:precall-video)");
assert.ok(videoScript.includes("youtube-nocookie.com/embed/") && videoScript.includes("autoplay=1&start=${seconds}"));
assert.ok(videoScript.includes("player.seekTo(pendingSeconds, true)") && videoScript.includes("player.seekTo(seconds, true)"), "seek before and after readiness");
const shellScript = await readFile(new URL("src/scripts/shell.ts", root), "utf8");
assert.ok(shellScript.includes('(prefers-reduced-motion: reduce)') && shellScript.includes('"instant" : "smooth"'));
assert.ok(preCallVisible.includes("You're not looking to fix anything right now"));
for (const line of [
  "You're doing real revenue with steady leads",
  "Calls, follow-up or admin cost you jobs or hours",
  "You'd invest to fix a five- or six-figure problem",
]) assert.ok(preCallVisible.includes(line), `fit copy: ${line}`);
assert.ok(preCallVisible.includes("No. It's a diagnosis. If we're not the right fix yet, I'll tell you."));
assert.ok(preCallVisible.includes("Questions before then? Call or text George: 614-321-8001"));
assert.match(preCall, /href="sms:\+16143218001"/);
assert.match(preCall, /href="tel:\+16143218001"/);
assert.ok(preCall.indexOf("Questions before then?") < preCall.indexOf("<footer"));
assert.match(bookMain, /href="https:\/\/cal.com\/george-at-landed-local-u6v7fc\/missed-jobs-review"[^>]*target="_blank" rel="noopener noreferrer"/);
for (const copy of [
  "ticks are saved in the browser",
  "Used on /book. Line items with times instead of checks",
  "Booking page (/book) content",
]) assert.ok(visible(styleguide).includes(copy), `styleguide usage: ${copy}`);
assert.equal((styleguide.match(/aria-label="After booking"/g) || []).length, 2, "16c and rendered booking example show guidance");
assert.equal((styleguide.match(/ticket__items--agenda/g) || []).length >= 4, true, "09 and rendered booking example show agendas");
for (const variant of ["draft-sheet", "hero-intro", "cta-band--ticket", "tools--lg", "booking-embed--card", "pencil--lg", "tools-band", "booking-embed--inline", "hero--centered", "Not used on live pages", "Find out what missed calls are costing you."]) {
  assert.ok(styleguide.includes(variant), `styleguide: ${variant}`);
}
assert.ok(styleguide.includes("More Landed Jobs.") && styleguide.includes("No New Hires."), "styleguide hero");
assert.ok(styleguide.includes("data-phone-demo"), "retained PhoneDemo sample");
for (const copy of ["Local service", "Consultation", "30 min", "Service company", "40% → 95%", "SAMPLE", "30-minute consultation. We put a dollar number on what's slipping."]) {
  assert.ok(visible(styleguide).includes(copy), `styleguide copy: ${copy}`);
}
const embedScript = await readFile(new URL("src/scripts/booking-embed.ts", root), "utf8");
assert.ok(embedScript.includes('https://app.cal.com/embed/embed.js'), "official embed");
assert.ok(embedScript.includes('layout: "month_view"') && embedScript.includes('theme: "light"'), "month view and light theme");
assert.ok(embedScript.includes('"cal-brand": token("color-orange")'), "brand color from existing token");
assert.ok(embedScript.includes("showTimezoneWhenEventDetailsHidden: true"), "timezone selector remains available");
assert.ok(!embedScript.includes("fallback!.hidden = true"), "fallback remains available after readiness");
// The shared footer and the legal pages use the same two destinations.
const footer = (html) => html.match(/<footer\b[\s\S]*?<\/footer>/)?.[0].replace(/ruler-[a-z0-9]{7}/g, "ruler-instance");
assert.equal(footer(home), footer(book), "same shared footer apart from unique SVG pattern IDs");
for (const html of [home, book, privacy, terms]) {
  assert.match(html, /href="\/privacy"[^>]*>Privacy<\/a>/, "footer Privacy link");
  assert.match(html, /href="\/terms"[^>]*>Terms<\/a>/, "footer Terms link");
}
for (const copy of ["Cal.com", "name", "company", "phone", "email", "booking answers", "booking form", "Cloudflare Web Analytics", "do not sell", "george@landedlocal.com"]) {
  assert.ok(visible(privacy).includes(copy), copy);
}
for (const copy of [
  "If you want text messages from us, you can say so on the booking form. It's optional.",
  "you about your consultation: confirmations, reminders, the short video to watch before we talk, and replies to your questions.",
  "Message frequency varies. Message and data rates may apply. Reply STOP to opt out at any time.",
  "Reply HELP for help, or call or text 614-321-8001 or email george@landedlocal.com.",
  "You don't have to agree to texts to book a consultation or work with us.",
  "No mobile information will be shared with third parties or affiliates for marketing or promotional purposes.",
  "The calculator runs in your browser. We don't collect or save the numbers you enter.",
]) assert.ok(visible(privacy).includes(copy), `privacy copy: ${copy}`);
assert.match(privacy, /href="\/terms"[^>]*>Terms<\/a>/);
assert.ok(!visible(privacy).includes("Privacy & Terms"));
for (const copy of [
  "This website is for information only. It does not promise or guarantee specific results. Any work we agree to do together will have its own agreed scope and terms.",
  "Ohio law governs these terms.",
  "The calculator gives a rough estimate from the numbers you enter. It isn't a quote, financial advice or a promise of results.",
  "sends texts about consultations to people who agree to get them: confirmations, reminders, a link to a short video, and replies to questions.",
  "Message frequency varies. Message and data rates may apply.",
  "To stop, reply STOP. We'll send one last text to confirm. For help, reply HELP, call or text 614-321-8001, or email george@landedlocal.com.",
  "Carriers aren't responsible for delayed or undelivered messages.",
  "See our Privacy page for how we handle your information.",
]) assert.ok(visible(terms).includes(copy), `terms copy: ${copy}`);
assert.match(terms, /href="\/privacy"[^>]*>Privacy page<\/a>/);
assert.ok(!terms.includes("http-equiv="), "Terms is a standalone page, not a redirect");
const error = visible(await read("404.html"));
assert.ok(error.includes("This page moved."));
assert.ok(error.includes("The site changed. Here's where to go next."));
const sitemap = await read("sitemap.xml");
assert.deepEqual([...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => new URL(m[1]).pathname).sort(), ["/", "/book", "/calculator", "/privacy", "/terms"]);
assert.equal(sitemap, await read("sitemap-0.xml"));
for (const [from, to] of Object.entries({ websites: "/", "get-a-mockup": "/", thanks: "/", "after-launch": "/", about: "/" })) {
  const html = await read(`${from}/index.html`);
  assert.ok(html.includes(`http-equiv="refresh" content="0;url=${to}"`), from);
  assert.ok(html.includes('content="noindex"'));
}
let sampleRouteExists = true;
try { await access(new URL("results/sample/index.html", dist)); } catch { sampleRouteExists = false; }
assert.equal(sampleRouteExists, false, "unpublished sample case study is not built");
assert.ok(!sitemap.includes("/results/"), "unpublished case study is not in the sitemap");
assert.ok(!home.includes("data-precall-video") && !home.includes("Meet George in 60 seconds."), "disabled welcome video leaves no Home markup");
assert.ok(visible(styleguide).includes("[Company name]") && visible(styleguide).includes("[Before number]"), "styleguide shows the unpublished case-study placeholders");
assert.ok(visible(styleguide).includes("Welcome video") && visible(styleguide).includes("Video coming soon"), "styleguide shows the disabled welcome-video sample");
async function* files(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = new URL(entry.name + (entry.isDirectory() ? "/" : ""), dir);
    if (entry.isDirectory()) yield* files(path);
    else yield path;
  }
}
for await (const path of files(dist)) {
  if (!path.pathname.endsWith(".html")) continue;
  const html = await readFile(path, "utf8");
  // Redirect stubs have no shared page head; every full page uses the supplied image.
  if (meta(html, "og:image")) {
    const isPreCall = path.pathname.endsWith("/before-our-call/index.html");
    const isCalculator = path.pathname.endsWith("/calculator/index.html");
    const shareUrl = `https://www.landedlocal.com/og-${isPreCall ? "before-our-call" : isCalculator ? "calculator" : "landed-local"}.png`;
    assert.equal(meta(html, "og:image"), shareUrl, path.pathname);
    assert.equal(meta(html, "twitter:image"), shareUrl, path.pathname);
    assert.equal(meta(html, "og:image:type"), "image/png");
    assert.equal(meta(html, "og:image:width"), "1200");
    assert.equal(meta(html, "og:image:height"), "630");
    assert.equal(meta(html, "twitter:card"), "summary_large_image");
    const alt = isPreCall ? "Before our call: a 5-minute video from Landed Local" : isCalculator ? "What’s slipping through the cracks? A one-minute calculator from Landed Local" : "Landed Local — Land more local jobs. Systems for local service businesses";
    assert.equal(meta(html, "og:image:alt"), alt);
    assert.equal(meta(html, "twitter:image:alt"), alt);
  }
  const approvedQuestion = "Will callers know it's AI?";
  const approvedAnswer = "It sounds natural, and it's set up to say it's an AI assistant if someone asks. Anything tricky goes straight to your team.";
  const contentWithoutFAQ = decode(html)
    .replaceAll(approvedQuestion, "")
    .replaceAll(approvedAnswer, "");
  assert.ok(!/\bAI\b/i.test(contentWithoutFAQ), `Unapproved wording in page, head, alt, aria-label, or schema: ${path.pathname}`);
  assert.ok(!html.includes("og-" + "image.png"), `Retired share image reference: ${path.pathname}`);
  if (path.pathname.endsWith("/dist/index.html") || path.pathname.endsWith("/styleguide/index.html")) {
    const faq = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)]
      .map(match => JSON.parse(match[1])).find(item => item["@type"] === "FAQPage");
    const preserved = faq?.mainEntity.find(item => item.name === approvedQuestion);
    assert.equal(preserved?.acceptedAnswer.text, approvedAnswer, "approved FAQ schema stays exact");
    assert.ok(visible(html).includes(approvedQuestion) && visible(html).includes(approvedAnswer), "approved visible FAQ stays exact");
  }
  assert.ok(!/<a\b[^>]*href=["'][^"']*\/before-our-call(?:[\/#?"'])/i.test(html), `Incoming hidden-page link: ${path.pathname}`);
  // Do not scan SVG coordinates, preserved brand paths, scripts, or historical uploads.
  const visibleText = visible(html).replace(/\/get-a-mockup\/?/g, "");
  assert.ok(!/\b(?:997|mockup|founding)\b/i.test(visibleText), `Retired visible copy: ${path.pathname}`);
  const withoutPhoneDemo = visibleText.replace(/Free estimate tomorrow at 9:00 AM or 2:30 PM\?/g, "").replaceAll("30 minutes free.", "30 minutes available.");
  assert.ok(!/\b(?:free|roofing|hvac|trusted by)\b|ohio[\s\u00a0]+state|\$0|missed-jobs review/i.test(withoutPhoneDemo), `Stale consultation or niche wording: ${path.pathname}`);
}
for (const image of ["og-landed-local.png", "og-before-our-call.png", "og-calculator.png"]) {
  const png = await readFile(new URL(`public/${image}`, root));
  assert.equal(png.subarray(0, 8).toString("hex"), "89504e470d0a1a0a", `${image}: PNG signature`);
  assert.equal(png.readUInt32BE(16), 1200, `${image}: width`);
  assert.equal(png.readUInt32BE(20), 630, `${image}: height`);
  assert.deepEqual(await readFile(new URL(image, dist)), png, `${image}: supplied bytes preserved`);
}
assert.ok(!(await readdir(new URL("public/", root))).some(name => /^og-image\./.test(name)), "retired share image was removed");
await assert.rejects(access(new URL("scripts/render-og.mjs", root)), { code: "ENOENT" });
console.log("Static output passed: consultation copy and metadata, booking destinations, accessible tools loop, styleguide variants, calendar configuration, schema, robots, redirects, sitemap, hidden links, and OG dimensions.");
