// Facts checked 1 January 2027. PrestaShop behavior was read in its public source code; each fact links to the file or page it comes from.
export default {
  path: 'aeo-prestashop', group: 'platforms', shape: 'price', name: 'PrestaShop', card: 'Right part, right language',
  title: 'PrestaShop AEO Agency for Shops Selling Across Europe',
  desc: 'Older PrestaShop themes print part numbers that don\'t exist, and new languages start as copies. We fix both, then get your shop named in AI answers by country.',
  h1: 'PrestaShop AEO agency for shops that sell in several languages',
  lede: 'Your shop may be giving machines the wrong part number in five languages. PrestaShop is good software, but its older themes fill empty fields with guesses, and every new language begins as a copy of the old one. We clean up both, then work on getting you named country by country.',
  cta: 'Book my free PrestaShop call', terms: ['PrestaShop', 'AEO agency', 'PrestaShop AEO'], foot: 'AEO for PrestaShop',
  blocks: [
    ['answer', {
      q: 'What does AEO for a PrestaShop shop involve?',
      a: 'AEO (Answer Engine Optimization) for PrestaShop comes down to three jobs: correct the product data your theme prints, finish the pages in each language you really sell in, and get sites in each country to mention you. Then ChatGPT, Google AI or Perplexity has something true to quote when a shopper asks who stocks a part.',
      more: ['Most of it can be done on the version you run today. You\'ll find the exact lines to change below, free to use whether you hire us or not.'],
      facts: [
        ['PrestaShop 9.2', 'Out since 30 September 2026. It [moved structured data into the core](https://devdocs.prestashop-project.org/9/modules/core-updates/9.2/)'],
        ['Need to upgrade first?', 'No. The main fix works on 1.7.8 and 8'],
        ['European countries we work in', '[Germany](/aeo-germany), [the Netherlands](/aeo-netherlands) and [Sweden](/aeo-sweden)'],
        ['First citations', 'Usually 30 to 60 days after the first pages go live']]
    }],
    ['code', {
      tag: 'Ten minutes for a developer', h: 'Your theme may be inventing part numbers',
      p: 'Leave the manufacturer\'s part number empty and the Classic theme prints your own stock reference in its place. If that is empty too, it prints the product\'s database ID. A machine takes "4471" for the maker\'s number, and your pump no longer matches the same pump in other shops. We ran the corrected version against the public theme file to be sure it still prints valid data.',
      li: ['The same guess appears again lower down, inside the offer. Change it in both places', 'A 12-digit UPC is printed in the field for 13-digit codes. The version here puts it in the right one', 'Put the change in a child theme, so the next theme update doesn\'t undo it', 'Google may [disapprove products over a wrong MPN](https://support.google.com/merchants/answer/10944203). Leaving it empty is better than guessing'],
      src: ['PrestaShop Classic theme, product-jsonld.tpl', 'https://github.com/PrestaShop/classic-theme/blob/develop/templates/_partials/microdata/product-jsonld.tpl'],
      file: 'templates/_partials/microdata/product-jsonld.tpl',
      lines: [
        ['-', '"sku": "{if $product.reference}{$product.reference}{else}{$product.id}{/if}",'],
        ['-', '"mpn": "{if $product.mpn}{$product.mpn}{elseif $product.reference}{$product.reference}{else}{$product.id}{/if}"'],
        ['-', '{if $product.ean13},"gtin13": "{$product.ean13}"'],
        ['-', '{elseif $product.upc},"gtin13": "{$product.upc}"'],
        ['-', '{/if}'],
        ['+', '"sku": "{if $product.reference}{$product.reference}{else}{$product.id}{/if}"'],
        ['+', '{if $product.mpn},"mpn": "{$product.mpn}"{/if}'],
        ['+', '{if $product.ean13},"gtin13": "{$product.ean13}"{/if}'],
        ['+', '{if $product.upc},"gtin12": "{$product.upc}"{/if}']]
    }],
    ['table', {
      tag: 'Which shop is yours?', h: 'Upgrading to 9.2 fixes this only if your theme lets it',
      p: 'The new core prepares clean product data. The theme still decides whether to print it, and Classic doesn\'t.', hl: 2,
      head: ['Your shop', 'Who writes the product data', 'When the part number is empty', 'What we would do'],
      rows: [
        ['1.7.8 or 8, with Classic or a theme based on it', 'The theme', 'Your reference, then the database ID', 'Correct the template now. Plan the upgrade for other reasons'],
        ['9.1 with Hummingbird', 'The theme', 'The same guess', 'Correct the template, or move to 9.2 and update Hummingbird with it'],
        ['9.2 with Hummingbird 2.1 or later', 'PrestaShop itself', 'Nothing. Only real codes are printed', 'Add ratings and return terms through a module, then read what comes out'],
        ['9.2 with Classic or an old custom theme', 'Still the theme', 'The same guess', 'Have the theme print the core\'s data. [Hummingbird\'s head.tpl](https://github.com/PrestaShop/hummingbird/blob/develop/templates/_partials/head.tpl) shows how in a few lines']],
      note: 'We read the public code of [Classic](https://github.com/PrestaShop/classic-theme/blob/develop/templates/_partials/head.tpl), Hummingbird and [the 9.2 product page](https://github.com/PrestaShop/PrestaShop/blob/9.2.x/controllers/front/ProductController.php) on 1 January 2027. Bought themes differ, so open your own product page, view the source and search for "mpn".'
    }],
    ['prose', {
      tag: 'Languages', h: 'A new language starts as a copy of your old one', p: 'That is how the software is built. It\'s easy to miss, because the shop looks finished.',
      body: [
        'Add Polish to a French shop and PrestaShop [fills every text field with the French](https://github.com/PrestaShop/PrestaShop/blob/9.2.x/classes/Language.php). Names, descriptions, categories: all French, at a Polish address, until somebody translates them.',
        'It also tells search engines that a Polish version exists. Those language tags are [printed for every active language](https://github.com/PrestaShop/PrestaShop/blob/9.2.x/classes/controller/FrontController.php), translated or not.',
        'Google says language versions [count as duplicates only when the main text is untranslated](https://developers.google.com/search/docs/specialty/international/localized-versions), which describes a half-finished shop exactly. And when a shopper in Gdansk asks an assistant, you have no Polish sentence for it to use.',
        {h: 'How we finish the job', p: 'Two languages done properly before a sixth is added.'},
        {ul: ['Compare each text with the default language. Identical means nobody has translated it', 'Choose the two languages with the best margin and delivery times, and start there', 'Switch off the ones nobody will write this year', 'Have a native speaker, from your team or agreed with you, write or check the final wording']},
        'How buyers differ from one country to the next is a subject of its own. We cover it on our page about [selling across European markets](/aeo-agency-europe).']
    }],
    ['chat', {
      id: 'pslang', tag: 'One pump, three languages', h: 'What those two faults cost one shop', p: 'Oakfold is invented. It sells washing machine parts from France to three countries, with the same stock and the same prices in each.',
      tabs: [
        ['<b>Français</b> Named', 'fr', 'Où acheter une pompe de vidange pour un lave-linge de 2016, avec livraison en Belgique ?', '*Oakfold* a la pièce en stock à 24,90 € et livre en Belgique en deux jours. Sa fiche donne la référence du fabricant et la liste des modèles compatibles.', 'The French page is complete, so there is plenty to quote', 'ChatGPT'],
        ['<b>Nederlands</b> Left out', 'nl', 'Welke webshop heeft een afvoerpomp voor een wasmachine uit 2016 op voorraad, met levering in België?', '*Kestrel* en *Tidemark* hebben zo\'n pomp op voorraad en leveren in België. Allebei laten ze zien op welke modellen hij past.', 'Oakfold\'s Dutch address still shows the French text', 'Google AI'],
        ['<b>Deutsch</b> Wrong number', 'de', 'Passt die Ablaufpumpe mit der Teilenummer 4471 in meine Waschmaschine von 2016?', 'Zu der Nummer 4471 finde ich keinen Hersteller. *Tidemark* führt eine passende Pumpe mit Originalnummer und Geräteliste.', '4471 is Oakfold\'s own database ID, printed as if the maker had issued it', 'Perplexity']]
    }],
    ['fixes', {
      tag: 'Also common', h: 'Four more faults we look for in the first week', p: 'None of them needs a new shop.',
      items: [
        ['Your shop is listed as the brand', 'If a product has no manufacturer set, PrestaShop prints the shop\'s name as the brand. That holds in 9.2 as well. For a reseller it is false on every affected page.', 'We list the products without a manufacturer and your team fills them in bulk.'],
        ['The host blocked AI crawlers to save the server', 'Filter and sorting addresses multiply, bots chase them, and somebody blocks the bots. [PrestaShop\'s default robots.txt](https://github.com/PrestaShop/PrestaShop/blob/9.2.x/classes/Tools.php) already closes those addresses and lets AI crawlers in.', 'Block the filter addresses and open the door again. Keep a copy of manual edits, because generating the file again overwrites them.'],
        ['Ten thousand products carry the supplier\'s text', 'Every shop with that supplier has the same words. Nothing tells an assistant why it should send a buyer to you.', 'Start with the products people ask about by name. Add what fits, what doesn\'t, and how to check before ordering.'],
        ['Stars without words', 'Some review modules draw the rating with a script and leave the comments out of the page.', 'Put the review text in the page itself. On 9.2, PrestaShop\'s own [Product Comments module](https://github.com/PrestaShop/productcomments/blob/dev/productcomments.php) hands the rating to the new product data.']]
    }],
    ['field', {
      tag: 'Worth knowing', h: 'What PrestaShop\'s newest features do for you here, and what they don\'t', p: 'Product news tends to blur the two.',
      items: [
        {t: 'Features become labeled facts', p: 'In 9.2, whatever you store as a product feature, such as voltage, material or "fits model", goes out as a name and a value. Shops that typed those facts into the description miss it.', src: ['PrestaShop 9.2 source', 'https://github.com/PrestaShop/PrestaShop/blob/9.2.x/controllers/front/ProductController.php']},
        {t: '"Ask AI" works for your staff', p: 'The assistant in the 9.2 back office helps your team run the shop. It has no bearing on whether ChatGPT recommends you to a shopper.', src: ['Ecommerce Nation', 'https://www.ecommerce-nation.fr/prestashop-9-2-one-page-checkout-ia-extra-properties/']},
        {t: 'No official way to sell inside ChatGPT yet', p: 'We found none. Paid modules can build a product feed, but the guide for one of them, by Webkul, said in April 2026 that merchant sign-up was limited to the US. Being named and sending the shopper to your own checkout is the realistic goal.', src: ['Webkul', 'https://webkul.com/blog/prestashop-agentic-commerce-with-chatgpt/']},
        {t: 'Fewer ghost carts from AI bots', p: 'Since 9.2 the shop recognizes GPTBot, ClaudeBot and PerplexityBot, so they stop opening carts. OpenAI\'s search crawler, OAI-SearchBot, isn\'t on the list. This cleans up your statistics. It doesn\'t change who can read your pages.', src: ['PrestaShop 9.2 source', 'https://github.com/PrestaShop/PrestaShop/blob/9.2.x/classes/Connection.php']}]
    }],
    ['asks', {
      tag: 'Try it', h: 'Ask the way your customers do, in their language', p: 'Put your own product in place of ours and see which shops come back.',
      items: [
        ['Quel site vend des pièces pour tondeuse autoportée et livre en Belgique sous trois jours ?', 'Delivery time per country often shows up only in the basket. An assistant never gets that far.', {lang: 'fr', en: 'Which site sells ride-on mower parts and delivers to Belgium within three days?'}],
        ['Welke webshop heeft originele onderdelen voor een vaatwasser van tien jaar oud op voorraad?', '"Original" can only be proved with the maker\'s own number.', {lang: 'nl', en: 'Which online shop has original parts for a ten-year-old dishwasher in stock?'}],
        ['¿Qué tienda española vende cuchillos de cocina profesionales, con opiniones y envío a Portugal?', 'Reviews, a specialty and a border. Say "we ship to Portugal" on the page and you have answered a third of it.', {lang: 'es', en: 'Which Spanish shop sells professional kitchen knives, with reviews and delivery to Portugal?'}],
        ['Our PrestaShop 1.7 shop ranks on Google but ChatGPT never mentions us. Is it the platform?', 'The owner\'s version of the question. Our answer is further down this page.']]
    }],
    ['steps', {
      dark: 1, tag: 'How the work runs', h: 'Correct first, translate second, get mentioned third', p: 'Done in another order, you pay a translator to copy mistakes into more languages.',
      items: [
        ['Weeks 1 and 2', 'Ask in every language you sell in', 'We put your buyers\' questions to the assistants country by country and save each answer. Meanwhile we read your product pages the way a crawler does.'],
        ['Weeks 3 and 4', 'Correct the data', 'Template, part numbers, EAN codes, brands. Your developer gets exact lines to change, and we check the result on the live page.'],
        ['Month 2', 'Write the pages people ask about', 'Products and categories where one sale matters most, in your first language and then your second. Your team gets a pattern to copy for the rest.'],
        ['Month 3', 'Work on the sites each country trusts', 'The test sites and hobby forums that get quoted in Spain won\'t be the ones quoted in Sweden. On Pro and Elite we write to them, with facts worth printing.']]
    }],
    ['fit', {
      h: 'Is your shop ready for this?',
      yes: ['You run PrestaShop 1.7, 8 or 9 and somebody can edit the theme', 'You sell to at least two countries, or want to', 'Your products have model numbers, sizes or fittings that people ask about', 'A new customer comes back and orders again'],
      no: ['You sell a few low-margin items. The fee won\'t pay for itself', 'You want checkout inside ChatGPT this year', 'The supplier forbids any change to product texts']
    }]
  ],
  related: [
    ['aeo-agency-europe', 'AEO for companies in Europe', 'Which countries to start with, and how the sources change.'],
    ['ecommerce-aeo', 'AEO for online stores', 'How assistants choose one product over another.'],
    ['aeo-magento', 'AEO for Magento shops', 'For very large catalogs and slower release cycles.'],
    ['Blog-Page/answer-engine-optimization-technical-audit', 'The technical AEO checklist', 'If you want to go through the rest of the shop yourself.'],
    ['google-ai-overviews-aeo', 'Google\'s AI answers', 'What gets a page chosen, and the Search Console setting to check.']],
  faq: {h: 'Questions from PrestaShop owners', p: 'Including the one about upgrading.', q: [
    ['Is PrestaShop the reason ChatGPT never mentions us?', 'Rarely the software itself. More often it is an old theme, supplier text and half-finished languages. Two checks take five minutes: search the source of a product page for "mpn", then open the same product in your second language and see what language it is really in.'],
    ['Should we upgrade to 9.2 before starting?', 'No. The template fix works on 1.7.8 and 8. The upgrade is worth planning, because modules can then add ratings and return terms without touching templates. Before you pay for it on those grounds, make sure your theme prints what the core prepares.'],
    ['Can a module do all this?', 'It can add product data, a feed or an llms.txt file, which [Google says it doesn\'t use](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide). It can\'t decide which of your five languages to finish, or persuade a Dutch repair forum\'s editor that you are worth a mention.'],
    ['Which languages do you write in?', 'We plan and draft in English. For every other language a native speaker writes or checks the final text, either someone on your team or a person we agree on together. We ask the assistants questions in every language you sell in.'],
    ['We sell sizes and colors. Does PrestaShop describe them?', 'Only on the page. In the data for machines, 9.2 still gives one offer per product and says nothing about the separate combinations. A plain table with size, code and stock fills that gap for a reader and a crawler alike.'],
    ['What does it cost for a PrestaShop shop?', 'The same as for any other platform: $1,999, $2,999 or $4,499 a month, billed monthly with no setup fee. The difference is how many pages, questions and assistants are covered. [Compare the three plans](/Pricing-page). No one can guarantee a citation, whatever they charge.']]},
  c: {h: 'Send us one product page', p: 'Pick a product you sell in two languages. On the call we\'ll read its source with you, check the part number, and ask an assistant who sells it in both countries.'}
};
