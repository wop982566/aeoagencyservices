// Facts checked 1 January 2027. Recheck the host and Cloudflare notes before each edit, and keep anything about shops on the WooCommerce page.
export default {
  path: 'aeo-wordpress', group: 'platforms', shape: 'win', name: 'WordPress', card: 'Is your host blocking AI?', foot: 'AEO for WordPress',
  title: 'Leading AEO Firm for WordPress | Best WordPress AEO Services & Specialists',
  desc: 'WordPress AEO specialists. We fix what Yoast and Rank Math leave alone, so ChatGPT, Perplexity and Google AI can read, trust and cite your site.',
  h1: 'Best AEO Services for WordPress - Get Your Site Cited by AI Search',
  lede: 'Your plugin has given you a green light, and ChatGPT still doesn\'t mention you. The plugin can\'t see whether your host is turning AI robots away, and it can\'t decide what you should be known for. We\'re an [AEO firm](/) that does both on WordPress sites, then rewrites the posts that matter.',
  cta: 'Book my free WordPress site check', terms: ['WordPress', 'WordPress AEO', 'AEO services'],
  blocks: [
    ['answer', {
      tag: 'In short', q: 'Why would AI skip a WordPress site that scores well?',
      a: 'We look for three things. Something outside WordPress, such as the host or a firewall, may be turning AI robots away. Your theme and plugins may be giving machines conflicting facts about you. Or the answer is on your site already, twelve paragraphs down, in one of ten posts about the same subject. AEO (Answer Engine Optimization) here means finding out which it is, then fixing it.',
      more: ['You can check the first one yourself in about a minute, and the test comes next. If you run a shop on the same site, [the WooCommerce page](/aeo-woocommerce) covers that half.'],
      facts: [
        ['Your plugin', 'Keep it. We work alongside it'],
        ['Your theme and builder', 'They stay too'],
        ['Access we need', 'An Editor login is enough for most of the work'],
        ['Price', '[Three monthly plans, all public](/Pricing-page)']]
    }],
    ['code', {
      tag: 'A one-minute test', h: 'Ask your own site for a page, pretending to be ChatGPT',
      p: 'Open Terminal on a Mac, or send this to whoever looks after your site. Ask for a page as a visitor, then as OpenAI\'s search robot. Repeat it with GPTBot, ClaudeBot and PerplexityBot.',
      li: ['**200** means the page was handed over', '**403** means somebody said no', '**429** means "too many requests", which on your very first try is a clue'],
      src: ['OpenAI\'s list of its robots', 'https://developers.openai.com/api/docs/bots'],
      file: 'Terminal, with your own address in place of ours',
      lines: [
        [' ', '# as an ordinary visitor'],
        [' ', 'curl -s -o /dev/null -w "%{http_code}" \\'],
        [' ', '  https://yoursite.example/services/'],
        ['+', '200'],
        [' ', ''],
        [' ', '# as the robot behind ChatGPT search'],
        [' ', 'curl -s -o /dev/null -w "%{http_code}" \\'],
        [' ', '  -A "OAI-SearchBot" \\'],
        [' ', '  https://yoursite.example/services/'],
        ['-', '403']]
    }],
    ['field', {
      tag: 'Who else is on the door', h: 'WordPress doesn\'t turn AI robots away by itself. Something around it does',
      p: 'The robots.txt that WordPress writes for you [closes only the admin folder](https://raw.githubusercontent.com/WordPress/wordpress-develop/trunk/src/wp-includes/functions.php). Any other block comes from a plugin, the host or a firewall. One caution about the test: some firewalls reject anybody who only pretends to be a robot, so treat a 403 as a question for your host. The server log has the final say.',
      items: [
        {t: 'WP Engine limits some bots for everyone', p: 'In spring 2026 Search Engine Land published the investigation of one site where GPTBot and ClaudeBot kept getting 429 errors. They came from the host. WP Engine confirmed that it has platform-wide limits which can\'t be lifted for a single bot. Cached pages still got through.', src: ['Search Engine Land', 'https://searchengineland.com/managed-wordpress-blocking-ai-bots-476510']},
        {t: 'Kinsta leaves the choice to you', p: 'Its bot protection is off until somebody turns it on. Choose "Block AI crawlers" and it stops all of them, including the verified ones you\'d want. Ask whether a colleague ticked that last year with good intentions.', src: ['Kinsta docs', 'https://kinsta.com/docs/wordpress-hosting/mykinsta-tools/wordpress-tools-bot-protection/']},
        {t: 'Cloudflare split one switch into three', p: 'In July 2026 "Block AI bots" became separate settings for search, training and agents. Look at yours in the dashboard. We wouldn\'t rely on the default, because Cloudflare\'s own pages describe it differently.', src: ['Cloudflare changelog', 'https://developers.cloudflare.com/changelog/post/2026-07-01-ai-traffic-options/']},
        {t: 'Your host isn\'t here? Send them this', p: '"Do you limit GPTBot, OAI-SearchBot or ClaudeBot on my plan, at any level I can\'t see?" Word it that way, or you\'ll get an answer about robots.txt. Pressable, for one, says it [doesn\'t block AI robots by default](https://pressable.com/knowledgebase/disallowing-gptbots-from-accessing-your-site-content/).'}]
    }],
    ['table', {
      tag: 'Plugin or person?', h: 'What your plugin handles, and where it runs out',
      p: 'Plugins have improved, and a fair comparison has to say so. Some of what agencies used to charge for is now a checkbox.', hl: 2,
      head: ['The job', 'A good plugin', 'Us'],
      rows: [
        ['Meta descriptions and basic schema', 'Yes, and you need one. WordPress alone [prints neither](https://raw.githubusercontent.com/WordPress/wordpress-develop/trunk/src/wp-includes/default-filters.php).', 'We check that only one plugin is doing it, and that it has your company right.'],
        ['An llms.txt file', 'Yoast has it [in the free version](https://yoast.com/features/structured-data/schema-aggregation/), switched off at first.', 'Your call. It\'s harmless, and [Google says it doesn\'t use it](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide).'],
        ['Seeing whether AI mentions you', 'Yes, on a paid plan. Yoast\'s [AI Brand Insights](https://yoast.com/product/yoast-seo-ai-plus/) scans your brand every week in ChatGPT, Perplexity, Gemini and Claude.', 'We test your buyers\' questions, save the answers, and then change the pages behind them.'],
        ['Noticing that your host blocks a robot', 'No. The robot is stopped before WordPress hears about it.', 'We test, read the logs and take it up with the host.'],
        ['Deciding what you should be known for', 'No. It scores the page in front of it.', 'We look at who gets named today and choose the questions you can win.'],
        ['Turning ten old posts into one good one', 'It can give each of the ten a score.', 'Our writers do it, and you approve the result.']],
      note: 'If all you want is a number each week, buy the plugin. It costs less than we do.'
    }],
    ['prose', {
      tag: 'Old posts', h: 'You have 400 posts. Around 30 of them matter',
      p: 'An older site usually contains the answer. The trouble is that it contains it nine times, a little differently each time.',
      body: [
        {h: 'Start where the money is', p: 'We list the 20 to 40 posts and pages closest to a sale and start at the top: services, prices, comparisons, and whatever people ask right before they call. Everything else can wait, and some of it can go.'},
        {h: 'Ten posts on one question become one', p: 'With several to choose from, an assistant may well quote the one from 2019 with the old price in it. We keep the strongest address, move the useful parts of the others into it, and redirect the rest.'},
        {h: 'The answer goes first', p: 'The background can stay. It just moves underneath. We have a longer piece on [rewriting existing pages for AI answers](/Blog-Page/ai-search-content-optimization) if you\'d like to try one yourself.'},
        {h: 'Nobody is called "admin"', p: 'Every post gets a real author with a bio and a profile somewhere other than your own site. For a clinic or a law firm this matters to human readers too.'},
        {h: 'The date changes when the facts change', p: 'We don\'t touch "last updated" to make a post look fresh. If the price, the law or the advice is different, it gets a new date.'}]
    }],
    ['score', {
      tag: 'Ten minutes', h: 'Open your best post and choose View Source',
      p: 'Pick the post you\'d most like AI to quote. Tick what is true of it.', end: 'A clean post. Now check that the same is true of your services pages.',
      items: [
        ['A sentence from every tab and accordion is in the source', 'Search for one. Some page builder widgets add that text later with a script. If it isn\'t there, swap the widget.'],
        ['Your company is described once', 'Search for "Organization". The theme, the plugin and a review widget may each print their own version. Pick an owner and switch the others off.'],
        ['The first paragraph answers the title', 'Cover everything below it with your hand. Would a stranger have their answer?'],
        ['The author is a person', 'With a job title, and a link to somewhere that confirms it.'],
        ['Every figure has a year or a source beside it', '"Recent studies show" doesn\'t count as either.'],
        ['No other post answers the same question', 'Search your own site for the main phrase. Three results means you have merging to do.'],
        ['It says what you sell', 'A helpful post that never mentions your service can win you a citation and no customer.']]
    }],
    ['asks', {
      tag: 'Who gets named', h: 'The questions behind your next inquiry', p: 'We wrote these for the organizations we\'d expect to find on WordPress: firms, clinics, associations. Swap in your own trade.',
      items: [
        ['Best estate planning lawyer in Auckland for a family trust', 'A service, a city and a situation. A page called "What we do" matches none of them.'],
        ['Physiotherapy clinic in Leeds that treats running injuries and is open on Saturdays', 'If your opening hours are in an image, they might as well not be there.'],
        ['Which associations run accredited project management courses online, and what do members pay?', 'If the prices sit in a two-year-old PDF, expect another association to get the mention.'],
        ['My WordPress site is blocked for ChatGPT but robots.txt looks fine. What else could it be?', 'Maybe this is your question. See whether the answer mentions your host.']]
    }],
    ['band', {
      tag: 'Don\'t mix them up', h: 'The AI inside WordPress is a different subject',
      p: ['WordPress 7.0, released in spring 2026, [added an AI client](https://make.wordpress.org/core/2026/03/24/introducing-the-ai-client-in-wordpress-7-0/), and a [separate plugin](https://wordpress.org/plugins/mcp-adapter/) lets AI tools work with whatever you mark as public. They can make the site easier to run. Neither one gets it cited.',
        'The green light in your editor is similar. It tells you the post follows the plugin\'s rules. ChatGPT never sees the light. It sees the page, if the host lets it in.']
    }],
    ['steps', {
      tag: 'Working together', h: 'How we work inside a site that other people also use', p: 'Your developer, your marketing person and your host all have a say. We plan around them.',
      items: [
        ['Week 1', 'Test the door, then ask the questions', 'Robot access on your main pages, and your buyers\' questions put to the assistants. You get both results, including the embarrassing ones.'],
        ['Weeks 2 to 4', 'One set of facts', 'Duplicate schema comes out, authors go in, and the first rewritten pages arrive as drafts. Nothing is published until you say so.'],
        ['Months 2 and 3', 'Merge, rewrite, redirect', 'We work down the list of posts that matter and write the pages you never had. First citations usually come 30 to 60 days in.'],
        ['After that', 'Same questions, every month', 'A weekly report shows who was named and what we changed. When an assistant changes how it reads or cites pages, we tell you whether your site needs anything. Mostly that means editing a page. It rarely means installing something.']]
    }]
  ],
  related: [
    ['chatgpt-seo-aeo', 'How ChatGPT chooses who to name', 'It looks in different places on free and paid accounts.'],
    ['law-firm-aeo', 'AEO for law firms', 'Many of the same problems, plus the bar rules.'],
    ['healthcare-aeo', 'AEO for clinics and healthcare', 'Authors and sources count for more there.'],
    ['aeo-webflow', 'AEO for Webflow sites', 'Worth a read if you\'re weighing up a move.'],
    ['Blog-Page/answer-engine-optimization-technical-audit', 'The 47 checks in our technical audit', 'For your developer.'],
    ['aeo-audit', 'Ten checks for any website', 'Three of them take a minute on WordPress.']],
  faq: {h: 'Questions about plugins, hosts and old posts', p: 'The plugin question comes first because everybody asks it.', q: [
    ['My plugin says it does AEO now. Why would I need you?', 'For the parts that need judgment. A plugin can add a file, flag a missing field and, on some paid plans, tell you that AI doesn\'t mention you. It can\'t know that your firm wants fewer house sales and more trust work, or write the page that brings them in.'],
    ['Should we block GPTBot?', 'That\'s a decision about training, and it\'s yours. The one to leave alone is OAI-SearchBot, because [ChatGPT\'s search and shopping results depend on it](https://kinsta.com/blog/ai-crawlers-wordpress/). Check that one plugin or host setting isn\'t blocking both when you only meant the first.'],
    ['The new Accordion block doesn\'t add FAQ schema. Should we?', 'Google stopped showing FAQ results on 7 May 2026, so there is nothing to gain there. If you want the markup for other machines, WordPress publishes [a small snippet for it](https://developer.wordpress.org/news/snippets/schema-org-microdata-for-accordion-block-faqs/). We\'d spend the time on better answers.'],
    ['Will you install more plugins?', 'We try to leave you with fewer. Each one that prints schema is another chance for your site to contradict itself. If something does need adding, you\'ll hear what it is and why before it goes in.'],
    ['Can you do this inside our page builder, without a rebuild?', 'Yes. We edit the text and structure of the pages you have. If a particular widget hides its text from the page source, we replace that widget and leave the design alone. Tell us which builder and version you use when you book, so we can look at it first.'],
    ['We have hundreds of posts. Which plan do we need?', 'You need far fewer of them than you have. Core ($1,999 a month) improves 7 existing pages, Pro ($2,999) 15 and Elite ($4,499) 30, and each adds new pages every month. Nobody can guarantee a citation at any price, so start with the smallest plan that covers the pages you earn from.']]},
  c: {h: 'We\'ll check whether AI can get in', p: 'Bring your address and the name of your host. On a free call we test the main AI robots against your site, ask a few of your buyers\' questions, and tell you which problem you actually have.'}
};
