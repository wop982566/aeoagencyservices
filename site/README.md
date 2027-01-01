# aeoagencyservices.com

Static site generator. No dependencies: needs Node 20+ only.

    node site/build.mjs              # site/dist/     the live site, same URLs as today
    node site/build.mjs --preview    # site/preview/  relative links, for reviewing

- `content/copy.mjs`: page copy. `content/posts.mjs`: blog list. `content/posts/*.html`: article bodies
- Urgency: `SPOTS` in `content/copy.mjs` is the real number of clients you can still take per quarter. Lower it when someone signs, then rebuild. Weeks left, dates and open call times work themselves out (`src/urgency.js`, `src/app.js`). Never put a made-up or per-visitor number here.
- Copy rules: keep H1s, target keywords, URLs and internal links. Lead with the buyer's situation, then the outcome. Buttons say what the visitor gets. Every number or claim must come from the original pages or client quotes. No dashes, no year references except real dates.
- `content/schema.json`: the JSON-LD from the old site, unchanged except the logo address
- `src/`: styles, templates, `app.js` (live elements), `post.js` (article reading tools)
- `tools/images.py`: blog covers and share images. `tools/check.py`: compares each page with the original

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
  - `RESEND_API_KEY`, `REPORT_FROM`, `REPORT_REPLY_TO`: to email the report. Without them it opens on the page and no email is promised.
- Set a monthly spending limit with the AI provider as well.
- Emails people leave go to the same form inbox as the contact page.
- Without a server, the page offers to run the report by hand instead.
- Test: `npm run test:report` (free), or `node tools/report-test.mjs --live example.com` (uses the key). Run the whole site locally with `node tools/dev.mjs`.

## Lead capture

One exit offer, shown at most once in 14 days, never in the first 12 seconds, never on the report, contact or legal pages (`src/app.js`, copy in `OFFER` in `content/pages.mjs`). Events for Google Tag Manager: `report_click`, `report_start`, `report_ready`, `report_email`, `book_click`, `exit_offer_view`.
