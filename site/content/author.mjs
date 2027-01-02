// The person behind the articles, and how we write. AUTHOR feeds the author page, bylines, author box, feed, facts.json, llms.txt and the schema.
// Only put things here that are true and that a reader could check. Talks, certificates, press and other profiles go in once Tanuj confirms them.
const S = 'https://aeoagencyservices.com', ORG = {'@id': S + '/#organization'};
const email = '[info@webofpicasso.net](mailto:info@webofpicasso.net)';

export const AUTHOR = {
  name: 'Tanuj Sarva', role: 'Founder and CEO', path: 'author/tanuj-sarva', linkedin: 'https://www.linkedin.com/in/tanuj-sarva/',
  title: 'Tanuj Sarva, Founder of Web of Picasso | Profile and Articles',
  desc: 'Tanuj Sarva founded Web of Picasso in 2019 and writes about Answer Engine Optimization. Read the profile, browse every article, or get in touch.',
  bio: [
    'Tanuj founded Web of Picasso in 2019 and still runs it. The company helps brands get found, trusted and chosen, and its one specialty is [Answer Engine Optimization (AEO)](/): getting a client named when a buyer asks an AI assistant who to hire.',
    'The team has worked with 40+ brands and generated 100,000+ AI citations for them. Tanuj is the author of the articles on this site, which are written for people deciding whether AI visibility is worth paying for, and who to trust with it.'],
  // shown at the end of every article
  box: 'Tanuj founded Web of Picasso in 2019 and still runs it. Answer Engine Optimization is the only thing the agency does, and it has worked with 40+ brands.',
  work: {h: 'What Tanuj works on', p: 'One subject, from a few sides: what has to be true about a company before an AI assistant will name it.', li: [
    'Getting brands named and cited by [ChatGPT](/chatgpt-seo-aeo), [Perplexity](/perplexity-seo-aeo) and [Google AI Overviews](/google-ai-overviews-aeo)',
    'Writing and restructuring pages [so an assistant can quote them](/Blog-Page/ai-search-content-optimization)',
    'Schema markup and the [technical checks](/Blog-Page/answer-engine-optimization-technical-audit) that come before any writing',
    'Measuring [whether AI visibility is paying off](/Blog-Page/geo-agency-roi-calculator-metrics-we-track-for-client-success)',
    'How agencies [price this work](/Blog-Page/aeo-pricing-models-19-ways-agencies-structure-costs), and [what to ask before you hire one](/Blog-Page/how-to-choose-an-aeo-agency-critical-questions-for-b2b)']},
  facts: n => [['Role', 'Founder and CEO, [Web of Picasso](/About-page)'], ['Company founded', '2019'], ['On LinkedIn', '[linkedin.com/in/tanuj-sarva](https://www.linkedin.com/in/tanuj-sarva/)'], ['Articles on this site', String(n)], ['Contact', `${email}, or the [contact form](/Contact-Page)`]],
  list: {tag: 'Articles', h: 'Everything Tanuj has written here', p: 'Newest first in each group. An update date moves only when the text has really changed: see [how we write and update these guides](/how-we-write).',
    g: {Strategy: 'What to do, and in what order', 'Agency guides': 'Who to hire, and what to ask them', 'Pricing and ROI': 'What it costs, and what comes back', Tools: 'What to track with'}},
  // the subjects above, in the words machines know them by
  knows: ['Answer Engine Optimization (AEO)', 'Generative Engine Optimization (GEO)', 'AI search visibility', 'ChatGPT', 'Perplexity', 'Google AI Overviews', 'Schema markup']
};

/* One person, one @id. Every page repeats the short form, because search engines read each page on its own; the author page has all of it. */
export const person = full => ({'@type': 'Person', '@id': `${S}/${AUTHOR.path}#person`, name: AUTHOR.name, url: `${S}/${AUTHOR.path}`, jobTitle: AUTHOR.role, worksFor: ORG, image: S + '/img/tanuj-full.webp', sameAs: [AUTHOR.linkedin],
  ...(full ? {description: AUTHOR.bio[0].replace(/\[([^\]]+)\]\([^)]+\)/g, '$1'), knowsAbout: AUTHOR.knows} : {})});

export const EDITORIAL = {
  path: 'how-we-write', title: 'How We Write: Sources, Updates and Corrections | Web of Picasso',
  desc: 'Who is responsible for our articles, where the facts come from, how we label our own client figures, what moves a date, and how to report a mistake.',
  shape: 'bird,nib', h1: 'How we write our guides',
  lede: 'Who answers for what you read here, where the facts come from, what moves a date, and where to write when we get something wrong.',
  who: {tag: 'Who', h: 'One person answers for what we publish',
    a: '[Tanuj Sarva](/author/tanuj-sarva), who founded Web of Picasso in 2019, is the author of our articles and is responsible for what this site says.',
    p: 'We write for people deciding whether AI visibility is worth paying for, and who should do the work.',
    facts: [['Author', '[Tanuj Sarva](/author/tanuj-sarva), founder and CEO'], ['Publisher', '[Web of Picasso](/About-page), an AEO agency'], ['What we sell', 'AEO services. [Our prices are public](/Pricing-page)'], ['Corrections', email]]},
  how: {tag: 'Sources', h: 'Where the facts come from', body: [
    {h: 'Studies and statistics', p: 'We name whoever published the number, in the sentence or under the chart, and link to it where we can.'},
    {h: 'Prices', p: 'Prices for tools and agencies change faster than articles do. Use the ranges to plan, then ask the company for its price today.'},
    {h: 'Figures from our own clients', p: 'The sentence says they are ours, as in "our clients average about a 400% increase in AI citations." They come from the AI answers we test and save every month.'},
    {h: 'Made-up examples', p: 'Oakfold, Kestrel, Tidemark and Plainworks don\'t exist. We invented them so we can show you an AI answer without putting words in a real company\'s mouth.'}]},
  sell: {tag: 'Our standard', h: 'The answer comes first', p: [
    'Every guide starts from questions real buyers ask, including the ones Google shows under "People also ask". The first sentence answers them.',
    'Then come the reasons, the numbers and the sources, so you can check them and act the same day. If you are choosing an agency, take [these 21 questions](/Blog-Page/how-to-choose-an-aeo-agency-critical-questions-for-b2b) into the call.']},
  after: {tag: 'Readers, dates, mistakes', h: 'Before and after we publish', items: [
    ['spark', 'Who we write for', 'The person who has to choose, pay for it and explain it to a boss. If a paragraph helps none of the three, it goes.'],
    ['clock', 'What the dates mean', 'Every article shows the day it was first published and the day it last changed. The first date stays put. The second moves only when at least three lines and 3% of the text are different. Fixing a typo doesn\'t move it.'],
    ['ans', 'Found a mistake?', `Write to ${email} or use the [contact form](/Contact-Page). Send the address of the page, the sentence, and a better source if you have one. If your company is in one of our guides and we got it wrong, please do the same.`]]}
};
