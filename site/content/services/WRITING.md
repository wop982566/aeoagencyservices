# How to write a service page

Each page is one file in this folder. Copy the shape of `aeo-dubai.mjs`: it is the model. The sections you can use are in `src/blocks.mjs` (read the comment above each one). Check with `node tools/pages-check.mjs your-page`.

## What a page has to do
A buyer lands here from Google or an AI answer with one question: "do these people understand my situation?" The page must teach them something true and useful about their own situation that the pages ranking today don't, then make booking a call feel like the obvious next step.

Google's rules decide what gets built at all:
- **Doorway abuse**: no "substantially similar pages". A page that would still make sense after swapping the country, platform or industry name is not finished.
- **Scaled content abuse**: a page that adds nothing for the reader doesn't ship. No padding to reach a length.
- **Keyword stuffing**: no "repeating the same words or phrases so often that it sounds unnatural", no lists of cities.
- **Structured data and FAQs**: only what is visible on the page.

## Voice
- Plain, direct, a little dry. Like a good consultant explaining something to a busy owner. Short words. Sentences of different lengths. Contractions are fine.
- Say "you" and "we". Name things: a directory, a file, a rule, a price.
- No em dashes or en dashes. No exclamation marks. No "not just X but Y". No stock AI words (the checker lists them). Don't stack three adjectives or three short fragments for effect.
- Use "AEO", "AI answers", "search". **Don't use the word SEO**, unless the file sets `seo: n` (only the Perplexity and ChatGPT pages do, for one FAQ that explains the two names).
- Headings say something specific ("Nobody can tell which free zone you belong to"), not a label ("Our process"). At most 3 headings on a page may contain "AEO agency" or "AEO services".
- American spelling, except the UK, Australia, New Zealand and Europe pages (British spelling).

## Facts
- Use the research files in the folder you are given. Use only facts marked VERIFIED, or SINGLE when you name who says it in the sentence. Never UNSURE ones. Never add a fact from memory.
- Every outside fact carries its source link on the page (`src`, or a link in the sentence). Dates matter: say when.
- A vendor's study is "a study by X", with its size if it is small.
- Regulated topics: explain the rule, link it, and say the reader's own legal or compliance team decides.

## What we may say about Web of Picasso (and nothing beyond it)
- Founded in 2019 by Tanuj Sarva. AEO is all we do. Remote team with a US office. 40+ brands. 100,000+ AI citations generated for clients, and counting (`CITED` in `content/copy.mjs`).
- We have clients in the UAE, New Zealand, the United States, Canada, Singapore, Germany, the Netherlands and Sweden. Say "we work with companies in X" only for these. Don't describe a client, a number or a result for a country or industry.
- Results we may quote: first citations usually in 30 to 60 days; qualified leads usually follow around day 120; clients average about a 400% increase in AI citations. Use each at most once on a page, and only where it helps.
- Plans: Core $1,999, Pro $2,999, Elite $4,499 a month, billed monthly, no setup fee. Core: 7 pages optimized, 2 new pages a month, 10 buyer prompts optimized and monitored monthly, any 2 assistants. Pro: 15 pages, 4 new pages, 25 prompts, any 4 assistants, outreach to articles naming competitors, review and directory profiles, Reddit/Quora/G2 discussions list, quarterly review. Elite: 30 pages, 6 new pages, 45 prompts, all 5 assistants (ChatGPT, Claude, Perplexity, Gemini, Grok), competitor tracking. Nothing goes live until the client approves it, and everything stays theirs. Weekly report, client portal with saved AI answers. Link to /Pricing-page rather than listing prices, except in one FAQ.
- Nobody can guarantee a citation. Say so once, plainly.
- No office, staff, certification, partnership, award or language skill that isn't listed here. For languages: a native speaker, from the client's team or agreed together, writes or checks the final wording.
- Example companies are made up: Oakfold, Kestrel, Tidemark, Plainworks. In a chat example, never use a real company name.

