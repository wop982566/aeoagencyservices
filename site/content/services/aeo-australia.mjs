// Facts checked 1 January 2027. Each one shows its source on the page. Title, h1 and path are kept from the page this replaces: people already find it.
export default {
  path: 'aeo-australia', group: 'markets', shape: 'au', name: 'Australia', area: ['Australia'], card: 'Two tests, two jobs',
  title: 'AEO Services Australia | Leading Answer Engine Optimization',
  desc: 'AEO services in Australia that treat two jobs separately: passing the ABN and licence check, and being the business ChatGPT, Gemini or Google AI suggests.',
  h1: 'Best AEO Agency Australia: Top Answer Engine Optimization (AEO) Services Australia',
  lede: 'Ask an assistant whether a solar installer is licensed and it reads government registers. Ask who you should use and it reads nearly everything else. Those are two different jobs. As an AEO agency we do the first one quickly, then spend most of our time on the second.',
  cta: 'Book a free Australian visibility call', terms: ['AEO agency', 'AEO services', 'Australia'],
  blocks: [
    ['answer', {
      tag: 'The short version', q: 'How does an Australian business end up in an AI answer?',
      a: 'By getting through two separate questions. "Can I trust them?" is answered largely from government sites, so your ABN, business name and licences have to line up. "Who should I use?" is answered from company websites, reviews and comparison articles. Passing the first wins you nothing on the second. AEO (Answer Engine Optimisation) has to cover both.',
      more: ['The split was measured in December 2026, when AISearch Global put 390 questions about 39 Australian industries to six AI tools. It sells AI search services and published the study itself, so read the figures as a strong hint. They do match common sense: nobody asks the tax office to recommend a plumber.', 'Some Australian agencies sell this as GEO or AI search optimisation. It is the same work. This page follows the order above: test yourself on the first job, then see where the second one is won.'],
      facts: [
        ['Trust questions: links to government sites', '51.5%'],
        ['"Who should I use": links to government sites', '4.7% ([AISearch Global, 31,970 answers](https://www.academia.edu/184447528))'],
        ['Australians using AI tools', '13.6 million people aged 14 and over in an average four weeks ([Roy Morgan, March quarter 2026](https://www.roymorgan.com/findings/10248-artificial-intelligence-ai-tools-usage-march-2026))'],
        ['Cost', '[Three plans with public prices](/Pricing-page), billed monthly']]
    }],
    ['score', {
      tag: 'Job one', h: 'Would you pass the trust check?', p: 'Anyone can look these up in ten minutes, and software does it faster. Tick what is true today.',
      end: 'The rest is mostly paperwork, and it comes before anything clever.',
      items: [
        ['ABN Lookup shows the name customers know you by', 'It [stopped collecting trading names in May 2012](https://abr.business.gov.au/FaqNames.aspx). If your brand is newer than that, it only appears once it\'s a registered business name with ASIC.'],
        ['One line in your footer has the ABN, the legal name and the brand', 'The invoice says one name and the ute says another. This line is where they meet.'],
        ['Your licence number is typed out', 'If it only exists inside a picture of a badge, it can\'t be searched or copied.'],
        ['The number links to the register it came from', 'Which one depends on your trade and your state: the QBCC, Service NSW, AHPRA, ASIC.'],
        ['Your .com.au belongs to the company that trades today', 'A .au name [needs an Australian presence](https://www.auda.org.au/au-domain-names/au-rules-and-policies/au-domain-administration-rules-licensing-2/): a company here, a foreign one with an ARBN, or an exactly matching trade mark. After a sale or restructure, check whose name it\'s in.'],
        ['Paid and gifted reviews say that they are', 'PhotobookShop [paid $39,600 in penalties](https://www.accc.gov.au/media-release/photobookshop-pays-penalties-for-influencer-reviews) over influencer reviews that weren\'t marked.'],
        ['Every price says whether GST is included', 'And which state or city it applies to, if that changes the number.']]
    }],
    ['chat', {
      id: 'aujobs', tag: 'Where job one stops', h: 'The licensed firm that never gets suggested',
      p: 'One homeowner, one assistant, two questions a day apart. Tidemark is a made-up bathroom renovator with a spotless record.',
      tabs: [
        ['<b>"Can I trust them?"</b> The name is in the question', 'en', 'Is Tidemark Bathrooms in Brisbane legit? Check the ABN and the licence.', 'Yes, going by the public record. *Tidemark Bathrooms* has an active ABN and a current QBCC licence, and I found no conditions on it.', 'Tidemark passes, with a buyer who had already heard of it', 'ChatGPT'],
        ['<b>"Who should I use?"</b> No name yet', 'en', 'Who should I use for a bathroom renovation in Brisbane, around $30,000?', 'I\'d get quotes from *Kestrel* and *Oakfold*. Kestrel publishes fixed prices from $24,000 including GST, and reviewers say Oakfold finished on the day it promised.', 'Tidemark isn\'t here. It did nothing wrong. It just never wrote down a price, and its reviews say "great job"', 'ChatGPT']],
      note: 'All three firms are invented, but the pattern isn\'t. New customers come from the second question, and a clean record hardly touches it.'
    }],
    ['table', {
      tag: 'Job two', h: 'Four assistants, four different reading lists', hl: 3,
      p: 'Who gets recommended depends on what gets read. ClickedOn, an agency, looked at the sources behind 34,846 answers to buying questions here in October and November 2026.',
      head: ['Assistant', 'Links to .au sites', 'What stands out', 'What we do about it'],
      rows: [
        ['ChatGPT', '58%', '27.1% of its links go to .gov.au sites. It cited Reddit 3 times in 8,401 answers.', 'Registers first, then your own pages. No time spent on Reddit.'],
        ['Gemini', '43%', 'Reddit is a source in 7.5% of its answers.', 'Find the threads where your customers already talk shop. More on [how Gemini picks sources](/gemini-aeo).'],
        ['Claude', '42%', 'More than half its links are to overseas sites, and few are to government.', 'Write the page that beats a British or American one on detail, with Australian rules in it.'],
        ['Perplexity', '28%', 'The least Australian of the four.', 'Get onto the international comparisons it reads, and say "Australia" and "A$" on your own pages.']],
      note: '[Reported by Mi3 on 30 November 2026](https://www.mi-3.com.au/30-11-2026/chatgpt-trusts-government-gemini-reads-reddit-clickedon-maps-where-ai-assistants-get). Of the sites cited for the same question, 79% were used by only one of the four, and 2% by all four. Company websites made up about 72% of everything cited, which is why most of our work still happens on yours.'
    }],
    ['fixes', {
      tag: 'Job two, in practice', h: 'Four ways a good firm loses the recommendation', p: 'You can have all seven ticks above and every one of these problems.',
      items: [
        ['Twice the reviews, and nothing in them', 'Two hundred people wrote "fantastic, highly recommend". None of them said what you did, where, or for how much, so there is nothing to repeat.', 'We help you ask every customer, happy or not, what the job was and how it went. Then we put the facts they mention most on your own pages.'],
        ['Hipages and ProductReview still describe the old you', 'The services you dropped are listed and the ones you added aren\'t. An assistant that finds two versions of you has to pick one.', 'We correct the profiles you already have before we open any new ones.'],
        ['Your product page could be American', 'It explains overtime and PTO. It never says award rates, casuals, super or BAS, so it doesn\'t look like the answer to a question that does.', 'We rewrite it around the words an Australian buyer types, and the rule behind each one.'],
        ['The lists were written without you', 'Somebody has already compared the firms in your trade, and the same five names keep coming up.', 'On our Pro and Elite plans we write to those editors with reasons and proof. We don\'t pay for places.']]
    }],
    ['steps', {
      dark: 1, tag: 'A correction', h: 'Australia isn\'t waiting months any more', p: 'This page used to say that new AI features get here months after the US. That is out of date, so here is the record.',
      items: [
        ['8 October 2025', 'Google\'s AI Mode', '[It opened here](https://blog.google/intl/en-au/products/explore-get-answers/ai-mode-in-australia/) almost seven weeks after New Zealand got it. That time the old rule held.'],
        ['17 April 2026', 'Ads in ChatGPT', '[They started](https://www.adnews.com.au/news/chatgpt-ads-start-in-australia-today) about two months after the US test. People on paid plans [never see them](https://openai.com/index/testing-ads-in-chatgpt).'],
        ['31 August 2026', 'AI figures in Search Console', 'Site owners everywhere got [a report on their own AI impressions](https://searchengineland.com/google-search-console-ai-performance-reports-and-search-generative-ai-control-rolling-out-globally-486269), and a switch that takes a site out of AI answers. We check yours isn\'t on by accident.'],
        ['December 2026', 'An assistant that phones you', 'Google\'s Gemini agent [came here in its first group of countries](https://blog.google/intl/en-au/products/explore-get-answers/the-new-gemini-agent-australia/). It can ring a business and ask for a quote.']]
    }],
    ['prose', {
      tag: 'Sydney, Perth or anywhere', h: 'When your city changes the answer', p: 'And when a separate page for it is a waste of money.',
      body: [
        {h: 'It matters if a state hands out the licence', p: 'A builder in Brisbane is checked on [the QBCC register](https://www.qbcc.qld.gov.au/about-us/our-lists-registers). In Sydney it\'s [the NSW licence check](https://www.service.nsw.gov.au/transaction/check-a-builder-or-tradesperson-licence). "Fully licensed Australia-wide" satisfies neither. If you work on both sides of the border, show both numbers and say which is which.'},
        {h: 'It matters if someone has to turn up', p: '"Which IT providers in Perth look after mining services companies and can be on site?" has only a few honest answers, and an east coast firm with an 08 number isn\'t one of them. If you have technicians in WA, say how many, and how far they\'ll drive.'},
        {h: 'It doesn\'t if you sell online', p: ['A cafe group in Melbourne choosing payroll software needs the same thing as one in Darwin. One full page will do more for you than eight thin ones with the city swapped. Google has a name for the thin kind, [doorway pages](https://developers.google.com/search/docs/essentials/spam-policies), and treats them as spam.', 'That is also why you won\'t find a Sydney version and a Melbourne version of this page.']}]
    }],
    ['asks', {
      tag: 'Spot the job', h: 'Which of the two is being asked?', p: 'Put one to ChatGPT, then open the links under the answer. You can usually tell from the sources.',
      items: [
        ['Is this solar installer in Brisbane accredited, and has the ABN been active for more than five years?', '**Job one.** Two facts, both on public registers. Add a company name before you ask.'],
        ['Which mortgage brokers in Parramatta are good for self-employed buyers?', '**Job two.** A broker page about self-employed borrowers has a chance. A page about "all your lending needs" doesn\'t. See [AEO for finance firms](/financial-services-aeo).'],
        ['Best payroll software for a cafe group in Melbourne with 90 casuals, including award rates?', '**Job two**, with a local rule inside that overseas products tend to skip.'],
        ['Compare three NDIS plan managers in Hobart, with fees and waiting time', '**Both.** Registration gets you considered. The fee and the waiting time get you compared, so publish both, with the date you last checked them.']]
    }],
    ['fit', {
      tag: 'Honest answer', h: 'Should you hire us for this?',
      yes: ['Customers research before they ring you, and one of them is worth thousands', 'You pass most of the check above and still don\'t get named', 'You can publish prices with GST, or a range', 'You\'ll sign off a page within a few days, because nothing goes live without you'],
      no: ['You failed most of the check. Fix that first. It costs little and you don\'t need us for it', 'You want a team who can visit your office', 'You need the phone to ring by Friday. Buy ads']
    }]
  ],
  related: [
    ['Blog-Page/best-aeo-agency-in-australia-top-answer-engine-optimization-companies', 'Fourteen agencies in Australia, side by side', 'Includes local firms you can sit down with.'],
    ['aeo-new-zealand', 'The same work across the Tasman', 'Another register, another set of sources, and a clash with customs.'],
    ['healthcare-aeo', 'AEO for clinics and health companies', 'For anyone whose licence sits with AHPRA.'],
    ['google-ai-overviews-aeo', 'How pages get into Google\'s AI answers', 'What Google says it looks at, and what it says you can ignore.'],
    ['Blog-Page/aeo-pricing-models-19-ways-agencies-structure-costs', 'How AEO agencies set their prices', 'Useful when three quotes look nothing alike.'],
    ['aeo-uk', 'AEO for UK companies', 'The rules there changed in June 2026.']],
  faq: {h: 'Questions from Australian owners', p: 'Straight answers, including the awkward ones.', q: [
    ['Will being on government registers get us recommended?', 'Not by itself. Registers carry the answer when someone checks up on you, and almost vanish when someone asks who to use. In the December 2026 study the share of government links fell from 51.5% to 4.7% between the two. You need the entry, and then you need something else.'],
    ['You aren\'t in Australia. Is that a problem?', 'It is if you want meetings in person, and [our list of agencies](/Blog-Page/best-aeo-agency-in-australia-top-answer-engine-optimization-companies) has local ones. We\'re a remote team with a US office. Nine to five there overlaps with Sydney by about two hours in January and not at all in July, and never with Perth. So we fix a call time with you before you start, and everything else runs through a shared portal and a weekly report.'],
    ['What do your AEO services cost for an Australian company?', 'The same as for anyone else: $1,999, $2,999 or $4,499 a month in US dollars, billed monthly, with no setup fee. Convert it at today\'s rate before you compare it with a local quote. [What is in each plan](/Pricing-page).'],
    ['Which assistants should we start with?', '[ChatGPT](/chatgpt-seo-aeo), then Gemini. Roy Morgan found that 45% of Australians aged 14 and over used ChatGPT in an average four weeks in early 2026, and 21% used Gemini. They also read very different sites, so the pair tells you more than either alone. The smallest plan covers two.'],
    ['Can we just buy an ad in ChatGPT?', 'You can, and it may bring clicks. But an ad sits apart from the answer, and only adults on the Free and Go plans [see ads at all](https://openai.com/index/testing-ads-in-chatgpt). Somebody whose employer pays for ChatGPT will only meet you if the answer names you.'],
    ['Can we keep the agency we already have?', 'Yes. They keep your ads, your site or your socials. We need someone who can publish approved pages, and that can be them. It helps if both sides agree early on who edits which page.'],
    ['How soon would we be named?', 'First citations usually come 30 to 60 days after the first pages go up. Job one moves faster, since it is mostly fixing records you already control. Nobody can guarantee the recommendation, and you should be wary of anyone who offers to.']]},
  c: {h: 'Find out which of the two jobs you need', p: 'Bring your ABN and one question a customer would ask. We\'ll run the trust question and the "who should I use" question live, and show you the sources behind each answer.'}
};
