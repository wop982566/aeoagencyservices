// Facts checked 1 January 2027 against WooCommerce 11.4.2 and its own docs. Recheck the Stripe and WooPayments line before each edit, it is moving.
export default {
  path: 'aeo-woocommerce', group: 'platforms', shape: 'basket', name: 'WooCommerce', card: 'After the AI shopping switch',
  title: 'WooCommerce AEO Agency | After the AI Shopping Switch',
  desc: 'WooCommerce 11.4 lets AI assistants search your store and start a checkout. It won\'t make them pick you. Ten settings to check, and the work that comes after.',
  h1: 'WooCommerce AEO agency for stores AI can read but doesn\'t name',
  lede: 'Since December 2026, WooCommerce has had a switch that lets an AI assistant search your products, fill a cart and start checkout. It gives the assistant no reason to choose your store over the next one. Finding that reason, and putting it where AI looks, is what a WooCommerce AEO agency is for.',
  cta: 'Book my free WooCommerce call', terms: ['WooCommerce AEO agency', 'AI shopping', 'WooCommerce'], end: 'report',
  blocks: [
    ['answer', {
      tag: 'In short', q: 'What is left to do once version 11.4 is installed?',
      a: 'WooCommerce 11.4 makes your store usable: an assistant can search the catalog, build a cart, apply a coupon and pass the shopper to your checkout. AEO (Answer Engine Optimization) works on the moment before that, when someone asks which product to buy and from whom. Your product text, your reviews and the sites that mention you decide that part.',
      more: ['Start with the free half. The checklist further down takes about ten minutes in your own admin, and some stores will find the whole problem there.'],
      facts: [
        ['The update', 'WooCommerce 11.4, released [16 December 2026](https://developer.woocommerce.com/2026/12/17/woocommerce-11-4-release-notes/)'],
        ['Stores that updated', 'AI shopping is off until you turn it on'],
        ['Brand new stores', 'On from day one'],
        ['Who takes the money', 'You do, on your own checkout page']]
    }],
    ['table', {
      tag: 'The switch, step by step', h: 'What 11.4 does for a sale, and where it stops',
      p: 'Follow one order from question to payment. WooCommerce now handles most of it. The third row decides who gets the order, and there it does nothing.', hl: 2,
      head: ['Moment', 'WooCommerce 11.4', 'Still up to you'],
      rows: [
        ['The assistant looks for a store', 'Opens a product search it can call, and [serves a short store guide](https://developer.woocommerce.com/2026/12/17/woocommerce-11-4-release-notes/) at /llms.txt if you don\'t have one.', 'Whether it has a reason to look at yours at all.'],
        ['It reads a product', 'Adds gallery images, weight, size, sale dates, shipping destinations and your return policy to the markup.', 'Brand, GTIN and part number. They\'re printed only if somebody typed them in.'],
        ['It picks one', 'Nothing.', 'Text that answers the question, reviews, and other sites that name you.'],
        ['It fills the cart', 'Adds simple products or an exact variation, and applies coupon codes.', 'Stock counts and variations that match what you can ship.'],
        ['The shopper pays', 'Hands over a link to your checkout.', 'Guest checkout switched on, and no surprise at the shipping step.'],
        ['You count it', 'Marks the order\'s origin as "AI shopper".', 'The people who read about you in an answer and typed your name in later. Ask them at checkout.']],
      note: 'Sources: the [11.4 release notes](https://developer.woocommerce.com/2026/12/17/woocommerce-11-4-release-notes/), the [changelog](https://raw.githubusercontent.com/woocommerce/woocommerce/trunk/changelog.txt) and the [developer page for the shopping routes](https://developer.woocommerce.com/docs/apis/store-api/ucp/).'
    }],
    ['chat', {
      id: 'woo', tag: 'Two different questions', h: 'One shopper knows your name. The other is asking for it',
      p: 'The switch only helps with the first kind. Most new customers are the second kind.',
      tabs: [
        ['<b>"What should I buy?"</b> The switch plays no part', 'en', 'Is there a small brand that makes unscented beard oil without nut oils and ships to Canada?', 'Two small makers fit. *Kestrel* lists every ingredient and says no nut oils are used. *Tidemark* is unscented and ships to Canada for a flat fee.', 'Oakfold sells the same thing. Its page says "all natural" and leaves the ingredients to a photo of the label', 'ChatGPT'],
        ['<b>"Get me that one"</b> The switch does its job', 'en', 'Put a 30 ml bottle of Oakfold unscented beard oil in a cart and use the code WELCOME10', 'Done. *Oakfold* has the 30 ml bottle in stock and the code took 10% off. Here is the link to pay on Oakfold\'s own site.', 'This shopper had already heard of Oakfold somewhere else', 'Google AI']],
      note: 'The stores are made up. The second tab shows what a WooCommerce store now allows. Which assistants make use of it is up to each of them.'
    }],
    ['score', {
      tag: 'Ten minutes in your admin', h: 'The WooCommerce settings to check before you pay anybody',
      p: 'Open your store in another tab and tick what\'s true. Nothing here costs money to fix. Typing in barcodes is the slow part.',
      end: 'The settings are done. If assistants still don\'t name you, the problem is the one in the next sections.',
      items: [
        ['You run WooCommerce 11.4 or later', 'The version number is on your Plugins page. Try the update on a staging copy first if you have a lot of extensions.'],
        ['AI shopping is switched on', 'WooCommerce, Settings, AI tools, AI shopping. [Existing stores start with it off](https://woocommerce.com/document/woocommerce-ai/agentic-commerce/), so if nobody has looked, it\'s off.'],
        ['Guest checkout is allowed and the store is live on HTTPS', 'Without guest checkout an assistant can search but [can\'t start a checkout](https://developer.woocommerce.com/docs/apis/store-api/ucp/).'],
        ['You\'ve read your AI shopping health page', 'A [built-in check](https://woocommerce.com/document/ai-shopping-health/) of whether assistants can reach, find, understand and buy from you. It names the products that are missing a price, image, brand or GTIN.'],
        ['Best sellers have a GTIN in WooCommerce\'s own field', 'That\'s the barcode number. One with the wrong number of digits is left out of the markup.'],
        ['Anything you resell has the maker\'s part number', 'The MPN field is new in 11.4, so in an older catalog it\'s empty.'],
        ['Every product has an SKU', 'Leave it blank and WooCommerce prints the WordPress post ID in its place.'],
        ['The short description describes the product', 'It goes into the markup ahead of the long one. If yours says "Free shipping over $50!", that is how machines are told what the item is.'],
        ['The page prints one Product block', 'View source and search for "@type":"Product". Two blocks usually means a plugin is doing WooCommerce\'s job as well, sometimes with a different price.'],
        ['Reviews are WooCommerce reviews, with star ratings on', 'The five most recent go into the markup. If a separate app shows yours, search the page source for a sentence from one.']]
    }],
    ['code', {
      tag: 'Products with sizes', h: 'One link prints a range. Another prints a price',
      p: 'Coffee in three bag sizes has three prices. At the plain product address, WooCommerce describes it as an AggregateOffer. Google accepts that for product snippets, but its [merchant listings need a single Offer](https://developers.google.com/search/docs/appearance/structured-data/merchant-listing). Link to one exact size and, since version 11.0 in August 2026, WooCommerce prints that size\'s own price and codes.',
      li: ['View source on a product with sizes and search for AggregateOffer', 'Now open the address your product feed sends for one size. You want Offer, and one price', 'If both look the same, the feed is sending the wrong link'],
      file: 'Product page source, shortened. Minus: plain link. Plus: link to the 1 kg bag',
      lines: [
        [' ', '"@type": "Product",'],
        [' ', '"name": "Ethiopia Guji, whole bean",'],
        ['-', '"sku": "GUJI",'],
        ['-', '"offers": [{'],
        ['-', '  "@type": "AggregateOffer",'],
        ['-', '  "lowPrice": "14.00",'],
        ['-', '  "highPrice": "46.00",'],
        ['-', '  "offerCount": 3,'],
        ['+', '"sku": "GUJI-1KG",'],
        ['+', '"gtin": "00012345600012",'],
        ['+', '"offers": [{'],
        ['+', '  "@type": "Offer",'],
        ['+', '  "price": "46.00",'],
        [' ', '  "priceCurrency": "USD",'],
        [' ', '  "availability": "https://schema.org/InStock"'],
        [' ', '}]']],
      src: ['WooCommerce 11.4.2 source code', 'https://raw.githubusercontent.com/woocommerce/woocommerce/11.4.2/plugins/woocommerce/includes/class-wc-structured-data.php']
    }],
    ['field', {
      tag: 'Money and paperwork', h: 'Who gets paid, what gets labeled and what you can skip',
      items: [
        {t: 'Nobody pays inside the chat', p: 'The assistant prepares the order. Your customer finishes it on your checkout, with your gateway, your taxes and your confirmation email.', src: ['WooCommerce, 11.4 release notes', 'https://developer.woocommerce.com/2026/12/17/woocommerce-11-4-release-notes/']},
        {t: 'Stripe has its own route. WooPayments didn\'t, last we saw', p: 'Stripe\'s Agentic Commerce Suite works with WooCommerce through the Stripe extension. In September 2026 stores on WooPayments couldn\'t use it. That gap may close, so check before you swap gateways over it.', src: ['WooCommerce, selling through AI', 'https://woocommerce.com/posts/selling-though-ai/']},
        {t: 'You can see which orders came this way', p: 'Orders an assistant started are labeled "AI shopper" under origin. Don\'t judge the whole idea by that number. It misses everyone who was told about you by ChatGPT and then bought the ordinary way.', src: ['WooCommerce changelog', 'https://raw.githubusercontent.com/woocommerce/woocommerce/trunk/changelog.txt']},
        {t: 'Don\'t buy an llms.txt plugin', p: 'WooCommerce writes the file when nothing else does, and leaves yours alone if you have one. Google says it ignores these files, so it won\'t move your Google results either way.', src: ['Google Search Central', 'https://developers.google.com/search/docs/fundamentals/ai-optimization-guide']}]
    }],
    ['fixes', {
      tag: 'All green, still missing', h: 'Why a store that passes every check can still be left out',
      p: 'AI shopping health tests whether you can be bought from. These four are about whether anyone would suggest it. If assistants can\'t open your pages at all, that\'s usually your host, and we cover it on the [WordPress page](/aeo-wordpress).',
      items: [
        ['Your best answer never mentions the product', 'Many WooCommerce stores began as blogs. The article on washing a beard without drying it out is excellent, and nowhere in it is the oil you sell, or its price.', 'The product, its price and a plain reason to pick it go into the article. The product page links back to the guide.'],
        ['The details are in a picture', 'Page builders make it easy to turn a spec list into a pretty graphic. Ingredients, sizes and care notes then exist as pixels.', 'The same facts typed out under the image. We also check your builder\'s product template, because some left out the summary block that markup depended on until 11.4 fixed it.'],
        ['The page won\'t say who it isn\'t for', '"Perfect for everyone" matches no question. Shoppers ask for no nut oils, under $20, ships to Canada.', 'Two lines on every key product: who it suits, and who should buy something else.'],
        ['You\'re the only one saying you\'re good', 'An assistant comparing five roasters leans on roundups, forums and reviews it can find outside your shop.', 'We find the articles that get quoted for your questions and make your case to the writers, with facts, and with samples if you\'ll send them. Our guide to [how assistants choose what to cite](/Blog-Page/ai-citations-and-mentions) explains why this takes longest.']]
    }],
    ['asks', {
      tag: 'Ask these yourself', h: 'Questions that decide a sale, and two you may be asking',
      p: 'Swap in your own product before you press the button.',
      items: [
        ['Best place to buy single origin coffee beans online from a small roaster, under $20 a bag?', 'Your page has to show a price for one bag. "From $14" in a dropdown isn\'t an answer.'],
        ['Which natural deodorant brands work for sensitive skin and sell a refill?', 'Refills often sit in a separate product nobody linked to. An assistant reading the main page never learns you have one.'],
        ['I turned on AI shopping in WooCommerce 11.4, why does ChatGPT still not show my products?', 'Because being reachable and being listed are two separate things. The FAQ below has the longer version.'],
        ['Who can fix duplicate product schema between Yoast and WooCommerce?', 'Worth asking even if you\'re sure yours is fine. Then count the blocks in your page source.']]
    }],
    ['steps', {
      dark: 1, tag: 'With us', h: 'Your first two months, in working order', p: 'First we find out which questions you lose. Writing comes third.',
      items: [
        ['Week 1', 'Ask what your customers ask', 'We put your buyers\' questions to the assistants on your plan and save each answer, with the pages it came from.'],
        ['Week 2', 'Finish the settings', 'The checklist above, the variation links in your feed, and one clean Product block. Small jobs, mostly. We write them up so your developer can just do them.'],
        ['Weeks 3 to 5', 'Rewrite what could win', 'Products that already have reviews come first, then the guide that should be selling them. You approve every page before it goes live.'],
        ['Weeks 6 to 8', 'Get named elsewhere', 'From the Pro plan up, we write to the authors of the lists your competitors are in. First citations usually arrive 30 to 60 days after the first pages go live.']]
    }],
    ['fit', {
      tag: 'Honest answer', h: 'Is a monthly plan right for your store?',
      yes: ['You make the product, or know it better than the big retailers do', 'An average order, or a repeat customer, is worth real money to you', 'You have reviews, test results or photos nobody has used yet', 'Someone can say yes to new wording within a few days'],
      no: ['You turned on AI shopping last week and nothing else. Do the checklist, wait a month, then look again', 'You sell the same dropshipped items as fifty other stores', 'You need sales this weekend']
    }]
  ],
  related: [
    ['ecommerce-aeo', 'What AEO looks like for online stores', 'Categories, comparisons and reviews, whatever platform you sell on.'],
    ['aeo-wordpress', 'Is your WordPress host blocking AI bots?', 'The problem your store\'s admin can\'t show you.'],
    ['google-ai-overviews-aeo', 'Getting into Google\'s AI answers', 'What Google reads, and what it says it ignores.'],
    ['Blog-Page/free-aeo-trackers', 'Free tools for watching your AI mentions', 'Enough to see for yourself whether you need help.'],
    ['Blog-Page/answer-engine-optimization-technical-audit', 'The 47 checks in our technical audit', 'For the developer who wants the whole list.']],
  faq: {h: 'WooCommerce questions, answered straight', p: 'Including the one about doing it without us.', q: [
    ['WooCommerce 11.4 is free. Why pay a WooCommerce AEO agency?', 'For the part it doesn\'t touch. The update lets an assistant read and buy from your store. Nothing in it decides that your coffee is the one to suggest. If the checklist fixes your problem, you don\'t need us.'],
    ['I switched AI shopping on. Why isn\'t ChatGPT showing my products?', 'ChatGPT\'s shopping results use product catalogs. [OpenAI says](https://chatgpt.com/merchants/) Shopify and Etsy are already connected and other stores apply to send a product feed. The WooCommerce switch isn\'t that application. Being recommended in the written answer is a third thing again, and that\'s the one we work on. More on the [ChatGPT page](/chatgpt-seo-aeo).'],
    ['Should I move to Shopify to show up in AI answers?', 'Not for this reason. [Shopify stores](/aeo-shopify) get an easier connection to ChatGPT shopping. They still get left out when their pages say nothing useful. A move costs months, and your old addresses are already known to the places that quote you.'],
    ['Will a WooCommerce update undo your work?', 'It shouldn\'t. We fill WooCommerce\'s own fields and use its hooks. We don\'t edit core files. Product text and guides sit in your database like everything else you\'ve written, and they stay yours if you leave.'],
    ['Can an assistant give away my coupons?', 'It can apply a code the shopper gives it, the same as anyone at your checkout. If a code is meant for one person, set usage limits on it. That was good advice before assistants, too.'],
    ['We have 3,000 products. Do you rewrite all of them?', 'No. Core covers seven pages and two new ones a month, Pro fifteen and four. We choose the products and categories tied to questions people ask, and fix the rest through fields and templates. [Compare the plans](/Pricing-page), which run from $1,999 to $4,499 a month with no setup fee.'],
    ['Can you promise ChatGPT will recommend us?', 'No, and nobody can. What you get is every answer saved, month after month, so you can see whether your name is turning up more often and on which questions.']]},
  c: {h: 'Which stores does AI name instead of yours?', p: 'Enter your shop\'s address. We\'ll find the questions your customers ask and show you who gets suggested today.'}
};
