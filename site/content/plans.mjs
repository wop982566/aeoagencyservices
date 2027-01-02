// The plans. Cards, the comparison table, facts.json and llms.txt are all built from this file, so change prices here only.
export const TERMS = 'Pay monthly, or pay less for 3 or 6 months upfront. No setup fee. Nothing goes live until you approve it, and everything we publish on your site stays yours.';
// Paying ahead. Change the discounts here only: the switch, the totals, the questions, the booking notes and facts.json follow.
export const PREPAY = [{m: 3, off: 15}, {m: 6, off: 25}];
export const ahead = (price, off) => Math.floor(price * (100 - off) / 100);   // per month, rounded down to a whole dollar
export const PLANS = [
  {n: 'Core', price: 1999, who: 'You want to prove AEO works on two AI platforms first.', sum: 'Your site made clear and quotable, with every AI answer tested and saved.', li: [
    '**7** pages optimized with schema, titles and internal links', '**2** new pages or articles published each month', '**10** buyer prompts optimized and monitored every month', 'Any **2** AI platforms: ChatGPT, Claude, Perplexity, Gemini or Grok',
    'AI visibility baseline, retested every month', 'Brand facts fixed: one consistent name, founder and company details', 'Google and Bing index checks, and your llms.txt kept current', 'Client portal with live tasks, results and saved AI answers', 'Weekly report', 'Plain-language notes when Google or AI platforms change']},
  {n: 'Pro', price: 2999, top: 1, who: 'You are growing, and your buyers compare you with competitors before they call.', sum: 'Everything in Core, plus the work on other websites that AI tools read.', li: [
    '**15** pages optimized with schema, titles and internal links', '**4** new pages or articles published each month, including comparison pages', '**25** buyer prompts optimized and monitored every month', 'Any **4** AI platforms',
    'Outreach to articles that name your competitors but not you', 'Review and directory profiles built or refreshed', 'Monthly list of Reddit, Quora and G2 discussions worth answering', 'Quarterly strategy review']},
  {n: 'Elite', price: 4499, who: 'You want to own your category on every AI platform.', sum: 'Everything in Pro, with twice the pages and competitor tracking.', li: [
    '**30** pages optimized with schema, titles and internal links', '**6** new pages or articles published each month, including comparison pages', '**45** buyer prompts optimized and monitored every month', 'All **5** AI platforms', 'Competitor tracking: how often AI names your rivals compared with you']}];
// true = included, false = not included, a number draws a bar, text is shown as is
export const COMPARE = [
  ['On your website', 'doc', [
    ['Pages optimized', 'Schema, titles and internal links, so AI can tell what each page answers', 7, 15, 30],
    ['New pages or articles a month', 'Written for questions nobody has answered well yet', 2, 4, 6],
    ['Comparison pages', 'For buyers weighing you up against someone else', false, true, true],
    ['Brand facts fixed', 'One name, founder and set of company details everywhere', true, true, true],
    ['Google and Bing index checks', "AI tools lean on both. A page that isn't indexed can't be found", true, true, true],
    ['llms.txt kept current', 'A short guide to your site, written for AI', true, true, true]]],
  ['In the AI answers', 'ans', [
    ['Buyer prompts optimized and monitored every month', 'We work on your pages to win each one, and save every AI answer', 10, 25, 45],
    ['AI platforms', 'ChatGPT, Claude, Perplexity, Gemini and Grok', 'Any 2', 'Any 4', 'All 5'],
    ['Visibility baseline, retested monthly', 'So you can see what changed since day one', true, true, true],
    ['Competitor tracking', 'How often AI names your rivals compared with you', false, false, true]]],
  ['On other websites AI reads', 'globe', [
    ['Outreach to articles that leave you out', 'Pieces that name your competitors but not you', false, true, true],
    ['Review and directory profiles', 'Built if missing, refreshed if stale', false, true, true],
    ['Discussions worth answering', 'A monthly list from Reddit, Quora and G2', false, true, true]]],
  ['Working together', 'chat', [
    ['Client portal', 'Live tasks, results and saved AI answers', true, true, true],
    ['Weekly report', 'What we did, what moved, what comes next', true, true, true],
    ['Notes when platforms change', 'In plain language, from Google and the AI tools', true, true, true],
    ['Quarterly strategy review', 'We look back, then reset the plan with you', false, true, true],
    ['You approve before anything goes live', 'No surprises on your own site', true, true, true],
    ['You keep everything we publish', 'It is your site and your content', true, true, true]]]];
