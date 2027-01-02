// Facts checked 1 January 2027. AI checkout on Shopify changed twice in 2026: reread the changelog and the ChatGPT help page before each edit.
export default {
  path: 'aeo-shopify', group: 'platforms', shape: 'bag', name: 'Shopify', card: 'Get your products picked', foot: 'AEO for Shopify',
  title: 'Leading AEO Firm for Shopify | Best Shopify AEO Services & Specialists',
  desc: 'Shopify AEO specialists who get your products named when shoppers ask ChatGPT, Perplexity and Google AI what to buy. See what AI says about your store.',
  h1: 'Best AEO Services for Shopify - Get Your Store Cited by AI Search',
  lede: 'If your store sells to Americans, ChatGPT may already be able to place orders in it. Shopify switches that on by default for eligible stores. What it can\'t switch on is a reason to suggest your product over nine others. We\'re a Shopify [AEO agency](/), and that is the part we work on.',
  cta: 'Book my free Shopify visibility call', terms: ['Shopify', 'Shopify AEO', 'AEO services', 'AEO agency'],
  blocks: [
    ['answer', {
      tag: 'In short', q: 'What does AEO do for a Shopify store?',
      a: 'Shopify already sends eligible products to AI shopping channels. AEO (Answer Engine Optimization) works on whether an assistant picks anything from it. That takes product pages that say who an item suits and who it doesn\'t, reviews a machine can read, the right details in the fields those channels receive, and other websites that bring you up when people ask what to buy.',
      more: ['Shopify makes the same distinction: being in its Catalog and being shown to a shopper are [separate things](https://help.shopify.com/en/manual/shopify-catalog/requirements). Nobody can promise you the second one. It can be worked on.'],
      facts: [
        ['ChatGPT checkout', '[On by default](https://changelog.shopify.com/posts/manage-whether-ai-agents-can-buy-your-products-for-shoppers-through-chatgpt) for eligible stores that let Shopify manage their channels'],
        ['Who is eligible', 'Stores that sell to US customers. Yours can be based anywhere'],
        ['Plan you need', 'Starter or higher'],
        ['What we charge', '[Three public prices](/Pricing-page), paid monthly']]
    }],
    ['prose', {
      tag: 'AI checkout', h: 'It may be on already. Should you leave it on?',
      p: 'Usually yes, after you\'ve looked at a few things.',
      body: [
        {h: 'What actually changed', p: ['OpenAI [dropped its own Instant Checkout](https://www.digitalcommerce360.com/2026/03/06/openai-shifts-checkout-plans-agentic-commerce-strategy/) and sends shoppers back to the merchants. A lot of articles stop there.', 'Shopify has a different route, called agentic checkout. ChatGPT can now complete some orders for the shopper, using your checkout, and they show up in your admin like any other order.']},
        {h: 'Where to find it', p: 'In your admin, under Sales channels, then Agentic. You can turn checkout off there and [still be found in ChatGPT](https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts/chatgpt).'},
        {h: 'Look at these first', p: 'If all four are fine, we\'d leave it on.'},
        {ul: ['Price and stock are right today, on every variant', 'Your terms, privacy and refund policies are filled in, because the channel requires all three', 'Your margin survives a return from someone who never saw your size guide', 'Nothing you sell needs a conversation first, like custom work or trade-only pricing']}]
    }],
    ['table', {
      tag: 'Start here', h: 'Shopify AEO in seven steps, with the place to click', p: 'In the order we do them. The first three decide whether AI can see your products at all.', hl: 1,
      head: ['Step', 'Where to click', 'What it changes'],
      rows: [
        ['1. Check that your store is eligible', 'Sales channels, then Agentic', 'Shows which AI channels can list you today'],
        ['2. Fill in terms, privacy and refunds', 'Settings, then Policies', 'The ChatGPT channel asks for all three'],
        ['3. Complete every product', 'Products: a title, an image and a price above zero', 'Anything less is left out of the catalog'],
        ['4. Send size, material and fit', '[Channel mapping](https://help.shopify.com/en/manual/shopify-catalog/mapping) in Shopify Catalog', 'AI channels receive the details shoppers ask about'],
        ['5. Say who each bestseller suits', 'The product description, first two lines', 'Gives an assistant a reason to pick it'],
        ['6. Make reviews readable', 'Your review app\'s settings', 'The words sit in the page, where a machine can read them'],
        ['7. Read what AI says in your name', 'The free Knowledge Base app', 'Wrong answers about returns cost you orders']]
    }],
    ['table', {
      tag: 'Channel by channel', h: 'Which AI channels are open to you depends on where you ship',
      p: 'This is the part that catches stores in Europe, the Gulf and New Zealand. Check your row before you pay anyone to "get you into ChatGPT".', hl: 1,
      head: ['Channel', 'Who can use it', 'The catch'],
      rows: [
        ['ChatGPT shopping', 'Stores with US customers, if the products qualify for Shopify Catalog.', 'Catalog wants a title, an image, a price above zero and a published product. B2B-only products aren\'t supported, so if you sell mostly to trade, [this page fits you better](/b2b-aeo).'],
        ['Microsoft Copilot', 'Stores with US customers.', 'Its checkout [can\'t handle](https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts/ai-channels-with-built-in-checkout) subscription-only items, bundles or customizable products.'],
        ['Google AI Mode and Gemini', 'Stores selling to the US, Canada or Australia.', 'It\'s still rolling out, so you may qualify and not have it yet.'],
        ['AI agents in a browser', 'They can [finish a Shopify checkout](https://techcrunch.com/2026/09/28/shopify-opens-checkout-to-browser-based-ai-agents/).', 'The buyer has to approve the purchase.'],
        ['Ordinary written answers', 'Everyone, in every country.', 'No channel to switch on. Guides, reviews and clear product pages are how a store in Dubai or Auckland gets named.']],
      note: 'Markets come from [Shopify\'s own overview](https://www.shopify.com/blog/how-agentic-commerce-works). Google\'s part is rolling out market by market.'
    }],
    ['flip', {
      tag: 'Product copy', h: 'Say who shouldn\'t buy it',
      p: 'It feels wrong in a shop. It\'s also how an assistant knows when to suggest you: the shopper gives four conditions, and your page either matches them or can\'t be matched. Tap to compare.', bad: 'Can\'t be matched', good: 'Can be matched',
      rows: [
        ['Premium trail shoe, built for every adventure', 'Waterproof trail shoe in a wide fit (2E), 310 g. Good for muddy winter paths, too warm for summer road running', 'Width, weight and season are what people ask about'],
        ['Crafted from the finest materials', '78% merino wool, 22% nylon. Machine wash cold. Expect some pilling in the first month', 'A shopper with a wool allergy can\'t tell, and neither can a machine'],
        ['One size fits most', 'Fits heads from 55 to 60 cm. Measure just above the ears', '"Most" isn\'t a size'],
        ['Fast shipping available', 'Order before 2 PM Eastern and it leaves the same day. Most US addresses take two to four days', 'The question often ends with "arrives by Friday"']],
      note: 'Made-up products. We write these with whoever answers your customer emails, because that person knows what people get wrong.'
    }],
    ['asks', {
      tag: 'Be the shopper', h: 'Shop for your own product', p: 'Shoppers describe a person, a budget and a deadline. A category name alone tells an assistant very little.',
      items: [
        ['Best waterproof trail shoes for wide feet under $120 that ship this week', 'Four conditions in one line. Each has to be on the page somewhere.'],
        ['Gift for a runner who already has everything, under $60', 'No product is named at all. Pages that say who something suits have a chance here.'],
        ['Non-toxic cookware with real reviews, from a brand that isn\'t advertised everywhere', 'This shopper is asking for a smaller store. It could be you.'],
        ['Which merino base layer doesn\'t itch and holds up after a year of washing?', 'Answered from reviews. If yours can\'t be read, somebody else\'s will be.']],
      note: 'See who comes up, then open their product page next to yours. The difference may be three or four sentences.'
    }],
    ['fixes', {
      tag: 'What we find', h: 'Small faults that cost you the recommendation', p: 'We check these before we write anything, because good copy on a page that isn\'t being read is money wasted.',
      items: [
        ['The store isn\'t eligible and nobody noticed', 'One empty policy, or a batch of products with no image, is enough to keep you out.', 'We read the Agentic page in your admin with you on day one. It costs nothing and sometimes explains everything.'],
        ['The useful details are stored where AI channels don\'t look', 'Size, material and fit often live in metafields or tags. Shopify lets you choose which fields are sent, through [channel mapping](https://help.shopify.com/en/manual/shopify-catalog/mapping).', 'We map the fields a shopper would ask about and compare the result with the product page.'],
        ['Two apps describe the same product', 'The theme prints one Product block and a schema app prints another, sometimes with a different price.', 'One stays. We add the star rating to it and remove the other.'],
        ['Your company has a different address on every page', 'In Dawn and Horizon, two of Shopify\'s own themes, the markup that says who you are [uses the address of the current page](https://raw.githubusercontent.com/Shopify/dawn/main/sections/header.liquid) instead of your homepage. Horizon [also leaves out](https://raw.githubusercontent.com/Shopify/horizon/main/sections/header.liquid) your social profiles.', 'A short edit in header.liquid: your homepage every time, with your profiles listed.'],
        ['Collections are a grid and nothing else', '"Which of these is right for a beginner?" can\'t be answered by 48 thumbnails.', 'A few buying answers on the collections that earn, and links from your guides to the products they talk about.']]
    }],
    ['prose', {
      tag: 'Working with us', h: 'Who does AEO for Shopify brands, and how do you get a quote?',
      p: 'We do. Web of Picasso is a Shopify AEO agency, and AEO is the only thing we sell.',
      body: [
        {h: 'We work in the theme you have', p: 'You don\'t need a redesign or a new theme. Most of our changes are words, product fields and a few lines of markup. We make them on a copy of your theme, you look at it, and it goes live when you say so.'},
        {h: 'We start from your product data', p: 'Titles, variants, metafields, prices, stock and reviews. That data is what the AI channels receive, so it has to be right before anyone writes a sentence. If you run Shopify Plus with a large catalog, we take it one category at a time.'},
        {h: 'What decides the price', p: 'How many pages and collections you want covered, how many shopping questions you want tested, and how many assistants. The size of your order book doesn\'t change it. You can [see all three plans](/Pricing-page) before you talk to us.'},
        {h: 'What to send for a quote', p: 'Book the free call and bring these. You\'ll leave it knowing which plan fits and what would be done first.'},
        {ul: ['Your store\'s address and the countries you ship to', 'The five products or collections that earn the most', 'The apps you use for reviews, search and schema', 'One question you wish shoppers were finding you for']},
        'Want the technical side only? That is part of our [AEO setup service](/aeo-implementation-services), and it covers Shopify too.']
    }],
    ['quote', {i: 0}],
    ['field', {
      tag: 'Save your money', h: 'Four things you shouldn\'t have to pay extra for',
      p: 'The first needs nothing from you. The last needs an evening.',
      items: [
        {t: 'An llms.txt file', p: 'Your store already has /agents.md, and /llms.txt shows the same text by default. You can replace them with theme templates, though Shopify says most stores shouldn\'t. Google says [its AI answers don\'t use such files](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide).', src: ['Shopify developer changelog', 'https://shopify.dev/changelog/posts/customize-llmstxt-llms-fulltxt-and-agentsmd']},
        {t: 'Product markup, variants included', p: 'Shopify\'s own filter covers up to 250 variants, and you can\'t change what it prints. Shero, an ecommerce agency, says [ratings, shipping and returns are missing](https://sherocommerce.com/blogs/insights/shopify-rich-snippets-tutorial). That gap is worth filling by hand. Repeating the whole product in a second app isn\'t.', src: ['Shopify developer docs', 'https://shopify.dev/docs/api/liquid/filters/structured_data']},
        {t: 'Reviews a machine can read', p: '[Judge.me](https://judge.me/help/en/articles/15860924-making-reviews-visible-to-ai-shopping-assistants) has a setting called AI shopping visibility. [Loox](https://help.loox.io/support/solutions/articles/501000401021-how-ai-assistants-read-your-loox-reviews) says its reviews are already in the page. [Yotpo](https://support.yotpo.com/docs/making-your-reviews-discoverable-by-ai-platforms) does it on supported pages. Look for the switch before you change apps.'},
        {t: 'A say in what AI tells people about your store', p: 'The free Knowledge Base app holds the answers AI agents give about you, and shows what shoppers asked. Some merchants report wrong answers written automatically. Read all of them, starting with returns.', src: ['Shopify help center', 'https://help.shopify.com/en/manual/promoting-marketing/knowledge-base']}]
    }],
    ['steps', {
      dark: 1, tag: 'How we work', h: 'We start with the products that pay for everything else', p: 'A few pages done properly beat a light edit across 900. Mentions on other sites count as well, and we wrote down [how those are earned](/Blog-Page/ai-citations-and-mentions).',
      items: [
        ['Week 1', 'We go shopping', 'We ask the assistants for what you sell, with a budget and a deadline, and save each answer. You see which stores get suggested and what their pages say that yours don\'t.'],
        ['Weeks 2 to 4', 'We fix the data once', 'Eligibility, field mapping, markup, reviews, policies and the Knowledge Base. Dull work that most of the rest depends on.'],
        ['Month 2', 'We rewrite what sells', 'Best sellers first, then the collections they sit in, then a buying guide or two. You approve each page.'],
        ['Every month after', 'We watch and adjust', 'The same shopping questions, asked again, beside your admin\'s orders by AI channel. The rules keep moving, so we reread them for you before your busy season.']]
    }]
  ],
  related: [
    ['ecommerce-aeo', 'AEO for online stores in general', 'What holds true whichever platform you sell on.'],
    ['aeo-woocommerce', 'The same question for WooCommerce stores', 'It has an AI shopping switch of its own now.'],
    ['perplexity-seo-aeo', 'Becoming a source Perplexity cites', 'For shoppers who read the evidence before they buy.'],
    ['Blog-Page/geo-agency-roi-calculator-metrics-we-track-for-client-success', 'The numbers we track for clients', 'And how they connect to orders.'],
    ['Blog-Page/how-to-optimize-your-website-for-ai-search-engines', 'Getting a website ready for AI search', 'Ten steps, in order.']],
  faq: {h: 'Questions from store owners', p: 'The setting, the money, and the things an app\'s sales page may have told you.', q: [
    ['We\'re based outside the US. Can ChatGPT sell our products?', 'If you ship to American customers, yes, wherever you are. If you don\'t, its shopping channel is closed to you for now. You can still be [named in ordinary ChatGPT answers](/chatgpt-seo-aeo), and for a store that only ships within Germany or the Gulf, that is where we\'d put the effort.'],
    ['Doesn\'t Shopify do all of this automatically?', 'It sends your data to the channels. It doesn\'t decide that yours is the best pick, and it can\'t know that your boots run narrow or that your candle sets off some people\'s allergies. Somebody has to write that down.'],
    ['Do we need Shopify Plus?', 'No. Catalog asks for the Starter plan or higher. Plus stores tend to have more products and more apps, so on those we take one category at a time.'],
    ['Can you work with our existing Shopify theme, tabs and all?', 'Yes. We don\'t replace themes. Tabs are worth a check, though. Dawn\'s are fine. Its collapsible rows are ordinary HTML, so the text is there before anyone clicks. Tabs made by an app may load theirs later. Open View Source and search for a sentence from your second tab. If it\'s missing, that tab needs replacing.'],
    ['How will we know it\'s making money?', 'Your admin shows orders by AI channel. We add the questions we track for your products, so you can see whether an answer moved even in a month when orders didn\'t. Some people read a suggestion, leave, and type your name in later. Those sales won\'t be labeled, and we\'ll tell you that instead of guessing.'],
    ['Will this get in the way of our Google listings and ads?', 'No, they feed on the same facts. Google\'s merchant listings need [a real price above zero](https://developers.google.com/search/docs/appearance/structured-data/merchant-listing) in the page markup, and clearer product text helps the visitor who came from an ad too. We don\'t touch your ad account.'],
    ['How many pages can you cover, and at what price?', '$1,999 a month covers 7 existing pages, plus 2 new ones every month. At $2,999 it\'s 15 and 4, and at $4,499 it\'s 30 and 6. It\'s billed monthly with no setup fee. If technical faults are your main problem, say so on the call and we\'ll point you to the plan that covers them.']]},
  c: {h: 'Let\'s shop for your product, the AI way', p: 'On a free call we ask the assistants for what you sell, with a budget, like a shopper would. You\'ll see which stores they suggest and what those stores do differently.'}
};
