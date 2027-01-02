// Copy for the pages that have their own sections. Every claim comes from the original site or from how the service is sold today.
// The companies in examples (Oakfold, Kestrel, Tidemark, Plainworks) are made up.

/* ---------- homepage: what usually gets left out ---------- */
// short versions for pages where people decide; `rows` picks lines from the full list below
export const VS_SHORT = {
  price: {tag: 'What the price covers', h: 'Included with us, often missing elsewhere', p: 'Five things worth asking about before you compare monthly fees.', rows: [0, 2, 3, 6, 7]},
  book: {tag: 'While you are choosing', h: 'What to check before you choose', p: 'Five things that decide whether the work gets you named, and how we answer each one.', rows: [0, 1, 3, 5, 8]}};
export const VS = {
  tag: 'Before you choose anyone', h: 'What most AEO offers leave out', p: 'Software tells you there is a problem. General marketing agencies with AEO added on fix part of it. Run down the list and see what is missing.',
  cols: ['AI tracking software', 'General agency with AEO added', 'Web of Picasso'],
  rows: [
    ['Shows which questions name you, and which name someone else', 2, 1, 2, 'Every answer saved for you to read'],
    ['Writes the pages assistants quote', 0, 2, 2, 'New pages every month, on every plan'],
    ['Sets up schema, titles and internal links', 0, 1, 2, 'On 7 to 30 pages'],
    ['Works on the other websites AI reads', 0, 1, 2, 'Outreach, reviews and directories, from Pro'],
    ['Does AEO and nothing else', 0, 0, 2, 'The whole company is built on it'],
    ['Puts its prices on the website', 1, 0, 2, 'Three plans, all public'],
    ['Shows its work every week', 1, 1, 2, 'A report, and a live client portal'],
    ['Asks before anything goes live, and leaves you owning it', 0, 1, 2, 'You approve it, and it stays yours'],
    ["Tells you plainly that no one can guarantee a citation", 0, 1, 2, 'The AI decides. We improve the odds']],
  word: ['Not usually', 'Sometimes', 'Yes'],
  note: 'Based on how these services are commonly sold. Individual companies differ, so ask them the same nine things.'};

/* ---------- our method: three layers. Shown on Why Choose Us, listed in facts.json and llms.txt ---------- */
export const LAYERS = {tag: 'The Web of Picasso difference', h: 'Three layers. Most agencies sell one.', p: 'Ranking a page and being named in an answer are different problems. We work on all three layers for every client. Select one to see what we do there.',
  l: [
    {n: 'Retrievability', q: 'Can AI read, quote and credit your pages?', p: 'Search engines rank pages. Assistants quote passages. Each page has to be readable, quotable and clearly yours before anything else can work.',
      li: ['Crawler access for ChatGPT, Claude, Perplexity, Google and Bing, checked again when new robots appear', 'Answer-first openings and question-shaped headings on every page we touch', 'Schema that states who you are, what you sell and what each page answers', 'Honest update dates, so an assistant can tell fresh from stale'],
      t: 'Ask an assistant to open your pricing page and name your cheapest plan.', a: ['How we set this up', '/aeo-implementation-services'], m: ['........', '.######.', '........', '.####...', '........', '.######.', '.###....', '........']},
    {n: 'Entity authority', q: 'Does AI know you well enough to name you?', p: 'An assistant is careful with a company it can\'t place. When your name, price or category changes from one website to the next, the rival with the clearer story gets the mention.',
      li: ['One name, description, founder and address, stated the same way everywhere', 'Company schema linked to the profiles that prove it', 'Wrong facts traced to where they started, and corrected there', 'Named experts behind your content, with profiles a machine can follow'],
      t: 'Ask "What does [your company] do, and for whom?" Then count the mistakes.', a: ['What our audit looks for', '/aeo-audit'], m: ['...##...', '..####..', '...##...', '........', '..####..', '.######.', '.######.', '........']},
    {n: 'Corroboration', q: 'Who else vouches for you?', p: 'Your website can say you are the best. An assistant wants to hear it from somebody else: a review, a directory, an article, a discussion.',
      li: ['Outreach to articles that name your competitors and leave you out', 'Review and directory profiles built, completed and kept current', 'Comparison pages with a reason beside every name', 'Reddit, Quora and G2 discussions worth answering, in your own voice'],
      t: 'Ask for the best companies in your category and open the sources. How many mention you?', a: ['How we get you recommended', '/generative-engine-optimization'], m: ['#......#', '.#....#.', '..#..#..', '...##...', '...##...', '..#..#..', '.#....#.', '#......#']}],
  end: 'Every client starts with a check of all three layers, so you know which one is holding you back. How far we build each of them depends on [your plan](/Pricing-page).', btn: 'Check my three layers'};

