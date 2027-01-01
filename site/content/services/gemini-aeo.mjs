// Facts checked 1 January 2027. Each one shows its source on the page. Google's support for the shared robots.txt line was still "planned for early 2027": update the `code` block when it starts.
const EXT = 'https://developers.google.com/crawling/docs/google-extended', LINE = 'https://developers.google.com/search/blog/2026/10/ai-training-control', HELP = 'https://support.google.com/gemini/answer/14143489', CONTROLS = 'https://developers.google.com/search/docs/fundamentals/gen-ai-controls';
const Q = 'Which helpdesk tool suits a support team of 12 that works in English and German?';
export default {
  path: 'gemini-aeo', group: 'assistants', shape: 'gem', name: 'Gemini app', card: 'Its own off switch, no report',
  title: 'Google Gemini AEO Agency | Get Named in the Gemini App',
  desc: 'The Gemini app has its own off switch, no report for site owners, and plenty of answers with no link. We get your company named there, with the facts right.',
  h1: 'Google Gemini AEO agency: get named, even when there\'s no link',
  lede: 'The Gemini app reads Google\'s index but obeys a different off switch, and one line in robots.txt can flip it without anyone noticing. It gives site owners no report and often shows no sources. As a Gemini AEO agency, we get you named anyway, check what it says about you, and keep the evidence.',
  cta: 'Book my free Gemini check', terms: ['Gemini AEO', 'AEO agency', 'Gemini app', 'Google-Extended'], end: 'report',
  blocks: [
    ['answer', {
      tag: 'In short', q: 'What does a Gemini AEO agency do all month?',
      a: 'It gets your company named in the Gemini app, with the right facts attached. First we make sure your robots.txt allows it to use your pages. Then we work on your own wording, your profiles and the discussions it reads about you. Since there is no report to open, we also ask your buyers\' questions on a schedule and keep score.',
      more: [`This page is about the app people open and talk to. The summaries at the top of a Google search are a [separate job with a separate switch](/google-ai-overviews-aeo).`],
      facts: [
        ['Monthly users', '950 million ([Alphabet, Q2 2026](https://blog.google/company-news/inside-google/message-ceo/alphabet-earnings-q2-2026/))'],
        ['Off switch', `<code>Google-Extended</code>, in robots.txt ([Google](${CONTROLS}))`],
        ['Report for site owners', 'None'],
        ['In the office', 'Included with commercial Google Workspace plans ([Google](https://cloud.google.com/gemini-enterprise/faq)). If your buyers run on Microsoft 365, read about [Copilot](/copilot-aeo) too']]
    }],
    ['code', {
      tag: 'The accidental off switch', h: 'A line about AI training can take you out of Gemini',
      p: `Google-Extended is a name you can use in robots.txt, and it controls two things together: training Google's models, and letting Gemini answer from your pages. Old advice said to block it. In October 2026 several AI companies also backed one shared "no AI training" line, which Google [plans to support from early 2027](${LINE}). Use that line without naming Google-Extended, and Google will read it as a block.`,
      li: ['Name Google-Extended yourself, so the shared line can\'t decide for you', 'Google offers no middle setting. If Gemini may answer from your pages, Google may train on them too', 'It has no crawler, so your server logs will never show it', 'Ours allows it. Look at /robots.txt on this site'],
      src: ['Google, Google-Extended', EXT], file: 'yoursite.com/robots.txt',
      lines: [
        [' ', '# Shared line: no AI training'], [' ', 'User-agent: __usage_ai-training'], [' ', 'Disallow: /'], [' ', ''],
        ['-', 'User-agent: Google-Extended'], ['-', 'Disallow: /'],
        ['+', '# Google: Gemini answers and training allowed'], ['+', 'User-agent: Google-Extended'], ['+', 'Allow: /']]
    }],
    ['band', {
      tag: 'If you leave it blocked', h: 'Gemini will talk about you either way',
      p: [`A block doesn't make you disappear. [Google says](${EXT}) a site that blocks Google-Extended can still be named or linked in Gemini, because other sites mention it. What goes missing is your own account of yourself.`,
        'A newspaper might accept that. If you sell payroll software, it means the directory with your old address and a three-year-old forum thread speak for you. Decide on purpose, and put the reason in the file as a comment so the next developer doesn\'t undo it.']
    }],
    ['table', {
      tag: 'Same owner, different assistant', h: 'Why good results in Google Search don\'t carry over', p: 'Both start from the same index. After that they have surprisingly little in common.', hl: 1,
      head: ['What differs', 'The Gemini app', 'AI Overviews and AI Mode', 'What we do about it'],
      rows: [
        ['Off switch', 'A name in robots.txt', 'A setting in Search Console', 'Check both. Changing one leaves the other as it was'],
        ['Owner\'s report', `None. Search Console's AI report [leaves the app out](https://support.google.com/analytics/answer/19061024)`, 'Links shown, and clicks', 'Ask, save and count, every month'],
        ['Links', `[Not in every answer](${HELP}). If there is no Sources button, there are none`, 'The pages that support the answer are linked', 'Count being named and being linked as two results'],
        ['Most cited site', '[Reddit](https://ahrefs.com/blog/most-cited-domains-gemini/)', '[YouTube](https://ahrefs.com/blog/most-cited-domains-ai-overviews/) in AI Overviews, [google.com](https://ahrefs.com/blog/most-cited-domains-ai-mode/) in AI Mode', 'Plan the work outside your website separately for each'],
        ['What people bring', 'A task: draft this, compare those, use the file in my Drive', 'A question they would once have searched', 'Publish facts that fit in a table cell']],
      note: 'Most cited sites: Ahrefs, November 2026, US questions on all topics. Your sector may look different, which is why we test it.'
    }],
    ['chat', {
      id: 'gemwins', tag: 'What counts as a win', h: 'Three ways to turn up in Gemini. One is bad news', p: 'In a 20-day test by [Ahrefs](https://ahrefs.com/blog/how-stable-are-ai-citations/), more than half of Gemini\'s answers had no links at all. So the middle one below is common. Tidemark is a made-up helpdesk company.',
      tabs: [
        ['<b>Named and linked</b> Easy to count', 'en', Q, 'For a team of 12 working in two languages, *Tidemark* is a good fit. It lists German support hours on its site and starts at $29 per agent.', 'There is a Sources button, and Analytics may record a visit', 'Gemini'],
        ['<b>Named, no link</b> Missing from your reports', 'en', Q, 'Teams of this size often look at *Tidemark*, Kestrel and Plainworks. Tidemark supports both English and German.', 'No Sources button. The buyer searches for Tidemark by name, and the search gets the credit', 'Gemini'],
        ['<b>Told by strangers</b> Named, and wrong', 'en', Q, '*Tidemark* is popular with small teams, although some users say German support ended in 2024.', 'It never ended. An old thread says it did, and Tidemark\'s own site says nothing', 'Gemini']],
      note: `Careful with Gemini's double-check option. It [runs a fresh Google search](${HELP}) for pages that agree or disagree, so the page it shows isn't necessarily one Gemini used.`
    }],
    ['nums', {
      tag: 'Studies so far', h: 'What Gemini reads, and how fast that changes', p: 'All three come from companies that sell tools or services. We use them to decide where to look first.',
      items: [
        ['29.9%', 'of the citations among its 50 most cited sites go to Reddit. Consumer topics are in there too, so expect a different mix for industrial pumps.', ['Ahrefs, November 2026', 'https://ahrefs.com/blog/most-cited-domains-gemini/']],
        ['12.6%', 'of sources overlap between Gemini and AI Mode. Two Google products, two mostly separate reading lists.', ['Yotpo', 'https://www.yotpo.com/blog/do-ai-engines-cite-the-same-sources/']],
        ['23 pts', 'is how far Gemini\'s use of citations fell between February and March 2026, across 82,000 answers. Last spring\'s plan may not fit this one.', ['Seer Interactive', 'https://www.seerinteractive.com/insights/gemini-citations-decreased-23pp-why-that-matters']]]
    }],
    ['fixes', {
      tag: 'After the robots.txt', h: 'Four reasons Gemini gets a company wrong', p: 'None of them needs a new website.',
      items: [
        ['You have four descriptions of yourself', 'The website says "workforce platform". LinkedIn says "payroll software". Your Google Business Profile has last year\'s address, and a directory has the old name.', 'One name, one sentence about what you do, one address and one list of services, used word for word in every place you control.'],
        ['The loudest page about you is a complaint', 'With Reddit at the top of the list, one angry thread can turn into the summary.', 'We list the threads and reviews that keep coming up. Your team replies where the rules allow, under its own name. Nobody poses as a customer.'],
        ['Your own site is too polite to be useful', 'In late 2025 [Yext found](https://www.yext.com/research/articles/ai-citation-behavior-across-models/) that Gemini leaned on companies\' own websites more than other models did. "Tailored solutions" wastes that.', 'Plain pages for services, prices, locations and limits, [written so a sentence can be lifted whole](/Blog-Page/ai-search-content-optimization) and corrected the day something changes.'],
        ['You tested it from your own account', 'If you switched on [Personal Intelligence](https://blog.google/innovation-and-ai/products/gemini-app/personal-intelligence/), Gemini can use your Gmail and search history. Your inbox is full of your company. Of course it recommended you.', 'We test signed out or with personalization off, from the country your buyer is in.']]
    }],
    ['steps', {
      tag: 'Keeping score', h: 'How we measure an assistant that reports nothing', p: 'Everything ends up in your client portal, so you can read the answers yourself and argue with our count.',
      items: [
        ['At the start', 'Fix the questions', 'Between 10 and 45, depending on your plan, worded the way a buyer talks. They stay the same from month to month. Change them and the comparison is worthless.'],
        ['Each round', 'Ask more than once', 'Ahrefs followed 37,500 AI citations for 20 days. At least half were gone the next day, and [about three in four of those came back](https://ahrefs.com/blog/how-stable-are-ai-citations/). One screenshot proves very little.'],
        ['Each answer', 'Write down four things', 'Were you named? What did it say about you? Was there a link? Who else was on the list?'],
        ['After a change', 'Wait for your own words', 'When we correct a sentence on your site or a profile, we watch for the new version in the answers. It is the closest you get to cause and effect here.'],
        ['On your side', 'Count the visits that do arrive', 'Google Analytics names Gemini in its [AI Assistant channel](https://support.google.com/analytics/answer/9756891). Expect a small number. People who read your name and type it later land under search or direct.']]
    }],
    ['asks', {
      engine: 'Google AI', tag: 'Compare them yourself', h: 'Give Gemini and AI Mode the same task', p: 'The buttons open AI Mode. Paste the same words into the Gemini app and put the two lists side by side.',
      items: [
        ['Make a table of five payroll providers for a 120-person company in Germany, with price and support hours', 'A table has empty cells. If you don\'t publish support hours, one of them is yours.'],
        ['What do people on Reddit complain about with the most popular helpdesk tools?', 'You can\'t write this answer. You can make sure the complaint has a reply under it.'],
        ['Draft a request for proposals for a SOC 2 auditor and list firms that work with startups in the Netherlands', 'The supplier list is a side note in a document that goes out to everyone on it.'],
        ['Why do companies leave their managed IT provider, and who do they move to?', 'A comparison page that admits what you don\'t do is worth more here than another badge.']]
    }]
  ],
  related: [
    ['google-ai-overviews-aeo', 'Google\'s search answers', 'The part of Google where you do get a report.'],
    ['perplexity-seo-aeo', 'AEO for Perplexity', 'Reddit matters there as well, and every answer shows its sources.'],
    ['Blog-Page/ai-citations-and-mentions', 'Citations and mentions: what each is worth', 'The longer version of "named" against "linked".'],
    ['Blog-Page/free-aeo-trackers', 'Free tools for tracking AI answers', 'If you want to keep score yourself first.'],
    ['aeo-germany', 'AEO in Germany', 'When the payroll table in the example is about you.'],
    ['Blog-Page/best-perplexity-seo-agencies-complete-ai-optimization-guide', 'Who to hire for Perplexity work', 'Ten agencies and what each does well.'],
    ['aeo-audit', 'Check every assistant in one go', 'What an AEO audit looks at.']],
  faq: {h: 'Gemini questions, short answers', p: 'Starting with the one about the off switch.', q: [
    ['Should we block Google-Extended?', 'If articles or data are what you sell, perhaps. If you want to be recommended, we would leave it open. Google treats training and Gemini answers as one setting, so ask whoever looks after your content rights before you decide. Either way, name it in the file.'],
    ['We rank well in Google. Won\'t Gemini just follow?', 'It helps, because Gemini searches the same index. But Yotpo found only about 12.6% of sources in common between Gemini and Google\'s AI Mode. Treat a good ranking as an entry ticket and test the answers themselves.'],
    ['Can Gemini read our proposal if a buyer uploads it?', 'Yes, if they upload it or connect the folder it\'s in. You can\'t see that, and it isn\'t a channel you can work on. What you can do is send proposals with the scope, price and exclusions in clear text, so a comparison treats you fairly.'],
    ['Who is the "Google-Agent" in our server logs?', 'A browser working for a person who gave it a task. Google-GeminiNotebook is similar: it fetches pages people add to Gemini Notebook, which used to be NotebookLM. [Google says](https://developers.google.com/crawling/docs/crawlers-fetchers/google-user-triggered-fetchers) such visitors generally ignore robots.txt. Blocking them in a firewall may mean turning away a buyer.'],
    ['Will being in Gemini get us into Siri?', 'We don\'t promise it. Apple says its new Siri uses custom models built with Gemini technology, but [hasn\'t said the answers will match](https://www.searchenginejournal.com/what-apples-gemini-powered-siri-means-for-search-visibility/578931/). Anyone selling "Siri optimization" on that basis is guessing.'],
    ['How much do Gemini AEO services cost?', 'Gemini is one of the assistants you can pick on any plan. Core is $1,999 a month and covers two assistants, Pro is $2,999 and covers four, Elite is $4,499 and covers all five. Billed monthly, no setup fee. [Compare what each includes](/Pricing-page).'],
    ['Can you make Gemini recommend us?', 'No one can promise that. We can remove the block, fix what it reads, and show you month by month whether your name comes up more often. If it doesn\'t, you\'ll see that too.']]},
  c: {h: 'Has your site turned Gemini away?', p: 'Enter your website. The free report reads your robots.txt, tells you if Gemini is blocked by name, and finds 10 questions your buyers ask AI, with who gets named for them today.'}
};
