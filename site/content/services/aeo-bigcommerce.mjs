// Facts checked 1 January 2027 against Cornerstone 6.24.0 and Catalyst source code. When a new Cornerstone ships, reread templates/components/products/schema.html first.
export default {
  path: 'aeo-bigcommerce', group: 'platforms', shape: 'crate', name: 'BigCommerce', card: 'Parts and B2B catalogs',
  title: 'BigCommerce AEO Agency for Parts and B2B Catalogs',
  desc: 'BigCommerce\'s default theme drops the price from its markup when an item has more than one. See the code, test your store, then get your parts named by AI.',
  h1: 'BigCommerce AEO agency for parts, industrial and B2B catalogs',
  lede: 'The default BigCommerce theme describes your products to machines fairly well, until an item has more than one price. Then the price goes missing. In a parts catalog, where every size costs something different, that\'s a lot of items. We fix that first, then work on getting your store named.',
  cta: 'Book my free BigCommerce call', terms: ['BigCommerce AEO agency', 'BigCommerce', 'part number'],
  blocks: [
    ['answer', {
      tag: 'In short', q: 'What does AEO involve on a BigCommerce store?',
      a: 'AEO (Answer Engine Optimization) here means three jobs, in order. Complete the product data on your pages, because the stock theme leaves gaps on anything with options. Fill in the part numbers, barcodes and fit details that buyers ask by. Then get into the comparisons and forum threads an assistant reads before it tells somebody which part to buy, and from whom.',
      facts: [
        ['Theme we read', '[Cornerstone 6.24.0](https://raw.githubusercontent.com/bigcommerce/cornerstone/master/CHANGELOG.md), released 23 December 2026'],
        ['An item with one price', 'Price printed correctly'],
        ['An item with a price range', 'No price field. A minimum and a maximum instead'],
        ['Sizes and options', 'Not described separately']]
    }],
    ['code', {
      tag: 'The price gap', h: 'What Cornerstone prints for a fitting in three sizes',
      p: 'The minus lines are what [the theme\'s own template](https://raw.githubusercontent.com/bigcommerce/cornerstone/master/templates/components/products/schema.html) writes when sizes have different prices. Google\'s merchant listings [ask for a price on the offer](https://developers.google.com/search/docs/appearance/structured-data/merchant-listing), and there isn\'t one. The plus lines are the full repair: one group, and a real offer for each size.',
      li: ['Open a product whose price changes with the size', 'View source and search for minPrice', 'If you find it, that page has the gap. Older and custom themes can differ, so check yours'],
      file: 'Product markup, shortened to one of three sizes',
      lines: [
        ['-', '"@type": "Product",'],
        ['-', '"sku": "HF-90",'],
        ['-', '"offers": {'],
        ['-', '  "@type": "Offer",'],
        ['-', '  "priceCurrency": "USD",'],
        ['-', '  "minPrice": "6.45",'],
        ['-', '  "maxPrice": "31.75"'],
        ['-', '}'],
        ['+', '"@type": "ProductGroup",'],
        ['+', '"productGroupID": "HF-90",'],
        ['+', '"variesBy": "https://schema.org/size",'],
        ['+', '"hasVariant": [{'],
        ['+', '  "@type": "Product",'],
        ['+', '  "name": "90 degree elbow, 1/2 inch",'],
        ['+', '  "sku": "HF-90-08",'],
        ['+', '  "size": "1/2 inch",'],
        ['+', '  "offers": {'],
        ['+', '    "@type": "Offer",'],
        ['+', '    "price": "11.20",'],
        ['+', '    "priceCurrency": "USD",'],
        ['+', '    "availability": "https://schema.org/InStock"'],
        ['+', '  }'],
        ['+', '}]']],
      src: ['Google, product variant structured data', 'https://developers.google.com/search/docs/appearance/structured-data/product-variants']
    }],
    ['table', {
      tag: 'The rest of the template', h: 'What the stock theme says about a product, and what it keeps to itself',
      p: 'We read the code so you can compare it with your own page. The right-hand column is where most parts catalogs live.', hl: 2,
      head: ['Detail', 'Item with one price', 'Item with sizes and several prices'],
      rows: [
        ['Price', 'Yes', '**Missing.** Minimum and maximum only'],
        ['In stock or not', 'Yes', 'One answer for the whole product, even if two sizes are gone'],
        ['Brand, MPN, GTIN', 'Yes, if someone filled them in', 'One set for the product, none for each size'],
        ['Reviews', 'Average score and the first page of reviews, nine by default', 'The same'],
        ['Pictures', 'The main one', 'The main one'],
        ['Custom fields', 'Not in the markup', 'Not in the markup'],
        ['Shipping and returns', 'Not in the markup', 'Not in the markup']],
      note: 'From Cornerstone\'s [product template](https://raw.githubusercontent.com/bigcommerce/cornerstone/master/templates/components/products/schema.html) and [settings file](https://raw.githubusercontent.com/bigcommerce/cornerstone/master/config.json). Google says you can appear in its AI answers without any of this markup. It still helps a machine get price and stock right instead of guessing.'
    }],
    ['flip', {
      tag: 'Product copy', h: 'Your warehouse knows what "HD 7K" means. The buyer typed something else',
      p: 'Parts data is written by people who already know the part. Tap a card to see the same line written for somebody who doesn\'t.', bad: 'In the catalog', good: 'In the answer',
      rows: [
        ['Trailer jack, sidewind, HD, 7K', 'Sidewind trailer jack rated for 7,000 lb. Weld-on. For equipment trailers, not boat trailers: the tube isn\'t galvanized', 'Buyers type the load and the job. Nobody types "HD"'],
        ['See PDF for specs', 'Works to 3,000 psi with 1/2 inch hose. Stock: 400 in Ohio. Spec sheet attached as well', 'The one line that decides the sale is on page 4 of a download'],
        ['Call for pricing', '$38 to $54 each, lower from 50 units. Net 30 terms after a credit check', 'An empty space gets filled with another seller\'s price'],
        ['Fits most models', 'Fits Kestrel K200 and K250 mowers built since 2014. Does not fit the K300', '"Most" can\'t be checked, so it doesn\'t get repeated']],
      note: 'Invented products. Rewrite the lines people ask about first. A few hundred good ones beat 30,000 untouched ones.'
    }],
    ['chat', {
      id: 'bc', tag: 'Two buying moments', h: 'The company that printed its terms gets the order',
      p: 'One buyer needs it today. The other needs it to last. Both are shopping without visiting you.',
      tabs: [
        ['<b>Line down</b> Maintenance manager, 7 AM', 'en', 'Who sells replacement hydraulic fittings in the US with same day shipping and will give net 30 terms?', '*Plainworks* ships the same day on orders before 3 PM and offers net 30 after a credit check. *Tidemark* ships the next day and takes a card on first orders.', 'A third supplier has better terms. They\'re behind a login, so they weren\'t part of this', 'ChatGPT'],
        ['<b>Never again</b> Contractor, replacing a bent one', 'en', 'Which trailer jack is rated for 7,000 lbs and doesn\'t bend after one season?', 'Owners who mention bending mostly recommend the *Oakfold* sidewind jack. Its page gives the tube thickness, and several reviews are from people who\'ve had it three years.', 'The answer leaned on review text and a forum thread. Star scores alone had nothing to quote', 'Perplexity']],
      note: 'Made-up companies. We run the real version with your part categories before we suggest anything.'
    }],
    ['fixes', {
      tag: 'Usual suspects', h: 'Why a distributor with good stock doesn\'t come up',
      p: 'In the order we\'d look at them.',
      items: [
        ['The store runs on your own SKUs', 'Your number for the part means nothing outside your warehouse. Reviews, manuals and other sellers use the maker\'s number, so an assistant can\'t tell that your HF-90-08 is the part being discussed.', 'We get brand, MPN and GTIN filled in for your key lines. The theme already prints them. It was only ever short of the data.'],
        ['Trade pricing hides the whole page', 'Login walls protect contract prices. They also hide the lead time, the minimum order and the fact that you serve trade buyers at all.', 'A public version of each key page: a price range or "from" price, minimum order, lead time, and who can open an account. Contract prices stay behind the login.'],
        ['Categories are a grid and nothing else', 'Sixty casters, no sentence on which one holds a 900 lb cart on a rough floor. That question gets answered by somebody\'s blog.', 'A short buying answer above the grid, then a comparison of the three or four types people mix up.'],
        ['Stars appear, and the words behind them don\'t', 'If a review app draws its stars with a script while BigCommerce\'s own reviews are off, the theme prints no rating at all.', 'One source of reviews, with the text in the page itself.']]
    }],
    ['field', {
      tag: 'Theme notes', h: 'Three things to know before you brief a developer',
      items: [
        {t: 'Attributes only recently reached the page', p: 'Since Cornerstone 6.23.0 on 8 December 2026, product attributes show on the product page, before the custom fields. A store on an older version has the data in its admin and nothing for a reader to see.', src: ['Cornerstone changelog', 'https://raw.githubusercontent.com/bigcommerce/cornerstone/master/CHANGELOG.md']},
        {t: 'The built-in tabs are fine', p: 'Description, warranty, extra information and reviews are all in the page when it loads. The tabs only hide them from view. Tabs added by an app are the ones to test.', src: ['Cornerstone, description tabs', 'https://raw.githubusercontent.com/bigcommerce/cornerstone/master/templates/components/products/description-tabs.html']},
        {t: 'Headless stores have a different list', p: 'If you run Catalyst, BigCommerce\'s headless storefront, the price problem is already solved: it prints one proper price. It leaves out the review text and, like Cornerstone, anything about separate sizes. Ask for those two instead.', src: ['Catalyst source code', 'https://raw.githubusercontent.com/bigcommerce/catalyst/canary/core/app/%5Blocale%5D/%28default%29/product/%5Bslug%5D/_components/product-schema/index.tsx']}]
    }],
    ['asks', {
      engine: 'Google AI', tag: 'From the counter', h: 'How trade buyers ask for what you sell',
      p: 'Change the part to one of yours. Then look at where the answer got its facts.',
      items: [
        ['What is a good online store for restaurant supply with real stock on commercial fryers?', '"Real stock" is the complaint behind the question. A page that prints a stock count and a ship date answers it.'],
        ['Which replacement conveyor rollers fit a 24 inch frame and ship from a US warehouse this week?', 'A size, a location and a deadline. All three can be on your page today.'],
        ['ChatGPT keeps recommending Amazon sellers of our own product. How do we fix that?', 'A question from [manufacturers](/manufacturing-aeo), and a fair one. Resellers often publish more about the item than the company that makes it.'],
        ['Which agency knows BigCommerce Stencil themes and can fix product schema for variants?', 'One for you. Ask any BigCommerce AEO agency it names to explain minPrice.']]
    }],
    ['steps', {
      dark: 1, tag: 'The first quarter', h: 'Small template change first, words second', p: 'The theme work is the short part. The words take longer and matter more.',
      items: [
        ['Week 1', 'Test ten live products', 'We open your real pages, with your theme and your apps, and list what\'s missing, using [the same checks as our technical audit](/Blog-Page/answer-engine-optimization-technical-audit). You get the list whether the theme is stock or ten years of edits.'],
        ['Weeks 2 and 3', 'One change to the template', 'Made in a copy of your theme, checked on products with and without options, then handed over or published with your approval.'],
        ['Weeks 3 to 8', 'Rewrite the lines people ask for', 'Your counter staff and sales reps tell us which questions come up daily. Those parts and categories go first. First citations usually follow in 30 to 60 days.'],
        ['Month 3', 'Get quoted by the trade', 'Forums, buying guides and supplier lists in your field, starting with the ones that already name your competitors.']]
    }],
    ['strip', {id: 'bcr', h: 'Which supplier does AI send your customers to?', p: 'Enter your store\'s address. We\'ll test questions from your part categories and show you who gets named.'}]
  ],
  related: [
    ['manufacturing-aeo', 'AEO for manufacturers', 'For when you make the part as well as sell it.'],
    ['aeo-magento', 'The same problem on Magento and Adobe Commerce', 'Bigger catalogs and longer release queues.'],
    ['ecommerce-aeo', 'Getting an online store recommended', 'The side of the work that isn\'t about your platform.'],
    ['Blog-Page/aeo-revenue-strategies-b2b-d2c-companies', 'A simple AEO plan for companies that sell to companies', 'Short enough to send to your boss.'],
    ['Blog-Page/how-to-optimize-your-website-for-ai-search-engines', 'Making a site easy for AI to read', 'Step by step, if you\'d like to start alone.']],
  faq: {h: 'Before you call: BigCommerce questions', p: 'The ones about themes, feeds and Google come up most.', q: [
    ['Our theme adds schema already. Isn\'t that enough?', 'For items with a single price, nearly. For anything with a price range, the stock theme leaves out the price, and that\'s the field Google\'s merchant listings require. Run the minPrice test near the top of this page. If nothing turns up, your theme may already handle it and we\'ll spend the time on content.'],
    ['We pay for Feedonomics. Doesn\'t it cover this?', 'It covers the feed: clean product data sent out to shopping channels. A feed doesn\'t explain which of four jacks suits a skid steer trailer, and it won\'t get you into the forum thread an assistant is quoting. Keep it. We do the other half.'],
    ['Can people buy our products inside ChatGPT?', 'Not through anything we\'ve found for BigCommerce. ChatGPT can show a product and send the buyer to your own checkout. So far, finishing an order in the chat is [something Shopify stores get](https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts/chatgpt). We cover [being recommended by ChatGPT](/chatgpt-seo-aeo) separately, because that doesn\'t depend on your platform.'],
    ['Does Google\'s buy button work for BigCommerce stores yet?', 'For some. BigCommerce\'s parent company [announced it on 10 December 2026](https://www.commerce.com/press/commerce-enables-bigcommerce-merchants-to-integrate-ucp-across-google-search-including-ai-mode-and-the-gemini-app/), and live checkout is limited to selected US merchants for now. Ask your account manager whether your category is in. Correct prices on every size will help whichever way the answer goes.'],
    ['Do you need to see our contract prices?', 'No, and we\'d rather not. We work with what you\'re willing to show the public: a range, a minimum order, a lead time. If you can\'t publish a figure at all, we write about fit, stock and terms. [Our B2B page](/b2b-aeo) explains how that plays out in longer sales.'],
    ['We have 40,000 parts. What would a plan even cover?', 'The template fix reaches all 40,000 at once. Page work is then 7, 15 or 30 pages depending on the plan, plus new ones each month, aimed at the categories that bring in the best accounts. [Plans and limits](/Pricing-page) are public: $1,999, $2,999 or $4,499 a month, no setup fee.'],
    ['Will you guarantee that AI recommends our store?', 'Nobody can. We can show you, question by question and month by month, whether you\'re being named more than before. If you aren\'t, you\'ll see that too.']]},
  c: {h: 'Bring one part that should be selling better', p: 'On the call we\'ll open its page, look at what your theme tells machines about it, and ask an assistant who sells it. You\'ll leave knowing which of the two needs fixing first.'}
};
