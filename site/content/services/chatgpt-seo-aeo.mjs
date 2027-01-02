// Facts checked 1 January 2027. Business Hub and the free/paid split move fast: recheck both before each edit.
export default {
  path: 'chatgpt-seo-aeo', group: 'assistants', shape: 'chat', name: 'ChatGPT', card: 'Be the name ChatGPT suggests', foot: 'ChatGPT AEO', seo: 2, end: 'report',
  title: 'ChatGPT SEO Agency | AEO Services That Drive 3x Leads',
  desc: 'ChatGPT AEO agency for B2B brands. Find out which questions ChatGPT answers with your competitors, and get named in them instead. Free report.',
  h1: 'Best ChatGPT AEO Services - Optimized for AI Search',
  lede: 'Your buyer asks ChatGPT for three vendors and gets three names. Depending on the account, those names came from OpenAI\'s own index, from Google\'s results or from memory. As a ChatGPT AEO agency we work on all three, so you have more than one way onto the list. It is part of our wider [Answer Engine Optimization](/) work.',
  cta: 'Book my free ChatGPT visibility call', terms: ['ChatGPT', 'ChatGPT AEO', 'AEO services', 'AEO agency'],
  blocks: [
    ['answer', {
      tag: 'In short', q: 'How does a company get recommended by ChatGPT?',
      a: 'It has to be findable where ChatGPT looks, which outside tests show is OpenAI\'s own index and Google\'s results. Then it has to be easy to describe. In practice that means facts in your page titles and first lines, a server that lets OpenAI\'s robot in, and other websites that say the same things about you as you do.',
      more: ['That is the whole job, plus asking your buyers\' questions again every month to see whether it worked. We find the reasons you\'re being left out and remove them one by one.'],
      facts: [
        ['Buyers who use it', 'Of US B2B professionals who use AI, 71% research products with it ([Semrush](https://www.semrush.com/blog/how-ai-shapes-b2b-buying/))'],
        ['The robot to let in', '[OAI-SearchBot](https://help.openai.com/en/articles/12627856). GPTBot is a different one, for training'],
        ['First citations', 'Usually within 30 to 60 days'],
        ['Plans', '[Three, with the prices on the page](/Pricing-page). No setup fee']]
    }],
    ['chat', {
      id: 'gptways', tag: 'One question, three answers', h: 'The same app can give the same buyer a different shortlist',
      p: 'It can answer from memory, run a quick search or take its time. Each way leans on something different, so each one leaves out different companies.',
      tabs: [
        ['<b>From memory</b> No search at all', 'en', 'Which inventory software handles two warehouses and barcode scanning for under $500 a month?', 'For two warehouses, *Kestrel* and *Tidemark* are the names that come up most. I\'m not certain of their current prices, so check their sites.', 'Built from what it picked up in training. A page you publish this week won\'t change it', 'ChatGPT'],
        ['<b>Quick search</b> The free default', 'en', 'Which inventory software handles two warehouses and barcode scanning for under $500 a month?', '*Oakfold* fits. It covers two locations as standard, includes barcode scanning and starts at $290 a month.', 'No page was opened. Everything here was in Oakfold\'s title and description', 'ChatGPT'],
        ['<b>Longer search</b> A paid account', 'en', 'Which inventory software handles two warehouses and barcode scanning for under $500 a month?', '*Plainworks* looks strongest if both sites ship daily. *Oakfold* costs less. Two reviewers say Kestrel\'s scanner app is slow.', 'Most of these sources arrived through Google, and the reviews had a say too', 'ChatGPT']],
      note: 'The companies are made up. The pattern behind the second and third answers comes from the study below.'
    }],
    ['table', {
      tag: 'Where it looks', h: 'Free and paid accounts don\'t search the same web',
      p: 'RESONEO, a search consultancy, captured 1,200 ChatGPT answers and traced where the sources came from.', hl: 2,
      head: ['What your buyer is using', 'Where the sources came from', 'What it asks of you'],
      rows: [
        ['Instant, the free default', 'OpenAI\'s own index, almost entirely. In 93% of these answers it opened no page and worked from titles and snippets of about 200 characters.', 'Say what you are, who it\'s for and what it costs in the title and description.'],
        ['Think, on a free account', '74.7% from the same index.', 'Make sure OpenAI\'s search robot can reach the pages that matter, then check your logs to see that it did.'],
        ['Thinking, on a paid account', '75.3% from scraped Google results.', 'Keep your Google rankings healthy. Slip out of those results and you slip off this list as well.'],
        ['Any account, when it doesn\'t search', 'What the model learned in training.', 'Get described the same way on sites that aren\'t yours. This is the slowest of the four.']],
      note: 'Source: RESONEO\'s study, [published by Search Engine Land](https://searchengineland.com/chatgpt-retrieval-stack-index-cache-pages-485036). OpenAI itself says only that it [sometimes uses outside search providers](https://help.openai.com/en/articles/9237897-searching-the-web-with-chatgpt) and rewrites the question before sending it.'
    }],
    ['flip', {
      tag: 'The 200 characters', h: 'Your page title may be the only thing it reads',
      p: 'If a quick answer is built from a title and a short snippet, a clever headline is wasted there. Tap a card for the version that carries the facts.', bad: 'Says nothing', good: 'Can be repeated',
      rows: [
        ['Home | Oakfold', 'Oakfold: inventory software for 2 to 5 warehouses, from $290 a month', 'Only people who already know the name learn anything from this title'],
        ['Reimagining the way freight teams work', 'Freight audit software for shippers moving 200 to 5,000 loads a month', 'No machine, and few people, can tell what is being sold'],
        ['Flexible plans for teams of every size. Find yours today', 'Three plans: $290, $490 and $890 a month. No setup fee, cancel any month', 'The buyer asked for "under $500". This description can\'t answer'],
        ['Trusted by leading brands worldwide', 'Used by 38 food wholesalers in the US and Canada, all named on our customers page', 'Every competitor says it too']],
      note: 'Companies and numbers are made up. We rewrite titles, descriptions and opening lines together, so the page itself backs up what the snippet claims.'
    }],
    ['band', {
      tag: 'Ads in ChatGPT', h: 'On a work account, there is no ad to buy',
      p: ['OpenAI shows ads to people on [the Free and Go plans](https://help.openai.com/en/articles/20001047-ads-in-chatgpt). Plus, Pro, Business, Enterprise and Edu accounts don\'t get them, and OpenAI says ads don\'t influence the answer on any plan.',
        'So think about who signs your contracts. If their employer pays for ChatGPT, no media budget will ever put you in front of them there. The answer includes you or it doesn\'t.']
    }],
    ['prose', {
      tag: 'Business Hub', h: 'Claim your company in ChatGPT. It won\'t move you up',
      p: 'OpenAI\'s Business Hub is open in beta. It\'s free, and you should do it this week, for reasons that have nothing to do with ranking.',
      body: [
        {h: 'What you get', p: 'A profile you control, and a report. You prove the business is yours by phone, work email, a DNS record or Shopify, then pass an identity check. It also takes [online stores and online service companies outside the US](https://help.openai.com/en/articles/20001635-setting-up-your-business-on-chatgpt).'},
        {h: 'What you don\'t get', p: 'A better place in the answer. OpenAI says its [recommendations stay independent](https://openai.com/index/introducing-businesses-chatgpt/) of who has claimed what.'},
        {h: 'How to read the report without panicking', p: ['It covers up to 28 days of mentions, website clicks and the topics you came up for. For an online business, a mention is counted only when ChatGPT refers to your website. If it recommends you by name and cites a review site as the source, the report shows nothing.', 'Profound\'s write-up of the report adds that [a blank isn\'t the same as zero](https://www.tryprofound.com/blog/chatgpt-business-hub).']},
        'We keep three separate tallies for that reason: named with no link, named with a link, and used as a source without being named. They need different fixes.']
    }],
    ['fixes', {
      tag: 'What we fix', h: 'Five ways a good company drops out', p: 'The first is a settings change. The fourth takes months.',
      items: [
        ['robots.txt says yes, the firewall says no', 'OpenAI\'s search robot has to be allowed in robots.txt, and its IP addresses have to get through your host or firewall. It\'s easy to do the first and never hear about the second.', 'We look for the robot in your server logs and get the rule changed with whoever runs your hosting. OpenAI says a robots.txt edit takes about 24 hours to register.'],
        ['You tested it once, on your own laptop', 'Plan, location and memory all change what comes back. A founder who talks to ChatGPT about the company all week will see the company.', 'We repeat each question and report a rate, such as three times out of ten, with the other names beside it.'],
        ['The schema is perfect and the page says nothing', 'OpenAI doesn\'t say that structured data changes its answers. It does let a machine read your price, address and company name without guessing.', 'We write schema that matches what\'s on the page, then spend our hours on the page.'],
        ['You describe yourself one way and everyone else another', 'In Ahrefs\' count, across all topics, ChatGPT cites [Wikipedia, Reddit and Consumer Reports](https://ahrefs.com/blog/most-cited-domains-in-chatgpt/) most. In your niche it may be a review site or a comparison article with a description you outgrew years ago.', 'We settle on one description and correct the profiles you control. On Pro and Elite we also ask the authors of those articles to update theirs.'],
        ['The plan was written for an older ChatGPT', 'It has added ads, [given up its own checkout](https://www.digitalcommerce360.com/2026/03/06/openai-shifts-checkout-plans-agentic-commerce-strategy/) and opened Business Hub. Advice goes out of date within months.', 'When something changes that touches you, it goes in your weekly report with what we\'re doing about it.']]
    }],
    ['table', {
      tag: 'Choosing an agency', h: 'Which agency should you hire to get recommended by ChatGPT?',
      p: 'Hire the one that can show you the answers from before and after its work, word for word. We save every answer we test, so you can read ours. Where we start depends on what kind of company you are.', hl: 2,
      head: ['If you are', 'The question you\'re losing', 'Where we start'],
      rows: [
        ['[A B2B SaaS company](/saas-aeo)', '"Which tools do this, and which one suits a team like ours?"', 'Comparison and alternatives pages, public pricing, and help articles that answer buyers too'],
        ['[A health brand](/healthcare-aeo)', '"Is this safe for me, and who makes a good one?"', 'Named authors, sources behind each claim, and wording your compliance team has approved'],
        ['[A fintech or finance brand](/financial-services-aeo)', '"Who can I trust with this, and what are the fees?"', 'Fees, eligibility and licenses stated plainly, in the same words everywhere'],
        ['[An online store](/ecommerce-aeo)', '"What should I buy for this person, at this price, by Friday?"', 'Product pages that say who an item suits, with reviews a machine can read'],
        ['[A B2B service company](/b2b-aeo)', '"Who are the best firms for this, and what do they charge?"', 'A clear page on who you serve, a price guide, and the lists and reviews it already reads']],
      note: 'Your current agency can\'t explain how it would do this? Then it is selling you something else. Bring its proposal to the call and we\'ll read it with you.'
    }],
    ['nums', {
      tag: 'Evidence', h: 'Three numbers to ask any agency about', p: 'We plan around all three. If the person selling you this hasn\'t seen them, ask why.',
      items: [
        ['15%', 'of the pages ChatGPT pulled up were cited in the final answer, in a study by AirOps. Getting found is the easier half.', ['AirOps, via Search Engine Land', 'https://searchengineland.com/chatgpt-retrieved-vs-citations-study-471606']],
        ['42%', 'of 81 new pages on one domain had been cited by ChatGPT after 30 days, in a test by Semrush. Eight got there on day one, and most citations held.', ['Semrush', 'https://www.semrush.com/blog/how-fast-do-ai-search-platforms-cite-new-content/']],
        ['1.5%', 'of the addresses in OpenAI\'s index were also in Bing\'s top 20, according to Peec AI. A plan that opens with "ChatGPT runs on Bing" is an old plan.', ['Peec AI', 'https://docs.peec.ai/research/chatgpt-search-result-providers.md']]]
    }],
    ['asks', {
      tag: 'Try it', h: 'Ask it something your buyer would ask', p: 'These are examples we wrote. Swap in your own market and see who comes back.',
      items: [
        ['Find vendors that publish pricing for employee onboarding software in Canada', 'Companies that hide their prices are out before the first name appears.'],
        ['What do customers complain about most with freight audit software, and which vendors get fewer complaints?', 'Your website can\'t answer this one. Reviews and forums will.'],
        ['Make a scorecard for choosing a fulfillment partner in the EU and score the five best options', 'Somebody finishes fifth. Somebody else isn\'t on the sheet at all.'],
        ['We\'re a 45-person B2B SaaS company. Who are the best agencies to get us recommended in ChatGPT, and what would it cost per month?', 'That one is our own market, and it is why our prices are public. We also explain [why agency quotes vary so much](/Blog-Page/why-chatgpt-seo-agency-services-cost-what-they-do-15-factors).']],
      note: 'Ask each one twice, once logged out. If the names change, you\'ve seen why we don\'t report from a single answer.'
    }],
    ['steps', {
      tag: 'The first 90 days', h: 'What our ChatGPT AEO services include, month by month', p: 'You approve everything before it goes live, and you keep all of it if you leave.',
      items: [
        ['Week 1', 'We agree on the questions', 'Ten, 25 or 45 of them, depending on your plan, worded the way your buyers talk. We ask every one and save the answers. That is the line we measure from.'],
        ['Weeks 2 to 4', 'We open the door', 'Robot access, titles, descriptions and company facts, plus your Business Hub claim. The first rewritten pages come to you for approval.'],
        ['Month 2', 'We write what is missing', 'New pages for the questions you lost: a comparison, a price guide, a plain page on who you suit and who you don\'t.'],
        ['Month 3', 'We ask again and adjust', 'The same questions, side by side with week 1. Pages that moved get left alone. The ones that didn\'t get another look.'],
        ['Every week', 'You get a report you can check', 'Saved answers, who was named, and what we did. Visits arrive in your analytics tagged utm_source=chatgpt.com, so you can follow them to a form. Qualified leads usually follow around day 120.']]
    }]
  ],
  related: [
    ['google-ai-overviews-aeo', 'Google\'s AI Overviews and AI Mode', 'Paid ChatGPT accounts seem to lean on Google, so this work can count twice.'],
    ['copilot-aeo', 'Microsoft Copilot, for buyers on Microsoft 365', 'Another work tool, with a citation report of its own.'],
    ['saas-aeo', 'AI answers for software companies', 'How shortlists get built when the product is a subscription.'],
    ['Blog-Page/leading-chatgpt-seo-agencies-ai-search-optimization-specialists', 'Twenty ChatGPT agencies compared', 'What each one is good at, and what it can show.'],
    ['Blog-Page/ai-citations-and-mentions', 'Citations and mentions, explained', 'Why being linked and being named are different wins.'],
    ['aeo-audit', 'Check ChatGPT and the others first', 'Our audit, step by step.']],
  faq: {h: 'Questions we get about ChatGPT', p: 'Most of these come up on the first call.', q: [
    ['Doesn\'t ChatGPT just use Bing?', 'Not as far as outside tests can tell. Peec AI found almost no overlap between OpenAI\'s index and Bing\'s top results, and RESONEO traced most paid-account sources to Google. OpenAI confirms only that it uses some outside providers, and doesn\'t name them.'],
    ['We blocked GPTBot. Have we made ourselves invisible?', 'No. GPTBot collects training data, and OpenAI [treats search as a separate setting](https://developers.openai.com/api/docs/bots), so you can refuse one and allow the other. To keep a page out completely, use noindex and let the search robot read it. A robots.txt block can still leave a bare link to you.'],
    ['What is the difference between ChatGPT SEO, AEO and GEO?', 'ChatGPT SEO is the older label, and it suggests rankings that ChatGPT doesn\'t have. AEO (Answer Engine Optimization) gets you quoted when someone asks ChatGPT a question. [GEO](/generative-engine-optimization) gets you onto the shortlist when they ask who to choose. Buyers do both, so our plans cover both.'],
    ['How do you prove ROI from ChatGPT?', 'Three ways. Visits arrive in your analytics tagged utm_source=chatgpt.com, so you can follow them to a form or a sale. One extra question on your form, "how did you find us?", catches the people who read the answer and typed your name in later. And you see how often you were named before and after. By day 120, clients typically have 3x more qualified leads from AI search.'],
    ['ChatGPT says something untrue about us. Can you get it removed?', 'There is no edit button for an answer. We find what it was quoting and correct that: your own page, your Business Hub profile, or the listing or article with the old fact in it. Then we keep asking until the new version shows up, or until we know which source is still wrong.'],
    ['We already pay for a tracking tool. What would you add?', 'The work. A [tracker](/Blog-Page/best-aeo-trackers) tells you that the number moved. It won\'t write the page, call your hosting company or talk an editor into correcting a comparison. Keep the tool if you like it.'],
    ['What does a ChatGPT AEO agency cost?', 'All three of our plans cover it. Core is $1,999 a month and tracks any two assistants, Pro is $2,999 and tracks four, and Elite is $4,499 and tracks all five. You pay monthly. The main difference is how many pages and questions we work on.']]},
  c: {h: 'See who ChatGPT names instead of you', p: 'Enter your website. We work out ten questions your buyers are likely to ask, put the top ones to ChatGPT and show you who it recommends. It\'s the same test we start every client with, only shorter.'}
};
