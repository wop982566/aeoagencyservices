// Facts checked 1 January 2027. Webflow changes its plans often: recheck the Enterprise rows and the Team plan before each edit.
export default {
  path: 'aeo-webflow', group: 'platforms', shape: 'layers', name: 'Webflow', card: 'With or without Enterprise',
  title: 'Webflow AEO Agency | Most of It Works Without Enterprise',
  desc: 'What Webflow keeps for Enterprise, what any paid plan can do, and the template fix most B2B blogs need. From a Webflow AEO agency that publishes its prices.',
  h1: 'Webflow AEO agency: most of the work doesn\'t need Enterprise',
  lede: 'Webflow now sells its own AEO product, and it\'s for Enterprise customers. If you run a software or service company on an ordinary plan, you\'ve probably wondered what you\'re missing. Less than you\'d think. Here is the full list, sorted, and the part we do for you.',
  cta: 'Book my free Webflow visibility call', terms: ['Webflow AEO agency', 'Webflow', 'Enterprise'],
  blocks: [
    ['answer', {
      tag: 'In short', q: 'Do you need Webflow Enterprise to do AEO?',
      a: 'No. Enterprise adds a tracker that shows where your brand appears in AI answers, and automatic text versions of your pages for AI agents. The rest works on a normal paid plan: pages that say what you sell and for how much, schema, crawler settings, comparison content, and mentions on other people\'s sites. That second list is what a Webflow AEO agency works on, and it\'s the one that gets a company named.',
      facts: [
        ['Webflow\'s own AEO product', 'For Enterprise. [Launched 21 May 2026](https://webflow.com/updates/now-available-webflow-aeo), now covers ChatGPT, Claude, Gemini and Perplexity'],
        ['Schema on your pages today', 'None, unless somebody added it'],
        ['Room for content on Premium', '[20,000 CMS items and 40 collections](https://help.webflow.com/hc/en-us/articles/51059955082387-Updated-pricing-and-simplified-plans-for-May-2026)'],
        ['Access we need', 'An editor seat. You approve every page']]
    }],
    ['table', {
      tag: 'Sorted', h: 'Eight AEO jobs, and the two Webflow keeps for Enterprise',
      p: 'We went through the help pages and release notes, so you don\'t need a sales demo to find out.', hl: 1,
      head: ['The job', 'Needs Enterprise?', 'Where it lives, and the catch'],
      rows: [
        ['See where AI names your brand, inside your site admin', '**Yes**', 'Webflow AEO. Its public pages don\'t agree on what the Team plan gets, so [ask before you upgrade](https://webflow.com/pricing).'],
        ['Serve clean text copies of pages to AI agents', '**Yes**', 'Called "Markdown for AI agents". [Webflow\'s help center](https://help.webflow.com/hc/en-us/articles/50435871026195-Markdown-for-AI-agents) says it needs an Enterprise Workspace and a custom domain on its Cloudflare setup. Off until you switch it on.'],
        ['Add schema to a page', 'No', 'Page settings, Schema markup, with a button that drafts it. [Any paid Site plan or Workspace](https://help.webflow.com/hc/en-us/articles/45766917223955-Add-schema-markup-in-Webflow-to-improve-SEO-and-AEO).'],
        ['Add author and category to blog schema', 'No', 'That same box can\'t do it. You need a code embed on the template, shown further down.'],
        ['Let AI crawlers in, or keep them out', 'No', '[Indexing, in Site settings](https://help.webflow.com/hc/en-us/articles/41954080897683-Set-robots-txt-rules). Every bot is allowed by default. Changes do nothing until you republish.'],
        ['Publish an llms.txt file', 'No', '[LLMs.txt, in Site settings](https://help.webflow.com/hc/en-us/articles/43240104183315-Upload-an-llms-txt-file-to-your-site). You write it, under 100 KB, and it shows on your custom domain only. [Google ignores it](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide).'],
        ['Build 60 comparison and integration pages', 'No', 'Premium has had ten times the CMS items of the old CMS plan since May 2026. "Webflow can\'t hold enough content" is an old complaint.'],
        ['Get into the articles AI quotes', 'No plan sells this', 'It happens on other websites. Somebody has to write to people.']]
    }],
    ['flip', {
      tag: 'The homepage problem', h: 'The site looks expensive and says very little',
      p: 'A designer\'s headline is written to sit well on the screen. An assistant needs a sentence it can repeat to a buyer. Tap a card for the version that gets quoted.', bad: 'Looks good', good: 'Gets quoted',
      rows: [
        ['Work, reimagined', 'Expense approvals for finance teams of 20 to 200 people, from $9 a seat', 'No product, no buyer, no price. It could be a chair'],
        ['Pricing that scales with you', '$49 a month covers five users. Each extra one is $9. Single sign-on starts on Business', 'Asked what you cost, an assistant will take the number from someone else\'s page'],
        ['Enterprise-grade security', 'SOC 2 Type II since March 2026, data stored in Frankfurt, report on request', 'Buyers ask for the certificate by name'],
        ['We partner with ambitious brands', 'Fractional finance team for US software companies between $2M and $20M in revenue', 'For service firms this is the costly one. Nobody searches for "ambitious"']],
      note: 'Made-up companies. Your designer keeps the big line if they love it. The plain sentence goes directly under it, as text.'
    }],
    ['code', {
      tag: 'The template fix', h: 'Your blog schema probably has no author in it',
      p: 'In most of these blogs, author and category are reference fields: each points at an item in another collection. Webflow\'s schema box can\'t read reference fields on a CMS template, according to [a write-up in its community forum](https://community.webflow.com/discover-share/post/schema-on-webflow-cms-pages-one-template-unique-json-ld-for-every-item-W3tjJh7z9RcnVrV). So the author gets left out, or typed in once as the company name for all 80 posts.',
      li: ['One code embed on the blog template fixes every post, old and new', 'Empty the settings box first. Schema in both places gives you two of everything', 'To check, open a live post, view source and search for BlogPosting. It should appear once, with a person in it'],
      file: 'Source of a published blog post',
      lines: [
        [' ', '{'],
        [' ', '  "@context": "https://schema.org",'],
        [' ', '  "@type": "BlogPosting",'],
        [' ', '  "headline": "SOC 2 Type I or Type II first?",'],
        [' ', '  "datePublished": "2026-11-12",'],
        ['-', '  "author": {'],
        ['-', '    "@type": "Organization",'],
        ['-', '    "name": "Plainworks"'],
        ['-', '  }'],
        ['+', '  "author": {'],
        ['+', '    "@type": "Person",'],
        ['+', '    "name": "Dana Whitfield",'],
        ['+', '    "jobTitle": "Head of Compliance",'],
        ['+', '    "url": "https://plainworks.example/team/dana"'],
        ['+', '  }'],
        [' ', '}']],
      src: ['Google, Article structured data', 'https://developers.google.com/search/docs/appearance/structured-data/article']
    }],
    ['prose', {
      tag: 'Build habits', h: 'Four ways a good Webflow build loses its own text',
      p: 'None of these show up in a design review. Each takes a minute to test.',
      body: [
        {h: 'The "load more" button', p: 'Filters and load-more scripts often leave only the first few items in the page. Open your customer stories, view source, and search for the name of the last one. If it\'s missing, a crawler that doesn\'t run scripts has never seen it. Webflow\'s own pagination, or a plain link to every item, solves it.'},
        {h: 'Words inside a Lottie file', p: 'The animated diagram that explains your product beautifully holds no readable text. Put the same explanation beside it in two sentences.'},
        {h: 'A second copy of the site', p: 'If your webflow.io staging address is open to search engines, it competes with your live pages, sometimes with last year\'s prices. Turn off indexing for staging.'},
        {h: 'Comparison pages made by hand', p: 'A custom-designed "us versus them" page goes out of date the week a competitor changes its plans. Kept in a CMS collection, one edit corrects the fact everywhere it appears.'},
        'Crawler settings deserve a look too. Blocking GPTBot keeps you out of OpenAI\'s training data. Blocking OAI-SearchBot is what removes you from [ChatGPT\'s search results](/chatgpt-seo-aeo). [They are separate bots](https://kinsta.com/blog/ai-crawlers-wordpress/), and people who wanted the first sometimes switch off both.']
    }],
    ['nums', {
      tag: 'How everyone else is doing', h: 'Most company sites barely register in AI answers', p: 'Two scans, 2,000 sites each. The first is by Webflow itself and covers US companies, so read it knowing what it sells.',
      items: [
        ['16%', 'of AI answers mentioned the median company in the first scan. Only 6% linked to it.', ['Webflow, AEO maturity index', 'https://webflow.com/blog/aeo-maturity-index']],
        ['2 of 5', 'was the average score in the same study, which grades how ready a site is for AI.', ['Webflow, AEO maturity index', 'https://webflow.com/blog/aeo-maturity-index']],
        ['47%', 'of homepages in the second scan had no structured data, and 42% had no canonical tag. A community member ran it, on Webflow sites only.', ['Webflow community, homepage scan', 'https://community.webflow.com/discover-share/post/we-scanned-2-000-webflow-homepages-to-see-if-ai-can-read-them-here-s-3xin2mEFLhfNDhV']]]
    }],
    ['asks', {
      engine: 'Perplexity', tag: 'What your buyers type', h: 'Questions where a B2B shortlist gets made',
      p: 'Send one and count how many of the sources are company websites. Then count how many are somebody else\'s list.',
      items: [
        ['Which SOC 2 compliance tool suits a 50 person startup with no security hire, and what does it cost?', 'Company size, a constraint and a price in one sentence. Most homepage headlines answer none of them.'],
        ['Compare three customer onboarding tools for B2B software companies that sync with Salesforce', 'Goes to whoever has a proper page per integration. A wall of logos can\'t be quoted.'],
        ['Who are good fractional CFO firms for software companies raising a Series A, and what do they charge?', 'Most service firms hide their fees. An assistant can only quote one that doesn\'t.'],
        ['We rebuilt our site in Webflow and our ChatGPT mentions dropped. What should we check?', 'Start with the four habits above. Redesigns tend to swap plain sentences for pretty ones.']]
    }],
    ['band', {
      tag: 'If you do have Enterprise', h: 'Keep Webflow AEO. Then decide who does the work it finds',
      p: ['It reads AI answers, shows you which ones mention your brand and suggests edits to your own site. We\'re happy to work from its list. Without it, [other trackers](/Blog-Page/aeo-tools) cover the same ground on any plan.', 'What it can\'t do is phone a customer for a quote, choose which of 40 suggestions is tied to real deals, or persuade the author of a "best tools" article that you belong in it. Those three take a person, and usually nobody on a five-person marketing team has the hours.']
    }],
    ['steps', {
      tag: 'Working together', h: 'What happens in the first 120 days',
      p: 'You keep your designer, your classes and your plan. We work inside them.',
      items: [
        ['Days 1 to 10', 'Find the questions you lose', 'Your sales team tells us what prospects ask before they buy. We put those questions to the assistants and save who gets named.'],
        ['Days 10 to 30', 'Repair the templates', 'Blog, customer story and integration templates get proper schema and text that survives without scripts. One fix each, however many pages sit on them.'],
        ['Month 2', 'Publish what sales explains on every call', 'Pricing in plain words, who you\'re not for, you against the two names you always hear. Built as CMS collections, so your team can edit them without us.'],
        ['Month 3', 'Work on other people\'s pages', 'Review profiles, directories and the comparison articles that leave you out (on Pro and Elite).'],
        ['Around day 120', 'Look at the pipeline', 'That\'s usually when qualified leads begin to follow. We ask every question again and put the answers side by side.']]
    }]
  ],
  related: [
    ['saas-aeo', 'How we work with SaaS companies', 'Shortlists, comparison pages and review sites.'],
    ['Blog-Page/aeo-for-saas', 'The SaaS playbook for AI answers', 'A long read for the person who\'ll own this in your team.'],
    ['aeo-framer', 'Building on Framer instead?', 'A different builder with different blind spots.'],
    ['perplexity-seo-aeo', 'How Perplexity picks its sources', 'What it cites, and how to become one of those sources.'],
    ['Blog-Page/how-to-choose-an-aeo-agency-critical-questions-for-b2b', '21 questions to ask any agency', 'Use them on us too.'],
    ['aeo-audit', 'Audit before you upgrade your plan', 'It may turn out you don\'t need to.']],
  faq: {h: 'What Webflow teams ask before they book', p: 'Plans, prices and who touches the site.', q: [
    ['Our Webflow agency says it does AEO. Why add you?', 'Maybe you don\'t need to. Ask them which buyer questions you were named for last month, and to show you the answers. If they can, stay. If they talk about page speed, they\'re good builders and you still have a gap. Plenty of our work can go through them.'],
    ['How do your prices compare with Webflow agencies?', 'Lists by [Omnius](https://www.omnius.so/blog/webflow-seo-agencies) and [Brix](https://brixtemplates.com/blog/best-webflow-agencies) put retainers with AEO at several studios between $4,500 and about $6,000 a month. Ours are $1,999, $2,999 and $4,499, with [the limits of each plan](/Pricing-page) in public. We don\'t design or build sites, so you aren\'t paying for that.'],
    ['Can AI crawlers read Webflow tabs and accordions?', 'Check yours, because custom scripts change the answer. Open the page, view source, and search for a sentence from a closed tab. If it\'s there, leave it alone. If not, the text arrives by script, and we\'d move it into the page.'],
    ['Should we paste FAQ schema on every page?', 'Not for Google. Its FAQ results [ended on 7 May 2026](https://developers.google.com/search/updates), and plenty of guides haven\'t caught up. Questions and answers written for your readers are still worth having. They just don\'t need special code to be quoted.'],
    ['Will you break the design?', 'No. We write in your existing classes and components and work on drafts that you review. If a page needs a section you don\'t have, we describe it and your designer makes it.'],
    ['We sell consulting, not software. Does this still apply?', 'Yes, often more so. Software at least has review sites. A consultancy is judged on its own pages and a handful of lists, so clear scope, fees and named people count for a lot. Our [B2B page](/b2b-aeo) goes into that.'],
    ['Is a switch from WordPress to Webflow worth it for AI search?', 'We wouldn\'t move for that reason. Assistants quote pages from both. What decides it is the text on the page and who else mentions you. If you\'re [staying on WordPress](/aeo-wordpress), your host is the first thing to check.']]},
  c: {h: 'Ask an assistant about your category, with us', p: 'Bring your Webflow site and one question a prospect asked this month. We\'ll put it to the assistants live, show you who gets named, and tell you which fixes need your plan changed. Usually none.'}
};
