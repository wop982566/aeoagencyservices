# aeoagencyservices.com

Static site generator. No dependencies: needs Node 20+ only.

    node site/build.mjs              # site/dist/     the live site, same URLs as today
    node site/build.mjs --preview    # site/preview/  relative links, for reviewing

- `content/copy.mjs`: page copy. `content/posts.mjs`: blog list. `content/posts/*.html`: article bodies
- Urgency: `SPOTS` in `content/copy.mjs` is the real number of clients you can still take per quarter. Lower it when someone signs, then rebuild. Weeks left, dates and open call times work themselves out (`src/urgency.js`, `src/app.js`). Never put a made-up or per-visitor number here.
- Copy rules: keep H1s, target keywords, URLs and internal links. Lead with the buyer's situation, then the outcome. Buttons say what the visitor gets. Every number or claim must come from the original pages or client quotes. No dashes, no year references except real dates.
- `src/schema.mjs`: the structured data, see below
- `src/`: styles, templates, `app.js` (live elements), `post.js` (article reading tools)
- `tools/images.py`: blog covers (WebP for the page, JPEG for sharing) and one share card per page. `tools/icons.mjs`: favicon and phone icons, made from `public/img/mark.svg`. `tools/check.py`: compares each page with the original

Google Tag Manager loads only on aeoagencyservices.com, after the page is ready.

## Plans and prices

Change them in `content/plans.mjs` only. The cards, the comparison table, `facts.json` and `llms.txt` are all built from it. Articles that mention our prices: `why-chatgpt-seo-agency-services-cost-what-they-do-15-factors`, `aeo-pricing-models-19-ways-agencies-structure-costs`, `aeo-services-in-dubai-vetted-answer-engine-providers`.

## Free AI visibility report

- Page: `/free-ai-visibility-report` (`src/sections.mjs`, `src/report.js`, `src/report.css`, copy in `content/pages.mjs`).
- Server: `server/report.mjs` does the work, `server/ai.mjs` is the only file that talks to an AI, `functions/report.mjs` connects it to Netlify at `/api/report`.
- Settings on the host, never in code:
  - `AI_PROVIDER`: `openai` (default) or `claude`. It also changes the name used in the page text, so rebuild after changing it.
  - `OPENAI_API_KEY`, optional `OPENAI_MODEL`. Or `ANTHROPIC_API_KEY`, optional `CLAUDE_MODEL`.
  - `REPORT_SECRET`: any long random text. Signs the requests so nobody can run their own prompts on our account.
  - `REPORT_CHECKS`: how many questions are put to the AI live (default 4, at most 6).
  - `RESEND_API_KEY`: emails the report (design in `server/report-mail.mjs`, pictures `public/img/mail-*`) from `info@webofpicasso.net` and sends the team a "New lead" note (reply goes to the lead). Optional overrides: `REPORT_FROM`, `REPORT_REPLY_TO`, `REPORT_TO`. Without the key the report opens on the page and no email is promised.
- Set a monthly spending limit with the AI provider as well.
- Emails people leave go the same way as the contact page: see "Messages from the website".
- Without a server, the page offers to run the report by hand instead.
- Test: `npm run test:report` (free), or `node tools/report-test.mjs --live example.com` (uses the key). Run the whole site locally with `node tools/dev.mjs`.

## Lead capture

One exit offer, shown at most once in 14 days, never in the first 12 seconds, never on the report, contact or legal pages (`src/app.js`, copy in `OFFER` in `content/pages.mjs`). Events for Google Tag Manager: `report_click`, `report_start`, `report_ready`, `report_email`, `book_click`, `exit_offer_view`.

## Booking

Visitors book on `/book-a-call` without leaving the site (`src/book.js`, `src/book.css`). Open times and bookings use the public Cal.com API for event type 2566004, so Cal.com still sends the invites and holds the calendar. If you rename the questions in Cal.com, change the matching names in `book.js` (`Company---Website`, `Monthly-Marketing-Budget`) and the budget values in `src/templates.mjs`. Links can preset things: `?plan=Pro`, `?site=example.com`, `?date=2027-02-01`.

