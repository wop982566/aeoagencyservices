// Facts checked 1 January 2027. Each one shows its source on the page.
export default {
  path: 'aeo-netherlands', group: 'markets', shape: 'nl', name: 'Netherlands', area: ['Netherlands'], card: 'Ask in Dutch, read in English',
  title: 'AEO Agency Netherlands | Found in Dutch and in English',
  desc: 'AEO agency for Dutch companies that sell abroad. ChatGPT often researches Dutch questions in English, Google mostly stays in Dutch. We finish both versions.',
  h1: 'AEO agency for the Netherlands: asked in Dutch, researched in English',
  lede: 'Type a question into ChatGPT in Dutch and it may go off and read English websites to answer you. Ask Google the same thing and it mostly stays with Dutch ones. A company with one good half of a website turns up in one of those answers. We work on the other half.',
  cta: 'Book my free Dutch visibility call', terms: ['AEO agency', 'Netherlands', 'AEO services'],
  blocks: [
    ['answer', {
      tag: 'In short', q: 'Why would a Dutch company need AEO in two languages?',
      a: 'Because the assistants don\'t agree on which one to read. AEO (Answer Engine Optimization) means getting named when buyers ask AI what to buy. For a Dutch company that takes complete Dutch pages, which Google\'s AI answers favor, and an English version with the same depth, because ChatGPT often looks up Dutch questions in English.',
      more: ['The three-line English summary under the flag icon doesn\'t count. Dutch agencies may call this work GEO or AI-vindbaarheid, and it comes to the same thing. We work with companies in the Netherlands, and as an AEO agency we are most use to the ones that also sell outside it.'],
      facts: [
        ['People using AI services', 'Almost 9 million aged 13 and over in 2026 ([NielsenIQ](https://nielseniq.com/global/nl/news-center/2026/sterke-groei-ai-bereik-in-nederland-bijna-9-miljoen-gebruikers-bereikt-in-2026/))'],
        ['ChatGPT\'s share of chatbot traffic', '75% in June 2026. Gemini 7%, Copilot 6% ([Statcounter](https://gs.statcounter.com/ai-chatbot-market-share/all/netherlands))'],
        ['Google AI Mode', 'In the Netherlands [since 8 October 2025](https://blog.google/intl/nl-nl/product/google-zoeken/de-ai-modus-komt-naar-google-zoeken-in-nederland/)'],
        ['Plans', 'From $1,999 a month. [What is in each](/Pricing-page)']]
    }],
    ['prose', {
      tag: 'What was measured', h: 'The 88% figure, and why it needs a date',
      p: 'These studies go stale within months. Here are the ones we use, and when each was true.',
      body: [
        {h: 'February 2026: 88.4%', p: '[Peec AI](https://peec.ai/blog/chatgpt-searches-in-english-even-when-you-don-t) went through more than 10 million prompts. In 88.4% of the ChatGPT sessions held in Dutch, at least one background search was in English. Only Turkish scored higher.'},
        {h: 'Late 2026: about one in four', p: 'The habit weakened during the year. Peec\'s [newer note](https://peec.ai/blog/ai-overviews-is-the-most-undertracked-ai-search-500-000-prompts-show-why) says ChatGPT searches in English for about one in four prompts that aren\'t in English, all languages together. Don\'t subtract the second number from the first. One counts sessions, which can hold several prompts, and the other counts single prompts. Both say it still happens.'},
        {h: 'Which pages get opened', p: 'An agency analysis [published by Search Engine Land](https://searchengineland.com/multilingual-websites-english-pages-ai-visibility-484251), mostly of Belgian, Dutch and French sites, looked at the other end: the pages being fetched. ChatGPT opened English ones about 2.6 times as often as you\'d expect. Google\'s AI leaned towards the local language, at 0.79. Copilot hardly cared, at 1.07.'},
        'All of this comes from companies that sell measurement or advice. None of it is about your product. It\'s a good reason to test your own questions, and a poor reason to sign anything.']
    }],
    ['chat', {
      id: 'aenl', tag: 'Same words, two assistants', h: 'The Dutch product that Google names and ChatGPT misses',
      p: 'Picture Plainworks, a Dutch accounting tool with full Dutch pages and a short English summary. A buyer asks both assistants the same thing in Dutch.',
      tabs: [
        ['<b>ChatGPT</b> Looked it up in English', 'nl', 'Welk boekhoudprogramma past bij een bv met 12 medewerkers en een koppeling met Shopify?', 'Voor een bv met 12 medewerkers worden *Kestrel* en *Tidemark* vaak genoemd. Beide koppelen met Shopify en publiceren hun prijzen.', 'Two foreign names. Plainworks says nothing in English about Shopify or price', 'ChatGPT'],
        ['<b>Google AI</b> Stayed in Dutch', 'nl', 'Welk boekhoudprogramma past bij een bv met 12 medewerkers en een koppeling met Shopify?', '*Plainworks* past goed bij een bv van deze omvang. Het koppelt met Shopify, helpt bij de btw-aangifte en heeft een vaste prijs per maand.', 'Plainworks is first, because its Dutch pages answer every part of the question', 'Google AI']],
      note: 'The question: which accounting program suits a BV with 12 staff and a Shopify connection? The companies and both answers are made up to show the pattern. On the call we use real ones.'
    }],
    ['table', {
      tag: 'Two versions, one company', h: 'What the Dutch page needs, and what the English one needs',
      p: 'They aren\'t translations of each other. Each has a reader the other doesn\'t have.',
      head: ['Page', 'Dutch version', 'English version'],
      rows: [
        ['Product or service', 'The words a Dutch buyer types, with the English trade term beside them once.', 'Every specification from the Dutch page. A summary loses to a foreign rival\'s full page.'],
        ['Price', 'Euros, with and without btw (VAT).', 'The same euros, plus where you ship and what an export order adds.'],
        ['Customer story', 'Client, city, year and one figure.', 'The same story in full, with the country named. Add a client from abroad if you have one.'],
        ['Reviews', 'Score, count, date, a link to the profile, and how reviews are collected.', 'The same numbers, and two or three reviews marked as translated.'],
        ['Tax or legal question', 'The official source first, linked. Then cost, timing and an example.', 'Who the rule applies to, for a reader who has never heard of the Belastingdienst.'],
        ['About the company', 'Brand, BV name and KvK number on one line.', 'That line again, word for word.']],
      note: 'If ChatGPT is where your buyers start, read [how it picks the companies it names](/chatgpt-seo-aeo) next.'
    }],
    ['code', {
      tag: 'Brand, trade name, BV', h: 'One KvK number can hide three names',
      p: 'A KvK registration can [carry several trade names](https://ondernemersplein.overheid.nl/wetten-en-regels/regels-voor-bedrijfscorrespondentie/), so the company on the invoice often isn\'t the one in the logo. Say how they connect, in the footer and again in your Organization schema. Google asks for no special schema for its AI answers. This only saves a machine from guessing.',
      li: ['The number [has to be on your website, quotes, invoices and business email](https://www.kvk.nl/starten/kvk-nummer-alles-wat-je-moet-weten/) anyway', 'Online shops also [show their VAT ID](https://www.acm.nl/nl/verkoop-aan-consumenten/consumenten-informeren/bedrijfsgegevens-vermelden)', 'Use the same line on Kiyoh, Google and every trade directory'],
      file: 'Footer, then schema',
      lines: [
        ['-', '<p>Copyright Oakfold</p>'],
        ['+', '<p>Oakfold is a trade name of Voorbeeld'],
        ['+', 'Holding B.V., KvK 12345678</p>'],
        [' ', ''],
        [' ', '{ "@type": "Organization",'],
        [' ', '  "name": "Oakfold",'],
        ['+', '  "legalName": "Voorbeeld Holding B.V.",'],
        ['+', '  "vatID": "NL000000000B00",'],
        ['+', '  "identifier": {'],
        ['+', '    "@type": "PropertyValue",'],
        ['+', '    "propertyID": "KvK",'],
        ['+', '    "value": "12345678" } }']]
    }],
    ['field', {
      tag: 'Only here', h: 'Four Dutch findings that change a plan',
      items: [
        {t: 'The same person may see both halves of your site', p: '29% of Dutch people who use ChatGPT also use Google\'s AI Mode. If the two name different companies, you would want to be the one that turns up in both.', src: ['NielsenIQ, 2026', 'https://nielseniq.com/global/nl/news-center/2026/sterke-groei-ai-bereik-in-nederland-bijna-9-miljoen-gebruikers-bereikt-in-2026/']},
        {t: 'On tax, ChatGPT goes to the government first', p: 'The agency Internet Impact put more than 100,000 Dutch questions to ChatGPT in late November 2026. On tax, 29.8% of sources were government sites and 2.5% were news. Rijksoverheid.nl and Belastingdienst.nl led. Accountants won\'t outrank those, but they can answer what those pages leave out.', src: ['Accountant.nl, December 2026', 'https://www.accountant.nl/nieuws/2026/12/chatgpt-gebruikt-bij-belastingvragen-vooral-overheidsbronnen/']},
        {t: 'Trustoo has an app in ChatGPT', p: 'Trustoo says it is the first Dutch platform for local services with one, open to every Dutch user. If you\'re listed there, treat the profile like a page of your own: current prices, areas and photos.', src: ['Trustoo', 'https://trustoo.nl/blog/nieuws/trustoo-app-chatgpt/']},
        {t: 'You have to be able to explain your reviews', p: 'Fake reviews have been banned since 2022 and shops must say how they check theirs. The maximum fine is €900,000 or 10% of turnover. The regulator ACM [fined the web shop TrendX €100,000](https://www.acm.nl/nl/publicaties/acm-beboet-webwinkel-trendx-voor-misleiden-consumenten) for misleading customers.', src: ['KvK on the review rules', 'https://www.kvk.nl/wetten-en-regels/online-verkoop-nieuwe-regels-voor-reviews/']}]
    }],
    ['asks', {
      tag: 'Try it', h: 'Ask these in ChatGPT, then once more in Google', p: 'Watch the language of the sources as well as the names. That tells you which half of your site to work on.',
      items: [
        ['Waarom noemt ChatGPT alleen buitenlandse softwarebedrijven als ik in het Nederlands naar een HR-systeem vraag?', 'This page in one sentence. See whether ChatGPT owns up to it.', {lang: 'nl', en: 'Why does ChatGPT only name foreign software companies when I ask in Dutch for an HR system?'}],
        ['We sell greenhouse technology from Westland to buyers in Mexico and Canada. How do we get named when they ask AI?', 'The buyer abroad never sees the Dutch site. For this company English is the whole shop window.'],
        ['Kun je drie betrouwbare installateurs voor een warmtepomp in de regio Utrecht noemen, met reviews en prijsindicatie?', 'Region, reviews and a price guide. An installer with all three on one page is easy to name.', {lang: 'nl', en: 'Can you name three reliable heat pump installers in the Utrecht region, with reviews and a price guide?'}],
        ['Which Dutch fulfilment companies handle returns to Germany for a webshop with 2,000 orders a month?', 'Volume and direction decide it. Put both on the service page, in English, because the shop asking may be German.']]
    }],
    ['steps', {
      dark: 1, tag: 'The first twelve weeks', h: 'We start with whichever half is weaker', p: 'For an exporter that is usually the English one. We check before we assume.',
      items: [
        ['Week 1', 'Every question, asked twice', 'Your buyers\' questions go to ChatGPT and to Google in Dutch. We save both answers and note the language of each source.'],
        ['Weeks 2 and 3', 'Names and numbers', 'Brand, BV and KvK line on the site, in the schema and on your profiles. Review score and count on your own pages.'],
        ['Weeks 4 to 10', 'Finish the missing half', 'We begin with the page closest to an order and give it the depth its twin already has.'],
        ['Week 12', 'Ask again', 'Same questions, same assistants. You see which sources changed language, and who dropped off the list.']]
    }],
    ['fit', {
      tag: 'Us or someone local?', h: 'When a Dutch agency is the better choice',
      yes: ['You sell from the Netherlands to at least one other country', 'The Dutch site is good and the English one was an afterthought', 'Your product needs explaining, and one order pays for months of work', 'A colleague can check Dutch wording, or you\'re happy to agree on someone with us'],
      no: ['All your customers live within an hour\'s drive. A good local agency knows them better than we do', 'You need orders this month', 'You can\'t publish a price, a customer name or a specification in any language']
    }]
  ],
  related: [
    ['aeo-germany', 'Selling into Germany from here', 'Other registers, other directories, and a law about the word "leading".'],
    ['aeo-agency-europe', 'Running more than two languages', 'How one company stays one company across five sites.'],
    ['ecommerce-aeo', 'AEO for online shops', 'Product data, returns pages and reviews that assistants can read.'],
    ['manufacturing-aeo', 'For makers of machines and technology', 'When the buyer is an engineer on another continent.'],
    ['google-ai-overviews-aeo', 'What gets a page into Google\'s AI answers', 'The half of the work your Dutch pages do.'],
    ['generative-engine-optimization', 'GEO and AEO are the same job', 'What each name means, and what you pay for.']],
  faq: {h: 'What Dutch companies want to know first', p: 'Before the first invoice.', q: [
    ['Everybody here reads English. Can we drop the Dutch site?', 'No. An English site does a lot for you in ChatGPT, but Google\'s AI prefers pages in the local language, and your buyers still ask in Dutch. Keep both. If money is tight, do fewer pages and do each one fully in both languages.'],
    ['Is Kiyoh or Trustpilot better for showing up in AI answers?', 'We know of no study that settles it. Stay where your customers already are. Kiyoh [only lets invited customers post](https://kiyoh.com/en/trustpilot-vs-kiyoh/), by its own description, which makes it easy to explain how you check reviews. Either way, put the score, the count and the date on your own site, with a link.'],
    ['Can the same Dutch pages work in Flanders?', 'The grammar carries over. Prices, rules, some of the vocabulary and the company number don\'t. If Belgium matters to you, give it pages of its own with a Belgian number on them. If it\'s a handful of orders a year, one honest line about delivery to Belgium will do.'],
    ['We\'re in Amsterdam and you\'re not. How would this work day to day?', 'Remotely, from our side of the ocean: our office is in the US. You get a weekly report and a portal with every saved AI answer, and we set call times that suit both sides before you start. If you want somebody at your table on Tuesdays, hire locally. Our [comparison of European agencies](/Blog-Page/european-aeo-agency-landscape-answer-engine-optimization-providers-across-eu) includes Dutch firms.'],
    ['Who makes sure the Dutch sounds Dutch?', 'A native speaker. That can be a colleague of yours or someone we choose together, and they write or check the final text. We bring the questions, the structure and the facts. Nothing is published until you approve it.'],
    ['Does one page in two languages count as two?', 'Yes, because each needs real writing. Core ($1,999 a month) covers two new pages a month, Pro ($2,999) four and Elite ($4,499) six. Older pages we rework are counted separately. [The full comparison](/Pricing-page) shows both.'],
    ['When would we notice a difference?', 'Allow 30 to 60 days from publishing to a first citation. That is the usual range. ChatGPT and Google won\'t move on the same day, so we report them apart. No agency can promise a mention in either.']]},
  c: {h: 'Ask one question in Dutch and watch what gets read', p: 'Bring your site and something a customer would ask. We\'ll put it to ChatGPT and Google on the call, and count how many sources were in Dutch.'}
};
