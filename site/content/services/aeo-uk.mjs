// Facts checked 1 January 2027. Each one shows its source on the page.
// Title, h1 and path are unchanged on purpose: this page already earns its views. British spelling everywhere else.
export default {
  path: 'aeo-uk', group: 'markets', shape: 'uk', name: 'United Kingdom', short: 'UK', area: ['United Kingdom'], card: 'Where Google AI has rules', foot: 'AEO agency UK',
  title: 'Top AEO Services UK | Expert AEO Agency United Kingdom',
  desc: 'AEO agency for UK companies that want to be named by ChatGPT and Google AI. British wording, checkable company facts, and what Google\'s new rule gives you.',
  h1: 'Leading AEO Agency UK: Expert Answer Engine Optimization (AEO) Services UK',
  lede: 'Add "UK" to a question and AI assistants name different companies. Ask Google, and the answer now falls under a fair ranking rule that no other country has. We help British firms show up in both, with pages in the words people use here and facts a machine can check.',
  cta: 'Book my free UK visibility call', terms: ['AEO agency', 'AEO services', 'UK'],
  blocks: [
    ['answer', {
      tag: 'Quick answer', q: 'What does an AEO agency do for a British company?',
      a: 'It works on getting you named when someone asks ChatGPT, Google\'s AI or Perplexity who to buy from. AEO stands for answer engine optimisation, and some agencies call the same thing GEO. Here it has two local parts: making it obvious to software that you are a UK business, and knowing what you can ask of Google now that its AI ranking is regulated.',
      more: ['Looking for the customs scheme? That is the other AEO, Authorised Economic Operator, and HMRC runs it. We share the initials and nothing else.', 'New to all of this? [Our plain guide to AEO](/Blog-Page/what-is-answer-engine-optimization) covers the basics, so this page can stick to what is different in Britain.'],
      facts: [
        ['UK adults on ChatGPT', '18.9 million in August 2026, up 29% in under a year ([Ofcom](https://www.ofcom.org.uk/media-use-and-attitudes/online-habits/half-of-brits-wary-of-ai-as-chatbot-use-becomes-commonplace))'],
        ['UK adults on Gemini', '13.7 million, same month'],
        ['Google\'s fair ranking rule', 'In force since 17 June 2026'],
        ['What we charge', '[Three published plans](/Pricing-page), billed monthly']]
    }],
    ['prose', {
      tag: 'Only in the UK', h: 'Google\'s AI answers have a referee here', p: 'The Competition and Markets Authority wrote two orders in June 2026. Both reach into AI Overviews and AI Mode.',
      body: [
        {h: 'Google must rank you fairly', p: 'Since 17 June 2026 Google has had to rank UK results fairly and without discrimination. The duty covers its AI answers as well as the ordinary links. It must also give notice of big changes, and run a process where a business can say it has been harmed. It had six months to get ready, so that process should be open by now. It is too new for anyone to tell you how well it works.'},
        {h: 'It doesn\'t have to include you', p: 'Fair treatment and a place in the answer are different things. If your website never says what you do, for whom and in which town, no regulator can fix that.'},
        {h: 'There is a switch, and somebody may have pressed it', p: 'On 3 June the CMA ordered Google to let publishers keep their content out of AI answers without losing their normal results. A control in Search Console grew out of that order, and since 31 August every site in the world has had it. One setting takes your whole site out of AI Overviews and AI Mode. It\'s the first thing we look for. Our page on [getting cited in Google\'s AI results](/google-ai-overviews-aeo) shows what else is in there.'}],
      src: [['CMA, fair ranking requirement', 'https://www.gov.uk/find-digital-markets-measures/google-search-fair-ranking-conduct-requirement'], ['CMA, publisher controls', 'https://www.gov.uk/government/news/cma-secures-fairer-deal-for-publishers-and-improves-google-search-services-in-uk'], ['Google on the new control', 'https://blog.google/products-and-platforms/products/search/new-controls-website-owners/']]
    }],
    ['steps', {
      dark: 1, tag: 'Using the rule', h: 'If Google\'s AI drops you overnight', p: 'A complaint with dates in it is worth more than an angry one. Keep this order.',
      items: [
        ['Day 1', 'Rule yourself out', 'Is the Search Console switch on? Was the page moved, edited or dropped from the index? Dull checks, and quick to put right.'],
        ['Day 2', 'Write it down', 'The date, the exact question, a screenshot, and who is named in your place. Our clients have last month\'s saved answers for the "before".'],
        ['Week 1', 'Look for a notice', 'Google has to give notice of big ranking changes. If your drop lines up with one, you know what you\'re dealing with.'],
        ['Week 2', 'Repair, then raise it', 'Fix what is yours: an old price, a page thinner than the one that replaced it. If it still looks unfair, send in your log. Your lawyer decides whether it goes further.']]
    }],
    ['chat', {
      id: 'ukword', tag: 'One extra word', h: 'Put "UK" in the question and the shortlist changes',
      p: 'An agency called Recrawled put 1,608 software questions to AI assistants. When the question said UK, 25 of 40 British software firms were named at least once. When it didn\'t, 17 were.',
      tabs: [
        ['<b>Without "UK"</b> The default is American', 'en', 'Which HR software suits a company with 60 staff?', 'For a team of 60, *Kestrel* and *Tidemark* are recommended most often. Both handle US payroll and list their prices in dollars.', 'The buyer never learns there was a British option', 'ChatGPT'],
        ['<b>With "UK"</b> A British firm appears', 'en', 'Which HR software suits a UK company with 60 staff?', 'For a UK team of 60, *Oakfold* is a close match. It covers statutory holiday and workplace pensions, and its prices are in pounds.', 'Oakfold\'s page gave the assistant three British facts to repeat', 'ChatGPT']],
      note: 'You can\'t choose how a buyer words it, so we test every question both ways. Nine of the 40 firms never came up in either version, though the assistants knew each one by name. Source: [PPC Land on the Recrawled study](https://ppc.land/chatgpt-gemini-and-google-never-name-9-of-40-uk-software-firms-in-shortlists/), September 2026. The chat above is an example with made-up companies.'
    }],
    ['table', {
      tag: 'Two countries, one language', h: 'Your buyers don\'t ask in American',
      p: 'If your copy was borrowed from a US site, or written by software that learned from them, it may be answering a question nobody here types.', hl: 2,
      head: ['American wording', 'What people ask here', 'What your page should state'],
      rows: [
        ['Lawyer near me', 'Solicitor near me', 'The town, the type of work and the fixed fee, if you have one.'],
        ['CPA for a small business', 'Accountant for a limited company', 'Which filings you take on and the monthly cost in pounds.'],
        ['Sales tax software', 'VAT software for Making Tax Digital', 'Which tax it covers, VAT or income tax, and from what turnover.'],
        ['Moving company', 'Removals firm', 'Towns covered, insurance, and a guide price for a three-bedroom house.'],
        ['Realtor with good reviews', 'Estate agent with good reviews', 'Your fee as a percentage and the postcodes where you sell.'],
        ['Employee health insurance', 'Private medical insurance for staff', 'Smallest team you accept, cost per head, and what isn\'t covered.']]
    }],
    ['score', {
      tag: 'Check your own site', h: 'Would a machine know you\'re British?', p: 'Seven things to tick. Number three is the law as well as good sense.', end: 'The unticked ones are your first week of work, with us or without.',
      items: [
        ['"UK" or your town is in the page title and the first sentence', 'A +44 number at the bottom is easy to miss.'],
        ['Prices are in pounds, and you say whether VAT is included', 'No figure at all? Give a range and what moves it.'],
        ['The footer has your registered name, number, office and place of registration', 'Companies [have to show these](https://www.legislation.gov.uk/uksi/2015/17/part/6) even when they trade under another name. For example: "Plainworks is a trading name of Plainworks Supplies Ltd, registered in England and Wales, no. 01234567".'],
        ['Your directory profiles carry that same name and address', 'Look for old unit numbers and names you no longer use.'],
        ['A news or trade site has written about you in the past year', 'The next section explains why this counts for more here.'],
        ['Your reviews page shows the poor ones too', 'Say how you collect reviews, and label any you rewarded.'],
        ['You have looked at the AI switch in Search Console this month', 'It takes a minute. Set wrong, it keeps you out of every AI answer Google gives.']]
    }],
    ['field', {
      tag: 'British sources', h: 'What feeds an answer in this country', p: 'Four things we would plan around for a UK company this year.',
      items: [
        {t: 'News counts for more', p: 'News sites took 29.5% of ChatGPT\'s citations among the top 100 UK sites between January and July 2026. In the US it was 19.6%, according to Semrush, which sells tracking tools. A paragraph in your trade title may do more here than another blog post.', src: ['Semrush, first UK benchmark', 'https://www.semrush.com/news/474244-semrush-releases-2026-ai-visibility-index-revealing-its-first-uk-benchmark/']},
        {t: 'Your portal listing is in ChatGPT too', p: 'Rightmove became the first UK property portal inside ChatGPT in March 2026. [Zoopla](https://business.zoopla.co.uk/zoopla-signs-enterprise-agreement-with-open-ai), [Autotrader](https://plc.autotrader.co.uk/news-views/press-releases/autotrader-supercharges-ai-driven-car-search/) and [Checkatrade](https://www.checkatrade.com/blog/news/checkatrade-chatgpt-app/) are there as well. If you sell homes, cars or trade work, your listing can now reach people who never open the portal. Is it up to date?', src: ['Rightmove', 'https://www.rightmove.co.uk/press-centre/?p=4883']},
        {t: 'Fake reviews are banned outright', p: 'So are paid reviews that don\'t say they were paid for. The ban began on 6 April 2025, and the CMA can fine a firm up to 10% of its worldwide turnover without going to court. In March 2026 it opened five cases. None had reached a finding when we checked.', src: ['CMA, 26 March 2026', 'https://www.gov.uk/government/news/fake-and-misleading-reviews-5-businesses-under-cma-investigation']},
        {t: 'A million people are about to ask about tax', p: 'The income threshold for Making Tax Digital drops to £30,000 on 6 April 2027, which brings in about 1,077,000 more sole traders and landlords. Accountants and software firms have until spring to publish the page that answers them.', src: ['GOV.UK', 'https://www.gov.uk/government/news/sole-traders-and-landlords-earning-more-than-30000-urged-to-act-now']}]
    }],
    ['fixes', {
      tag: 'What you get', h: 'What our AEO services include for a UK firm', p: 'Five jobs, and the trouble each one is there to sort out.',
      items: [
        ['Your pages could belong to a firm in Ohio', 'No country, no pounds, and words your customers don\'t use. An assistant picking three names for a British buyer has nothing to go on.', 'We rewrite the pages that matter and add new ones each month. The first two sentences answer the question, because that may be all anyone reads, or hears if they asked out loud. So we read each opening aloud before you see it.'],
        ['Your trading name and your Ltd look like strangers', 'The website says one thing, Companies House another, the invoice a third.', 'One identity across your site, your profiles and your schema. Schema lets a machine read your name, number and prices without guessing. Google says [its AI answers need no special markup](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), so we won\'t sell it to you as a way up the list.'],
        ['You hear about a lost answer months later', 'Usually when somebody on a sales call says ChatGPT suggested the other lot.', 'We put your buyers\' questions to the assistants every month and save each answer, with the names it gave and the pages it used. On Elite we track how often your competitors come up as well.'],
        ['No journalist has a reason to quote you', '"We\'re delighted to announce" isn\'t a story.', 'We help you publish something a trade title can print: your own figures, a quarterly count, a named expert with real experience. Google\'s shorthand for that kind of proof is E-E-A-T. On Pro and Elite we also write to the articles that list your rivals and leave you out.'],
        ['The plan was written for last year', '2026 brought property search inside a chat window, a new rulebook for Google and, from November, [ChatGPT profiles for online businesses](https://openai.com/index/introducing-businesses-chatgpt/) outside the US.', 'When something changes you get a plain note that says whether it affects you. If it does, we move the work. If it doesn\'t, we say so and carry on.']]
    }],
    ['asks', {
      engine: 'Google AI', tag: 'Try the real thing', h: 'Questions we would test for British firms', p: 'These open in Google\'s AI Mode. Look at who is named, then at which sites the answer links to.',
      items: [
        ['Which accounting software for a sole trader works with Making Tax Digital from April 2027 and costs under £15 a month?', 'A date, a type of business and a price in pounds. A page with all three can be quoted as it stands.'],
        ['Find a commercial solicitor in Leeds who does fixed-fee shareholder agreements', 'The firm that prints its fee gives the assistant something to quote. The others get "contact them for a price".'],
        ['Is this roofing company on Checkatrade and registered at Companies House?', 'A background check in one line. Both records should match your website.'],
        ['Best fractional finance director firms for a £3 million turnover manufacturer in the West Midlands?', 'State the size of client you take, in turnover. We say more about questions like this on [the B2B page](/b2b-aeo).'],
        ['Which MSPs in Manchester look after law firms and hold Cyber Essentials Plus?', 'City, sector, certificate. They belong together, in one sentence on one page.'],
        ['We sell HR software in Britain and ChatGPT keeps naming American companies. Why?', 'If you have typed something like this yourself, the "UK" test above is where to begin.']]
    }]
  ],
  related: [
    ['aeo-agency-europe', 'AEO on the other side of the Channel', 'For UK firms that sell in euros too, in more than one language.'],
    ['Blog-Page/ai-citations-and-mentions', 'How citations and mentions are earned', 'The part of the job that happens on other people\'s websites.'],
    ['financial-services-aeo', 'AEO for financial firms', 'When compliance reads every page before it goes out.'],
    ['Blog-Page/geo-agency-roi-calculator-metrics-we-track-for-client-success', 'The 12 numbers worth tracking', 'From how often you\'re cited to the sales that follow.'],
    ['aeo-australia', 'AEO in Australia', 'Same spelling, different sources.'],
    ['generative-engine-optimization', 'GEO services explained', 'In Britain, more people search for GEO than for AEO.']],
  faq: {h: 'Questions UK teams ask about AEO', p: 'The rule, the money and the wait.', q: [
    ['Do I have a right to appear in Google\'s AI answers?', 'No. Google has to rank fairly and give you a way to raise harm, which is more than firms get anywhere else. It can still leave you out for ordinary reasons, such as a page that doesn\'t answer the question. We start with those, because you can change them this month.'],
    ['How quickly do AEO services show results in the UK?', 'First citations usually appear in 30 to 60 days, and qualified leads tend to follow around day 120. Across our clients, AI citations rise by about 400% on average. Nobody can guarantee a citation, and the speed depends on how much there is to correct.'],
    ['Is AEO worth it for a small UK business?', 'If one new client is worth several thousand pounds, often yes. If you earn £40 a job, probably not yet. Our smallest plan is $1,999 a month, billed in dollars with no setup fee. Tick off the checklist above first, then [run the free report](/free-ai-visibility-report) and see who gets named.'],
    ['Which AI platforms do you cover?', 'ChatGPT, Claude, Perplexity, Gemini and Grok. Core includes any two, Pro any four and Elite all five. We check Google\'s AI Overviews and AI Mode in your own Search Console, and Microsoft\'s assistant has [a page to itself](/copilot-aeo).'],
    ['How do you show that it paid for itself?', 'Three records side by side: which questions name you this month compared with the first, visits that arrive from assistants, and what new enquiries say when you ask how they found you. That last one is low-tech and catches what analytics misses. You get all of it in a weekly report.'],
    ['Will this get in the way of the search marketing we already pay for?', 'It shouldn\'t. Google\'s AI answers draw on the same index as its ordinary results, so the work your current agency has done still counts. Before we start, we agree who edits which page.'],
    ['Why choose you over an AEO agency in London?', 'If you want somebody in your meeting room, choose the one in London. [Our list of European agencies](/Blog-Page/european-aeo-agency-landscape-answer-engine-optimization-providers-across-eu) includes British ones. We\'re a remote team with a US office. In return you get people who do nothing but AEO, prices you can read before you call, and every AI answer saved so you can check our work. We fix call times around your day before you sign.']]},
  c: {h: 'Ask it with "UK", then without', p: 'Bring one question your customers ask. On a free call we put it to the assistants both ways, and you see which British firms appear, which vanish, and where that leaves you.'}
};