## Dates and freshness

Run `node build.mjs --stamp` before you commit a content change. It compares every page with its last fingerprint (`content/updates.json`) and moves the date only for pages with a real change: at least three lines and 3% of the page. Typos never move a date. One date then feeds everything: the line readers see, `dateModified` in the schema, `article:modified_time`, `lastmod` in the sitemap, `feed.xml`, `llms.txt`, the Markdown copies and the `Last-Modified` header. First publication dates in `content/posts.mjs` never change. When an update is about something else, edit the "New in this update" line (`ctxNote` in `src/templates.mjs`).

After each live deploy, `functions/on-deploy.mjs` tells Bing and the other IndexNow search engines which pages changed. Google reads the sitemap.

## Author and how we write

Everything about the author sits in `content/author.mjs`: name, role, LinkedIn, biography, subjects, and the text of `/how-we-write`. It feeds the author page (`/author/tanuj-sarva`), the byline and the box at the end of each article, `feed.xml`, `facts.json`, `llms.txt` and the schema.

- One person, one `@id`: `person()` gives the same record to every article, to the Organization (as founder) and to the About page. `person(1)` is the full version, used on the author page.
- Add only what is true and can be checked. For a talk, a certificate or another profile: put it in the visible text first, then in the schema (`sameAs` for profiles).
- If the way we work changes (who checks articles, how sources are linked, whether we list ourselves first), change `/how-we-write` the same day.

## Service pages
- One file per page in `content/services/`: what it says, its links, questions and Google title. `content/services/index.mjs` decides the group and order. The menu, footer, home page finder, `/services`, sitemap, search, llms.txt and share images all follow from it.
- To add a page: copy a file, read `content/services/WRITING.md`, add the path to `ORDER`, run `node tools/pages-check.mjs <path>`, then `python3 tools/images.py <temp folder>` for its share image.
- Only add a page when there is something true to say that fits that page alone. Near-identical pages for places or products are what Google calls doorway pages.
- `content/links.mjs` picks the three or four articles and the services shown after each article. `tools/pages-check.mjs` also checks sources, repeated wording between pages, keyword repetition and links.
- Articles: the last section is "Frequently asked questions". A question lives in one article only.
- The word SEO stays in the Google title of four pages (the ChatGPT and Perplexity services and their two agency lists) to protect their rankings. Everywhere else visitors read AEO.

## Structured data

`src/schema.mjs` writes one JSON-LD script with one `@graph` per page. It reads breadcrumbs, questions, answers and company lists from the finished page, so they always match what people see. Prices come from `content/plans.mjs`. You don't write any schema by hand.

- **Questions**: every page with a FAQ section gets a `FAQPage`. In an article, end with `<h2>Frequently asked questions</h2>` (or `FAQs`), then `<h3>` question and `<p>` or `<ul>` answer, and it is picked up by itself. If the article ends there, paragraphs after the last answer count as closing words.
- **Comparison articles** (Agency guides and Tools): headings numbered `1. Name: what it is` become an `ItemList` in the same order.
- **The author**: `person()` in `content/author.mjs` is the only record. Articles, the author page and the company point to it.
- **A page with its own markup**: give it `extra: {'@graph': [...]}`. Those nodes join the page's graph and replace ours of the same kind, for example a `ProfilePage` in place of the `WebPage`.

Check it after every build:

    node build.mjs && node tools/schema-check.mjs

It compares the markup with the visible page and with what Google and schema.org accept, and stops with an error if anything is off. After a deploy, try one page of each kind in Google's Rich Results Test.

