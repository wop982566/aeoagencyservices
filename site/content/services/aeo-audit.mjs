// Target: "ai visibility audit" and "aeo audit" (DataForSEO, January 2027). We don't sell the audit on its own: it is the baseline in every plan.
export default {
  path: 'aeo-audit', group: 'core', shape: 'lens', name: 'AEO audit', card: 'See what AI says about you', end: 'report',
  title: 'AEO Audit: Free First Check, Then the Full AI Audit',
  desc: 'What a real AI visibility audit covers, ten checks you can run yourself in half an hour, what audits cost, and how we turn the findings into a plan.',
  h1: 'AEO audit: find out what AI says about you, and why',
  lede: 'An AI visibility audit answers three questions. Do assistants name you when a buyer asks? Where do they get that answer? What on your side is stopping them? You can check a good part of it yourself today, and this page shows you how.',
  cta: 'Book my free audit call', check: ['Run my free first check', 'Ten buyer questions and seven homepage checks in about a minute. The full audit is the first month of every plan.'], terms: ['AI visibility audit', 'AEO audit', 'audit'],
  blocks: [
    ['answer', {
      tag: 'In short', q: 'What is an AI visibility audit?',
      a: 'An AI visibility audit, also called an AEO audit, tests how often assistants such as ChatGPT, Google AI and Perplexity name your company when buyers ask for what you sell. It records which sources they used, checks whether your site can be read and quoted, and ends with a list of fixes in order of effect.',
      more: ['A list of technical errors on its own is not one. If nobody has asked the assistants your buyers\' questions and saved the answers, you have a website check with a new name.'],
      facts: [
        ['Questions tested', '10, 25 or 45 in ours, depending on the plan'],
        ['Times each question is asked', 'More than once, because answers change from day to day'],
        ['What you receive', 'Saved answers, their sources, and fixes in order'],
        ['Sold separately?', 'No. It is the first month of [every plan](/Pricing-page), then repeated monthly']]
    }],
    ['table', {
      tag: 'The five parts', h: 'What belongs in an audit, and what each part tells you',
      p: 'Skip one of these and the plan that follows is partly a guess.', hl: 2,
      head: ['Part', 'How it is done', 'What you can decide with it'],
      rows: [
        ['Questions', 'Write down what buyers ask before they buy: shortlists, comparisons, prices, doubts. In their words, with the details they would add.', 'Which ten questions are worth winning'],
        ['Answers', 'Ask each assistant, signed out and more than once. Save the full answer with the date.', 'Where you are named, left out or described wrongly'],
        ['Sources', 'List every page the answers cite. Group them: your site, rivals, directories, articles, forums.', 'Whether to work on your own pages or on other people\'s'],
        ['Access', 'Check robots.txt, page tags, the firewall and the host. Then read a page the way a crawler gets it, without scripts.', 'Whether anything you publish can be read at all'],
        ['Pages', 'Hold your key pages next to the ones that were cited. Is the price there? The answer in the first lines? A date, a name, proof?', 'What to rewrite first, and what to add']]
    }],
    ['score', {
      tag: 'Do it yourself', h: 'Ten checks you can finish in half an hour', p: 'No tools to buy. Tick what is already true for your company.',
      end: 'Start with the first box you couldn\'t tick. They are in order of effect.',
      items: [
        ['ChatGPT names us when asked for the best option in our category', 'Ask it in a temporary chat, so your own history doesn\'t help you. Ask twice.'],
        ['What it says about our price and customers is correct', 'A wrong price does more damage than silence.'],
        ['Our robots.txt lets search robots in', 'Open yourdomain.com/robots.txt. Look for rules against OAI-SearchBot, PerplexityBot, Claude-SearchBot, Googlebot or Bingbot.'],
        ['We know what we told Google-Extended', '[Google says](https://developers.google.com/crawling/docs/google-extended) that line doesn\'t affect Search. It can keep you out of the [Gemini app](/gemini-aeo).'],
        ['Our site is switched on for AI features in Search Console', 'Google gives site owners an [on and off switch](/google-ai-overviews-aeo). Make sure nobody turned it off.'],
        ['The main text is there with JavaScript turned off', 'Turn scripts off in your browser and reload a key page. If the text is gone, many crawlers never see it.'],
        ['Our homepage says what we sell, to whom and where in two sentences', 'Read only the first screen. Could a stranger repeat it?'],
        ['There is a page with a price, a range or how we charge', 'Assistants like to answer with a figure. If yours is missing, they use someone else\'s.'],
        ['At least three independent sites describe us the same way', 'Directories, reviews, articles. Same name, same offer.'],
        ['Our most important page was really updated in the past year', 'A new date on old text doesn\'t count, for readers or for Google.']]
    }],
    ['table', {
      tag: 'Write it down', h: 'A log for your answers', p: 'Copy these columns into a spreadsheet and add a row for every question you ask. The Oakfold row is made up.', hl: 1,
      head: ['Column', 'Example: Oakfold', 'Why you want it'],
      rows: [
        ['Question, assistant and date', '"Best inventory software for 15 staff?" ChatGPT, signed out', 'You will ask it again next month'],
        ['Were we named, and where?', 'No', 'This is the number you want to move'],
        ['Who was named?', 'Kestrel, Tidemark, Plainworks', 'The same two rivals tend to come back'],
        ['Pages it read', 'A review site, a comparison article', 'These pages decide the answer, so they are your list of work'],
        ['Anything wrong?', 'Says Oakfold has no public price', 'A wrong fact is usually the quickest fix'],
        ['Next step', 'Put the price in the first lines of the pricing page', 'One action for every row, or it is only a diary']]
    }],
    ['prose', {
      tag: 'The part most audits skip', h: 'One screenshot proves nothing',
      body: [
        'Ask an assistant the same question on Monday and on Thursday and you can get two different shortlists. When Ahrefs followed 37,500 citations for 20 days, at least half had gone by the next day, and about three quarters of those came back later.',
        'That is why we ask each question several times and report a rate: named in three answers out of five, for example. It is also why we repeat the whole test every month. A single good result can be luck, and so can a single bad one.',
        {h: 'Look at the kind of question', p: 'In the same study, questions that mention a brand gave the steadiest answers, and "best X" questions were among the least steady. Those are usually the ones a buyer starts with, so they need the most patience.'},
        {h: 'Write down the sources, every time', p: 'The names in an answer change. The pages behind it change less often, and they show you where to work. If the same comparison article turns up under five questions, being on it is worth more than another blog post.'}],
      src: ['Ahrefs, How stable are AI citations?', 'https://ahrefs.com/blog/how-stable-are-ai-citations/']
    }],
    ['code', {
      tag: 'A two-minute check', h: 'How to read your own robots.txt', file: 'yourdomain.com/robots.txt',
      p: 'This is the file we open first. A few lines decide who may read you, and they are often older than anyone at the company.',
      li: ['Red lines keep a search robot out, so that assistant can\'t quote the page', 'Green lines let search in and still refuse training', 'A firewall can block robots as well, and it won\'t show up here'],
      lines: [
        ['-', 'User-agent: OAI-SearchBot'], ['-', 'Disallow: /'], [' ', ''],
        ['+', 'User-agent: OAI-SearchBot'], ['+', 'User-agent: PerplexityBot'], ['+', 'User-agent: Claude-SearchBot'], ['+', 'Allow: /'], [' ', ''],
        ['+', 'User-agent: GPTBot'], ['+', 'User-agent: ClaudeBot'], ['+', 'Disallow: /']],
      src: ['OpenAI, overview of its crawlers', 'https://developers.openai.com/api/docs/bots']
    }],
    ['table', {
      tag: 'Three ways to get the answer', h: 'Free report, tracking software or a full audit?',
      p: 'They do different jobs. Most companies should start with the first.',
      head: ['', 'Our free report', 'Tracking software', 'A full audit'],
      rows: [
        ['Good for', 'A first look, before you talk to anyone', 'Watching many questions, week after week', 'Deciding what to change, and in which order'],
        ['Questions', '10 found for you, the top ones tested', 'As many as you pay for and can think of', 'Chosen with you from real sales conversations'],
        ['Tells you why', 'A little', 'Rarely', 'Yes, source by source'],
        ['Does the work', 'No', 'No', 'With us, [the same team sets it up](/aeo-implementation-services)'],
        ['Cost', '[Free, about a minute](/free-ai-visibility-report)', 'See our [list of trackers](/Blog-Page/best-aeo-trackers)', 'One guide puts stand-alone audits between [$500 for a scan and $5,000 or more for manual work](https://www.lovedby.ai/blog/how-much-does-an-ai-visibility-audit-cost). Ours is part of the plan']]
    }],
    ['steps', {
      dark: 1, tag: 'With us', h: 'Your audit month, week by week', p: 'You see everything as we go. Nothing on your site changes until you approve it.',
      items: [
        ['Week 1', 'Agree on the questions', 'We draft them from your website, your sales team\'s notes and what people search for. You cross out the ones that don\'t matter.'],
        ['Week 2', 'Ask and save', 'Every question goes to the assistants on your plan, more than once. The answers land in your client portal.'],
        ['Week 3', 'Trace the sources', 'We list which sites decided the answers, and test whether yours can be read.'],
        ['Week 4', 'Fix the first things', 'You get the order of work, and the first pages are ready for your approval.']]
    }],
    ['asks', {
      tag: 'Start here', h: 'Four questions to ask about your own company', p: 'Swap in your details. The last one is the most revealing.',
      items: [
        ['What are the best [what you sell] for [your kind of customer], and why?', 'The shortlist question. Are you on it, and who is?'],
        ['What does [your company] do, who is it for and what does it cost?', 'Shows what an assistant believes about you. Note anything that is wrong or old.'],
        ['[Your company] or [your main rival]: which is better for a small team?', 'Buyers ask this after they have met you. Check which facts it uses.'],
        ['Which websites did you use to answer that?', 'Ask it straight after the others. That list is the start of your plan.']],
      note: 'Replace the words in brackets before you send. Use a temporary or signed-out chat, so your own history doesn\'t color the answer.'
    }],
    ['fit', {
      h: 'Who gets the most out of an audit?',
      yes: ['A buyer has told you that an assistant recommended someone else', 'You rank well in Google and wonder why calls are down', 'You are about to rebuild the website and want to keep what works', 'You need numbers before you can ask for a budget'],
      no: ['You want a certificate or a score to show on your site', 'Nobody has time to approve changes in the next two months', 'You have already decided to buy tracking software only']
    }]
  ],
  related: [
    ['Blog-Page/answer-engine-optimization-technical-audit', 'The technical side, step by step', 'Our long checklist for developers and site owners.'],
    ['google-ai-overviews-aeo', 'Google\'s switch and its AI report', 'Where to find both in Search Console.'],
    ['aeo-implementation-services', 'Getting the fixes done', 'What we set up after the audit, and in which order.'],
    ['generative-engine-optimization', 'GEO services', 'The next step: from being readable to being recommended.'],
    ['Blog-Page/geo-agency-roi-calculator-metrics-we-track-for-client-success', 'Which numbers to track afterwards', 'And which ones to ignore.'],
    ['Blog-Page/how-to-choose-an-aeo-agency-critical-questions-for-b2b', 'Questions to ask whoever audits you', 'Before you sign anything.']],
  faq: {h: 'Questions about AEO audits', p: 'Before you order one from anybody.', q: [
    ['How long does an AEO audit take?', 'Ours takes the first month, because each question is asked more than once over several weeks. A scan that is ready in five minutes can find technical problems, but it can\'t tell you how stable your place in an answer is.'],
    ['What does an audit cost?', 'We don\'t charge for it separately. It is the baseline in every plan, from $1,999 a month with no setup fee, and we repeat it monthly so you can see what moved. Elsewhere, prices depend mostly on how much of the work a person does.'],
    ['What is a good AI visibility score?', 'There is no universal one. Compare yourself with last month, and with the rivals in the same answers. If you are named in three answers out of ten and your closest rival in seven, that gap is the number to work on.'],
    ['Is the free report an audit?', 'No, it is a first look. It reads your homepage, finds ten questions your buyers ask and checks who gets named for the top ones. It is enough to tell you whether you have a problem. It won\'t tell you everything that causes it.'],
    ['Do you need access to our website or accounts?', 'Not to begin. Everything in the first two weeks can be done from outside. To see Google\'s own AI figures we need a read-only invitation to Search Console, and server logs help if you can share them.'],
    ['Can you audit us in other languages or countries?', 'Yes, and you may be surprised how much the answers differ. Questions can be asked in any language. A native speaker, from your team or agreed on together, checks the wording so we test what people really type.'],
    ['What if the audit shows we are already doing well?', 'Then you know which questions you own, and the plan goes to keeping them and winning the ones still open. Answers change from day to day, so we ask every question again each month, and you see early if a rival starts taking your place.']]},
  c: {h: 'Get the first part for free', p: 'Enter your website. In about a minute you\'ll have ten questions your buyers ask, and you\'ll see who gets named.'}
};
