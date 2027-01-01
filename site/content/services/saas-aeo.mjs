// Facts checked 1 January 2027. Studies are named with their size; each links to its source on the page.
export default {
  path: 'saas-aeo', group: 'industries', shape: 'cloud', name: 'SaaS', audience: 'SaaS companies', card: 'Right price on the shortlist',
  title: 'SaaS AEO Agency | Right Price, Right Plan in AI Answers',
  desc: 'AEO services for SaaS companies. We get your software onto AI shortlists and correct the prices, plans and integrations that assistants keep getting wrong.',
  h1: 'SaaS AEO agency: get on the shortlist, with the right price beside your name',
  lede: 'Ask an assistant what your software costs and there is a fair chance it quotes a plan you retired. We work on getting SaaS companies named in AI answers, and on making the price, limits and integrations in those answers match what you sell today.',
  cta: 'Book my free SaaS visibility call', terms: ['SaaS AEO', 'AEO agency', 'AEO services', 'SaaS'], foot: 'SaaS AEO agency',
  blocks: [
    ['answer', {
      q: 'What does a SaaS AEO agency do?',
      a: 'A SaaS AEO agency gets your software named when a buyer asks ChatGPT, Google AI or Perplexity for a shortlist, and works to keep the facts in that answer right. Software facts go wrong in three places: price, plan limits and integrations. So the work covers your pricing page, help docs, comparison pages and the review sites that describe you.',
      more: ['Would you rather do it yourself? Our [step-by-step guide to AEO for SaaS](/Blog-Page/aeo-for-saas) teaches the method. This page is about having it done: what we work on, in which order, and what we refuse to write.'],
      facts: [
        ['What we fix first', 'Your price, wherever it is wrong'],
        ['Who owns G2, Capterra, GetApp and Software Advice', '[G2, since 2026](https://company.g2.com/news/g2-acquires-capterra-software-advice-getapp)'],
        ['Your most steadily cited pages', 'Probably your help docs'],
        ['Plans', '[From $1,999 a month](/Pricing-page), no setup fee']]
    }],
    ['chat', {
      id: 'saprice', tag: 'The wrong-price problem', h: 'Three answers to "what does it cost?"',
      p: 'In September 2026 [Toolradar asked three AI models](https://toolradar.com/reports/ai-pricing-knowledge-gap-2026) for the starting price of 70 tools. They were right in 43 of 210 answers. The usual mistake was an old plan.',
      tabs: [
        ['<b>Old plan</b> A price you dropped', 'en', 'How much does Oakfold cost for 25 users?', '*Oakfold* starts at $9 per user a month on its Starter plan, so about $225 a month for 25 people.', 'Starter was retired two years ago. The figure comes from an old review', 'ChatGPT'],
        ['<b>No price</b> Your rival\'s instead', 'en', 'How much does Oakfold cost for 25 users?', 'I couldn\'t find a public price for Oakfold. *Kestrel* lists $14 per user, so 25 people would pay about $350 a month.', 'Oakfold has prices. They load with a script the assistant never ran', 'Perplexity'],
        ['<b>Right</b> Today\'s plan, with its terms', 'en', 'How much does Oakfold cost for 25 users?', '*Oakfold* charges $18 per user a month on the Team plan, billed yearly. That is $450 a month for 25 users, and single sign-on is included.', 'One dated price in the page, and the same figure on every profile', 'Google AI']],
      note: 'Oakfold and Kestrel are made up. The first answer is the costly one: your sales rep opens the call by explaining why the price doubled.'
    }],
    ['code', {
      tag: 'Your pricing page', h: 'Put the price in the page itself',
      p: 'Siteline sent an AI agent through the sites of 100 B2B products in June 2026. It could read a price for 65% of plans, and 14 products showed none anywhere. Pricing tables built by a script were a main cause. It was one model on one task, and [Siteline sells tools for this](https://www.searchenginejournal.com/ai-agents-struggle-to-read-b2b-pricing-report-finds/581186/), but you can repeat the test at home: view the source and search for your price.',
      li: ['State the unit, the billing term and the minimum', 'Say what moves the price, even if enterprise stays "talk to us"', 'Change the date only when the price changes'],
      src: ['Forrester on the Siteline study', 'https://www.forrester.com/blogs/ai-agents-cant-read-your-pricing-and-its-becoming-a-revenue-problem/'],
      file: 'pricing.html, simplified',
      lines: [
        ['-', '<div id="pricing-table"></div>'],
        ['-', '<script src="/js/pricing.js"></script>'],
        ['+', '<h2>Team plan</h2>'],
        ['+', '<p>$18 per user a month, billed yearly,'],
        ['+', '  or $22 paid monthly. Minimum 5 users.</p>'],
        ['+', '<p>Single sign-on is included.</p>'],
        ['+', '<p>Prices last changed on'],
        ['+', '  <time datetime="2026-11-03">3 November 2026</time>.</p>']]
    }],
    ['table', {
      tag: 'Review sites', h: 'Do G2 and Capterra still count? The studies disagree',
      p: 'G2 agreed to buy Capterra, GetApp and Software Advice from Gartner in January 2026, and has since described the deal as complete. Four of the best-known profiles now have one owner. How much AI relies on them is less settled.',
      head: ['Who looked', 'At what', 'What they found', 'How we read it'],
      rows: [
        ['[DerivateX](https://derivatex.agency/report/b2b-saas-ai-citation-study/), 2026', 'ChatGPT, with one buying question in each of 40 software categories', 'Review sites were 0.9% of citations', 'In many categories they hardly appear'],
        ['[TripleDart](https://www.tripledart.com/research/g2-reviews-ai-recommendations), 2026', '81,216 AI answers to software questions, August to October', 'Review sites were cited in 16.2% of answers. ChatGPT cited G2 in 14.7% of its software answers and Reddit in 1.5%', 'In others they are a regular source'],
        ['[G2](https://www.g2.com/research/2026-buyer-behavior-report), 2026', 'Its own survey of software buyers', '38% named review sites as the biggest influence on their shortlist, 37% chatbots', 'Buyers read the profiles themselves, whatever AI quotes. G2 sells reviews, so allow for that']],
      note: 'The first study counts citations and the second counts answers, so don\'t set those two figures side by side. We look at which sites are quoted in your category before we spend an hour on any of them. Gartner kept Peer Insights, which is a separate profile to keep right.'
    }],
    ['prose', {
      tag: 'Help pages', h: 'Your docs may be doing more selling than your homepage', p: 'They hold the facts a buyer asks for, in the words a buyer uses.',
      body: [
        'Aleyda Solis studied 15 leading SaaS brands in 2026. [Help and documentation were the most steadily cited pages those brands owned](https://aleydasolis.com/en/ai-search/saas-ai-search-optimization), both in ChatGPT and in Google\'s AI Mode. She also found that 84 to 93% of the citation weight came from other websites. Docs are the best of your own pages, then, and still the smaller part of the job.',
        {h: 'What we look for in yours', p: 'We read the help center before we write anything new.'},
        {ul: ['Articles behind a login, or shut out by robots.txt. We agree with you which ones can be opened', 'Limits nobody has written down: seats, file sizes, API calls, and what happens when you reach them', 'Features described without the plan they belong to. That is how a buyer on Starter gets promised single sign-on', 'Product pages that never link to the docs that prove them']}]
    }],
    ['flip', {
      tag: 'Comparison pages', h: 'Calling yourself the best can hand the sale to someone else', bad: 'Helps your rival', good: 'Helps you',
      p: 'Lily Ray checked 100 B2B software searches from April to June 2026. Where Google\'s AI Overview cited a company\'s own "best software" list, [it left that company out of its recommendation 69% of the time](https://searchengineland.com/google-ai-overviews-cite-self-serving-listicles-recommend-competitors-480573). We don\'t write those lists. Tap a card to see what we write.',
      rows: [
        ['The 10 best helpdesks, ranked by us. We came first', 'Six helpdesks for teams under ten, prices checked on 4 December. We suit two of the five situations below', 'This is the kind of page in the study'],
        ['Tidemark beats Kestrel on all 14 points', 'Choose Kestrel if your engineers work offline. Choose Tidemark if finance has to approve each order', 'A buyer who has used Kestrel stops reading at point two'],
        ['Kestrel is expensive and outdated', 'Kestrel charges $35 a seat with single sign-on. Tidemark charges $18 and includes it from Team. Both price pages linked', 'An opinion about a rival, with nothing to check'],
        ['Switch to us in minutes', 'Moving five years of tickets takes about two weeks. Attachments over 25 MB have to be moved by hand', 'Nobody with five years of tickets believes it']],
      note: 'Names and prices are invented. For balance: Peec, which sells AI tracking, [found no such penalty on other assistants](https://searchengineland.com/has-google-demoted-listicles-485775).'
    }],
    ['fixes', {
      tag: 'Also common', h: 'Three ways good software stays off the list',
      p: 'The product is fine in all three cases.',
      items: [
        ['Integrations are a wall of logos', 'A logo doesn\'t say what syncs. Asked whether you work with a buyer\'s accounting tool, an assistant has to guess or move on.', 'One page for each integration that wins deals: what moves, in which direction, the limits, and the plan you need.'],
        ['You named your own category', 'Buyers ask for a helpdesk. If your site only says "customer harmony platform", nothing connects the two.', 'The buyer\'s word goes in the headline, the page title, your G2 category and LinkedIn. Your own phrase can stay in the second paragraph.'],
        ['Every profile describes a different company', 'An old name on one site, an old plan on another, a feature you removed on a partner\'s page. When sources disagree, the answer may follow the wrong one.', 'We write one fact sheet and carry it to each profile, oldest mistakes first.']]
    }],
    ['field', {
      tag: 'Worth knowing', h: 'One rule to respect and two openings to use', p: 'The rule comes first, because breaking it can cost you.',
      items: [
        {t: 'Gift cards for good reviews break a US rule', p: 'The FTC\'s review rule bans paying for positive reviews and hiding that the reviewer works for you. Its first ten warning letters went out in December 2025. Ask real users, thank them equally whatever they write, and say so. Your lawyer has the final word.', src: ['FTC', 'https://www.ftc.gov/news-events/news/press-releases/2025/12/ftc-warns-10-companies-about-possible-violations-agencys-new-consumer-review-rule']},
        {t: 'Your product can have an app inside ChatGPT', p: 'OpenAI has taken submissions since December 2025. You need an MCP server, a privacy policy and a review by OpenAI. Being suggested to people who didn\'t ask for you isn\'t part of the deal.', src: ['OpenAI', 'https://openai.com/index/developers-can-now-submit-apps-to-chatgpt/']},
        {t: 'Software can still show stars in Google', p: 'Software App is one of the page types where Google allows review stars. Ratings of your company as a whole, on your own site, don\'t qualify.', src: ['Google Search Central', 'https://developers.google.com/search/docs/appearance/structured-data/review-snippet']}]
    }],
    ['asks', {
      engine: 'Claude', tag: 'Try it', h: 'How software buyers put it', p: 'Each question rules somebody out because of a fact that isn\'t on their site.',
      items: [
        ['We are a 40-person agency on HubSpot. Which project tool syncs deals both ways and costs under $15 a seat?', 'A size, a price and an integration. All three have to be readable on your site.'],
        ['Which ticketing tools have SOC 2 Type II and keep their data in the EU?', 'Two facts that belong in one sentence on your security page.'],
        ['Give me a shortlist of five payroll tools for a team in the UK and Germany, with pros and cons', 'The cons come from somewhere. Better your own honest page than an old forum thread.'],
        ['Which project management tools have an MCP server I can use in Claude?', 'If you built one, say so on a public page. A changelog entry from last March won\'t carry it.']]
    }],
    ['steps', {
      dark: 1, tag: 'In this order', h: 'Your first four months', p: 'You approve each page before it goes live, and you see every saved answer in your portal.',
      items: [
        ['Week 1', 'Ask what you cost', 'We ask the assistants for your price, plans and integrations and set the answers beside the truth. Then we ask who they would shortlist.'],
        ['Weeks 2 to 4', 'Correct the facts', 'Pricing page, docs and schema on your side. On Pro and Elite, your G2, Capterra and partner profiles as well.'],
        ['Month 2', 'Write what decides a purchase', 'Two to six pages a month: comparisons, integrations, moving from another tool. First citations usually come 30 to 60 days after pages go live.'],
        ['Month 3', 'Get into other people\'s articles', 'On Pro and Elite we write to the roundups that name your competitors and skip you. Then every question is asked again.'],
        ['Around day 120', 'Look at pipeline', 'Qualified leads usually follow about now. We read three things together: what people say on your form, visits from assistants, and which questions name you.']]
    }],
    ['fit', {
      h: 'Should a SaaS company your size do this?',
      yes: ['Buyers compare you with two or three others before they book a demo', 'One customer is worth several months of our fee', 'Your prices or plans changed in the past two years', 'Somebody from product or support can give us an hour'],
      no: ['You won\'t publish even a starting price', 'You want a list that ranks you first', 'The product has no users yet. Begin with docs, a price and a few honest mentions']
    }]
  ],
  related: [
    ['Blog-Page/aeo-for-saas', 'The do-it-yourself guide', 'Our full method for SaaS teams that have the time.'],
    ['b2b-aeo', 'AEO for B2B services', 'When you sell expertise and there is no trial to offer.'],
    ['claude-aeo', 'Being named in Claude', 'The assistant many technical buyers keep open.'],
    ['aeo-hubspot', 'AEO with HubSpot', 'If your site or CRM runs on it, including how to follow a lead to a deal.'],
    ['Blog-Page/top-answer-engine-optimization-strategies-for-ai-products', 'AEO for AI products', 'When the thing you sell is itself an AI tool.'],
    ['aeo-audit', 'Audit how AI describes your product', 'Including the price it gives.']],
  faq: {h: 'What SaaS teams ask us', p: 'Price first, as usual.', q: [
    ['Do we have to publish our prices?', 'Not all of them. A starting price, the unit and what makes it go up are enough to stop the guessing. Enterprise can stay a conversation. If you publish nothing, the assistant will still answer, with an old figure or with a competitor\'s.'],
    ['An AI answer has our price wrong today. How fast can you fix it?', 'Your own page can be right within days. Assistants that search the web can use it once they have read it again, and old figures on other sites keep coming back until those are changed too. We do both. Nobody can guarantee a date, or that a given answer will change.'],
    ['We already rank well in Google. Isn\'t that enough?', 'It helps with Google\'s own AI answers, which draw on the same index. ChatGPT and others use a different mix of sources, so a firm can lead one and be missing from the next. We test each assistant on your plan. [How ChatGPT chooses](/chatgpt-seo-aeo) is a good place to start.'],
    ['How much do AEO services for SaaS cost?', 'Core is $1,999 a month, Pro $2,999 and Elite $4,499, with no setup fee. Review profiles and outreach start at Pro, which matters if your category lives on G2. [See the plans line by line](/Pricing-page).'],
    ['Who writes about our product, and how do they learn it?', 'We do. We read your docs, watch recorded demos and take an hour with someone from product or support. You check every fact, and nothing goes live until you have approved it. The pages stay yours if you leave.'],
    ['Do you take healthcare, fintech or listed software companies?', 'Yes, and we plan for a longer approval. Claims about health and money have their own rules, and your compliance team decides what can be said. Our pages on [healthcare](/healthcare-aeo) and [financial services](/financial-services-aeo) show what changes.'],
    ['We have ten customers. Is it too early?', 'If nobody else has written about you, a monthly plan can wait. Open your docs, put a price on the site and earn five honest mentions elsewhere. That gives an assistant something to go on, and it gives us something to build on later.']]},
  c: {h: 'Hear what AI says you cost', p: 'On the call we\'ll ask three assistants for your price and your closest rival\'s while you watch. If they all get it right, you can have the rest of the half hour back.'}
};
