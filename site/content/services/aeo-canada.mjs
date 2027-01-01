// Facts checked 1 January 2027. Each one shows its source on the page.
// The two French questions come from the research file. A Quebec French speaker should read them once.
const CB = 'https://competition-bureau.canada.ca/en/how-we-foster-competition/education-and-outreach/publications/product-canada-and-made-canada-claims';
export default {
  path: 'aeo-canada', group: 'markets', shape: 'ca', name: 'Canada', area: ['Canada'], card: 'English, French and the border', foot: 'AEO agency Canada',
  title: 'AEO Agency Canada | Get Named in Toronto and in Montréal',
  desc: 'AEO services in Canada, in English and French. We fix the pages AI mistakes for American, plan around Quebec\'s language rules and check every Canadian claim.',
  h1: 'AEO agency for Canada, where one question has two languages',
  lede: 'Ask ChatGPT something in French and it may do part of its research in English. Ask for a Canadian supplier and an American one can slip into the answer. We work on both problems: pages that hold up in each language, and details that leave no doubt which side of the border you\'re on.',
  cta: 'Book my free Canada visibility call', terms: ['AEO agency', 'AEO services', 'Canada'],
  blocks: [
    ['answer', {
      tag: 'The short answer', q: 'What does AEO in Canada involve?',
      a: 'AEO (Answer Engine Optimization) is the work of getting your company named when someone asks ChatGPT, Google AI or Perplexity who to buy from. In Canada that takes clear English pages, complete French pages if you take orders from Quebec, and the details that mark you as Canadian: your province, prices in CAD, the law that applies and who owns the company.',
      more: ['Canadian companies are among our clients today. If you sell only in English Canada, skip the French sections. The part about being taken for an American firm still applies to you.'],
      facts: [
        ['Canadians who use AI tools every week', 'Nearly half ([Toronto Metropolitan University](https://www.torontomu.ca/diversity/reports/ai-and-chat-use/), 1,700 adults, April 2026)'],
        ['Ads in ChatGPT', '[Running in Canada](https://www.mi-3.com.au/27-03-2026/openai-expands-chatgpt-ads-pilot-australia-new-zealand-and-canada) since April 2026, for people on the Free and Go plans only'],
        ['Our office', 'In Wyoming, two hours behind Toronto'],
        ['Plans', '[Three, with the prices shown](/Pricing-page) in US dollars']]
    }],
    ['asks', {
      tag: 'Real questions', h: 'What Canadians ask, and what a good answer needs', p: 'Each one contains a detail your own website may never mention.',
      items: [
        ['Which Canadian payroll providers support both Quebec and Ontario rules for a company of 60 people?', 'Two provinces in one question. "Works across Canada" answers neither.'],
        ['Quel logiciel de facturation gère la TPS et la TVQ pour un entrepreneur en construction à Laval?', 'The buyer names both Quebec taxes. Your French page should too.', {lang: 'fr', en: 'Which invoicing software handles GST and QST for a construction contractor in Laval?'}],
        ['Find Canadian-owned alternatives to US CRM software, with data stored in Canada', 'Who owns you and where the data sits are two separate facts. Write down both.'],
        ['Pourquoi ChatGPT me propose-t-il des entreprises américaines quand je cherche un fournisseur au Québec?', 'Anyone who types this has already been shown the wrong list.', {lang: 'fr', en: 'Why does ChatGPT suggest American companies when I look for a supplier in Quebec?'}],
        ['Who are reliable customs brokers in Windsor for small manufacturers shipping to Michigan?', 'A city, a size of client and a direction of travel. One paragraph could cover all three.'],
        ['Is this "Made in Canada" claim on a furniture site legit?', 'There is an official test for this, with percentages. It\'s further down the page.']]
    }],
    ['table', {
      tag: 'Same country, two languages', h: 'What changes when the question is in French', p: 'Google arrived later in French. ChatGPT often goes back to English on its own.', hl: 2,
      head: ['', 'Asked in English', 'Asked in French'],
      rows: [
        ['Google AI Mode', 'In Canada since August 2025.', '[Since October 14, 2025](https://blog.google/intl/fr-ca/produits/explorez-obtenez-des-reponses/le-mode-ia-est-maintenant-disponible-en-francais/), about two months later.'],
        ['Google AI Overviews', '[Since October 28, 2024](https://blog.google/intl/en-ca/products/explore-get-answers/ai-overviews-in-search-are-coming-to-canada/).', 'Left out at launch. We look at what your French buyers see today before we plan for it.'],
        ['What ChatGPT searches behind the scenes', 'English pages.', 'Both. In February 2026, [81.8% of French sessions](https://peec.ai/blog/chatgpt-searches-in-english-even-when-you-don-t) had at least one English search, says Peec AI, which sells tracking software. It counted French speakers everywhere. By late 2026 [Peec put the figure](https://peec.ai/blog) at about one in four for all non-English questions.'],
        ['News outlets it quotes', 'CBC, CTV and Global News lead.', 'Radio-Canada and La Presse lead. Even so, French outlets were cited in only 10% of answers about French stories.']],
      note: 'The news row comes from a [McGill study](https://mediatechdemocracy.com/files/publications/ai-news-audit_2026.pdf) of four assistants and 2,267 Canadian news stories, 756 of them French (March 2026). It measured news. We haven\'t found the same test for company recommendations, so we run it on your own questions.'
    }],
    ['prose', {
      tag: 'Quebec', h: 'What the province asks of your website', p: 'We are marketers, so read this as a list of things to raise with your lawyer.',
      body: [
        {h: 'French of equal quality', p: 'If you sell in Quebec, the content aimed at customers there, on your site and on your social pages, has to be available in French and be as good as the English. That is how the province\'s language office puts it. It\'s hard to see how a French menu on top of English pages would pass.'},
        {h: 'English brand names have their own test', p: 'Since June 1, 2025, a trademark in another language can appear in commercial advertising only if it counts as recognized under the Trademarks Act. Check your slogan as well as your name.'},
        {h: 'No office in Quebec?', p: 'How far the rules reach a company that only ships there is a question we couldn\'t find a clean answer to. We would sooner say so than guess. Ask counsel before you commit to a French site or decide against one.'},
        {h: 'Why this helps you with AI', p: 'The rule asks for a complete French page with the same facts as the English one. So does [Google\'s AI search](/google-ai-overviews-aeo), in effect, because it can only quote French that exists. You pay for that page once.'}],
      src: [['Office québécois de la langue française (PDF, in French)', 'https://www.oqlf.gouv.qc.ca/francisation/entreprises/memo-assistant-francisation/publications/fiche-medias-sociaux-sites-web-doc-publicitaires.pdf'], ['McCarthy Tétrault on trademarks', 'https://www.mccarthy.ca/en/insights/blogs/consumer-markets-perspectives/french-language-requirements-bill-96-and-june-1-2025-common-misconceptions']]
    }],
    ['fixes', {
      tag: 'The border problem', h: 'Four ways a Canadian company ends up looking American', p: 'Assistants read what is on the page. If the page doesn\'t say Canada, they guess.',
      items: [
        ['A .com address and a phone number', 'No province, no street, no business number. An assistant has to work out your country from the area code.', 'Province, postal address and business number in the footer, as text. A .ca address if you qualify, since [CIRA requires a Canadian presence](https://www.cira.ca/en/resources/documents/domains/canadian-presence-requirements-registrants/) and a foreign firm generally needs a Canadian company or registered trademark to get one.'],
        ['Your guide never names a Canadian law', 'Somebody asks about payroll or privacy. An American page answers, because it cites a statute and yours says "local regulations".', 'The province and the name of the act go in the opening lines, with a link to the government page.'],
        ['"Proudly Canadian", and that\'s all', 'Owned here, made here, or sold here? A buyer who cares will want to know which.', 'A short paragraph with the owners, the town where the work is done, and how much of it is done there.'],
        ['French that was written for Paris', 'In Quebec a quote is a soumission and an email is a courriel. Companies have a NEQ, and the taxes are TPS and TVQ.', 'A Quebec French speaker, from your team or agreed with you, writes or checks the final text, and you approve it. If the page began as a copy of the English one, we also check [the tag that can hide a translated page](/aeo-agency-europe).']]
    }],
    ['code', {
      tag: 'A two-minute repair', h: 'Forty-five of whose dollars?',
      p: 'A price on a .com site is easily taken for American money. Say which dollars in the sentence people read, then in the schema, where software reads it. Google [asks for no special markup](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) in its AI answers and this won\'t move you up a list. It removes a wrong guess.',
      li: ['"CAD" in the page title, so it shows before anyone clicks', 'Taxes named, because a buyer in Laval will ask about both', 'The same currency code in the schema and in your online store\'s settings'],
      file: 'Oakfold (made up), the pricing page',
      lines: [
        ['-', '<title>Pricing | Oakfold</title>'],
        ['+', '<title>Pricing in CAD | Oakfold, Halifax</title>'],
        [' ', ''],
        ['-', '<p>Team plan: $45 a month</p>'],
        ['+', '<p>Team plan: CAD $45 a month, plus GST'],
        ['+', 'and QST in Quebec. Data stored in Canada.</p>'],
        [' ', ''],
        [' ', '{ "@type": "Offer",'],
        [' ', '  "price": "45",'],
        ['-', '  "priceCurrency": "USD" }'],
        ['+', '  "priceCurrency": "CAD",'],
        ['+', '  "eligibleRegion": "CA" }']]
    }],
    ['flip', {
      tag: 'The Canadian claim', h: 'Say how Canadian you are, in numbers', p: 'Two of these phrases have a legal threshold. Tap a card to see wording that would pass a fact check.', bad: 'Vague', good: 'Checkable',
      rows: [
        ['Made in Canada', 'Made in Canada with imported parts. 63% of our direct production costs are in Canada', 'Needs at least 51% of direct production costs here, plus a note such as "with imported parts"'],
        ['Product of Canada', 'Product of Canada. Maple, milling and finishing all in Quebec, 99% of direct costs', 'The bar here is 98% of direct production costs'],
        ['Proudly Canadian company', 'Owned by its two founders in Hamilton, Ontario. 34 staff, all in Canada. Motors come from Japan', 'Ownership and manufacture are different claims'],
        ['Customers love us', '4.6 from 212 customer reviews on Google. Our staff don\'t post reviews', 'Reviews by your own employees, unlabeled, can make you liable. Bell paid $1.25 million over this in 2015']],
      note: `From the Competition Bureau: [origin claims](${CB}), guidelines of March 7, 2025 (food has separate rules), and [reviews written by employees](https://www.canada.ca/en/competition-bureau/news/2024/01/online-reviews-posted-by-employees-businesses-could-be-liable.html). The companies and figures on the cards are made up. Your legal team has the last word on yours.`
    }],
    ['field', {
      tag: 'Why it matters now', h: 'The wording is worth an hour with your lawyer', p: 'More buyers are looking for Canadian goods, and more people can challenge the claim.',
      items: [
        {t: 'Shoppers are acting on it', p: 'In the first quarter of 2026, 27.6% of retailers told Statistics Canada that sales of Canadian products had grown over the past year. Directories have followed. CABUY lists about 60,000 products from 800 makers and keeps ownership apart from manufacture.', src: ['Retail Insider, November 2026', 'https://retail-insider.com/retail-insider/2026/11/cabuy-builds-directory-of-60000-canadian-made-products-as-buy-canadian-interest-grows/']},
        {t: 'A competitor can bring the case', p: 'Since June 20, 2025, private parties can ask the Competition Tribunal for permission to bring a case themselves. So a case can start with a rival who read your packaging.', src: ['Osler', 'https://www.osler.com/en/insights/reports/the-dramatic-expansion-of-private-enforcement-of-canadas-competition-laws/']},
        {t: 'The penalty can follow your revenue', p: 'For a misleading claim, a company can face up to $10 million or three times what it gained, whichever is greater. If the gain can\'t be worked out, it is up to 3% of worldwide revenue.', src: ['Competition Bureau', 'https://competition-bureau.canada.ca/en/deceptive-marketing-practices/types-deceptive-marketing-practices/penalties-and-remedies-non-compliance']},
        {t: 'Toronto has test data of its own', p: 'A 2026 study of who ChatGPT names among local firms covered 49 places, and 17 were in the Greater Toronto Area. Firms with few Google reviews did badly. The numbers are on [our page for US companies](/aeo-usa), and they apply to a roofer in Mississauga just as well.', src: ['PPC Land, October 2026', 'https://ppc.land/chatgpt-names-3-4-of-tested-local-firms-with-under-25-reviews-8ight-finds/']}]
    }],
    ['steps', {
      dark: 1, tag: 'Week by week', h: 'How one French page gets made', p: 'The English pages follow the same path, minus the third week.',
      items: [
        ['Week 1', 'Is it needed?', 'We ask your ten most valuable questions in English, then in French. If the French answers already name you, we say so and put the month into something else.'],
        ['Week 2', 'One fact sheet', 'Prices in CAD, provinces served, taxes, delivery times, ownership. Both versions are written from it, so they can\'t disagree later.'],
        ['Week 3', 'Written in French', 'A native speaker writes the page or corrects the draft until it reads like Quebec. It carries everything the English page does.'],
        ['Week 4', 'Your signature, then live', 'You approve it, and your lawyer too if you sell in Quebec. From then on we repeat the questions monthly. First citations tend to show within 30 to 60 days.']]
    }]
  ],
  related: [
    ['aeo-usa', 'What changes for US buyers', 'State licenses, the BBB and the FTC, for when you sell south.'],
    ['manufacturing-aeo', 'Getting a manufacturer named by part and spec', 'Spec sheets, tolerances and buyers who search by part.'],
    ['aeo-agency-europe', 'One company, five or six languages', 'The same job with more versions of every page.'],
    ['Blog-Page/ai-search-content-optimization', 'How to write a page AI can quote', 'The method behind both the English and the French version.'],
    ['Blog-Page/answer-engine-optimization-services', 'What an AEO package usually includes', 'Worth reading before you compare quotes.'],
    ['aeo-uk', 'Selling to Britain as well?', 'A word or two changes who is named.']],
  faq: {h: 'Questions from Canadian companies', p: 'Language, money and where we are.', q: [
    ['We only sell in English Canada. Do we need French?', 'Usually no. Spend the money on better English pages with CAD prices and the provinces you serve. The moment you take orders from Quebec the answer changes, for legal reasons first and for AI visibility second.'],
    ['Is a good English page enough to be quoted in French answers?', 'Sometimes, in ChatGPT. An agency analysis in [Search Engine Land](https://searchengineland.com/multilingual-websites-english-pages-ai-visibility-484251) found that ChatGPT opened English pages about 2.6 times more than expected, while Google\'s AI leaned slightly towards the local language. The sites were mostly Belgian, Dutch and French, so we test it for your market before we rely on it.'],
    ['What does an AEO agency cost in Canadian dollars?', 'We bill in US dollars: $1,999, $2,999 or $4,499 a month, with no setup fee. Your bank sets the exchange rate, so the CAD figure moves a little from month to month. French pages count towards the new pages in [your plan](/Pricing-page).'],
    ['You\'re in the US. Is that a problem?', 'For the calendar, no: our office is two hours behind Toronto and one ahead of Vancouver. For the French, it would be if we pretended otherwise. We agree with you who writes or checks it before the first French page is started.'],
    ['Can you make our site compliant with Bill 96?', 'No, and we\'d be careful with any marketing agency that says it can. We plan and publish the French content. Your lawyer confirms that the site, the trademarks and everything around them meet Quebec law.'],
    ['Should we have a page for each province?', 'Only where something differs. Payroll in Quebec and payroll in Ontario are two subjects, so they deserve two pages. Selling the same desk in Alberta and Nova Scotia needs one page and a delivery table.']]},
  c: {h: 'Does AI know you\'re Canadian?', p: 'On a free call we ask an assistant who you are, where you\'re based and who it would suggest instead. If you sell in Quebec, we ask again in French.'}
};
