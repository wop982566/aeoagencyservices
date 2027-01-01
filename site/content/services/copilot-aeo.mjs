// Facts checked 1 January 2027. Each one shows its source on the page. After 1 March 2027, reread the dates in `steps`, the answer and the description.
const PREFS = 'https://www.bing.com/webmasters/help/new-ai-preferences-2t1cc16d', RULES = 'https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a', WEB = 'https://learn.microsoft.com/en-us/copilot/microsoft-365/manage-public-web-access';
export default {
  path: 'copilot-aeo', group: 'assistants', shape: 'duo', name: 'Microsoft Copilot', card: 'Bing, and a 1 March deadline',
  title: 'Copilot AEO Agency: Get Cited in Microsoft Copilot',
  desc: 'B2B buyers ask Microsoft Copilot for suppliers while they work, and Copilot asks Bing. We get you cited, and your pages ready for Bing\'s 1 March 2027 deadline.',
  h1: 'Copilot AEO agency for companies whose buyers work in Microsoft 365',
  lede: 'Your buyer never opens a search engine. She\'s in Word, she needs three suppliers by Thursday, and she asks Microsoft Copilot. Copilot asks Bing. Our Copilot AEO work makes sure Bing may use your pages, and that they answer her well enough to get you named.',
  cta: 'Book my free Copilot check', terms: ['Copilot AEO', 'Microsoft Copilot', 'AEO agency', 'Bing Webmaster Tools'],
  blocks: [
    ['answer', {
      tag: 'In short', q: 'What does it take to be cited by Microsoft Copilot?',
      a: 'Three things. Bing has to hold your page. The page\'s settings have to let Microsoft use it in AI answers. And the page has to answer a short search clearly, because Copilot boils a long question down to a few words before it looks anything up. Miss any one of them and a competitor gets quoted.',
      more: ['The second one has a date on it. Microsoft has replaced the tags that control AI answers. The new ones count from 1 February 2027, and sites still on the old tags have until 1 March.'],
      facts: [
        ['Paid seats at work', 'Over 30 million, up from 15 million in January 2026 ([Microsoft, July 2026](https://www.microsoft.com/en-us/microsoft-365/blog/2026/07/30/the-next-measure-of-ai-momentum-is-work-transformed/))'],
        ['Used to research products', 'By 45% of US B2B professionals who use AI ([Semrush, spring 2026](https://www.semrush.com/blog/how-ai-shapes-b2b-buying/))'],
        ['Where it searches', `Bing ([Microsoft](${WEB}))`],
        ['Owner\'s report', 'Yes, free, in Bing Webmaster Tools']]
    }],
    ['steps', {
      dark: 1, tag: 'The Bing deadline', h: 'Four dates your web team should know', p: 'The old NoArchive and NoCache tags answered two questions at once. Microsoft now asks them separately. AI Training: may we learn from this page? AI Grounding: may we use it in an answer?',
      items: [
        ['30 October 2026', 'The tags are split in two', 'Microsoft [announces](https://blogs.bing.com/search/2026/10/your-content-your-choice-clearer-preferences-for-training-and-grounding/) AI Training and AI Grounding as separate settings.'],
        ['15 December 2026', 'A stopgap opens', 'Sites that used the old tags on that day get a temporary grounding setting in Bing Webmaster Tools while they update their pages.'],
        ['1 February 2027', 'The new settings start to count', 'Page by page, each time Bing crawls one. A page Bing seldom visits will take longer to change over.'],
        ['1 March 2027', 'Time is up for the old tags', `Anyone still relying on NoArchive or NoCache needs the [new settings](${PREFS}) in place. If you never used them, there is nothing to change. You do have to look.`]]
    }],
    ['code', {
      tag: 'The exact tag', h: 'A forgotten privacy tag can keep you out of Copilot',
      p: `NoArchive was made to stop search engines showing a saved copy of a page. [Bing's guidelines](${RULES}) say it also keeps the content out of Copilot. It is usually years old, sits in a shared template, and belongs to nobody.`,
      li: ['**Allow** is the default. You don\'t need a tag for it', '**DisallowExtended** lets Copilot, Bing and Microsoft 365 use the page, and refuses outside AI companies that buy this service from Microsoft. Copy its exact form from Microsoft\'s page', '**Disallow** refuses everyone, Copilot included', 'It works by meta tag or HTTP header only. robots.txt can\'t set it'],
      src: ['Microsoft, Bing AI preferences', PREFS], file: 'Two pages, before and after',
      lines: [
        [' ', '<!-- A service page you want quoted -->'], ['-', '<meta name="robots" content="noarchive">'], [' ', '<!-- No tag. Allow is the default. -->'], [' ', ''],
        [' ', '<!-- A page to keep out of AI answers -->'], ['-', '<meta name="robots" content="noarchive">'], ['+', '<meta name="Bingbot" content="ai-grounding:disallow">']]
    }],
    ['prose', {
      tag: 'At the buyer\'s desk', h: 'What happens between her question and your name', p: 'Microsoft explains more of this than most AI companies do. Three details shape our work.',
      body: [
        {h: 'Forty words go in, a few come out', p: [`She types a paragraph: 400 laptops, two offices, a renewal in May, a boss who hates long contracts. The work version of Copilot sends Bing [a few words](${WEB}) made from it, without her name or her company's. So your page first has to match something like "endpoint backup vendors". Then it can prove it suits 400 laptops.`]},
        {h: 'Her IT team may have switched the web off', p: ['An administrator can turn web search off completely, or in Work mode only. She can\'t turn it back on. Copilot then answers from company files and from what the model already knows.', 'You can\'t reach that setting from outside. You can give people something worth saving: a two-page PDF with your scope, prices and certificates, in the same words as your website. Once it\'s saved with the company\'s files, Copilot can read it there.']},
        {h: 'The model changes. The search doesn\'t', p: ['Researcher, the part of Copilot that writes longer reports, can run on OpenAI or Anthropic models. [Bing supplies the web results either way](https://learn.microsoft.com/microsoft-365/copilot/faq-researcher). Work you do for Bing still counts after Microsoft swaps the engine.']}]
    }],
    ['asks', {
      engine: 'Copilot', tag: 'What gets asked', h: 'Questions that start in a spreadsheet or an inbox', p: 'They read like a request to a junior colleague. Try one and see who comes back.',
      items: [
        ['Find three managed service providers in the Netherlands that support Azure and work with companies under 200 people', 'Service, place, size. If your page doesn\'t give a size, a perfect match looks like a maybe.'],
        ['Draft an email to our IT director recommending two endpoint backup vendors for 400 laptops', 'The shortlist is two long, and it reaches the boss already written.'],
        ['Compare ERP partners for a wholesale distributor with two warehouses. Which ones publish project prices?', 'One honest page about what a typical project costs could win this.'],
        ['What is a normal monthly retainer for an AEO agency, and what should be included?', 'Our own test. [Our prices are public](/Pricing-page), so nobody has to guess them for us.']],
      note: 'These open the public Copilot. At work, a buyer can also point it at files and emails, and we can\'t test that from outside.'
    }],
    ['flip', {
      tag: 'Headings', h: 'Would a four-word search find this?', p: 'A clever heading costs you more here than anywhere, because the search is so short. Tap a card for the version we\'d publish.', bad: 'As written', good: 'Findable',
      rows: [
        ['Resilience, reimagined', 'Laptop backup for companies with 100 to 1,000 staff', 'No product and no buyer in it'],
        ['IT that scales with you', 'Azure support for Dutch companies under 200 people', 'Could be any firm in any country'],
        ['Flexible plans for every budget', 'Managed IT from $45 per user a month on a 12-month contract', 'She has to put a figure in the email'],
        ['Security is in our DNA', 'ISO 27001 certified since 2021, with the certificate and scope to download', 'Her spreadsheet has a column for this one']],
      note: 'Examples are made up. Yours would come from your contracts, price list and certificates. Writing for [business buyers](/b2b-aeo) gets a page of its own.'
    }],
    ['table', {
      tag: 'What we do', h: 'The work, and what you hold at the end of it', p: 'Most of this is done once. The last two rows never really finish.', hl: 2,
      head: ['Job', 'Why it matters for Copilot', 'What you get'],
      rows: [
        ['Bing Webmaster Tools', 'If Bing doesn\'t hold a page, Copilot has nothing to cite. Companies that check Google every week may never have looked here.', 'A verified account (it can import from Search Console), a current sitemap and a list of the pages Bing left out'],
        ['Tag sweep', 'One NoArchive in a template can cover every page built from it.', 'Each affected page, our suggestion for it, and the change made once you agree'],
        ['Firewall check', 'Security tools can let Googlebot in and turn Bingbot away.', 'Bingbot allowed by verified address, because anybody can borrow the name'],
        ['IndexNow', `It tells Bing that a page changed. That raises the chance of a quick recrawl without promising one. [Bing says](${RULES}) it also cuts outdated links in Copilot answers.`, 'New prices and dropped services reported to Bing when they change'],
        ['Pages for short searches', 'Category, buyer and place get you found. The sentence underneath gets you quoted.', 'Rewritten service pages, each with a figure, a limit and a date on it'],
        ['Everyone else\'s pages', 'Buyers ask Copilot to check your claims.', 'The same facts on the review sites, directories and marketplaces your buyers trust']]
    }],
    ['field', {
      tag: 'Microsoft\'s own report', h: 'What Bing will tell you about Copilot, and where it goes quiet', p: 'The AI Performance report in Bing Webmaster Tools is free. We open it on day one.',
      items: [
        {t: 'You see the searches, never the questions', p: 'The report lists "grounding queries": the short phrases Copilot searched with before it cited you. We know of no other assistant that shows site owners this. Our headings come from that list.', src: ['Microsoft, AI Performance', 'https://www.bing.com/webmasters/help/ai-performance-9f8e7d6c']},
        {t: 'You see your share of a topic', p: 'Since June 2026 it also shows intents, topics and Citation Share, with a way to compare. We watch share more than the raw count, which can rise because Copilot is busier and for no better reason.', src: ['Bing, June 2026', 'https://blogs.bing.com/search/June-2026/New-AI-Visibility-Insights-in-Bing-Webmaster-Tools-Intents-Topics-Citation-Share-Compare']},
        {t: 'It is silent on clicks', p: 'A citation isn\'t a visit. Google Analytics has an AI Assistant channel that includes Copilot, so we put the two side by side.', src: ['Google Analytics Help', 'https://support.google.com/analytics/answer/9756891']},
        {t: 'Some answers cite nobody', p: 'In a 20-day test by Ahrefs, more than half of Copilot\'s answers had no links at all. Microsoft\'s report can\'t show those. We ask your buyers\' questions ourselves and record when you are named without one.', src: ['Ahrefs', 'https://ahrefs.com/blog/how-stable-are-ai-citations/']}]
    }],
    ['fit', {
      h: 'When Copilot deserves a place in your plan',
      yes: ['Your buyers work in offices that run on Microsoft 365', 'People compare you in a spreadsheet before they call: IT, software, equipment, advice', 'Your site has changed hands or templates, and nobody knows which tags it carries', 'You can share proof, such as certificates, prices or contract terms'],
      no: ['You sell to shoppers. Start with [AEO for online stores](/ecommerce-aeo)', 'Bing holds your pages, the tags are clean and your citations are climbing. You need a good writer more than you need us', 'You want to read the exact prompts people typed. Microsoft doesn\'t give site owners those']
    }]
  ],
  related: [
    ['b2b-aeo', 'AEO for B2B companies', 'Long sales cycles, several people in the decision, one shortlist.'],
    ['claude-aeo', 'Being found in Claude', 'The other assistant careful buyers use, with a different index behind it.'],
    ['google-ai-overviews-aeo', 'Google\'s AI answers', 'The search your buyer runs to double-check what Copilot said.'],
    ['Blog-Page/aeo-agency-for-b2b-businesses', 'How to choose a B2B agency', 'Services, prices, warning signs and the first 90 days.'],
    ['saas-aeo', 'AEO for software companies', 'When the whole shortlist is software.']],
  faq: {h: 'Copilot and Bing, answered', p: 'For people who haven\'t opened Bing in years.', q: [
    ['Nobody we know uses Bing. Why should we care?', 'Your buyers don\'t have to use it. Copilot sits inside the Office apps their employer already pays for, and it searches Bing for them. They may never notice that Bing was involved.'],
    ['Can we refuse AI training and still be cited?', 'Yes, they are separate now. At Microsoft, the shared "no AI training" line in robots.txt affects training only. Leave AI Grounding on Allow and your pages can still be used in answers. [Google reads that same line differently](/gemini-aeo), so check both before you add it.'],
    ['Will the new settings change our Bing ranking?', 'Microsoft says no. What changes is the AI side. According to [Relevant Audience](https://www.relevantaudience.com/geo/bing-temporary-ai-grounding-preference-15-december-noarchive-nocache/), an agency that quotes the notice, Microsoft warns that either Disallow option will "significantly reduce" how visible you are in AI answers.'],
    ['Does a Microsoft partner listing get us cited more?', 'We found no evidence from Microsoft that it does. If you sell to companies that run on Microsoft, hold one anyway, because buyers look there. Make sure its description matches your website.'],
    ['Does work for Copilot help with ChatGPT?', 'Perhaps a little. Microsoft sells its Bing-based search to other AI companies under the name Web IQ, and [Search Engine Land](https://searchengineland.com/microsoft-releases-web-iq-powered-by-bing-but-designed-for-how-ai-agents-search-479194) reports that ChatGPT uses it. OpenAI hasn\'t confirmed that. Plan for [ChatGPT separately](/chatgpt-seo-aeo) and treat any overlap as a bonus.'],
    ['How long before Copilot starts citing us?', 'Clients usually see first citations 30 to 60 days after the first pages go live, across the assistants we test. We can\'t guarantee that Copilot, or anyone else, will name you. What we can do is show you the citation count and share from Microsoft\'s own report each month, next to the answers we saved.']]},
  c: {h: 'Find out whether Bing may use your pages', p: 'On the call we check three of your pages for old tags, look them up in Bing, and ask Copilot something your buyers would ask. You\'ll know where you stand before we hang up.'}
};
