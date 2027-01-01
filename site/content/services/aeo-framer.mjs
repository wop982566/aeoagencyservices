// Facts checked 1 January 2027. Each one shows its source on the page. The 53-page site is our own measurement, December 2026.
export default {
  path: 'aeo-framer', group: 'platforms', shape: 'frame', name: 'Framer', card: 'Hidden text, missing pages',
  title: 'Framer AEO Agency | Fix Hidden Text, Add the Missing Pages',
  desc: 'Framer overlays and some FAQ accordions never reach the HTML, so AI can\'t quote them. We fix that, then build the pages and mentions a young company lacks.',
  h1: 'Framer AEO agency for startups with a good site and eight pages',
  lede: 'Framer sends most of your site to AI crawlers as plain text they can read. The trouble is what it leaves out: anything inside an overlay, the answers in some accordions, and the pages nobody has built yet. We fix the first two early and spend most of our time on the third.',
  cta: 'Book my free Framer visibility call', terms: ['Framer', 'AEO agency', 'Framer AEO'], foot: 'AEO for Framer', end: 'report',
  blocks: [
    ['answer', {
      q: 'What does AEO for a Framer website involve?',
      a: 'AEO (Answer Engine Optimization) for a Framer website means putting every answer in the page before anyone clicks, then adding the pages buyers ask AI about. The platform itself is fine. A Framer AEO agency should need days for the hidden text and months for the rest: customer pages, comparisons and mentions on other sites.',
      more: ['So no, you don\'t have to rebuild on something else first. You do have to find out what your pages look like to a reader that never clicks.'],
      facts: [
        ['Normal page text', 'Readable. Framer [builds each page on its servers](https://www.framer.com/help/articles/make-site-readable-by-ai-agents/) before sending it'],
        ['Overlays and pop-ups', 'Never in the first HTML. Framer says [there is no way around it](https://www.framer.com/help/articles/fixing-uncrawlable-overlay-content/)'],
        ['FAQ accordions', 'Depends on how the closed state was built'],
        ['AI crawlers', '[Let in by default](https://www.framer.com/help/articles/make-site-readable-by-ai-agents/), unless you changed robots.txt']]
    }],
    ['code', {
      tag: 'What we measured', h: 'On a 53-page site, the FAQ answers weren\'t in the HTML',
      p: 'On a Framer site we measured in December 2026, every FAQ answer was missing from the page\'s HTML until a visitor clicked its question. People saw a helpful FAQ. A crawler doesn\'t click, so it got no answers at all. Framer has a help article about this, and the repair is a small one.',
      li: ['In the closed variant, keep the answer layer and set its height and opacity to 0', 'In the open variant, let the height fit the content and set opacity to 1', 'Publish, view the source and search for a sentence from a closed answer'],
      src: ['Framer help: accordion content not getting indexed', 'https://www.framer.com/help/articles/why-isn-t-my-website-s-accordion-content-getting-indexed/'],
      file: 'Page source, simplified',
      lines: [
        [' ', '<h3>Can I export my notes?</h3>'],
        ['-', '<!-- closed: no answer here until someone clicks -->'],
        ['+', '<div style="height:0;opacity:0;overflow:hidden">'],
        ['+', '  <p>Yes. Every plan exports to Word and PDF,'],
        ['+', '  one file per session.</p>'],
        ['+', '</div>']]
    }],
    ['score', {
      tag: 'Test your own site', h: 'Six checks you can finish in ten minutes',
      p: 'All you need is a browser. Tick what is true today.', end: 'The empty boxes are your to-do list, top one first.',
      items: [
        ['A closed FAQ answer shows up in my page source', 'Load the page, click nothing, view the source and search for one sentence. No match means it isn\'t there for crawlers either.'],
        ['My homepage reads well as plain text', 'Add ?md to the address. You\'ll see [the text version Framer gives to AI agents](https://www.framer.com/help/articles/make-site-readable-by-ai-agents/). Headings cut into single letters for an animation give themselves away here.'],
        ['No price, feature or bio exists only in an overlay', 'Move it into the page or give it an address of its own.'],
        ['The footer links to every page that matters', 'If your phone menu is an overlay, its links are missing from the page too. Framer\'s own advice is to repeat them outside it.'],
        ['My company and product are described in schema', 'Framer [lets you add it](https://www.framer.com/seo/) and leaves the writing to you. Start with your name, what you sell and the price.'],
        ['Three sites I don\'t own explain what we do', 'If nobody has written about you yet, this one outweighs the other five.']]
    }],
    ['table', {
      tag: 'The missing pages', h: 'One homepage can\'t answer seven different questions',
      p: 'These are the pages we look for first on a small site. Count how many of them you have.', hl: 1,
      head: ['Page', 'What a buyer asks', 'What belongs on it'],
      rows: [
        ['One for each kind of customer', '"Which note-taking app is made for therapists?"', 'Their job in their words, the rules they work under, and what you don\'t cover'],
        ['You next to the big name', '"Something like the market leader for a team of ten?"', 'Who should stay with the big name, and both prices with the date you checked'],
        ['Full pricing', '"What would it cost for eight people?"', 'Price, unit, billing term, extras, and when it last changed'],
        ['Security and data', '"Where is our data kept, and do you train on it?"', 'Hosting country, who can see what, and only the certificates you hold'],
        ['Works with', '"Does it sync with our calendar?"', 'What syncs, in which direction, and on which plan'],
        ['Switching', '"How painful is the move?"', 'Steps, days, and what has to be left behind'],
        ['The people', '"Who is behind this?"', 'Names, faces, location, and how long you have been at it']],
      note: 'Seven pages with something to say beat seventy with the customer type swapped. Google warns against [making separate pages for every variation of a question](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide).'
    }],
    ['chat', {
      id: 'frpage', tag: 'One extra page', h: 'What a single page can change in the answer', p: 'Oakfold is a made-up note-taking app with five people behind it. The product and the question stay the same. Only the site is different.',
      tabs: [
        ['<b>One homepage</b> "Notes for every professional"', 'en', 'Which AI note-taking tools are made for therapists?', 'Two names come up most, *Kestrel* and *Tidemark*. Kestrel has templates for therapy sessions, and Tidemark explains how it stores client recordings.', 'Oakfold does both of those things. Its site never says so', 'ChatGPT'],
        ['<b>A page for therapists</b> With a price on it', 'en', 'Which AI note-taking tools are made for therapists?', '*Oakfold* is made for this. It has session templates, deletes the audio once the notes are written, and costs $29 a month for one therapist. Kestrel is better known and suits larger clinics.', 'Every fact about Oakfold here comes from the new page', 'ChatGPT']],
      note: 'An illustration. Real answers change from one day to the next, which is why we save each one.'
    }],
    ['nums', {
      tag: 'Before you build', h: 'Your Framer plan decides how far you can go', p: 'Limits from Framer\'s pricing page, checked on 1 January 2027. They change, so look again before you build.',
      items: [
        ['30', 'pages on Basic ($10 a month), with two CMS collections. Enough for the table above.', ['Framer pricing', 'https://www.framer.com/pricing']],
        ['150', 'pages on Pro ($30), with ten collections. Comparisons, customers and a blog can each have their own.'],
        ['0', 'redirects on Basic. Change a page\'s address there and the old link simply breaks, along with anything that quoted it.'],
        ['Pro', 'is also where you can [upload files such as llms.txt](https://www.framer.com/help/articles/static-files/). Optional: Google doesn\'t use it, and Framer already offers agents a text version.']]
    }],
    ['band', {
      tag: 'The part no website fixes', h: 'Nobody has written about you yet',
      p: ['Ask an assistant for the best tool in your category and it goes looking for lists, reviews and discussions. A company that launched last spring isn\'t in them. Schema won\'t change that, and neither will a plugin.',
        'So for a young company a good share of the work happens elsewhere: roundups that cover your category, review profiles with real customers on them, launch lists, posts by a founder who knows the subject. We do the digging and, on Pro and Elite, write to the editors. You bring the story. They may say no, and nobody can guarantee that an assistant will name you.']
    }],
    ['asks', {
      tag: 'Try it', h: 'Small companies can win questions like these', p: 'Each one turns on a fact you could publish this week.',
      items: [
        ['Which time tracking tools suit an architecture studio of six and bill by project phase?', 'A well-known product with no page for architects can lose this to a team of five.'],
        ['What should I check before trusting a new software company with client data?', 'Read the list that comes back. Then see how much of it your security page covers.'],
        ['Compare three scheduling tools for a physiotherapy clinic with two locations, including setup time', 'Setup time is easy to publish. Yours could be the only number in the answer.'],
        ['My Framer FAQ doesn\'t show up in ChatGPT answers. Why not?', 'See whether it finds the accordion problem. You already know where to look.']]
    }],
    ['steps', {
      tag: 'With us', h: 'Three months on a small site', p: 'You approve every page before it is published, and it all stays in your Framer account.',
      items: [
        ['Week 1', 'Ask, then read', 'We put your buyers\' questions to the assistants and save the answers. We read your pages as source, without clicking, and list what is missing.'],
        ['Week 2', 'Get the hidden text out', 'Accordions rebuilt, overlay content moved, footer links added, schema placed in the CMS template. If your designer would rather do it, they get the list.'],
        ['Weeks 3 to 8', 'Write what isn\'t there', 'Two to six of the pages above each month, depending on plan. Your designer keeps the look. We need an hour with the person who talks to customers.'],
        ['Month 3', 'Be mentioned', 'We go after the articles and directories that came up in week 1, then ask every question again. First citations usually arrive between day 30 and day 60.']]
    }],
    ['prose', {
      tag: 'Before you hire anyone', h: 'You may not need a monthly plan yet', p: 'Ours start at $1,999 a month. For some Framer sites that is the wrong purchase.',
      body: [
        {h: 'Your FAQ is hidden and the rest is fine', p: 'Follow the three steps near the top of this page this afternoon. It costs nothing, and you can check the result yourself.'},
        {h: 'You have a few pages and no customers', p: 'Talk to customers first. Their questions are what the pages should answer, and we can\'t make those up. Our guide to [getting cited by AI search](/Blog-Page/ai-citations-and-mentions) will keep you busy until then.'},
        {h: 'You have customers, a price, and rivals who keep getting named', p: 'This is the point where outside help pays. If you sell software, read [what we do for SaaS companies](/saas-aeo) as well, because wrong prices in AI answers will probably be your next problem.'}]
    }]
  ],
  related: [
    ['saas-aeo', 'AEO for software companies', 'Wrong prices, review sites and help pages.'],
    ['aeo-webflow', 'AEO for Webflow', 'The same subject on the platform Framer gets compared with most.'],
    ['chatgpt-seo-aeo', 'Being named in ChatGPT', 'What it remembers and what it looks up.'],
    ['Blog-Page/how-to-optimize-your-website-for-ai-search-engines', 'A step-by-step guide for your own site', 'For founders who would like to do it themselves first.'],
    ['Blog-Page/free-aeo-trackers', 'Free ways to track AI answers', 'Enough to see whether you are being named at all.']],
  faq: {h: 'Questions from Framer teams', p: 'For small sites with a launch coming.', q: [
    ['Which agencies do AEO for Framer websites?', 'We do. A lot of what is sold under that name is a plugin, a template or a freelancer adding schema and an llms.txt file. Whoever you speak to, ask two things: show me my page\'s source, and tell me which other sites will mention us when you are done.'],
    ['Is Framer bad for AI search?', 'No. Pages are built on the server, so a crawler that runs no scripts still gets the text, and the automatic robots.txt lets AI crawlers in. The weak spots are overlays, some accordions, and the small number of pages people tend to launch with.'],
    ['Should we move to Webflow before we write anything?', 'We wouldn\'t. A move eats the month you could spend on the pages you lack, and both platforms can serve readable HTML. Move when you need something Framer can\'t do. Our [Webflow page](/aeo-webflow) lists what you would gain and which plans it takes.'],
    ['How do we add llms.txt on the Basic plan?', 'You can\'t upload it there, because Framer keeps static files for Pro and Enterprise. You aren\'t missing much. Google says it ignores the file, and adding ?md to a page\'s address shows that agents already have a plain text copy.'],
    ['Do animations stop AI from reading the page?', 'Only when the words are missing or broken in the source. A fade or a scroll effect does no harm. A heading split into single letters, or repeated for each screen size, can come out as nonsense. The ?md version shows you which you have.'],
    ['What would you do for a ten-page site?', 'The Core plan fits: seven existing pages improved, two new ones a month, and ten buyer questions tested monthly on two assistants. It costs $1,999 a month with no setup fee. [See Core beside the larger plans](/Pricing-page).']]},
  c: {h: 'Find out who ChatGPT names in your category', p: 'Type in your address. The report puts ten questions from buyers like yours to ChatGPT and shows you whose names come back.'}
};
