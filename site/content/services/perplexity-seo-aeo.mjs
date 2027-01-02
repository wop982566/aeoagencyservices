// Facts checked 1 January 2027. Don't print a total user count: the published ones disagree. Left out on purpose: Focus mode and the source picker, because Perplexity's own help page is unclear.
export default {
  path: 'perplexity-seo-aeo', group: 'assistants', shape: 'star', name: 'Perplexity', card: 'Be the source people check', foot: 'Perplexity AEO', seo: 2,
  title: 'Perplexity SEO Agency | Expert AEO Services for B2B',
  desc: 'Perplexity AEO agency for B2B brands. See which companies Perplexity cites in your market, then let our AEO specialists get you cited. Free call.',
  h1: 'Best Perplexity AEO Services',
  lede: 'We\'re a Perplexity AEO agency for B2B companies. Perplexity puts numbered sources beside every answer, so anybody can check where a claim came from. That suits companies with real evidence. Our Perplexity AEO services find the questions you should be a source for, then build the pages that deserve the number.',
  cta: 'Book my free Perplexity check', terms: ['Perplexity', 'Perplexity AEO', 'AEO services'],
  blocks: [
    ['answer', {
      tag: 'In short', q: 'How do you get cited by Perplexity?',
      a: 'Have one page that answers the question better than anything else you own. Give the answer its own section, put the evidence straight after it, and let PerplexityBot in to read it. Then get mentioned in places it already cites: review sites, forums, comparison articles. You can\'t buy your way in, because there are no ads to buy.',
      more: ['It\'s smaller than ChatGPT, and the people who use it are researching. For most companies it belongs inside a wider [Answer Engine Optimization plan](/), next to ChatGPT and Google. For a few it should come first, and further down you can see which group you\'re in.'],
      facts: [
        ['Used at work by', '22% of US B2B professionals who use AI. ChatGPT gets 76% ([Semrush survey](https://www.semrush.com/blog/how-ai-shapes-b2b-buying/))'],
        ['Sources shown', '[On every answer, on every plan](https://www.perplexity.ai/hub/pricing)'],
        ['Ads', '[None](https://www.emarketer.com/content/perplexity-retreat-ads-marks-split-on-ai-monetization-models)'],
        ['First citations', 'Usually 30 to 60 days in']]
    }],
    ['field', {
      tag: 'How it picks', h: 'Two in three pages it has on file aren\'t in the live index',
      p: 'Perplexity has published a fair amount about how it chooses. Some of it should change what you do on Monday.',
      items: [
        {t: 'It keeps the best copy and drops the rest', p: 'The company says its live index holds 100 billion documents, chosen from an archive of 300 billion once duplicates are out and the rest are scored. If you have five posts answering one question, we merge them into a single strong page.', src: ['Perplexity', 'https://www.perplexity.ai/hub/blog/improving-perplexity-search-api']},
        {t: 'It scores pieces of a page', p: 'Sections are weighed against the question, as well as the page as a whole. A good answer sitting under a heading that says "Overview" gives it very little to match.', src: ['Perplexity, on its Search API', 'https://www.perplexity.ai/hub/blog/introducing-the-perplexity-search-api']},
        {t: 'A new page can be in within minutes', p: 'Freshly crawled pages are said to enter the index in minutes now, where it used to take days. Handy if you changed a price this morning. It also leaves you no excuse for last year\'s price.', src: ['Perplexity', 'https://www.perplexity.ai/hub/blog/improving-perplexity-search-api']},
        {t: 'It sends two robots, and one ignores the sign on the door', p: 'PerplexityBot builds the index and obeys robots.txt. Perplexity-User opens a page when a person asks about it, and generally ignores that file. If your firewall stops either, let them through by name and by the published IP list.', src: ['Perplexity crawler docs', 'https://docs.perplexity.ai/docs/resources/perplexity-crawlers']},
        {t: 'Blocking it doesn\'t make you disappear', p: 'Shut PerplexityBot out and your domain, a headline and a short factual summary may still be listed. You lose the part where you explain yourself.', src: ['Perplexity help center', 'https://www.perplexity.ai/help-center/en/articles/10354969-how-does-perplexity-follow-robots-txt']},
        {t: 'It may remember who is asking', p: 'Saved memories and past searches can shape an answer, and it shows which memory it used. So the founder\'s own account is the worst place to test from.', src: ['Perplexity help center', 'https://www.perplexity.ai/help-center/en/articles/10968016-memory']}]
    }],
    ['table', {
      tag: 'What you get', h: 'What our Perplexity AEO services include', p: 'Five jobs, done every month. Each one ends with something you can open and check.', hl: 2,
      head: ['Service', 'What we do', 'What you see'],
      rows: [
        ['Perplexity visibility check', 'We put your buyers\' questions to Perplexity and log every numbered source.', 'Who is cited in your market today, and for which question'],
        ['Perplexity optimization of key pages', 'Each question gets its own section, with the answer first and the evidence under it.', 'Pages to approve: 7, 15 or 30, depending on your plan'],
        ['New evidence pages', 'We publish the prices, methods, tests and comparisons nobody else has.', 'Two to six new pages a month'],
        ['Outreach to the sources it cites', 'We contact the review sites, lists and articles behind the answers. Included in Pro and Elite.', 'Which of them now mention you'],
        ['Monthly retest', 'The same questions, asked again in a clean session.', 'How often Perplexity cites you, next to last month']]
    }],
    ['code', {
      tag: 'One passage, rewritten', h: 'Write each section as if it will be read alone',
      p: 'It probably will be. Here is the kind of edit our writers make, on a made-up warehouse software company. The old version is pleasant and can\'t be used as a source. The new one can.',
      li: ['The heading is the question somebody types', 'The number comes with a sample and a date', 'The method is one click away, for the reader who doubts it'],
      file: 'oakfold.example, a page about picking errors',
      lines: [
        ['-', '<h2>Our approach to accuracy</h2>'],
        ['-', '<p>Accuracy is at the heart of what we do,'],
        ['-', '  and our customers see huge improvements.</p>'],
        [' ', ''],
        ['+', '<h2>How much do picking errors fall with Oakfold?</h2>'],
        ['+', '<p>By 31% on average, across 42 warehouses'],
        ['+', '  measured over six months.'],
        ['+', '  <a href="/method">How we measured it</a></p>'],
        ['+', '<p>Sites that already used barcode scanners'],
        ['+', '  saw less: about 12%.</p>']]
    }],
    ['nums', {
      tag: 'Whose pages it trusts', h: 'Your rivals for a citation are Reddit, YouTube and Wikipedia',
      p: 'Ahrefs looked at [the 50 sites cited most](https://ahrefs.com/blog/most-cited-domains-perplexity/) for US questions. These three led, across all topics. Business questions will look different, so we pull the list for yours.',
      items: [
        ['24.6%', '**Reddit.** We find the threads that get quoted in your market (on Pro and Elite). Someone from your company can then answer, under their own name and with their job stated. We don\'t plant posts.'],
        ['14.2%', '**YouTube.** A plain product demo with a title that says what it shows is worth more here than the brand film. You may already have one sitting in a sales folder.'],
        ['7.2%', '**Wikipedia.** Most companies don\'t qualify for an entry and shouldn\'t try. Read the entry on your category instead, since answers about your market may start from it.']]
    }],
    ['prose', {
      tag: 'Is it worth it?', h: 'A small audience that reads the footnotes',
      p: 'Judge this one by who is asking. Counting sessions will only disappoint you.',
      body: [
        {h: 'Put it near the top of the plan if', p: 'Your buyers have to defend a choice in writing.'},
        {ul: ['You sell to analysts, consultants, procurement teams or investors, and they ask where a number came from', 'You have evidence nobody else has: test results, survey data, price history, named customers', 'The deal is large enough that one well-informed reader pays for the work']},
        {h: 'Leave it for later if', p: 'You need volume, or your main claims are ones you can\'t back up in public yet. Start with [getting named in ChatGPT](/chatgpt-seo-aeo), which more of your buyers will have open.'},
        {h: 'If your customers are large companies', p: 'Staff on an Enterprise account can [connect Google Drive, SharePoint, OneDrive, Dropbox or Box](https://www.perplexity.ai/help-center/en/articles/10672063-introduction-to-file-connectors-for-enterprise-organizations), so their own files can feed an answer too. The proposal you emailed in March could end up beside your public pricing page. Make sure the two agree.'}]
    }],
    ['asks', {
      engine: 'Perplexity', tag: 'See for yourself', h: 'Questions from people who want a source', p: 'We wrote these to show the type. Open one, ignore the answer, and read the list of sources.',
      items: [
        ['Market size for warehouse robotics in the Netherlands, most recent figure, and who published it', 'They need something to put in a footnote. A dated page with a method can be it.'],
        ['What changed in EU packaging rules, and which compliance tools cover it?', 'A news question with a buying question attached. One good explainer can win both.'],
        ['Independent reviews of contract analytics software, not from the vendors\' own sites', 'Your website has been ruled out before you start. What else is there about you?'],
        ['Options for outsourcing tier 1 support in English and German, with costs and risks', 'Pages that print a price range get used. "Contact us for a quote" can\'t be.'],
        ['Which AEO agencies publish their prices and work with B2B companies under 200 people?', 'Our own market. We publish our prices and work with B2B companies, so this is a question we can answer with one page. See which page it cites for each agency.'],
        ['What evidence is there that answer engine optimization works for B2B companies?', 'A fair question for any agency. Bring what it finds to the call and we\'ll go through it with you.']]
    }],
    ['table', {
      tag: 'What we report', h: 'Five things we write down for every question', p: 'All of it can be checked by opening the saved answer in your client portal.', hl: 2,
      head: ['We record', 'What it tells you', 'What we do with it'],
      rows: [
        ['Cited, or not', 'Whether you exist for that question at all.', 'If it\'s close to a purchase and the answer is no, it moves to the top of next month\'s work.'],
        ['Which of your pages', 'It isn\'t always the page you\'d choose. Sometimes it\'s an old post nobody has opened in two years.', 'Improve the page that is already winning before we write another.'],
        ['Your place in the source list', 'Who was listed above you, and for which sentence.', 'Put your section next to theirs and find what it has that yours lacks.'],
        ['Everyone else cited', 'The sites that own your subject here.', 'Ask the relevant ones to include you, with proof. That outreach is part of Pro and Elite.'],
        ['What it said about you', 'A citation can sit right beside a wrong price.', 'Trace the error to the page it came from and get that page corrected.']],
      note: 'Visits, leads and sales come from your own analytics. Google\'s list of sites for its [AI Assistant channel](https://support.google.com/analytics/answer/9756891) doesn\'t show Perplexity, so we look for those visits by name instead of trusting the channel total.'
    }],
    ['steps', {
      dark: 1, tag: 'How we start', h: 'We read the footnotes before we write a word', p: 'The first three months, if this is where your buyers are. When Perplexity changes how it picks, we go back to the lists and tell you what moved in that week\'s report.',
      items: [
        ['Week 1', 'Collect the sources', 'We ask your buyers\' questions and log every numbered source. At the end of it you know which sites own your subject and where you\'re missing.'],
        ['Weeks 2 to 4', 'Merge and unblock', 'Overlapping posts become one page. Both robots get tested against your firewall. Numbers that are out of date come down.'],
        ['Month 2', 'Publish the evidence', 'Prices, methods, test results and comparisons, each with a date and an origin. Your expert supplies the facts and you approve every page.'],
        ['Month 3', 'Get cited by others', 'Reviews, a demo video, the comparison pages it already uses. Then we ask everything again and compare the lists.']]
    }],
    ['fit', {
      tag: 'Before you book', h: 'Would we take you on for this?',
      yes: ['You can show where your numbers came from, or are willing to find out', 'Someone on your side knows the subject well and will answer our questions', 'You\'ll let us delete or merge old posts'],
      no: ['You want a promise of citations. Nobody can honestly give one', 'Every figure on your site has to stay vague for legal reasons', 'This would be your only marketing channel']
    }]
  ],
  related: [
    ['Blog-Page/best-perplexity-seo-agencies-complete-ai-optimization-guide', 'Ten Perplexity agencies compared', 'What each one does well, and what to ask before you sign.'],
    ['claude-aeo', 'AEO for Claude', 'Another assistant whose users read carefully.'],
    ['b2b-aeo', 'How B2B companies get onto the shortlist', 'For sales that involve a committee.'],
    ['financial-services-aeo', 'AI answers in financial services', 'Where every claim needs a source anyway.'],
    ['Blog-Page/ai-search-content-optimization', 'How to write passages that get quoted', 'The long version of the edit shown above.'],
    ['generative-engine-optimization', 'Generative engine optimization', 'The wider work Perplexity is part of.']],
  faq: {h: 'Perplexity questions, answered straight', p: 'If yours isn\'t here, ask us.', q: [
    ['How quickly can a brand new page be cited?', 'The company says a page can enter its index minutes after being crawled. Being picked is slower, because the page then has to beat everything else on that question. New evidence tends to have less competition than a new opinion.'],
    ['We\'d like to keep AI robots out. Can we block it?', 'Partly. robots.txt works on PerplexityBot. Perplexity-User needs a firewall rule, since it generally ignores robots.txt. Before you add one, picture a buyer pasting in your address and asking what you do. With the rule in place, they get somebody else\'s description of you.'],
    ['How do you measure visibility in Perplexity AI?', 'We ask a fixed set of buyer questions every month, in a clean session, and log every numbered source. You see how often your pages are cited, how often your name appears without a link, and who takes the place when you don\'t. Every answer is saved, so you can check the count yourself.'],
    ['Is Perplexity SEO the same as Perplexity AEO?', 'Buyers use both names for Perplexity optimization services. SEO is the older label, and AEO is the accurate one. Perplexity has no rankings to climb. There is one answer with a few numbered sources, and the goal is to be one of them.'],
    ['Our tracker already shows we\'re not cited. Now what?', 'Now somebody has to read the pages that are, work out what yours lacks, and write it. That is the part we do. If you don\'t have a tracker, [some of the free ones](/Blog-Page/free-aeo-trackers) are good enough to begin with.'],
    ['Will the work carry over to ChatGPT and Google?', 'Some of it. Clear sections and sourced claims help everywhere. The sites each assistant likes to cite are different, so a mention that earns you a place here may do nothing elsewhere. That is why we check each one on its own.'],
    ['How much do Perplexity AEO services cost?', 'They come with every plan: $1,999, $2,999 or $4,499 a month, billed monthly with no setup fee. On Core you can make Perplexity one of your two assistants. [Here is what each plan includes](/Pricing-page).']]},
  c: {h: 'Let\'s read the sources together', p: 'Bring one question your best customer would ask. On a free call we put it to Perplexity and go through the numbered list: who is there, which page got them in, and what yours would need.'}
};