/* ---------- ChatGPT ---------- */
export const WHYX = {tag: 'Before you choose', h: 'Seven questions to ask any AEO agency', p: 'Take these to every call you book. If an answer is vague, that tells you something.', q: [
  ['Is AEO your main job, or an extra?', '[AI search optimization](/) is the only thing we do. Every person, process and report here is built around it.'],
  ['Can I see your prices before I talk to sales?', 'Yes. They are on our [pricing page](/Pricing-page): three plans, compared line by line, with no setup fee.'],
  ['Who writes the content?', 'Our writers do, for the questions your buyers ask. Nothing goes live until you approve it, and everything we publish stays yours.'],
  ['How will I know it is working?', 'We test your buyers\' questions before we start, then again every month, and save every answer. You get a weekly report and a client portal with all of it.'],
  ['Who do I talk to when something changes?', 'Your dedicated AEO manager. You also get priority support.'],
  ['Do you guarantee citations?', 'No, and be careful with anyone who does. The AI decides what it cites. We improve your odds and show you the numbers.'],
  ['What do I keep after the first call?', 'A roadmap, and a [free AI visibility report](/free-ai-visibility-report) whenever you want one.']],
  line: {tag: 'The first 120 days', h3: 'What happens, and when', v: [['Week 1', 'We find the questions your buyers ask and who gets named today'], ['Weeks 2 to 4', 'Schema goes in, core pages get rewritten, first new pieces go live'], ['Day 30 to 60', 'Most businesses see their first AI citations'], ['Day 90', 'We ask every question again and compare the answers with week 1'], ['Day 120', 'More qualified leads, 3x for our enterprise clients']]}};
export const ABOUTX = {
  line: [['2019', 'Helping brands get chosen', 'Tanuj Sarva founds Web of Picasso to help brands get noticed, trusted and chosen online. That is still the job, and it is still what every plan is measured by.'], ['The method', 'We decode how AI makes a shortlist', 'We take answers apart, source by source, and turn what we find into a [three-layer method](/why-choose-us#layers): pages a machine can quote, facts it can check, and other websites that say the same.'], ['Today', 'One specialty, 40+ brands', 'We work on ChatGPT, Claude, Perplexity, Gemini and Grok, for clients from the United States to New Zealand, with 11+ industry awards along the way. What one answer teaches us goes into the next [AEO plan](/).']],
  name: {h: 'Why Picasso?', p: 'He spent years learning to draw a thing exactly as it looks. Then he worked out how to show what it is, from every side at once. An AI assistant needs the same from your brand: the whole picture, in a few clear strokes. Drawing that is our job.'},
  ttt: {tag: 'How we work', h: 'Triple T', p: 'Three rules behind every client account. Tap one to see what it means in an ordinary week.', t: [['Transparency', 'You see what we see.', ['Prices on the website', 'A report every week, in plain words', 'Every AI answer saved for you to read']], ['Teamwork', 'You always know who to call.', ['One AEO manager for your account', 'Writers who talk to your experts', 'Work planned with your developer, not around them']], ['Transformation', 'Something moves every month.', ['Pages rewritten, not just audited', 'Schema live on your site, not in a slide', 'Results counted in leads']]]},
  where: {h: 'Where to find us', rows: [['Office', '1600 Capitol Avenue, Cheyenne, WY 82001, USA'], ['Hours', 'Monday to Friday, 9:00 AM to 5:00 PM'], ['Clients', 'North America, Europe, Asia and Oceania'], ['Email', '[info@webofpicasso.net](mailto:info@webofpicasso.net)']]}};
export const PRICEX = {tag: 'What you are paying for', h3: 'Your first three months', v: [['Week 1', 'We ask your buyers\' questions, save every answer, and fix your brand facts'], ['Month 1', 'First pages optimized and first new pages live, once you approve them'], ['Every week', 'A report, and live progress in your client portal'], ['Every month', 'The same questions again, so you can see what moved'], ['Month 3', 'We look at what moved together and decide what comes next']]};

