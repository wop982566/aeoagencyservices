// Facts checked 1 January 2027 against Magento's 2.4-develop branch. Recheck what Adobe says about shopping protocols before each edit, its pages are changing.
export default {
  path: 'aeo-magento', group: 'platforms', shape: 'hexa', name: 'Magento', card: 'Big catalogs, busy developers',
  title: 'Magento AEO Agency for Adobe Commerce & Open Source Stores',
  desc: 'On a stock Magento theme, review text never reaches the page\'s HTML. Seven tickets that fix what AI can\'t read, plus a first month that needs no deployment.',
  h1: 'Magento AEO agency for big catalogs and busy developers',
  lede: 'In Magento\'s stock theme, your customer reviews aren\'t in the page. A script fetches them when someone opens the tab, so a crawler that doesn\'t run scripts gets a score and no words. We find gaps like that on Adobe Commerce and Magento Open Source, and turn them into tickets small enough for your next sprint.',
  cta: 'Book my free Magento visibility call', terms: ['Magento AEO agency', 'Magento', 'Adobe Commerce'],
  blocks: [
    ['answer', {
      tag: 'In short', q: 'How do you do AEO on a store with 50,000 products?',
      a: 'You don\'t rewrite 50,000 pages. AEO (Answer Engine Optimization) on Magento is a short list of template and settings fixes that reach every product at once, followed by careful writing on the categories and products your buyers ask about. The writing can start straight away, because category text and CMS blocks are edited in the admin and need no deployment.',
      facts: [
        ['Works on', 'Adobe Commerce and Magento Open Source'],
        ['Review text in the stock Luma theme', '[Loaded by script](https://raw.githubusercontent.com/magento/magento2/2.4-develop/app/code/Magento/Review/view/frontend/web/js/process-reviews.js), absent from the HTML'],
        ['Brand, barcode, stock status in stock markup', 'Not there'],
        ['Access we ask for', 'Staging, a CMS role and Search Console']]
    }],
    ['prose', {
      tag: 'Large catalogs', h: 'Most of your products will never be asked about by name',
      p: 'Which is a relief, because nobody was going to rewrite them.',
      body: [
        'People don\'t ask an assistant for part K-2410-B. They ask for a 24 volt power supply that fits a shallow cabinet and ships to Canada. The answer names two or three suppliers, and it comes from pages that compare, explain and state terms. On a large store that should be the category page. Open one of yours and see how much of it is words.',
        {h: 'Start with twenty questions, then find their pages', p: 'Your sales desk already knows them. We match each question to one category or one product, see who gets named today, and work down the list by how much an account is worth. Plans cover 7, 15 or 30 existing pages and a few new ones each month, so the order matters.'},
        {h: 'Say what the codes mean', p: 'Big catalogs run on codes. "Finish: 03" is perfectly clear to the ERP. A buyer needs "Brushed steel: hides fingerprints, scratches sooner than powder coat". Where the value comes from a dropdown, you change the label once and every product that uses it changes too.'},
        {h: 'Keep contract prices private and everything else public', p: 'If a visitor who isn\'t logged in sees no price, no lead time and no minimum, an assistant has nothing to compare. You can publish a range, the order quantity it starts from, certifications and who qualifies for an account without showing anyone else\'s deal. We go further into this for [companies that sell to companies](/b2b-aeo).'}]
    }],
    ['code', {
      tag: 'The review gap', h: 'This is all a simple crawler gets from your reviews tab',
      p: 'Forty-eight customers wrote something useful. In the stock theme their words sit at a separate address, and a script collects them, normally when the Reviews tab is opened. Without the script there is an average (out of 100, oddly), a count and an empty box. It gets worse if you use Magento\'s suggested robots.txt. That separate address [starts with /review/](https://raw.githubusercontent.com/magento/magento2/2.4-develop/app/code/Magento/Review/Block/Product/Review.php), and the suggested rules tell every crawler to stay out of /review/. So Google, which can run scripts, isn\'t allowed to fetch them either.',
      li: ['Copy an unusual sentence from one of your reviews', 'Fetch the product page with curl, or use View source, and search for it', 'No match means no crawler without scripts has read it. Hyvä and custom themes vary, so test yours'],
      file: 'A stock Luma product page, before and after ticket 3',
      lines: [
        [' ', '$ curl -s https://shop.example/label-printer.html'],
        [' ', ''],
        [' ', '<span itemprop="ratingValue">92</span>% of'],
        [' ', '<span itemprop="bestRating">100</span>'],
        [' ', '<span itemprop="reviewCount">48</span> Reviews'],
        [' ', ''],
        ['-', '<div id="product-review-container"'],
        ['-', '     data-role="product-review"></div>'],
        ['+', '<div id="product-review-container"'],
        ['+', '     data-role="product-review">'],
        ['+', '  <p>Two years on a loading dock and it'],
        ['+', '     still prints straight.</p>'],
        ['+', '  <p>Replaced a Kestrel. Same labels,'],
        ['+', '     half the jams.</p>'],
        ['+', '</div>']],
      src: ['Magento 2.4-develop, process-reviews.js', 'https://raw.githubusercontent.com/magento/magento2/2.4-develop/app/code/Magento/Review/view/frontend/web/js/process-reviews.js']
    }],
    ['table', {
      tag: 'Ready to paste', h: 'The seven tickets, with a test for each',
      p: 'Take this list whether you hire us or not. Four of them are admin work. The order is ours: cheap and safe first.', hl: 3,
      head: ['Ticket', 'What stock Magento does', 'Done when', 'Deploy?'],
      rows: [
        ['1. Turn on canonical tags', 'Both settings [ship switched off](https://raw.githubusercontent.com/magento/magento2/2.4-develop/app/code/Magento/Catalog/etc/config.xml), for products and for categories.', '"Use Canonical Link Meta Tag" says Yes for both, under Catalog, Search Engine Optimization. Page source shows one canonical link.', 'No'],
        ['2. Reread robots.txt', 'The suggested rules [include Disallow: /*?](https://raw.githubusercontent.com/magento/magento2/2.4-develop/app/code/Magento/Theme/etc/config.xml), which also blocks page 2 and beyond of every category.', 'Filter and session addresses are blocked. Page 2 of a category isn\'t. You\'ll find it under Content, Design, Configuration.', 'No'],
        ['3. Put the first reviews in the HTML', 'A script fetches them, from an address the suggested robots.txt blocks.', 'curl finds a sentence from a real review.', 'Yes'],
        ['4. Name your barcode field', 'A fresh catalog has Manufacturer and [no GTIN, EAN or UPC attribute](https://raw.githubusercontent.com/magento/magento2/2.4-develop/app/code/Magento/Catalog/Setup/CategorySetup.php). Every store invents its own.', 'One attribute holds the barcode, its code is written down, and your top lines are filled in.', 'No'],
        ['5. Replace the old microdata', 'Name, SKU, description, image, price, currency and rating. No brand, barcode or availability.', 'One JSON-LD Product block with brand, gtin and availability added. The old tags are gone, so nothing is said twice.', 'Yes'],
        ['6. Describe each variant', 'A configurable product gives machines its lowest price ("As low as") and nothing about sizes or colors.', 'Every variant has its own SKU, price and stock status in the markup.', 'Yes'],
        ['7. Swap codes for words', 'Prints whatever was typed in, "Finish: 03" included.', 'No product page shows a value a new customer would have to phone about.', 'No']],
      note: 'Read from Magento\'s 2.4-develop branch. Your version, theme and modules may already handle some of these, so the first job is to strike out the ones you don\'t need. Our [full audit](/Blog-Page/answer-engine-optimization-technical-audit) covers what sits outside Magento.'
    }],
    ['steps', {
      dark: 1, tag: 'Around your release calendar', h: 'The first month asks nothing of your developers', p: 'This kind of work tends to die waiting for a release. So we begin with the half that doesn\'t need one.',
      items: [
        ['Week 1', 'Ask, and list', 'We put your buyers\' questions to the assistants and save the answers. We run the seven tests on your live store and close the tickets you don\'t need. In Search Console we also confirm your site is [included in Google\'s generative AI features](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), because if it isn\'t, Google won\'t show you in its AI answers at all.'],
        ['Weeks 2 to 4', 'Admin work only', 'Canonicals, robots.txt and attribute labels, plus buying advice on your first categories through CMS blocks. Your team approves each change before it goes live.'],
        ['Your next sprint', 'Two or three small tickets', 'Reviews in the HTML usually goes first. Each ticket comes with the expected output and a test, so your developers or your agency can estimate it without a meeting.'],
        ['The release after', 'The markup', 'JSON-LD and variants, checked on staging against ten awkward products: bundles, out of stock, several store views.']]
    }],
    ['field', {
      tag: 'When the queue is long', h: 'Three shortcuts that cost you later',
      p: 'We understand the temptation. Each of these gets suggested in the same meeting.',
      items: [
        {t: 'Adding product schema through a tag manager', p: 'It skips the deploy, and it also means the markup only exists after scripts run. Google warns that product markup made by JavaScript can make its shopping crawls "less frequent and less reliable", which is a poor trade for prices and stock that change daily.', src: ['Google, merchant listing structured data', 'https://developers.google.com/search/docs/appearance/structured-data/merchant-listing']},
        {t: 'Assuming a Hyvä theme already covers it', p: 'Hyvä is a different front end, and a good reason to retest everything here. One Magento developer\'s 2026 guide says it ships without product schema, so you\'d be adding ticket 5 to it yourself.', src: ['Angeo on DEV, product schema guide', 'https://dev.to/angeo/magento-2-product-json-ld-schema-for-ai-search-complete-guide-2026-2b41']},
        {t: 'Going headless and only testing in a browser', p: 'A storefront that builds the page in the visitor\'s browser can look perfect to you and send a crawler an empty shell. Switch scripts off and reload a product. If the page is blank, server rendering goes to the top of the list, above everything in the table.'}]
    }],
    ['asks', {
      tag: 'From the purchasing desk', h: 'The questions that reach distributors and manufacturers',
      p: 'Each one mixes a spec with a condition. Try them with your own product family.',
      items: [
        ['Who manufactures custom stainless enclosures, IP66, low minimum order, ships to Canada?', 'Four filters. Your layered navigation can handle them. Your text has to as well.'],
        ['Compare industrial label printers that work with SAP, under $2,000', 'A comparison page on your own store can be the source for this. If you don\'t write one, a magazine will.'],
        ['Which distributor stocks motor contactors in the UK with next day delivery and trade accounts?', 'Stock, delivery and terms. None of it is secret, and it\'s rarely written on the category page.'],
        ['We have 80,000 SKUs on Magento. How do we get ChatGPT to recommend our products and not our resellers?', 'A common one for [manufacturers](/manufacturing-aeo). Ask it with your brand name in, and see whose page the answer quotes.']]
    }],
    ['fit', {
      tag: 'Before you book', h: 'When we\'re the right people, and when we aren\'t',
      yes: ['You make or distribute things people compare by spec', 'A new trade account is worth thousands a year', 'You have developers, in-house or at an agency, who will take a well-written ticket', 'Somebody in sales can spare an hour to tell us what buyers ask'],
      no: ['You need a team to build or host the store. We don\'t do that', 'The site is being replaced in the next two months. Talk to us about the new one instead', 'You want all 50,000 descriptions generated by Friday. [Google\'s spam policies](https://developers.google.com/search/docs/essentials/spam-policies) name that one']
    }]
  ],
  related: [
    ['manufacturing-aeo', 'How manufacturers get named by AI', 'Specs, certifications and the distributor question.'],
    ['b2b-aeo', 'AEO for long B2B sales', 'For when six people have to agree before anyone orders.'],
    ['aeo-bigcommerce', 'Parts catalogs on BigCommerce', 'A shorter ticket list, with one large gap in it.'],
    ['Blog-Page/making-your-enterprise-future-ready-aeo-implementation-steps-for-2026', 'Rolling AEO out across a large company', 'Fifteen steps, in phases.'],
    ['copilot-aeo', 'Being named in Microsoft Copilot', 'Where its answers come from, and how to be in them.']],
  faq: {h: 'Questions from Magento and Adobe Commerce teams', p: 'From the people who own the roadmap, mostly.', q: [
    ['Does it matter whether we\'re on Adobe Commerce or Open Source?', 'For being named in answers, no. For shopping inside an assistant, it might. [Adobe says](https://business.adobe.com/products/commerce/ai-commerce.html) Adobe Commerce supports the standards used by Google and OpenAI. Its [February 2026 post](https://business.adobe.com/blog/adobe-commerce-commits-to-agentic-commerce-standards) put it as something it was moving towards, so ask your rep what is live. On Open Source we\'ve only found third-party modules.'],
    ['Our sprints are full until spring. Is there any point starting now?', 'Yes. Four of the seven tickets are settings or catalog data, and all of the writing happens in the admin. By the time a developer is free, you\'ll know which categories are winning questions and which template fix would help the most of them.'],
    ['Adobe sells an AI visibility product. Isn\'t that the same thing?', 'It\'s a tool, and a serious one. Adobe Brand Visibility, [the new name for LLM Optimizer](https://business.adobe.com/au/resources/sdk/adobe-brand-visibility-guide.html), tracks where you appear and suggests changes. Somebody still has to write the category page, get it approved and persuade a trade magazine to include you. We\'re happy to work from its reports.'],
    ['Who writes the code?', 'Your developers, or the agency you already trust with the store. A Magento AEO agency has no business in your production code. We write the ticket, the expected output and the test, and answer questions while they build it. You keep one team responsible for production, which is how it should be.'],
    ['Should we leave Magento before we start?', 'Not for this. Nothing in the seven tickets needs a new platform, and good category text moves with you if you do migrate one day. If a move is already booked, give us the new templates to review while changes are still cheap.'],
    ['What does this cost for a catalog our size?', 'The same as for a small one, because we charge by pages and questions, not by SKU. Core is $1,999 a month, Pro $2,999 and Elite $4,499. For a large catalog we\'d look at Pro first: fifteen pages, and outreach to the articles that name your competitors. [See all three side by side](/Pricing-page).'],
    ['Can you make ChatGPT name us before our resellers?', 'We can\'t promise it, and neither can anyone else. We can make your page the better source: full specs, real stock, terms, reviews it can read. Then we ask the same questions every month and show you whether the order is changing. The [ChatGPT page](/chatgpt-seo-aeo) explains where those names come from.']]},
  c: {h: 'Send us one product page and one category', p: 'On the call we\'ll run the tests on them while you watch, and ask an assistant what your buyers would ask. Bring a developer if you like. You keep the ticket list either way.'}
};
