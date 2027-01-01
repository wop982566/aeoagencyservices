// Facts checked 1 January 2027. Each one shows its source on the page. The Enterprise search change is dated 15 January 2027: put it in the past tense afterwards.
const SEARCH = 'https://support.claude.com/en/articles/10684626-enable-and-use-web-search', BOTS = 'https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler', TOOL = 'https://docs.claude.com/en/docs/agents-and-tools/tool-use/web-search-tool', YEXT = 'https://www.yext.com/research/articles/ai-citation-behavior-across-models/';
export default {
  path: 'claude-aeo', group: 'assistants', shape: 'doc', name: 'Claude', card: 'Brave, no ads, careful buyers',
  title: 'Claude AEO Agency | Get Cited in Claude\'s Answers',
  desc: 'Claude finds most of its sources through Brave, carries no ads and is paid for by businesses. We help B2B companies get found there, opened and quoted.',
  h1: 'Claude AEO agency for companies with careful buyers',
  lede: 'Somebody pastes your proposal into Claude and asks what you left out. Somebody else has it check your security claims before a meeting. As a Claude AEO agency, we make sure it can find your pages, open them and come away with facts it can quote. There are no ads in Claude, so nobody can outbid you.',
  cta: 'Book my free Claude check', terms: ['Claude AEO', 'AEO agency', 'Brave Search', 'cited by Claude'],
  blocks: [
    ['answer', {
      tag: 'In short', q: 'Where does Claude get what it says about companies?',
      a: 'From two places. Part of it is memory, whatever the model learned in training. For facts that may have changed, Claude searches the web and cites the pages it used, and outside tests show those pages come mostly from Brave Search. Claude AEO means having pages that are easy to find in Brave, easy to open, and written in sentences short enough to quote.',
      more: ['Most advice stops at "Claude uses Brave". It doesn\'t tell you that Brave takes its cue from Google\'s crawler, or that some large companies only get web search switched on in January 2027. Both are below.'],
      facts: [
        ['Search suppliers on record', 'Brave Search, turbopuffer and Parallel Web Systems ([Anthropic Trust Center](https://trust.anthropic.com/subprocessors))'],
        ['Ads', 'None ([Anthropic, February 2026](https://www.anthropic.com/news/claude-is-a-space-to-think))'],
        ['Next change', `15 January 2027: web search turns on for most existing Enterprise plans ([Anthropic](${SEARCH}))`],
        ['Report for site owners', 'None that we could find']]
    }],
    ['prose', {
      tag: 'Is it worth it?', h: 'Companies pay for Claude. Fewer people use it to look for suppliers', p: 'Only one half of that is good news. You need both to decide.',
      body: [
        {h: 'In company budgets it is ahead', p: ['In November 2026, 45.6% of the businesses in [Ramp\'s spending data](https://ramp.com/data/ai-index) paid for Anthropic, the company that makes Claude. 40.6% paid for OpenAI. That covers Ramp\'s own customers only, and it includes tools for programmers.']},
        {h: 'In supplier research it is small', p: ['In spring 2026 Semrush [surveyed US B2B professionals who use AI](https://www.semrush.com/blog/how-ai-shapes-b2b-buying/). One in five used Claude for work, and 14% used it to research products. For [ChatGPT](/chatgpt-seo-aeo) that second figure was 71%.']},
        {h: 'So it depends on what you sell', p: ['If you sell software, finance, legal or professional services, the person weighing you up may already have Claude open for something else. A few of those readers matter more than a lot of passing traffic. If you sell sneakers, leave this for later and start with [Google\'s AI answers](/google-ai-overviews-aeo).', 'Don\'t count on other work to cover it, though. Profound found that Claude and ChatGPT had [only about 8% of their cited sites in common](https://searchengineland.com/claude-visibility-brave-search-rankings-480053).']}]
    }],
    ['field', {
      tag: 'How it behaves', h: 'Four things about Claude that change what you publish', p: 'All from Anthropic\'s own pages, read on 1 January 2027.',
      items: [
        {t: 'Web search reaches more offices on 15 January', p: 'Most existing Enterprise plans get it on that date, unless the owner has already chosen a setting. Most new Team and Enterprise plans have it from the start. Older Team plans stay without it until an owner turns it on.', src: ['Anthropic, web search', SEARCH]},
        {t: 'With search off, you are what it remembers', p: 'Claude is built to search when facts about an organization, a person or a product might have changed. If it can\'t, it answers from training. Your old name and a service you dropped two years ago can both come back.', src: ['Anthropic, web search tool', TOOL]},
        {t: 'A citation is about one sentence long', p: 'Every searched answer shows its sources. In the developer version, a citation carries up to 150 characters of your page. We made a writing rule out of that: one claim to a sentence, and the sentence has to make sense alone.', src: ['Anthropic, web search tool', TOOL]},
        {t: 'It can read your proposal beside your website', p: 'Research mode, on paid plans, runs many searches and can also read tools the buyer has connected, such as Google Workspace. If the proposal says 30 days\' notice and your terms page says 90, somebody will now notice.', src: ['Anthropic, Research', 'https://support.claude.com/en/articles/11088861-use-research-on-claude']}]
    }],
    ['score', {
      tag: 'The Brave check', h: 'Ten minutes in a search engine you may never have opened',
      p: 'In 1,481 searches studied by [CompleteSEO](https://completeseo.com/claude-web-search-runs-on-brave/), 87.8% of the pages Claude pulled up were in Brave\'s top 10 and 45.6% were in Google\'s. [Profound](https://www.tryprofound.com/blog/what-is-claude-web-search-explained) got 79.2% for Brave on about 400. So go to search.brave.com and see how you do.', end: 'Start with the first unticked line. New pages can wait.',
      items: [
        ['Your homepage comes up for your company name', 'If it doesn\'t, nothing further down this list will help yet.'],
        ['You show up for three of your ten main buyer questions', 'Type them as a customer would. Write down who appears where you don\'t.'],
        ['Googlebot may crawl every page you want found', 'Brave\'s crawler [doesn\'t announce itself](https://search.brave.com/help/brave-search-crawler) and skips pages that Googlebot isn\'t allowed to crawl. We take that to mean a block on Google can cost you Claude as well.'],
        ['Your firewall lets Claude-SearchBot and Claude-User in', 'Security tools often stop robots they don\'t recognize. Believe the server log over the settings page.'],
        ['Claude can read your price when you paste in the link', 'If it can\'t open the page for you, it can\'t for a buyer either.'],
        ['Your newest review is less than six months old', `In late 2025 [Yext](${YEXT}) found Claude citing reviews and social posts two to four times as often as the other models it studied.`]]
    }],
    ['table', {
      tag: 'Which robot is which', h: 'Four names to know and two to delete', p: 'Blocklists get copied from site to site for years, dead names included. These are the ones on Anthropic\'s pages today.', hl: 2,
      head: ['Name', 'What it does', 'If you block it'],
      rows: [
        ['ClaudeBot', 'Collects pages for training', 'Later models learn less from your site. Search isn\'t affected'],
        ['Claude-SearchBot', 'Reads pages to improve search results', 'You may be harder to find in its search'],
        ['Claude-User', 'Opens a page because someone asked about it', 'A buyer pastes your link, and Claude can\'t open it'],
        ['Claude-Agent', 'A browser that Anthropic hosts, doing a job for someone', 'The job fails on your site. Its [addresses are published](https://support.claude.com/en/articles/18234133-how-do-anthropic-hosted-browsers-identify-themselves-when-they-browse-the-web-on-a-user-s-behalf), so IT can check a visitor is real'],
        ['Claude-Web and anthropic-ai', 'Neither is on Anthropic\'s current list', 'Nothing we can find. Delete the lines']],
      note: `Anthropic says [its first three robots obey robots.txt](${BOTS}), crawl delay included. Don't assume that elsewhere: [OpenAI](https://developers.openai.com/api/docs/bots) says its rules may not apply when a user asks for a page, and [Perplexity](https://docs.perplexity.ai/docs/resources/perplexity-crawlers) generally ignores them in that case.`
    }],
    ['code', {
      tag: 'robots.txt', h: 'Refuse training without refusing the buyer',
      p: 'A "block all AI" list treats three robots as one. It was meant to stop training, and it also stops the person who pasted your link. Whether ClaudeBot may learn from your site is for you to decide. Leave the other two open if you want to be cited.',
      li: ['Each robot follows its own rule. Blocking one leaves the others alone', 'Anthropic also recognizes the shared "no AI training" line. It affects ClaudeBot only, and a rule that names ClaudeBot wins over it', 'If you don\'t mind training, leave out the ClaudeBot rule altogether'],
      src: ['Anthropic, crawlers', BOTS], file: 'yoursite.com/robots.txt',
      lines: [
        ['-', '# Block all AI'], ['-', 'User-agent: ClaudeBot'], ['-', 'User-agent: Claude-SearchBot'], ['-', 'User-agent: Claude-User'], ['-', 'Disallow: /'], [' ', ''],
        ['+', '# Training: no'], ['+', 'User-agent: ClaudeBot'], ['+', 'Disallow: /'], [' ', ''],
        ['+', '# Search, and pages people ask about: yes'], ['+', 'User-agent: Claude-SearchBot'], ['+', 'User-agent: Claude-User'], ['+', 'Allow: /']]
    }],
    ['flip', {
      tag: 'Under 150 characters', h: 'Could a doubtful reader check this?', p: 'People hand Claude your claims and ask whether to believe them. Each rewrite fits inside one citation. Tap a card.', bad: 'Just a claim', good: 'Checkable',
      rows: [
        ['A leading provider of contract software', 'Used by 140 legal teams, most with 5 to 50 lawyers, as of December 2026.', 'Leading by what count? There is nothing to repeat'],
        ['Enterprise-grade security', 'SOC 2 Type II report dated September 2026. Customer data is stored in Frankfurt.', 'The questionnaire asks for the standard, the date and the place'],
        ['Fast, painless onboarding', 'Our last 60 customers took a median of 19 days to set up. Importing old contracts is the slow part.', 'Admitting the slow part makes the number easier to believe'],
        ['Flexible terms', '12-month minimum, 60 days\' notice, and no fee to export your data.', 'Procurement will ask for all three anyway']],
      note: 'The company and its figures are invented. The useful ones are in your own contracts and support system.'
    }],
    ['asks', {
      engine: 'Claude', tag: 'What careful buyers type', h: 'Requests that read like due diligence', p: 'Fit, risk and terms seem to come up more here than elsewhere. That is our impression. Nobody has measured it that we know of.',
      items: [
        ['Research contract lifecycle tools for a 300-person legal team and flag anything you could not verify', 'The last six words do the damage. Unsupported claims get their own list.'],
        ['What would a skeptical procurement lead ask a cybersecurity vendor about its pricing page?', 'Run it on your own page. Then answer those questions there, before procurement asks.'],
        ['Find case studies where a mid-size manufacturer replaced spreadsheets for maintenance planning, with real numbers', 'A case study without a figure in it doesn\'t qualify.'],
        ['Write a one-page memo for our CFO comparing an AEO agency with hiring someone in-house', 'We would want a fair one. These [21 questions](/Blog-Page/how-to-choose-an-aeo-agency-critical-questions-for-b2b) would make a good appendix.']]
    }],
    ['steps', {
      dark: 1, tag: 'How we go about it', h: 'Access, then evidence, then other people\'s word', p: 'Claude is rarely the only assistant in a plan. These are the jobs we add because of it.',
      items: [
        ['Week 1', 'Brave, robots, logs', 'We run your buyers\' questions in Brave and in Claude side by side, then check who your server lets in.'],
        ['Weeks 2 to 4', 'The pages procurement wants', 'Security, data handling, contract length, limits, and who should buy from someone else. Your experts give us the facts and approve the wording.'],
        ['Month 2', 'Every claim gets a source or goes', 'We work through your main pages line by line. What can\'t be backed up comes out.'],
        ['Month 3', 'Reviews and outside proof', 'We bring your profiles on G2, Capterra, Clutch or your sector\'s own sites up to date and plan which customers to ask. They write the reviews. We never do.']]
    }],
    ['fit', {
      h: 'Who should spend money on Claude',
      yes: ['You sell software, finance, legal or professional services', 'Buyers send you security questionnaires', 'A deal is big enough for someone to write a memo about it', 'You are willing to publish terms, limits and real figures'],
      no: ['You sell low-priced goods to the public', 'You can afford work on one assistant only. Choose ChatGPT or Google', 'Nobody on your side will sign off a number of any kind']
    }]
  ],
  related: [
    ['copilot-aeo', 'Microsoft Copilot', 'What the same buyer may have open in Word. It reads Bing instead.'],
    ['financial-services-aeo', 'AEO for financial services', 'Careful readers, and a compliance team of your own.'],
    ['saas-aeo', 'Getting software onto the shortlist', 'Security pages, comparisons and review sites.'],
    ['perplexity-seo-aeo', 'How Perplexity picks sources', 'Another assistant that shows its references every time.'],
    ['Blog-Page/answer-engine-optimization-services', 'What AEO services should include', 'A buyer\'s guide, useful for the CFO memo.'],
    ['Blog-Page/best-perplexity-seo-agencies-complete-ai-optimization-guide', 'Agencies that work on Perplexity', 'Ten of them, compared.']],
  faq: {h: 'What people ask about Claude', p: 'Including one question from IT.', q: [
    ['Is it official that Claude uses Brave?', 'Partly. Anthropic lists Brave as one of three web search suppliers. Its help pages don\'t say which one supplies the text results, only that image results come from Bing. Two outside tests point strongly to Brave, so we plan around it and check again regularly, because suppliers change.'],
    ['IT wants to block every AI robot. What should we tell them?', 'That only ClaudeBot collects pages for training. Claude-User opens a page because a person asked about it, and that person may be a customer. Anthropic publishes its IP addresses, so they can let in the real ones and refuse anybody pretending.'],
    ['Can we submit our website to Claude?', 'No, we know of no form for it. Keep Claude-SearchBot and Claude-User open and make sure Brave can find your pages. That is the whole entry procedure. What you write on those pages decides the rest.'],
    ['Can we pay to be recommended?', 'No. Anthropic said in February 2026 that Claude would have no ads and that advertisers don\'t influence its answers. Nobody can sell you a guaranteed mention, and that includes us.'],
    ['How do you measure it if there is no report?', 'We ask the same buyer questions on a schedule, more than once each, and save every answer with its sources. Your server log adds something useful: a visit from Claude-User means somebody asked about that page. You see all of it in your client portal.'],
    ['Would a Claude connector do more for us?', 'It might, if customers use your software every day. A place in Claude\'s connector directory could then be worth more than any page. That is product work and we don\'t do it, but we\'ll say so if we think it should come first.'],
    ['Is Claude included in your plans?', 'You can choose it on all three. The smallest covers two assistants of your choice, the middle one four, and the largest all five. [Compare the plans](/Pricing-page). Most of the page work helps every assistant you pick. The Brave, robot and review checks are the part that is only for Claude.']]},
  c: {h: 'Let Claude question your website', p: 'On a free call we look you up in Brave, paste one of your pages into Claude and ask what a doubtful buyer would ask. You see the answer when we do.'}
};