**Why there are no stars.** Google doesn't show review stars for a company that publishes reviews about itself, and ratings nobody can verify can lead to a manual action. The old site claimed 4.9 from 127 reviews, two reviews, a video, awards and a how-to on every page. None of it could be seen or checked there, so it is gone. The same rule keeps out `WebApplication` for the free report: Google calls it invalid without a rating, so it is marked as a free `Service`. The old file is in git history (`site/content/schema.json`) and in `backup/`.

## Header menu

Edit the links in `src/menu.mjs` (`SERVICES`, `RESOURCES`, `LINKS`); styles are in `src/menu.css` and behavior is under "header menu" in `src/app.js`. One set of links makes both the wide mega menu and the full-screen menu on phones and tablets (1040px and below). Each item names a picture from `content/shapes.json`: it becomes the small icon and the large pixel art. `menu.json` holds those pictures and loads only when someone first opens the menu. "Newest guides" picks the two most recent articles by itself.

## Hosting on Netlify

- Netlify serves static files at lowercase addresses only. Six names here have capitals (`/Blog-Page` and its articles, `/About-page`, `/Contact-Page`, `/Pricing-page`, `/Privacy-policy`, `/Terms-&-conditions`), and Google knows them that way. On Netlify the build puts those pages in `/_p/`, and `edge/keep-case.mjs` shows them at the real address. Any other spelling gets one 301 to the right one. Check with `node tools/edge-test.mjs`, and on a real deploy with `curl -sI`.
- Addresses ending in `netlify.app` are kept out of search engines by `edge/hide-copies.mjs`. The real domain never is.
- Launch day, in this order: deploy and test on the netlify.app address; lower the DNS TTL and copy every TXT record (Search Console and Bing use them); connect the domain without www as primary; check that the homepage, one article, `/Pricing-page`, www and http each give 200 or a single 301, and that no page carries `noindex`; set `INDEXNOW_ALL=1`, deploy once, read the function log, remove it; submit `sitemap.xml` in Search Console and Bing.

## Messages from the website

Contact form, call requests and report sign-ups all use `wopLead` in `src/app.js`. Each message goes to two places at once: the site's own form inbox (Netlify, Forms, "leads", read from `public/__forms.html`) and an email to the team (`functions/lead.mjs`, needs `RESEND_API_KEY`; `LEAD_TO` changes the address). Emails go out through Resend; there is no other form service. The form inbox is only a copy. Test: `node tools/lead-test.mjs`. Calls are booked straight into Cal.com and don't pass through here.

## Limited offers

`content/offer.mjs` holds the dates and words. The bar above the menu, the price cards, the calendar page, the booking notes and `facts.json` all read it, and it disappears by itself after the last day. Then the bar offers the free report.

Paying ahead: `PREPAY` in `content/plans.mjs` holds the 3 and 6 month discounts. While a limited offer runs it is combined with them: the first month of the 3 or 6 is half price.

## Cookies and analytics

`src/consent.js` decides when Google Tag Manager (GTM-NPQP253L, GA4 G-9PGQVB5VRB, property 491315754 "AEO Agency") may load; the notice is `cookies()` in `src/app.js`. Europe, the UK, Switzerland, Quebec and Brazil: nothing loads before a yes. Elsewhere it is on until someone turns it off. It runs on the real domain only.

`src/track.js` loads with it and sends what people do: `content_view` (page type and topic), `ai_visit`, `read_progress`, `page_read`, `faq_open`, `tab_open`, `ask_ai`, `copy_prompt`, `phone_click`, `email_click`, `plan_finder`, `checklist_score`, `calendar_view`, `lead_form_start`, `lead_form_error`, `lead_form_abandon`. Other scripts add `click_book_a_call`, `book_time`, `book_confirmed`, `contact_sent`, `report_start`, `report_ready`, `report_email`, `pay_switch`, `site_search`, `exit_offer_view`. Leads (key events): `book_confirmed`, `contact_sent`, `report_email`.

Names, emails, websites and typed text never go to Google. `wopStory()` adds how a person found us and what they read to their own message, only while cookies are on. The privacy policy says so.
