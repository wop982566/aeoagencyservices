// Facts checked 1 January 2027. Each one shows its source on the page.
export default {
  path: 'aeo-hubspot', group: 'platforms', shape: 'hub', name: 'HubSpot', card: 'The work behind your AEO tool',
  title: 'HubSpot AEO Agency | We Do What Your AEO Tool Recommends',
  desc: 'HubSpot tells you which AI answers leave you out. Somebody still has to write, fix and pitch. We work through that list and follow the leads to closed deals.',
  h1: 'HubSpot AEO agency for teams with a tool and nobody to work the list',
  lede: 'HubSpot will now show you which AI answers leave you out and what to publish about it. Then the list sits there, because the person who would do it also runs email, events and the website. We take the list, rank it by deal value and get it done.',
  cta: 'Book my free HubSpot visibility call', terms: ['HubSpot AEO', 'AEO agency', 'AEO tool'], foot: 'AEO for HubSpot',
  blocks: [
    ['answer', {
      q: 'What does a HubSpot AEO agency do?',
      a: 'A HubSpot AEO agency does the work HubSpot\'s AEO tool points to. The tool puts your buyers\' questions to ChatGPT, Gemini and Perplexity and lists what to improve. An agency writes the missing pages, fixes the templates, gets you into the articles those assistants quote, and follows the leads to closed deals in your CRM.',
      more: ['Keep the tool. It is cheap and it shows where you are missing. It can\'t interview your head of delivery, talk an editor round or decide which twenty blog posts to merge. Still choosing software? Start with [our comparison of AEO trackers](/Blog-Page/best-aeo-trackers).'],
      facts: [
        ['HubSpot AEO by itself', '[$50 a month, or $45 paid yearly](https://www.hubspot.com/products/marketing/aeo-guide)'],
        ['Also included in', 'Marketing Hub Professional and Enterprise'],
        ['What it asks', 'ChatGPT, Gemini and Perplexity, [every day](https://knowledge.hubspot.com/seo/set-up-and-analyze-ai-visibility)'],
        ['What it leaves to you', 'Facts, approvals, template fixes and outreach']]
    }],
    ['table', {
      tag: 'Who does what', h: 'Three helpers, and the jobs each one finishes',
      p: 'If you already pay a HubSpot partner, this is the quickest way to see what is left over.', hl: 3,
      head: ['The job', 'HubSpot\'s AEO tool', 'A typical partner agency', 'Us'],
      rows: [
        ['Find the questions that leave you out', 'Yes, and it keeps score over time', 'Goes through the report with you', 'We start from your tool\'s data and add questions your sales team hears'],
        ['Write the missing page', 'Suggests it. HubSpot\'s writing tools can draft it', 'Often, while the retainer has content hours', 'Two to six new pages a month, depending on the plan. You approve each one'],
        ['Fix schema in the theme', 'No', 'Yes, when a developer is free', 'Once, in the template, so the newest page is right as well as the first'],
        ['Get named in articles assistants quote', 'Shows which sites get cited', 'Seldom in the contract', 'On Pro and Elite we write to editors who list your competitors and leave you out'],
        ['Workflows, lead scoring, handover to sales', 'No', 'Yes. This is what they are for', 'No, and we leave them alone'],
        ['Show which deals began in an AI answer', 'Shows visibility. The deals live elsewhere in HubSpot', 'Can build the report', 'We agree the form question and the report with whoever runs your portal']],
      note: 'The partner column is our view of a common contract. Yours may cover more, so read it before you pay two people for one job.'
    }],
    ['steps', {
      tag: 'A worked example', h: 'One line from the tool, start to finish',
      p: 'Plainworks is made up: an ERP consultancy with 60 people and a HubSpot site. The tool says it never comes up for "Which ERP consultants work with mid-size food manufacturers?"',
      items: [
        ['Day 1', 'Read the saved answers', 'Two rivals keep appearing. Each has a page about food manufacturing with project sizes on it, and one trade magazine\'s list is quoted almost every time.'],
        ['Week 1', 'Look for what Plainworks already knows', 'Plenty: recalls, allergen batches, eleven food projects. All of it sits in a PDF behind a form. Crawlers don\'t fill in forms.'],
        ['Week 2', 'Publish the answer, gate the template', 'A new page says who the service is for, what a project costs, how long it runs and when a smaller firm would do. The planning spreadsheet stays behind the form, because that is worth an email address.'],
        ['Week 3', 'Connect it', 'The industry page and the knowledge base link to it. Two thin posts on the same subject become one.'],
        ['Week 4', 'Write to the magazine', 'The editor gets a short note and three facts worth printing. If the answer is no, we ask the next one.'],
        ['Next month', 'Ask again', 'If Plainworks is in, we move down the list. If it isn\'t, the new answers show who is there instead and what their page has.']]
    }],
    ['flip', {
      tag: 'Years of inbound', h: 'Your blog explains the topic. Buyers want the decision', bad: 'Answered without you', good: 'Needs your page',
      p: 'Many HubSpot blogs are full of posts titled "What is...". An assistant can handle those alone. Tap a card to see the version that gives it a reason to name somebody.',
      rows: [
        ['What is inventory management? The complete guide', 'Inventory software for a parts distributor with 15 people: what it costs, how long the move takes, and when a spreadsheet is still fine', 'An assistant can define this without quoting anyone'],
        ['Download our pricing guide', 'Projects start at $18,000. Most land between $25,000 and $60,000. Moving old data is what pushes the price up', 'The price is behind a form, so somebody else\'s gets quoted'],
        ['10 tips for choosing a consultant', 'We take ERP projects from 40 to 400 users. Below 40 you would be overpaying us', 'Nothing here says what you do or who it suits'],
        ['Why our customers love Tidemark', 'Pick Kestrel if your engineers work from phones. Pick Tidemark if finance has to approve every order', 'The buyer asked which one suits them. This doesn\'t say']],
      note: 'Companies and prices here are invented. Yours come from you.'
    }],
    ['score', {
      tag: 'Check your portal', h: 'Seven things to look at before you hire anyone',
      p: 'You don\'t need a developer for any of these, and you can do them all in one sitting.', end: 'Start with the first one you left empty.',
      items: [
        ['One person owns the AEO recommendations', 'If nobody\'s name is on the list, next quarter\'s list will look the same.'],
        ['A live blog post has one block of article schema', 'Open a post, view the source and search for BlogPosting. We couldn\'t find an official page that says what HubSpot adds by itself, so look before anybody pastes in a second copy.'],
        ['Company and service pages have schema too', 'HubSpot\'s [public starter theme](https://github.com/HubSpot/cms-theme-boilerplate/blob/main/src/templates/layouts/base.html) has none in its base template. If your theme grew out of it, yours may be empty as well.'],
        ['AI crawlers are allowed in', 'Add /robots.txt to your address and read it. HubSpot keeps [one for each domain](https://knowledge.hubspot.com/seo/prevent-content-from-appearing-in-search-results), so check the blog and the knowledge base separately.'],
        ['Your best answer is on a page', 'Price ranges, timelines and limits belong in the open. Keep the form for templates and calculators.'],
        ['Blog, landing pages and knowledge base link to each other', 'They often live on separate subdomains, each with its own menu and no way across.'],
        ['Your demo form asks where people heard of you', 'One open text field. The next section shows what it is for.']]
    }],
    ['prose', {
      tag: 'Proof', h: 'Follow a ChatGPT lead to the signed deal', p: 'This is where HubSpot has an edge: the visit, the contact and the deal sit in one place.',
      body: [
        {h: 'What HubSpot catches', p: 'Visits that arrive from an AI assistant get their own traffic source, called [AI Referrals](https://knowledge.hubspot.com/reports/understand-hubspots-traffic-sources-in-the-traffic-analytics-tool). Filter your deals by it and you have the first half of the picture.'},
        {h: 'What it misses', p: 'A buyer reads your name in ChatGPT on Tuesday and types your address on Thursday. HubSpot files that as direct traffic. Another one looks you up on Google first and counts as organic search. Neither will ever be labeled AI.'},
        {h: 'How we close the gap', p: 'Three small things, set up with whoever runs your portal:'},
        {ul: ['An open question on the form: "Where did you hear about us?"', 'A contact property that sales can correct after the first call', 'A monthly table showing each question, whether you were named, and the deals that mention an assistant']},
        'None of them is complete alone. Side by side they are good enough to decide whether to keep paying us. Our article on [what AEO returns](/Blog-Page/roi-of-aeo-services-ways-answer-engine-optimization-drives-results) goes further into the sums.']
    }],
    ['field', {
      tag: 'Small print', h: 'Four details people get wrong about HubSpot and AI search', p: 'Checked on 1 January 2027.',
      items: [
        {t: 'There is no built-in llms.txt, and that is fine', p: 'Customers have asked for one. HubSpot\'s own blog puts the file on its list of things to skip, and [Google says it doesn\'t use it](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide). If someone on your side insists, an app from HubSpot\'s marketplace will make one.', src: ['HubSpot', 'https://blog.hubspot.com/marketing/optimize-website-ai-search']},
        {t: 'The sample schema is labeled as news', p: 'HubSpot\'s developer guide uses NewsArticle in its example. That is the wrong type for a company blog, so check what your developer copied.', src: ['HubSpot developers', 'https://developers.hubspot.com/blog/how-to-use-structured-data-schema-markup-in-hubspot-to-improve-seo']},
        {t: 'Extra assistants use up your allowance faster', p: 'Going beyond the three default engines is a beta option that spends twice the answers. HubSpot\'s pages also disagree on how many prompts each tier includes, so trust your own account over any article, this one too.', src: ['HubSpot help center', 'https://knowledge.hubspot.com/seo/set-up-and-analyze-ai-visibility']},
        {t: 'Software and service are priced worlds apart', p: 'HubSpot\'s explainer lists its own tool at $50 a month and full-service agency programs in the thousands. If somebody quotes you a service at software prices, ask who writes the pages.', src: ['HubSpot blog', 'https://blog.hubspot.com/marketing/how-much-does-aeo-cost']}]
    }],
    ['asks', {
      engine: 'Perplexity', tag: 'Try it', h: 'Questions a general services page can\'t answer', p: 'Typical of what B2B buyers type. See how specific they are, then look at your own menu.',
      items: [
        ['Which ERP consultants are recommended for mid-size food manufacturers in the Netherlands?', 'Industry, size and country in one line. "Our services" covers none of the three.'],
        ['Which managed IT providers publish their prices and take on companies with 50 to 100 people?', 'Everybody whose pricing page is a form drops out here.'],
        ['Compare three field service software vendors for a heating company with 30 engineers, including contract length', 'Is yours on your site? A vendor that publishes it gives the assistant something to quote.'],
        ['Is HubSpot AEO enough for a 60-person B2B company, or do we need an agency as well?', 'You may have asked this one yourself. Notice whose pages the answer leans on.']]
    }],
    ['band', {
      tag: 'How we fit in', h: 'Keep HubSpot, keep your partner, hand us the list',
      p: ['We don\'t touch workflows or the pipeline. We need access to your content tools, or a colleague who pastes in our drafts. We need one person who can approve a page within a week, and half an hour with somebody who talks to customers every day.',
        'You approve each page before it is published and you own it afterwards. The first citations tend to appear between day 30 and day 60. Nobody can guarantee one, so be careful with anyone who does.']
    }],
    ['fit', {
      h: 'Should you hand this over?',
      yes: ['You have the AEO tool and its recommendations are piling up', 'One new client covers several months of our fee', 'You know prices, timelines and limits that aren\'t written down in public yet', 'Marketing and sales both work in HubSpot, so a lead can be followed to the end'],
      no: ['You need workflows built or a CRM cleaned up. Hire a HubSpot partner', 'Somebody on your team already has the hours and likes writing', 'Every fact about price or delivery has to stay private']
    }]
  ],
  related: [
    ['Blog-Page/aeo-tools', 'AEO tools compared', 'What each kind of tool does, and where it stops.'],
    ['b2b-aeo', 'AEO for B2B companies', 'Long sales cycles, several people deciding, and experts who get quoted.'],
    ['aeo-webflow', 'AEO for Webflow sites', 'For teams with HubSpot as the CRM and Webflow as the website.'],
    ['perplexity-seo-aeo', 'How Perplexity picks its sources', 'One of the three assistants your tool already checks.'],
    ['Blog-Page/how-to-choose-an-aeo-agency-critical-questions-for-b2b', 'Questions to ask an AEO agency', 'Use them on us as well.']],
  faq: {h: 'What HubSpot customers ask first', p: 'Short answers. Longer ones on the call.', q: [
    ['Is HubSpot\'s AEO tool enough without an agency?', 'Yes, if somebody has the hours. The tool finds the gaps and suggests fixes. Writing with real prices in it, repairing templates and persuading other sites to mention you add up to a part-time job. If you have a person for it, keep the money.'],
    ['Are you a HubSpot partner?', 'No, and this work doesn\'t need one. Partners set up the portal, the automation and the CRM. We write pages, fix templates and get you mentioned on other sites. If you have a partner, we work beside them.'],
    ['How do we add schema to a HubSpot blog without doubling it?', 'Look at the source of a live post first. Markup that every post shares belongs in the blog template. Anything for a single page goes in that page\'s settings, under "Additional code snippets", in the head HTML box. [HubSpot shows both](https://blog.hubspot.com/marketing/schema-markup-aeo). It helps machines read your facts and won\'t rescue a thin page.'],
    ['Would we do better in AI answers on WordPress?', 'We wouldn\'t move for that reason. What holds HubSpot sites back is usually old explainer posts, gated answers and missing prices, and all three would move with you. If you are changing anyway, read [what to watch on WordPress](/aeo-wordpress) first.'],
    ['What do you cost next to a $50 tool?', 'Core is $1,999 a month, Pro $2,999 and Elite $4,499, billed monthly with no setup fee. The $50 buys the list and these buy the work on it. [Here is what each plan covers](/Pricing-page).'],
    ['Can we keep the prompts we already track?', 'Please do, the history is worth having. We keep yours, test our own set beside them every month and save each full answer, because a score tells you less than reading who was named and why. You see all of it in your client portal.']]},
  c: {h: 'Bring the list your tool gave you', p: 'Send a screenshot of your top five recommendations. On the call we\'ll tell you which two to do first, which to ignore, and why.'}
};