## Structure
- 8 to 11 sections, 1,700 to 2,600 words of visible text. Start with `answer` (40 to 70 words that answer the main question by themselves). Then choose sections that suit this topic, **in an order no sister page uses**. Include `asks` with real questions. Include at least one thing to use: `score`, `flip`, `code`, `chat` or a genuinely useful `table`.
- Vary it. If three sister pages use `fixes`, the fourth uses `table` or `prose` for the same job.
- `faq`: 5 to 7 real questions with straight answers of 30 to 70 words. Put the specific ones first. No question that appears on a sister page in the same words.
- `terms`: list the 2 to 4 main phrases so the checker can watch for overuse. Use the main phrase in the title, the H1, the first 100 words and naturally a few times after that. Synonyms everywhere else.
- `title` 45 to 60 characters, `desc` 130 to 160, each unlike any other page.

## Links
- At least 4 links in the text to other pages on the site, where a reader would want them, plus 4 to 6 in `related`.
- Link words describe the page you land on, in a few natural words. Vary them: don't use the same words for the same page everywhere. No "click here", no "learn more", no bare keyword lists.
- Always useful: the matching article(s) in the blog, one or two sister pages, one page from another group (an industry page can point to the platform its readers use), and /Pricing-page or /free-ai-visibility-report once.
- Addresses: `/` is the homepage, articles are `/Blog-Page/<slug>` (see `content/posts.mjs`), service pages are in `ORDER` in `index.mjs`. Link only to pages that exist or are in `ORDER`.

## What Google says about AI answers (don't contradict it)
Read on developers.google.com, 1 January 2027: no special schema, no llms.txt and no chopping text into chunks is needed for its AI answers; its AI features use the normal Search index; it considers AEO part of search work; FAQ rich results ended on 7 May 2026; star ratings about your own company on your own site are not eligible. So never sell schema or llms.txt as a ranking trick. Schema helps a machine read facts without guessing (price, stock, who you are), and that is all we claim. Be honest where other assistants differ.

## Fields at the top of a page file
- `path` (from `ORDER` in `index.mjs`), `group` (assistants, platforms, markets, industries), `shape` (the picture, given to you), `name` (menu, 1 to 3 words: "Shopify", "Law firms"), `card` (menu line, 3 to 5 words, at most 30 characters), `title`, `desc`, `h1`, `lede` (35 to 60 words), `cta` (button, for example "Book my free Shopify visibility call", at most 38 characters), `terms`.
- Optional: `area: ['Germany']` for countries, `audience: 'Law firms'` for industries, `foot` (footer link words, for example 'AEO for law firms'), `short` (short country name for the footer), `seo: 2` on the ChatGPT and Perplexity pages only, `end: 'report'` to finish with the free report offer instead of the booking form (use it on about one page in three).
- Blocks: `answer, field, table, asks, fixes, prose, code, chat, flip, steps, score, nums, fit, quote, strip, band`. At most one `band`, one `strip` and one `quote` a page. `quote` only where that client's sector fits: 0 ecommerce, 1 fintech, 2 medtech. `steps` with `dark: 1` or `band` gives the page one dark section, which it should have.

## Evergreen and on our side (checked by tools/pages-check.mjs)
- No dates that run out: no "on 15 January", no "since June 2026", no "as of". Say what is true now. A source gets its name and link, without a month. Dated news belongs in an article, where the update date is shown.
- Nothing about how we researched the page: no tool names, search volumes, "read on", "we found none" or notes on who paid for a study. If a number needs an apology, leave it out.
- Never talk ourselves down or send a buyer elsewhere. No "another name for the same thing", "you don't need us", "us included".
- AEO and GEO are two services. AEO: quoted when AI answers one question, mostly through the client's own pages. GEO: recommended when AI compares suppliers, mostly through reviews, directories, articles and comparison pages. In the plans, the GEO work starts with Pro.