/* ---------- the free report ---------- */
export const REPORT = {
  title: 'Free AI Visibility Checker & Report: Who Does AI Name?', desc: 'Free AI visibility checker: enter your website and see 10 questions your buyers ask, who ChatGPT names, which sites it read, and what to fix. About a minute.',
  shape: 'bird,lens', h1: 'See what your buyers ask AI, and who it names',
  lede: "Enter your website. We work out the 10 questions your buyers are most likely to ask an AI assistant, put the top ones to ChatGPT while you wait, and show you who it recommends.",
  get: {tag: 'What you get', h: 'Three things you can use today', l: [['10 buyer questions', "The prompts worth winning in your market, in your buyers' words, each with the reason it's worth money."], ['Who gets named, and why', 'Live answers to the questions that matter most: which companies came up, in what order, and which websites the answer was built from.'], ['A fix list', 'Seven checks on your homepage that decide whether AI can read, trust and quote you.']]},
  see: {tag: 'A sample', h: 'What your free AI visibility report looks like', p: 'Part of a finished report for Oakfold, a made-up company that sells inventory software.',
    a: [['What is the best inventory software for a warehouse with 15 staff?', '', ['Kestrel', 'Tidemark', 'Plainworks'], 'a review site, a comparison article and Kestrel\'s pricing page'], ['Which inventory tools sync with my accounting software without a paid add-on?', 'You were named, number 2', ['Tidemark', 'Oakfold', 'Kestrel'], 'two help centers and a forum thread']],
    c: [[1, 'Access for AI assistants', 'ChatGPT, Perplexity, Claude and Gemini may all read the site.'], [0, 'Structured data', 'No schema on the homepage, so assistants have to guess what it sells.'], [0, 'A usable description', 'It says "Welcome to Oakfold". It should say what Oakfold sells, and to whom.']],
    r: {tag: 'Reading your result', h: 'What to do with what you see', p: 'Four answers are a snapshot. Our clients get 10 to 45 prompts optimized and monitored every month.', l: [['Named in none of them', 'Start with your own pages. Can AI read them, and is your price, your product and your kind of customer in the first lines?'], ['Named, but not first', 'Look at who was. Open the page the answer was built from and see what it says that yours doesn\'t.'], ['Named with a wrong fact', 'Find the website it read and correct it there first. That is what our [implementation work](/aeo-implementation-services) starts with.']]}},
  how: {tag: 'How it works', h: 'Three steps, and no call', l: [['We read your homepage', 'The public page, the same way an AI crawler does.'], ['We ask AI, live', "We put your buyers' questions to ChatGPT with web search on. We never mention your brand, so the answer is honest."], ['You see what came back', 'Without an email: one full answer, three of your ten questions and all seven homepage checks. Your email opens the rest.']]},
  faq: {h: 'Good questions about the report', p: '', q: [
    ['What does the free AI visibility report check?', 'Three things. Which ten questions your buyers are most likely to ask an assistant, who ChatGPT names when it is asked the top ones, and seven points on your homepage that decide whether AI can read and quote you.'],
    ['How is it different from a free AI visibility tracker?', 'A [tracker](/Blog-Page/free-aeo-trackers) watches questions you already know and gives you a score. This report finds the questions for you first, then shows you the real answers. Run it once to see where you stand, and use a tracker to follow what happens next.'],
    ['Does it work for a law firm, a clinic or a local business?', 'Yes, for any business with a public website. It reads what you do and where you do it, so a law firm gets the questions its clients ask and a shop gets the ones shoppers ask.'],
    ['Is it really free?', 'Yes. You can run it, print it and share it with your team. If you want help with what it shows, we do that for a living.'],
    ['Why do you ask for my email?', 'To send you the full report and, once, to ask whether it was useful. You can see part of it without giving us anything.'],
    ['How accurate is it?', 'The answers are live. We use the AI models behind ChatGPT, with web search on, so the app itself may word things differently. Answers also change from day to day and person to person, so read it as a snapshot. Our clients get the same questions tested every month.'],
    ['Can I check a competitor?', 'Yes. Enter their website instead of yours. It works the same way.'],
    ['Why does it describe my business differently than I would?', "It reads your homepage the way an assistant does. If the description is off, other assistants are probably making the same guess, and that is one of the first things worth fixing."]]},
  c: {h: "Rather have someone walk you through it?", p: "On a free call we run more of your buyers' questions, explain why each answer came out the way it did, and map out what to do about it."}};
/* the lower-commitment offer, as shown elsewhere on the site */
export const OFFER = {btn: 'Find my buyer prompts', h: 'Which questions should you be the answer to?', p: "Enter your website and we'll find 10 questions your buyers ask AI, then check who ChatGPT names. It takes about a minute and there's no call.",
  exit: {x: ['Before you go, see who AI names instead', "Enter your website. In about a minute you'll have 10 questions your buyers ask AI, and who ChatGPT recommends when they do."],
    price: ['Want to see where you stand first?', 'We check who ChatGPT names in your market, free, so you can pick a plan with the answer in front of you.'],
    book: ['No time for a call?', 'Get the short version on screen: 10 questions your buyers ask AI, and who it names. It takes about a minute.'],
    blog: ['How does your own site do?', "You've read how this works. Now try it on your website: 10 buyer questions, and who ChatGPT names for them."]}};
