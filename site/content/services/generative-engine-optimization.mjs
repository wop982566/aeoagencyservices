// How we separate the two, everywhere on this site: AEO = quoted when AI answers one question (mostly your own pages).
// GEO = recommended when AI compares suppliers and writes a shortlist (mostly what others say about you). In the plans, the GEO work starts with Pro.
export default {
  path: 'generative-engine-optimization', group: 'core', shape: 'target', name: 'GEO services', card: 'Get onto AI shortlists',
  title: 'Generative Engine Optimization (GEO) Services & Agency',
  desc: 'GEO services that get your company recommended when ChatGPT, Google AI and Perplexity compare suppliers. See what we do each month and how GEO works with AEO.',
  h1: 'Generative engine optimization services that get you on the shortlist',
  lede: 'A buyer asks AI to compare five suppliers. It reads dozens of pages, most of them not yours, and writes one recommendation. Our GEO services work on what it finds out there: who mentions you, how they describe you, and why you are the one to pick.',
  cta: 'Book my free GEO visibility call', terms: ['generative engine optimization', 'GEO agency', 'GEO services'],
  blocks: [
    ['answer', {
      tag: 'In short', q: 'What is a GEO agency, and how is it different from an AEO agency?',
      a: 'A GEO agency gets your company recommended when AI compares suppliers. AEO (Answer Engine Optimization) gets your page quoted when someone asks one question. GEO (Generative Engine Optimization) works on the longer answers, where AI reads many sources and writes a comparison, a shortlist or a report. AEO works mostly on your own pages. GEO works on everything else the AI reads about you.',
      more: ['Buyers do both in the same afternoon. They ask what something costs, then they ask who to choose. We are built for both questions, and our plans cover both.'],
      facts: [
        ['What you win', 'A place in AI comparisons and shortlists'],
        ['Where the work happens', 'Reviews, directories, articles and comparison pages'],
        ['In our plans', '[From Pro](/Pricing-page), on top of the AEO work'],
        ['First citations', 'Usually 30 to 60 days after the first pages go live']]
    }],
    ['table', {
      tag: 'AEO and GEO', h: 'Two kinds of question, two kinds of work', p: 'The same buyer, an hour apart.', hl: 2,
      head: ['', 'AEO: get quoted', 'GEO: get recommended'],
      rows: [
        ['The buyer asks', '"What does payroll software cost for 50 people?"', '"Compare five payroll tools for a 50-person company"'],
        ['What the AI does', 'Finds one or two clear pages and quotes them', 'Reads many sources, weighs them and writes its own verdict'],
        ['What you win', 'Your sentence inside the answer', 'Your name on the shortlist, with a reason beside it'],
        ['Where we work', 'Your pages, your facts, your schema', 'Reviews, directories, articles, comparison pages'],
        ['How we measure it', 'How often your page is cited', 'How often you are recommended, in what words, against which rivals'],
        ['Start here', '[AEO services](/)', 'You are on the right page']],
      note: 'In a [Semrush survey](https://www.semrush.com/blog/how-ai-shapes-b2b-buying/), 66% of US business users of AI said they research products or vendors with it.'
    }],
    ['prose', {
      tag: 'How it decides', h: 'How AI builds a shortlist', p: 'Know the three steps and you can see where you are losing.',
      body: [
        {h: 'It splits the question up', p: 'Ask for the best payroll software for a 50-person company and the assistant runs [several smaller searches](https://ahrefs.com/blog/query-fan-out-chatgpt/) behind the scenes: prices, reviews, complaints, alternatives. You can be perfect on one of them and invisible on the other four.'},
        {h: 'It looks for agreement', p: '[ChatGPT leans on reference sites, forums and reviews](https://ahrefs.com/blog/most-cited-domains-in-chatgpt/) far more than on any one company\'s website. When several of them describe you the same way, it has something safe to repeat. When your website, your G2 profile and a three-year-old article all say something different, it has a reason to pick someone else.'},
        {h: 'It needs a reason to choose', p: 'In the [Princeton-led study that gave GEO its name](https://arxiv.org/abs/2311.09735), the best page changes raised visibility in AI answers by up to 40%. What helps is concrete: a figure, a source, a named customer type. "Best for wholesalers with two warehouses" can go straight into a comparison.'}]
    }],
    ['table', {
      tag: 'How we do it', h: 'One shortlist, taken apart', p: 'An assistant leaves Oakfold off a shortlist of inventory tools. Here are the five pages it read, and what our GEO services do about each. The companies are made up.', hl: 2,
      head: ['What AI read', 'What we find there', 'What we do'],
      rows: [
        ['A review site', 'Oakfold\'s profile has last year\'s price and four reviews', 'Correct the profile, then help you ask recent customers for a review'],
        ['A comparison article', 'Names three rivals and leaves Oakfold out', 'Write to the author with three facts they can check'],
        ['A forum thread', 'Someone asks for a tool for 15 staff. Nobody mentions Oakfold', 'Give a named person at Oakfold a useful answer to post'],
        ['A rival\'s own list', 'It ranks itself first', 'Leave it, and publish a better comparison on your own site'],
        ['Oakfold\'s pricing page', 'Has a price, and never says who it suits', 'Add one line: best for warehouses with 5 to 50 staff']]
    }],
    ['flip', {
      tag: 'Try it', h: 'Would AI have a reason to pick you?', p: 'A shortlist needs a "best for" line beside every name. Tap a card to see one it can use.', bad: 'Left out', good: 'Shortlisted',
      rows: [
        ['A leading provider of warehouse software', 'Best for warehouses with 5 to 50 staff that ship from two sites', '"Leading" gives it nothing to compare'],
        ['Trusted by hundreds of companies', 'Rated 4.6 by 212 reviewers on G2, most of them wholesalers', 'AI repeats scores it can check'],
        ['No competitor comes close', 'Costs more than Kestrel, and includes setup and training', 'A fair trade-off gets quoted in comparisons'],
        ['Contact us for pricing', 'From $49 a month for two users, with no setup fee', 'With no number, your row in the table stays empty']],
      note: 'Example companies are invented.'
    }],
    ['fixes', {
      tag: 'Our GEO services', h: 'What we do each month', p: 'All of it is done for you. You approve, we publish and follow up.',
      items: [
        ['See who gets recommended', 'You can\'t win a shortlist you have never seen.', 'We test your buyers\' comparison questions every month, save each answer, and list who was recommended and which sites the AI relied on.'],
        ['Get into the articles AI reads', 'Assistants lean on other people\'s lists when they pick names.', 'Outreach to the articles that name your competitors and not you.'],
        ['Make every profile agree', 'Two old descriptions of you are enough to cause doubt.', 'Review and directory profiles built or refreshed, with one name, one offer and the same facts everywhere.'],
        ['Publish the comparison yourself', 'If you never compare yourself with rivals, somebody else does it for you.', 'Comparison pages fair enough to be quoted, with prices and limits in plain sight.'],
        ['Show up where users talk', 'Buyers trust what other buyers say, and AI reads those threads too.', 'A monthly list of the Reddit, Quora and G2 discussions worth answering.']]
    }],
    ['nums', {
      tag: 'Results', h: 'What clients see', p: 'Averages across the brands we work with.',
      items: [
        ['30 to 60 days', 'until the first citations usually appear, counted from the first pages going live'],
        ['About 400%', 'average increase in AI citations'],
        ['Up to 45', 'buyer prompts optimized and monitored for you every month, on up to five AI platforms']]
    }],
    ['asks', {
      engine: 'Perplexity', tag: 'See it happen', h: 'Watch AI build a shortlist in your market', p: 'Swap in your own category and send one. Look at who is recommended, then at the sites listed underneath. That list is where GEO happens.',
      items: [
        ['Compare the five best [your category] companies for a business with 50 people', 'The classic shortlist. Are you on it?'],
        ['What are the alternatives to [your biggest rival], and who is each one best for?', 'A good list to be on, because this buyer is ready to switch.'],
        ['Which [your category] companies have the best reviews, and what do customers complain about?', 'Shows you which review sites it trusts.'],
        ['Write a short report recommending one supplier of [your service] in [your country]', 'Now it has to commit to one name. This is the answer that gets forwarded to the boss.']],
      note: 'Replace the words in brackets before you send.'
    }],
    ['steps', {
      dark: 1, tag: 'With us', h: 'Your first 90 days of GEO', p: 'You see every answer we save, from the first week.',
      items: [
        ['Weeks 1 and 2', 'See the shortlists', 'We collect the comparison questions your buyers ask and record who is recommended today.'],
        ['Weeks 3 to 6', 'Get the facts straight', 'Your profiles, reviews and key pages start telling the same story.'],
        ['Month 2', 'Publish and reach out', 'The first comparison pages go live, and we write to the articles that shape the answers.'],
        ['Month 3', 'Test again and push', 'Same questions, new answers. We put more work behind whatever moved you up.']]
    }],
    ['fit', {
      h: 'Is GEO right for you now?',
      yes: ['Buyers compare several suppliers before they call', 'AI recommends your rivals and leaves you out', 'One new client covers several months of our fee', 'You have reviews, results or customers to point to'],
      no: ['You sell on impulse, or only to people walking past', 'Your website doesn\'t answer basic questions yet. Start with [AEO](/)', 'You need the phone to ring this week']
    }]
  ],
  related: [
    ['aeo-audit', 'Start with an audit', 'Find out what AI says about you today, and why.'],
    ['Blog-Page/best-generative-engine-optimization-geo-agencies', 'GEO agencies compared', 'Thirteen of them, and who each one suits.'],
    ['Blog-Page/aeo-vs-seo-vs-geo-key-differences-marketing-teams-need', 'AEO and GEO, explained in full', 'A longer comparison with examples.'],
    ['aeo-uk', 'AEO and GEO in the UK', 'Why adding "UK" to a question changes who is named.'],
    ['aeo-germany', 'AEO and GEO in Germany', 'The sources German answers are built on.'],
    ['Blog-Page/geo-agency-roi-calculator-metrics-we-track-for-client-success', 'How to measure GEO', 'The figures worth watching.']],
  faq: {h: 'Questions about GEO services', p: 'Before you book a call.', q: [
    ['Do I need GEO, AEO or both?', 'Most companies need both, and the order matters. AEO comes first, because an assistant has to be able to read and quote your own pages. GEO builds on that and gets other sites to back you up. Our Core plan covers AEO. Pro and Elite add the GEO work.'],
    ['How much do GEO services cost?', 'GEO starts with our Pro plan at $2,999 a month. It includes outreach, review and directory profiles, comparison pages and 25 tested questions. Elite, at $4,499, adds competitor tracking and more of everything. Both are billed monthly with no setup fee. [Compare the plans](/Pricing-page).'],
    ['How do you measure GEO?', 'By asking. Every month we put your buyers\' comparison questions to the assistants on your plan and save the answers. You see how often you were recommended, how you were described, who stood beside you and which sites decided it.'],
    ['Can a small company be recommended ahead of a big one?', 'Yes, on specific questions. Nobody asks AI for "the best software". They ask for the best one for their size, budget and industry. A specialist with clear facts and good reviews can take that spot from a much bigger name.'],
    ['Will GEO hurt our Google rankings?', 'No. Better reviews, more mentions on good sites and clearer pages help you in ordinary search as well. Nothing on your site changes until you approve it.'],
    ['Which AI platforms do you cover?', 'ChatGPT, Claude, Perplexity, Gemini and Grok. You pick four on Pro and get all five on Elite. Our pages on [ChatGPT](/chatgpt-seo-aeo), [Claude](/claude-aeo) and [Perplexity](/perplexity-seo-aeo) show how each one chooses its sources.']]},
  c: {h: 'See who AI recommends today', p: 'Bring one rival you keep losing to. We\'ll ask the assistants to compare you while you watch, and show you what it would take to come out on top.'}
};
