// Facts checked 1 January 2027. Each one shows its source on the page.
// This page is indexed: keep path, title and h1 as they are. British spelling.
export default {
  path: 'aeo-agency-europe', group: 'markets', shape: 'eu', name: 'Europe', area: ['Europe'], card: 'Several languages, one company',
  title: 'Best AEO Agency Europe | Leading Answer Engine Optimization Services',
  desc: 'AEO agency Europe-wide companies use to keep every language in step, so ChatGPT, Google AI and Perplexity find one company with one set of facts.',
  h1: 'Best AEO Agency Europe: Top Answer Engine Optimization Services Europe',
  lede: 'Ask ChatGPT the same question in Munich and in Milan and you can get two different lists. Sometimes your own site is the reason: one language is complete, another is thin, and a third still shows last year\'s price. We get all of them telling the same story.',
  cta: 'Book my free European visibility call', terms: ['AEO agency Europe', 'AEO agency', 'AEO services'],
  blocks: [
    ['answer', {
      tag: 'In short', q: 'What does a European AEO agency do that a local one doesn\'t?',
      a: 'It makes several languages behave like one company. Any AEO (Answer Engine Optimisation) agency should get you named when a buyer asks ChatGPT or Google\'s AI for a supplier. Across Europe the extra work is in the joins: every language complete in itself, every subsidiary tied to the group, and results counted market by market.',
      more: ['If you sell in one country, you\'re on the wrong page. Ours on [Germany](/aeo-germany), [the Netherlands](/aeo-netherlands), [Sweden](/aeo-sweden) and [the UK](/aeo-uk) deal with local law and local sources. This one is for companies with two languages or more.'],
      facts: [
        ['Languages', 'The ones you sell in. A native speaker writes or checks the wording in each'],
        ['France', 'Google\'s AI answers only started there [on 22 July 2026](https://blog.google/intl/fr-fr/nouveautes-produits/explorez-obtenez-des-reponses/recherche-ia-apercus-mode/)'],
        ['Who uses AI', '32.7% of people in the EU used generative AI in a three-month period in 2025. Aged 16 to 24, it was 64% ([EU data portal](https://data.europa.eu/en/publications/datastories/artificial-intelligence-europe-how-ai-entering-everyday-life))'],
        ['Plans', 'Priced per month, not per country. [See what is included](/Pricing-page)']]
    }],
    ['score', {
      tag: 'Check your group', h: 'Do your countries back each other up?',
      p: 'Six things we look at first on a site with several languages. You can answer most of them from your desk.',
      end: 'Take the unticked ones to whoever runs the group site.',
      items: [
        ['The topics that sell are complete in every language', 'If the English page has prices, limits and examples and the Italian one has three paragraphs, they aren\'t the same page.'],
        ['Every page says which countries it serves', 'Otherwise an English page with prices in pounds ends up answering a buyer in Spain.'],
        ['There is one group page with every subsidiary on it', 'Legal name, country, register number and what each one sells. Without it, five subsidiaries look like five strangers.'],
        ['Each company\'s register entry can be found', 'The [e-Justice portal](https://e-justice.europa.eu/topics/registers-business-insolvency-land/business-registers-search-company-eu/general-information-find-company_en) searches registers across the EU, Iceland, Liechtenstein and Norway for free, and shows a European identifier (EUID) for each company. Put it on the group page and in your schema.'],
        ['No country site is switched off in Search Console', 'Since 31 August 2026 any site owner can [take a whole site out of Google\'s AI answers](https://blog.google/products-and-platforms/products/search/new-controls-website-owners/) with one switch. With six sites and six teams, someone may have tried it.'],
        ['Your report has a line for each language', 'If you only get a European average, ask for the rows behind it.']]
    }],
    ['chat', {
      id: 'aeeu', tag: 'One company, three stories', h: 'When your languages disagree, the buyer gets whichever page was read',
      p: 'The same question, asked in three languages. Oakfold is the same made-up company each time. Only its pages differ.',
      tabs: [
        ['<b>English</b> Kept up to date', 'en', 'Which inventory software suits a small warehouse?', '*Oakfold* fits teams of up to 20, with a flat monthly price and live stock counts.', 'Correct, because somebody looks after the English page', 'ChatGPT'],
        ['<b>Français</b> Two years old', 'fr', 'Quel logiciel de stock pour un petit entrepôt ?', '*Oakfold* convient aux équipes de 10 personnes maximum. Son prix n\'est pas indiqué.', 'Out of date. The limit is 20 now, and the price was never added in French', 'Google AI'],
        ['<b>Español</b> Home page only', 'es', '¿Qué software de inventario conviene a un almacén pequeño?', '*Kestrel* encaja en equipos pequeños y publica su precio. Oakfold aparece solo en la web de un distribuidor.', 'A rival is named first, because it has a full Spanish page', 'Perplexity']],
      note: 'An example we wrote to show the three usual states of a multilingual site. Yours may have a fourth.'
    }],
    ['code', {
      tag: 'The ten-minute check', h: 'Does your French page tell Google to ignore it?',
      p: 'Some group sites are built around one "main" language. Each translation then carries a canonical tag that points at the English page, which says, in effect, "read that one instead". Open the source of a translated page and search for "canonical".',
      li: ['Each language names itself as the main version', 'Every version lists all the others with hreflang, and they list it back', 'Countries, currency and delivery are written in the text as well, because no tag tells a buyer in Lyon that you don\'t ship there'],
      file: 'oakfold.example/fr/logiciel-stock',
      lines: [
        ['-', '<link rel="canonical"'],
        ['-', '  href="https://oakfold.example/en/stock-software">'],
        [' ', ''],
        ['+', '<link rel="canonical"'],
        ['+', '  href="https://oakfold.example/fr/logiciel-stock">'],
        ['+', '<link rel="alternate" hreflang="fr"'],
        ['+', '  href="https://oakfold.example/fr/logiciel-stock">'],
        ['+', '<link rel="alternate" hreflang="en"'],
        ['+', '  href="https://oakfold.example/en/stock-software">'],
        ['+', '<link rel="alternate" hreflang="es"'],
        ['+', '  href="https://oakfold.example/es/software-inventario">']]
    }],
    ['table', {
      tag: 'What was measured', h: 'Each assistant treats a second language in its own way',
      p: 'So the question "is English enough?" has a different answer depending on where your buyers ask.', hl: 2,
      head: ['Where', 'What the studies found', 'What it means for a group site'],
      rows: [
        ['ChatGPT', 'In [Peec AI\'s February 2026 data](https://peec.ai/blog/chatgpt-searches-in-english-even-when-you-don-t), 88.2% of sessions in Polish, 82.2% in Italian and 66.7% in Spanish included an English search. [Much lower](https://peec.ai/blog/ai-overviews-is-the-most-undertracked-ai-search-500-000-prompts-show-why) by the end of the year.', 'Keep a complete English version, even if nobody in Britain or Ireland buys from you.'],
        ['Microsoft Copilot', 'Sites with an English folder got 892 citations per 10,000 impressions. Sites without one got 585 ([Search Engine Land](https://searchengineland.com/multilingual-websites-english-pages-ai-visibility-484251), agency data).', 'The same English pages pay twice if you sell to companies that run on Microsoft.'],
        ['Google\'s AI answers', 'They lean slightly towards the language of the question, in the same agency data.', 'English won\'t stand in for a missing language here. Each market needs its own full pages.'],
        ['Local domains', 'In France, .fr sites took 16% of citations for French questions and 1.4% for English ones ([Weglot](https://www.weglot.com/blog/ai-search-citations-language-country), which sells translation).', 'Sources from inside a country count when people ask in its language. Get mentioned on some.'],
        ['Number of languages', 'Having more of them didn\'t bring more citations by itself. The topic had to be covered in both ([Weglot, via Search Engine Journal](https://www.searchenginejournal.com/international-ai-search-visibility-weglot-spa/599795/)).', 'Ten topics done fully in two languages beat fifty half done in six.']],
      note: 'One warning from Peec\'s own examples. Asked in Polish for the best auction sites, ChatGPT left out or buried Allegro, the market leader in Poland, and put eBay forward. Being the biggest at home doesn\'t protect you.'
    }],
    ['prose', {
      tag: 'France, summer 2026', h: '"Our French site got no AI traffic until last summer. What changed?"',
      p: 'Google did. If your European plan is older than that, it has a hole in it.',
      body: [
        'Google switched on AI Overviews and AI Mode in France on 22 July 2026. Germany had AI Overviews [from March 2025](https://blog.google/intl/de-de/produkte/suchen-entdecken/uebersicht-mit-ki-start/). For well over a year, a group with sites in both countries was comparing a market that had the feature with one that didn\'t, perhaps in the same spreadsheet.',
        {ul: [
          'French figures from before 22 July 2026 say nothing about how good your French pages are. There was nothing for them to appear in.',
          'If France lost budget because "AI doesn\'t bring anything there", that decision needs a second look.',
          'Comparing France fairly with your other markets only became possible from August 2026 on.']},
        {h: 'Why this matters outside France', p: 'Features reach European countries on different days, and one average for "Europe" hides that. It also hides the market where nobody names you at all. We report each language and each assistant on its own line, with the date a feature opened next to it.'}]
    }],
    ['field', {
      tag: 'Brussels', h: 'Four EU decisions to know about, and what they don\'t do for you',
      items: [
        {t: 'ChatGPT is now regulated as a search engine', p: 'It was named a very large online search engine under the Digital Services Act on 31 August 2026, with four months to comply, so the extra duties are starting now. Expect more openness about how the service works. It gives no company a right to be named.', src: ['Pinsent Masons', 'https://www.pinsentmasons.com/out-law/news/chatgpt-designated-large-online-search-engine-eu']},
        {t: 'Google was fined €890 million', p: 'Of that, €460 million was for favouring its own shopping, hotel, transport and sports results. The decision came on 23 July 2026 and Google is testing changes to those results in Europe. If you sell in one of those categories, look at your own results page again this quarter.', src: ['European Commission', 'https://digital-markets-act.ec.europa.eu/commission-fines-google-eur890-million-breaches-digital-markets-act-2026-07-23_en']},
        {t: 'The case about publishers\' content is still open', p: 'The Commission has been examining how Google uses publishers\' content in AI answers since 9 December 2025. We found no decision by 1 January 2027. If you publish for a living, don\'t plan around either outcome yet.', src: ['Press Gazette', 'https://pressgazette.co.uk/news/european-commission-google-ai-investigation/']},
        {t: 'One rule on reviews, 27 levels of enthusiasm', p: 'Fake reviews and hidden paid rankings are banned across the EU by the same directive. Each country enforces it in its own way. If an "independent" list wants a fee to include you, ask whether it says so on the page.', src: ['Directive 2019/2161', 'https://eur-lex.europa.eu/eli/dir/2019/2161/oj']}]
    }],
    ['asks', {
      tag: 'Try it', h: 'Questions that cross a border', p: 'None of these can be answered from a page about one country. If you cover several, one page should say so.',
      items: [
        ['Which packaging supplier can deliver to Poland, Italy and Austria with one contract?', 'Three countries and one contract. A page titled "Where we deliver, and on what terms" would do it.'],
        ['Quel prestataire logistique peut livrer en France, en Belgique et en Suisse pour une boutique en ligne de taille moyenne ?', 'Two of the three are in the EU and one isn\'t. Say how you handle that, in French.', {lang: 'fr', en: 'Which logistics provider can deliver in France, Belgium and Switzerland for a medium-sized online shop?'}],
        ['Quale software di magazzino funziona per un\'azienda con sedi a Milano, Lione e Monaco?', 'Asked in Italian, with offices in France and Germany. The Italian page has to mention the other two languages.', {lang: 'it', en: 'Which warehouse software works for a company with offices in Milan, Lyon and Munich?'}],
        ['Compare payroll providers that cover Ireland, Portugal and Belgium for 15 people in total', 'A small team in three countries. Firms that only list "Europe" on the coverage page give an assistant nothing to compare.']]
    }],
    ['steps', {
      dark: 1, tag: 'How it runs', h: 'Two languages first, then the rest', p: 'Starting everywhere at once is how sites end up half finished in six languages.',
      items: [
        ['Month 1', 'Choose ten topics and two languages', 'The ten are the questions that lead to a sale. The two are usually your home language and the market with the most to gain. We save today\'s answers in both.'],
        ['Month 2', 'Finish the pair', 'Both versions of each page say the same thing in full, each with the prices, terms and examples its own readers need. A native speaker signs off the wording.'],
        ['Month 3', 'Join up the companies', 'The group page, the register numbers, the schema and the tags. Then we ask every question again and compare the two languages.'],
        ['After that', 'Add one market at a time', 'The next language starts when the first two hold up. You keep everything we publish, in all of them.']]
    }]
  ],
  related: [
    ['aeo-germany', 'Germany: claims, Impressum and supplier directories', 'What to change before a page goes live in German.'],
    ['aeo-netherlands', 'The Netherlands: Dutch questions, English sources', 'Made for exporters.'],
    ['aeo-sweden', 'Sweden: where people really meet AI', 'Short, and mostly numbers.'],
    ['aeo-uk', 'AEO in the United Kingdom', 'English again, with its own regulator and its own words.'],
    ['google-ai-overviews-aeo', 'Getting into Google\'s AI Overviews', 'The assistant that cares most about local language.'],
    ['Blog-Page/ai-citations-and-mentions', 'How companies earn AI citations', 'The groundwork that is the same in every country.']],
  faq: {h: 'Questions from companies with more than one language', p: 'The awkward ones are in here too.', q: [
    ['What are the best AEO agencies in Europe?', 'Nobody keeps an official ranking, and many of the lists are written by agencies that put themselves near the top. That includes [our own comparison of agencies across Europe](/Blog-Page/european-aeo-agency-landscape-answer-engine-optimization-providers-across-eu), so read it with that in mind. Ask each one on your shortlist to show you saved AI answers in two of your languages. That sorts them quickly.'],
    ['One AEO agency for Europe, or one in each country?', 'One in each country if the countries run themselves and sell different things. One across all of them if you want the same method, one set of facts and figures you can compare. If you only sell in one place, a good local firm is usually the better choice, and we\'d tell you so.'],
    ['We sell in Germany, France and Spain. Do we start in all three?', 'No. Begin with two, including the one where you have customers and stories to publish. The third goes faster, because topics, company facts and page layouts are already settled. Starting in three with the same budget gives each of them a third of what it needs.'],
    ['Do we need a separate website for every country?', 'No. Folders on one domain are fine as long as each language is complete. Separate country domains make sense when you already have them, or when the businesses really are separate. Moving from one setup to the other is rarely the first thing to fix.'],
    ['Which languages do you work in?', 'The ones you sell in. For each, a native speaker writes or checks the final wording. It can be a colleague in your local office, which often works best because they know how customers talk, or somebody we agree on together before the work starts.'],
    ['What do AEO services cost across several languages?', 'The plans are $1,999, $2,999 and $4,499 a month, whatever the country. Each language version counts as one page, so the plan you need follows from topics times languages. [The plan comparison](/Pricing-page) has the page and question limits. Above those we\'d talk about a custom plan.'],
    ['How soon do results show?', 'First citations usually appear 30 to 60 days after the first finished pages go live, in the language you started with. Other languages follow as their pages do. We can\'t guarantee a place in any answer, in any language.']]},
  c: {h: 'Pick two of your countries', p: 'On a free call we ask an assistant the same question in both languages and put the answers next to each other. If your company looks like two different ones, you\'ll see where it splits.'}
};
