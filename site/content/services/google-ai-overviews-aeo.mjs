// Facts checked 1 January 2027. Each one shows its source on the page.
const CONTROLS = 'https://developers.google.com/search/docs/fundamentals/gen-ai-controls', INSIGHTS = 'https://developers.google.com/search/blog/2026/12/search-generative-ai-insights', TAGS = 'https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag', GUIDE = 'https://developers.google.com/search/docs/fundamentals/ai-optimization-guide', EXT = 'https://developers.google.com/crawling/docs/google-extended';
export default {
  path: 'google-ai-overviews-aeo', group: 'assistants', shape: 'aio', name: 'Google AI', card: 'A switch, a report and clicks',
  title: 'Google AI Overviews & AI Mode Optimization Services',
  desc: 'We work to get your pages cited in Google AI Overviews and AI Mode, and you check it in your own Search Console: the switch, the AI report and the clicks.',
  h1: 'Google AI Overviews and AI Mode optimization you can check yourself',
  lede: 'Google gives you a switch for its AI answers, a report on them, the clicks they send and your share of each topic. We know of no other AI company that offers all four. We use them to get you cited in Google AI Overviews and AI Mode, with the proof in your own Search Console.',
  cta: 'Book my free Google AI check', terms: ['Google AI Overviews', 'AI Overviews', 'AI Mode', 'AI Overviews optimization'],
  blocks: [
    ['answer', {
      tag: 'In short', q: 'How does a company get cited in Google\'s AI answers?',
      a: 'The page has to be in Google\'s index, allowed to show a snippet, and on a site that is switched on for AI features. Then it has to answer one of the smaller searches Google runs before it writes the summary. Our job is to meet those conditions, cover the follow-up questions your buyers ask, and read Google\'s own report to see what worked.',
      more: ['AI Mode is the longer, back-and-forth version of the same thing. It shares an index, a switch and a report with AI Overviews, so we run them as one project and test them separately.'],
      facts: [
        ['The switch', 'In Search Console settings, on every site since 31 August 2026 ([Google](https://support.google.com/webmasters/answer/16908024))'],
        ['Click numbers', `Reported since 1 December 2026 ([Google](${INSIGHTS}))`],
        ['People using AI Mode', 'Over 1 billion a month ([Alphabet, Q2 2026](https://blog.google/company-news/inside-google/message-ceo/alphabet-earnings-q2-2026/))'],
        ['Oldest data you can see', '18 May 2026. There is nothing before it']]
    }],
    ['prose', {
      tag: 'What Google hands you', h: 'One switch, one report, and clicks at last', p: 'All of it lives in a free account you probably already have.',
      body: [
        {h: 'The switch decides whether you can appear at all', p: ['Search Console has a setting that puts a whole site in or out of AI Overviews, AI Mode and the AI features in Discover. Google says opting out isn\'t a ranking signal for the rest of Search. That is reassuring, and it also means nothing looks broken. Your normal reports carry on as usual while every AI answer leaves you out.', 'So we look there first, on every property you own. A child property can inherit a choice that somebody made for the parent before you joined.']},
        {h: 'The report counts links, and now it counts clicks', p: ['You can see how often an AI answer linked to you and how many people came through. The Insights page is also gaining groups of related questions, each with an impression share: of all the AI answers in that group, how many linked to you at least once. Google shows it in five bands, from 0 to 20% up to 80 to 100%. A group needs more than 100 impressions, and the rollout is gradual, so yours may still be empty.']},
        {h: 'What Google keeps to itself', p: ['It won\'t show single questions, for privacy. It can\'t say whether the link was in an AI Overview or in AI Mode, because it adds the two together. And it misses every answer that names you without linking. To see those, we ask your buyers\' questions ourselves, several times, and [keep the answers](/Blog-Page/geo-agency-roi-calculator-metrics-we-track-for-client-success).']}],
      src: [['Google on the switch', CONTROLS], ['Google on clicks and impression share', INSIGHTS]]
    }],
    ['nums', {
      tag: 'What the studies found', h: 'Ranking well helps. It doesn\'t settle it', p: 'Three numbers worth knowing before you plan anything. Each comes from one company\'s study, so treat it as a direction.',
      items: [
        ['38%', 'of pages cited in AI Overviews also ranked in the top 10 for that search, across 863,000 keywords. BrightEdge measured it differently and got about 17%.', ['Ahrefs, March 2026', 'https://ahrefs.com/blog/ai-overview-citations-top-10/']],
        ['13%', 'of cited addresses were the same in AI Overviews and AI Mode, although the answers read alike. Being in one doesn\'t put you in the other.', ['Ahrefs', 'https://ahrefs.com/blog/ai-overviews-vs-ai-mode']],
        ['14%', 'of Google clicks to 52 websites came from AI features in autumn 2026. Links in them were clicked 1.46% of the time, normal results 1.79%.', ['Search Engine Land', 'https://searchengineland.com/what-new-google-ai-search-click-data-reveals-503744']]]
    }],
    ['table', {
      tag: 'Six controls', h: 'What each setting does to your AI answers, and to everything else',
      p: 'These get mixed up all the time. Three of the six can hide a page you are proud of, and one does nothing here at all.', hl: 1,
      head: ['Setting', 'In AI Overviews and AI Mode', 'In normal results', 'When it makes sense'],
      rows: [
        ['AI switch in Search Console', 'The whole site is out, links included', 'No effect on ranking', 'Your content is the product, such as a paid news archive'],
        ['<code>nosnippet</code>', 'Google can\'t use the page as direct input', 'The result shows with no description', 'Almost never on a page that sells'],
        ['<code>max-snippet</code>', 'Google may only use that many characters', 'A shorter description', 'Rarely. At 20 characters, Google has about three words to work with'],
        ['<code>data-nosnippet</code>', 'One passage is off limits, the rest is fine', 'The same passage stays out of the description', 'A reseller note or old terms you don\'t want repeated'],
        ['<code>noindex</code>', 'Gone', 'Gone', 'Thank-you pages, test pages, duplicates'],
        ['<code>Google-Extended</code> in robots.txt', 'No effect', 'No effect', 'It covers model training and [the Gemini app](/gemini-aeo), which is a separate project']],
      note: `Sources: Google's pages on [the AI switch](${CONTROLS}), [robots meta tags](${TAGS}) and [Google-Extended](${EXT}).`
    }],
    ['code', {
      tag: 'Ten minutes of work', h: 'The tag that tells Google not to quote you',
      p: 'Years ago, somebody worried about Google "stealing" text may have added one of these. Plugins add them too. Open a service page, view its source and search for "snippet". If you find max-snippet:-1, relax. Minus one means no limit.',
      li: ['Take the page-wide limits off anything a buyer should find', 'If one sentence has to stay private, mark that sentence only', 'Ask Google to recrawl the page when you\'re done'],
      src: ['Google, robots meta tag', TAGS], file: 'yoursite.com/pricing, before and after',
      lines: [
        [' ', '<head>'], ['-', '  <meta name="robots" content="nosnippet">'], ['-', '  <meta name="robots" content="max-snippet:20">'], [' ', '</head>'], [' ', '<body>'],
        [' ', '  <p>Plans start at $49 per user a month.</p>'], ['-', '  <span>Resellers: call for trade rates.</span>'], ['+', '  <span data-nosnippet>Resellers: call for'], ['+', '  trade rates.</span>'], [' ', '</body>']]
    }],
    ['fixes', {
      tag: 'You rank fourth and still aren\'t there', h: 'Four places to look when Google names two rivals and skips you', p: 'Take Oakfold, a made-up warehouse software company with a good page and decent rankings.',
      items: [
        ['The page answers one search. Google ran several', `Before it writes, Google may look up related questions on its own, which it [calls query fan-out](https://developers.google.com/search/docs/fundamentals/gen-ai-attribution-factuality). Oakfold covers "warehouse software" and never mentions price, setup time or company size.`, 'We add the missing parts to the strong page. We don\'t build a page for every variation, because Google treats that as scaled content abuse.'],
        ['It explains the category and forgets the company', 'Google\'s model already knows what warehouse software is. A "What is" page gives it no reason to link to you.', 'In goes what only Oakfold can say: how long 30 real setups took, what breaks during a stock count, and who should buy something simpler.'],
        ['The facts are in a PDF and a picture', 'The price list is a download and the coverage map is an image. The service page itself never says either thing in a sentence Google could use.', 'We write price, regions and limits into the page. The PDF can stay for people who like a PDF.'],
        ['Google is saying something wrong about you', 'The summary says Oakfold only serves large companies, so a 60-person firm never calls.', 'We find the line it came from, correct it, ask for a recrawl and send feedback under the answer. If the line is on someone else\'s site, we write to them.']]
    }],
    ['band', {
      tag: 'The awkward part', h: 'Google says you don\'t need most of what gets sold for this',
      p: [`Its [guide to AI features](${GUIDE}) says so in plain words. No special schema. No llms.txt file. You don't have to cut pages into little chunks or rewrite them for machines, and made-up mentions help less than people hope. Google even says that, from its side, AEO is still search work. We agree, and we won't sell you any of those as a way in.`,
        'What is left is slower. Someone picks the questions worth winning, finds the page that gets linked instead of yours, writes the half you\'re missing, gets you into the articles Google keeps going back to, and reads the report every month. If you have a person in-house with time for that, give them this page and keep your money.']
    }],
    ['asks', {
      engine: 'Google AI', tag: 'See the fan-out', h: 'Count the searches hidden in each question', p: 'Questions in AI Mode run [about three times longer](https://blog.google/products-and-platforms/products/search/search-ai-transformation-2026/) than classic searches. Open one and look at which sites get linked, and for which part.',
      items: [
        ['We run two warehouses with 60 staff. What does inventory software cost in the first year, including setup?', 'Price, setup fee and company size. If your page gives one of the three, Google fetches the others from somebody else.'],
        ['Fixed fee or hourly for an immigration lawyer if we are hiring two engineers from abroad?', 'Nobody searched for a law firm here. A firm that explains its fees can be linked anyway.'],
        ['Our dust collector fails its airflow test every spring. Repair it or replace it, and who services them in Ohio?', 'A fault, a decision and a place. A service company that has written about that exact fault answers the first two.'],
        ['Is a payroll provider worth it for 25 people in three states, or should our bookkeeper keep doing it?', 'The honest answer is sometimes no. A page that says when it is no tends to be the useful one.']],
      note: 'These open in AI Mode. Run the same words in a normal Google search to see whether an AI Overview appears and links to the same sites.'
    }],
    ['score', {
      tag: 'Check it yourself', h: 'Six things to look at before you pay anyone', p: 'You need Search Console and about ten minutes. Tick what is already true.', end: 'Start with the first unticked line. The top three can hide you completely.',
      items: [
        ['The AI switch says your site is included', 'Look on each property, including subdomains and folders.'],
        ['Your main page is in the index', 'Paste its address into the inspection box at the top of Search Console.'],
        ['No page-wide snippet limits', 'No nosnippet and no small max-snippet number in the source of a page that sells. A value of -1 is fine.'],
        ['Your price, or a range, is written as text', 'Same for where you work and who you\'re too small or too big for.'],
        ['You have opened the AI report since 1 December', 'Anyone who looked in the summer saw impressions only. Clicks came later.'],
        ['Your redirects keep what follows the "?"', 'Visitors in the UK who click from an AI answer arrive with [googsrc=ai-uk](https://developers.google.com/search/docs/monitor-debug/identify-google-search-traffic) in the address. A careless redirect deletes it.']]
    }],
    ['steps', {
      tag: 'Working together', h: 'What happens in the first three months, and after',
      p: 'You approve every change before it goes live. Each month ends with the same Search Console view, so the before and after are easy to compare.',
      items: [
        ['Week 1', 'Switch, tags, starting point', 'We confirm Google is allowed to use your pages, save your report back to 18 May, and agree on the questions that matter to sales.'],
        ['Weeks 2 to 4', 'Your strongest pages first', 'They are already in the index. Adding a price, a limit or a comparison to one of them is quicker than starting a new page.'],
        ['Month 2', 'New pages, and watching whether they last', 'Semrush published 81 pages as a test. AI Mode cited 36% of them within a day, and [by day 30 only 21 pages were left](https://www.semrush.com/blog/how-fast-do-ai-search-platforms-cite-new-content/). A quick win needs looking after.'],
        ['Month 3', 'Places that aren\'t your website', 'YouTube is the site AI Overviews cite most ([Ahrefs, November 2026](https://ahrefs.com/blog/most-cited-domains-ai-overviews/)), and Search Console can now show how your own channel does there. We also work on the lists and reviews that [keep getting cited](/Blog-Page/ai-citations-and-mentions) in your sector.'],
        ['Ongoing', 'One small thing few sites do', 'A reader who adds you to their [favorites](https://developers.google.com/search/docs/appearance/favorites) is more likely to see you linked in AI answers, with a badge. Google has a button for it. We put it where your regulars will notice.']]
    }]
  ],
  related: [
    ['gemini-aeo', 'The Gemini app is a different project', 'Another control, no report, and often no link.'],
    ['chatgpt-seo-aeo', 'Getting recommended by ChatGPT', 'Useful when your buyers start there and check on Google.'],
    ['Blog-Page/ai-search-content-optimization', 'How to rewrite a page so it can be quoted', 'The writing side of this work, step by step.'],
    ['Blog-Page/answer-engine-optimization-technical-audit', '47 technical checks', 'The full list we run before touching any content.'],
    ['manufacturing-aeo', 'AEO for manufacturers', 'Where the long, technical questions come from.'],
    ['aeo-audit', 'Audit your AI visibility', 'Google is one part of it. Here are the other four.']],
  faq: {h: 'Before you touch anything in Search Console', p: 'Questions we get once people find the switch.', q: [
    ['Should we turn the AI setting off to protect our traffic?', 'Rarely, if you want to be found. Switching off removes your links as well as your content, and the answer still gets written from other sites. A publisher that sells its articles may decide differently. Google says normal rankings aren\'t affected either way.'],
    ['We block AI training. Are we missing from AI Overviews?', 'No. The robots.txt name for that is Google-Extended, and it has no effect on Search features. It does affect the Gemini app, so the choice still matters. [That page explains the line to use](/gemini-aeo).'],
    ['Is FAQ schema still worth adding in 2027?', 'Not for this. Google says its AI answers need no special schema, and FAQ rich results ended on 7 May 2026. Keep the questions and answers on the page if readers use them. Schema for price, stock and who you are still saves other systems from guessing.'],
    ['What is a good impression share?', 'We haven\'t found a public benchmark worth quoting, so compare with yourself. If you sit in the 0 to 20% band for a topic you make money from, reaching the next band is a fair first goal. Being at 80% for a topic that never brings a customer is a hobby.'],
    ['Why doesn\'t Google Analytics show these visits?', 'Its AI Assistant channel leaves out AI Overviews and AI Mode, and files those visits under Organic Search. A separate Search Generative AI report began rolling out in December 2026, kept apart from sessions and key events. We use Search Console for the numbers and Analytics for what people did next.'],
    ['Can you guarantee a place in the answer?', 'No, and neither can Google. It says a page can meet every requirement and still not be shown. We can show you the work, the report and what changed between two dates.'],
    ['Which plan covers Google\'s AI results?', 'You choose your assistants when you start, so tell us if Google comes first. [The plans page](/Pricing-page) shows how many questions, pages and assistants each level includes. If your site is switched off or blocked, fix that before you pay us anything.']]},
  c: {h: 'Open Search Console with us', p: 'Share your screen and we\'ll find the switch, the AI report and your impression share together. Then we\'ll ask Google two questions your buyers ask and see who gets the link.'}
};
