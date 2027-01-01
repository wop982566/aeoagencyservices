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
