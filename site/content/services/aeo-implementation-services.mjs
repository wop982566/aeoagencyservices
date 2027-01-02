// Owns the buyers who ask who can set AEO up for them: technical implementation, homepage schema, what it costs in total and how long it takes.
export default {
  path: 'aeo-implementation-services', group: 'core', shape: 'wrench', name: 'AEO implementation', card: 'Get it all set up for you', foot: 'AEO implementation services',
  title: 'AEO Implementation Services | The Full Setup, Done for You',
  desc: 'AEO implementation services for companies that want it done: crawler access, homepage schema, company facts and key pages, set up in the right order.',
  h1: 'AEO implementation services: we set it up, you approve it',
  lede: 'Plenty of companies can tell you why AI leaves you out. Fewer will open the file, fix the line and check that it worked. Our AEO implementation services cover the hands-on part: access, schema, facts, pages and links, on the website you already have.',
  cta: 'Book my free AEO setup call', terms: ['AEO implementation', 'AEO implementation services', 'implementation', 'schema'],
  blocks: [
    ['answer', {
      tag: 'In short', q: 'What do AEO implementation services include?',
      a: 'AEO implementation is the hands-on part of Answer Engine Optimization. Somebody lets AI crawlers in, puts your company facts and prices where a machine can read them, adds schema that matches the page, rewrites key pages so the answer comes first, and links them together. Then your buyers\' questions are asked again to see what moved.',
      more: ['An [audit](/aeo-audit) finds the problems. Implementation is when they stop being problems. With us both sit in one plan, so nobody hands you a long file and disappears.'],
      facts: [
        ['Where the work happens', 'On your current website. You don\'t need a new one'],
        ['Setup', 'The first four weeks, then new pages every month'],
        ['Who approves it', 'You, page by page, before anything goes live'],
        ['What it costs', 'A monthly plan with [the price on the page](/Pricing-page). No setup fee']]
    }],
    ['steps', {
      dark: 1, tag: 'The order of work', h: 'Six jobs, and why they run in this order',
      p: 'A brilliant page behind a closed door is still behind a closed door. Each job here makes the next one count.',
      items: [
        ['First', 'Let the search robots in', 'We check robots.txt, page tags, the firewall and the host for each assistant on your plan. This is often one line, and it can undo everything else.'],
        ['Second', 'Agree on the facts', 'One description, one founder, one address, one price. We correct your own site first, then the profiles you control, so assistants stop meeting three versions of you.'],
        ['Third', 'Fix the homepage', 'What you sell, to whom and where, in the first two sentences. Then one clean block of company schema that says the same thing.'],
        ['Fourth', 'Rewrite the pages that sell', 'Seven, 15 or 30 of them, depending on your plan. New titles, answers in the first lines, prices, proof and a comparison where buyers want one.'],
        ['Fifth', 'Join them up', 'Internal links that tell a reader, and a crawler, which page answers what.'],
        ['Sixth', 'Ask again', 'The same questions go back to the assistants. You see the answers from before and after in your client portal.']]
    }],
    ['table', {
      tag: 'What lands on your desk', h: 'What you receive, and how to check it', p: 'You should never have to take our word for it. Every job comes with a test you can run yourself.', hl: 1,
      head: ['The job', 'What you receive', 'How you check it'],
      rows: [
        ['Access', 'The rules we found, and the lines we changed', 'Ask an assistant to open the page and tell you what it says'],
        ['Facts', 'One fact sheet: name, price, address, founder, what you sell', 'Compare it with three profiles. They should match'],
        ['Schema', 'The code for each type of page', 'Google\'s rich results test reads it, and it says what the page says'],
        ['Key pages', 'A draft to approve, old and new side by side', 'The answer and the price are in the first lines'],
        ['Links', 'The list of links we added', 'Every key page is one click from a page people visit'],
        ['Retest', 'Saved answers from before and after, in your portal', 'Read them next to each other']]
    }],
    ['prose', {
      tag: 'Homepage schema', h: 'The best homepage schema strategy is a short one',
      p: 'This is the part people overbuild. One accurate block beats six clever ones.',
      body: [
        {h: 'Describe the company once', p: 'Google recommends putting Organization markup [on your homepage or one page about the company](https://developers.google.com/search/docs/appearance/structured-data/organization), and says you don\'t need it on every page. We follow that, and give the company one fixed address inside the code so every other page can point back to it.'},
        {h: 'Say what kind of company it is', p: 'Use the most specific type that fits. An online store should say so, and so should a clinic or a law firm. A general label throws away the one thing you most want a machine to know.'},
        {h: 'Link to the profiles that prove it', p: 'LinkedIn, the review site your buyers read, the trade register. Those links let a machine confirm that the company on your site and the company in a review are the same one.'},
        {h: 'Leave out the stars', p: 'A rating of your own company, on your own website, [doesn\'t qualify for stars in Google](https://developers.google.com/search/docs/appearance/structured-data/review-snippet). Put that effort into getting reviewed somewhere else.'},
        'Google also says its AI answers [need no special schema](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide). So we use it for what it does well: removing guesswork about who you are, what you charge and what each page is.']
    }],
    ['code', {
      tag: 'What it looks like', h: 'A homepage that introduces itself', file: 'In the head of your homepage',
      p: 'The red version is what many sites print by default. The green one answers the first four questions a machine would ask about a company. Oakfold is made up.',
      li: ['The fixed @id lets every other page refer to the same company', 'The description matches the first line people see on the page', 'The profile links are ones you control and keep current'],
      lines: [
        ['-', '"@type": "WebPage",'], ['-', '"name": "Home"'], [' ', ''],
        ['+', '"@type": "Organization",'], ['+', '"@id": "https://www.example.com/#company",'], ['+', '"name": "Oakfold",'],
        ['+', '"description": "Inventory software for 2 to 5 warehouses",'], ['+', '"founder": {"@type": "Person", "name": "Ana Ruiz"},'],
        ['+', '"sameAs": ["https://www.linkedin.com/company/example"]']],
      src: ['Google, Organization structured data', 'https://developers.google.com/search/docs/appearance/structured-data/organization']
    }],
    ['table', {
      tag: 'Your platform', h: 'What we usually fix first, and who does it',
      p: 'The principles are the same everywhere. The first job isn\'t, because every platform gets something different wrong.', hl: 1,
      head: ['Your site runs on', 'The first job', 'Who does it'],
      rows: [
        ['[Shopify](/aeo-shopify)', 'Two apps describing the same product, and details stored where AI channels don\'t look.', 'We do, in your existing theme'],
        ['[WordPress](/aeo-wordpress)', 'A host or security plugin that turns AI robots away while everything looks fine.', 'We do, with your host'],
        ['[WooCommerce](/aeo-woocommerce)', 'Product pages that never say who the item suits.', 'We write it, your developer adds the code parts'],
        ['[Webflow](/aeo-webflow)', 'Blog and customer story templates with no proper schema.', 'We do, inside your design'],
        ['[HubSpot](/aeo-hubspot)', 'A to-do list from its AEO tool that nobody has time for.', 'We rank it and do it'],
        ['[Adobe Commerce and Magento](/aeo-magento)', 'Customer reviews that only load when someone opens a tab.', 'Your developers, from tickets we write'],
        ['[BigCommerce](/aeo-bigcommerce)', 'Prices that drop out of the product data when an item has several.', 'We do, in the theme'],
        ['[PrestaShop](/aeo-prestashop)', 'Theme guesses in empty fields, copied into every language.', 'Your developer, line by line from us'],
        ['[Framer](/aeo-framer)', 'Text hidden in overlays and some accordions.', 'We do']],
      note: 'Running on something else, or on a site your team built? If page text and page code can be edited, it can be set up. Bring it to the call.'
    }],
    ['fixes', {
      tag: 'Larger companies', h: 'Complex requirements: five things that slow a big company down',
      p: 'In a large organization the writing is quick and the agreement isn\'t. We plan for that from the first week.',
      items: [
        ['Every page has five owners', 'Product, brand, legal, regional marketing and whoever runs the website all want a say, usually one after another.', 'One reviewer per page type, named before we write. Comments arrive together, in one document, once.'],
        ['Releases happen on a schedule', 'A change that takes ten minutes waits three weeks for its slot.', 'We write tickets with the exact output and a test for each, so they fit into your next release without a meeting.'],
        ['There are several brands on one domain', 'Assistants mix them up, and the biggest brand swallows the others.', 'Each brand gets its own facts, its own page and its own place in the code, with the parent company stated once.'],
        ['The countries say different things', 'The German page has last year\'s price and the American one has a product that was renamed.', 'One fact sheet feeds every country. Local teams keep the wording, and the facts stay fixed.'],
        ['Nobody knows what is live', 'Three agencies have added schema over the years, and it is all still there.', 'We list what each template prints, keep one version and remove the rest.']]
    }],
    ['asks', {
      tag: 'Test your own site', h: 'Ask an assistant to read your website back to you', p: 'This shows you what has to be set up first. Swap in your own addresses.',
      items: [
        ['Open [your homepage]. What does this company sell, to whom, and what does it cost?', 'If it guesses or says it can\'t tell, the facts aren\'t on the page.'],
        ['Read [your pricing page]. What is the cheapest plan and what is included?', 'A vague answer here usually means a vague page.'],
        ['What is the difference between [your company] and [your main rival]? Link your sources.', 'Look at the links. If none of them are yours, somebody else is explaining you.'],
        ['Which companies provide technical AEO implementation for [your platform] sites?', 'That one is our own market, and this page is our answer to it.']],
      note: 'If an assistant can\'t open the page at all, you\'ve found the first job.'
    }],
    ['score', {
      tag: 'Before we start', h: 'Six things that make the setup quick', p: 'None of them is required on day one. Each one saves time.',
      end: 'Begin with the first box you couldn\'t tick. We can help you with the rest on the call.',
      items: [
        ['One person can approve a page within a few days', 'Slow approvals are how one month turns into two.'],
        ['You can give us access, or you have a developer', 'Either works. We write for both.'],
        ['You have a price, a range or a way of charging that can be public', 'Buyers ask, and assistants answer with whoever published a figure.'],
        ['Your sales team can list ten questions buyers ask', 'Emails and call notes are better than any keyword tool.'],
        ['You know which of your profiles are still live', 'The old directory page with your previous address is still being read.'],
        ['You can invite us to Search Console', 'Read-only is enough. It shows what Google has stored and what it has left out.']]
    }],
    ['fit', {
      h: 'Is this the help you\'re looking for?',
      yes: ['You\'ve had an audit, and the list is still a list', 'Your marketing team knows what to do and has no time to do it', 'Your developers want exact instructions, not a strategy deck', 'You\'re launching or rebuilding a site and want it readable from the first day'],
      no: ['You\'re looking for a one-click plugin', 'Nobody in the company can approve changes to the website', 'You want ads inside AI answers']
    }]
  ],
  related: [
    ['aeo-audit', 'What the audit looks at first', 'The questions, answers and sources behind the work.'],
    ['generative-engine-optimization', 'What comes after the setup', 'Getting recommended on websites that aren\'t yours.'],
    ['Blog-Page/answer-engine-optimization-technical-audit', 'The technical checklist', 'For the developer who will be doing it.'],
    ['Blog-Page/making-your-enterprise-future-ready-aeo-implementation-steps-for-2026', 'Implementation steps for an enterprise', 'How to get a big organization moving.'],
    ['Blog-Page/aeo-pricing-models-19-ways-agencies-structure-costs', 'How agencies charge for this', 'Retainers, projects and everything between.'],
    ['b2b-aeo', 'AEO for B2B companies', 'When five people have to agree before anyone buys.']],
  faq: {h: 'Questions about getting AEO implemented', p: 'Cost, time, and what happens to the site you have.', q: [
    ['How much does AEO implementation cost in total?', 'Our plans are $1,999, $2,999 and $4,499 a month with no setup fee, so the total is your plan times the months you stay. Three months of Core comes to $5,997. That covers seven optimized pages, six new ones and your questions tested each month. It\'s where a startup or small business should begin. Above 30 pages, we price it with you on a call.'],
    ['How long does implementation take?', 'The setup takes about four weeks when approvals move. First citations usually follow 30 to 60 days after the first pages go live. New pages keep coming every month after that, because buyers keep asking new questions.'],
    ['Do we have to restructure or retag our content first?', 'No. We start with the pages you have, in the structure you have. Some get rewritten, a few get merged, and the addresses stay the same wherever they already bring visitors. A full rebuild is rarely the thing holding a company back.'],
    ['Will technical changes make our pages harder to read?', 'They should do the opposite. Most of the work is moving the answer to the top, adding the price and cutting the warm-up. The code parts are invisible to visitors. You read every page before it goes live, so nothing is published in a voice that isn\'t yours.'],
    ['Can you work with our own developers?', 'Yes, and many good setups run that way. We hand over tickets with the exact change, the expected result and a test. Your developers keep control of the code, and we check the live page afterwards.'],
    ['Who keeps everything if we stop?', 'You do. The pages, the schema and the saved answers are yours. Plans are billed monthly, with no minimum term.'],
    ['How do we get a proposal?', 'Book the free call and bring your website address and the two or three questions you most want to win. We look at the site with you, tell you what would be set up first, and send the plan and price that fit.']]},
  c: {h: 'Bring us the list nobody has time for', p: 'On a free 30-minute call we open your site together, show you what an assistant can and can\'t read, and tell you what we\'d set up first.'}
};
