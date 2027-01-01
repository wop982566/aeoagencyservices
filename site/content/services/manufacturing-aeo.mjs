// Facts checked 1 January 2027. Each one shows its source on the page.
export default {
  path: 'manufacturing-aeo', group: 'industries', shape: 'gear', name: 'Manufacturing', audience: 'Manufacturers and industrial suppliers', card: 'Specs, parts and suppliers', foot: 'Manufacturing AEO', end: 'report',
  title: 'Manufacturing AEO Agency | Get Your Specs Quoted by AI',
  desc: 'Manufacturing AEO agency for companies that sell by the spec. We get part numbers, tolerances and certificates out of PDFs and into the answers engineers read.',
  h1: 'Manufacturing AEO agency for companies that sell by the spec',
  lede: 'An engineer asks AI for a stainless coupling that takes 15 Nm and ships in three weeks. If your torque figure lives in a scanned PDF, a distributor answers for you. As a manufacturing AEO agency, we get your numbers, certificates and capabilities into words an assistant can read.',
  cta: 'Book my free part number check', terms: ['manufacturing AEO', 'manufacturers', 'AEO agency'],
  blocks: [
    ['answer', {
      tag: 'In short', q: 'What does AEO do for a manufacturer?',
      a: 'AEO (Answer Engine Optimization) gets you onto the list when a buyer asks ChatGPT, Claude or Google AI who can make a part, or which part fits. For manufacturers that is mostly a data job: specs in page text, supplier directories that match what you can do today, and proof behind every certificate and origin claim.',
      facts: [
        ['Technical buyers using AI while buying', '69%, in [a 2026 survey of over 1,000](https://www.elektormagazine.com/news/2026-state-of-marketing-to-engineers-where-technical-buyers-turn-for-answers-and-who-they-trust) by TREW Marketing and GlobalSpec'],
        ['Who find the AI summary enough', '6%, same survey. The rest go and check'],
        ['Thomasnet', '[Searchable from inside Claude and ChatGPT](https://www.thomasnet.com/mcp-plugins)'],
        ['First citations', 'Usually 30 to 60 days after the first pages go live']]
    }],
    ['chat', {
      id: 'spec', tag: 'One question, three outcomes', h: 'The part is the same. The page isn\'t',
      p: 'Kestrel makes the coupling in this example. Whether it gets the inquiry depends on where its figures can be read.',
      tabs: [
        ['<b>Datasheet is a scan</b> The distributor wins', 'en', 'Stainless shaft coupling, 12 mm bore, at least 15 Nm, three weeks or less. Who makes one?', '*Plainworks Supply* lists a 12 mm stainless coupling rated at 18 Nm, in stock. Kestrel appears to make a similar part, but I couldn\'t confirm its torque rating.', 'The reseller gets the click, with Kestrel\'s own part', 'ChatGPT'],
        ['<b>Specs are on the page</b> The maker wins', 'en', 'Stainless shaft coupling, 12 mm bore, at least 15 Nm, three weeks or less. Who makes one?', '*Kestrel KT-440* fits: 316L, bores from 6 to 25 mm, rated 18 Nm, minimum order 50, lead time 15 working days as of December 2026.', 'Every figure came from one page, with a date on it', 'Google AI'],
        ['<b>Thomasnet is connected</b> The profile decides', 'en', 'Find US suppliers of 316L shaft couplings with ISO 9001 that take orders under 100 pieces.', 'Three suppliers match. *Oakfold* lists small runs and a current ISO 9001 certificate. Kestrel\'s profile doesn\'t state a minimum order.', 'Here the assistant searched the directory. Kestrel\'s website never came into it', 'Claude']],
      note: 'Companies, parts and answers are invented. Real answers vary from one day to the next, so we repeat each question and report how often you appear. Claude has its own habits, covered in [how we get companies recommended by Claude](/claude-aeo).'
    }],
    ['code', {
      tag: 'The fix', h: 'What moves out of the drawing and onto the page',
      p: 'You don\'t need to publish the drawing. An engineer needs about ten lines to know whether to send an RFQ, and most of them are already in your brochure.',
      li: ['Units and limits written out, with the test standard where there is one', 'The older part number it replaces, and what is different', 'What you **don\'t** make, so the wrong inquiries stop', 'A date beside the lead time, because last year\'s figure is worse than none'],
      file: 'KT-440 product page, before and after',
      lines: [
        ['-', '<img src="kt440-drawing.jpg" alt="KT-440">'],
        ['-', '<a href="kt440-scan.pdf">Download datasheet</a>'],
        ['-', '<img src="iso-logo.png">'],
        ['+', '<h1>KT-440 shaft coupling, 316L stainless</h1>'],
        ['+', '<table>'],
        ['+', '  <tr><th>Bore</th><td>6 to 25 mm</td></tr>'],
        ['+', '  <tr><th>Bore tolerance</th><td>H7</td></tr>'],
        ['+', '  <tr><th>Rated torque</th><td>18 Nm</td></tr>'],
        ['+', '  <tr><th>Temperature</th><td>-40 to 120 C</td></tr>'],
        ['+', '  <tr><th>Minimum order</th><td>50 pieces</td></tr>'],
        ['+', '  <tr><th>Lead time</th><td>15 working days'],
        ['+', '      (checked 14 December 2026)</td></tr>'],
        ['+', '</table>'],
        ['+', '<p>Replaces KT-410. The keyway is wider.</p>'],
        ['+', '<p>ISO 9001:2015, certificate number, body, expiry.</p>'],
        ['+', '<p>We don\'t make this in aluminum.</p>']]
    }],
    ['table', {
      tag: 'Where AI looks', h: 'Five places that describe you to a buyer', p: 'Your website is one. You may not have opened the others since a colleague set them up.', hl: 2,
      head: ['Source', 'Why it matters now', 'What we do with it'],
      rows: [
        ['**Thomasnet**', 'Its connector lets Claude and ChatGPT search 500,000+ North American suppliers. If your profile skips a material, so will the answer.', 'Rewrite capabilities, materials, order sizes and certificates to match the shop floor today. Free listing first.'],
        ['**Distributors and big catalogs**', 'Grainger, RS, Vevor and Made-in-China were among the industrial sites [AI cited most](https://www.semrush.com/blog/manufacturing-seo-ai-search/) in a Semrush study from September 2026.', 'Send resellers correct data, then put something on your own page they don\'t have: test results, fit notes, replacements.'],
        ['**GlobalSpec and The Blue Book**', 'Both were on the same Semrush list.', 'Bring the entries you already have into line with Thomasnet. Buyers notice when two directories disagree on a tolerance.'],
        ['**Your own site**', 'In Zen Media\'s test of [1,000 automation questions](https://manufacturingdigital.com/globenewswire/3371734), makers\' websites supplied 92% of citations.', 'One page per part family or process, with the table above on it.'],
        ['**Your certification body**', 'It can confirm in seconds what your logo only suggests.', 'Certificate number, scope, body and expiry in text, with a link to the public record where one exists.']]
    }],
    ['prose', {
      tag: 'The honest sum', h: 'AI sends manufacturers almost no visits. Here is why we\'d still do it', p: 'You will hear this objection from your own finance director, so let\'s take it first.',
      body: [
        'Semrush looked at traffic to manufacturing sites and found that AI sent [0.48% of visits](https://ppc.land/only-0-48-of-manufacturing-site-traffic-comes-from-ai-semrush-finds/) between January and July 2026. If you judge this work on clicks, don\'t buy it.',
        'The same study shows the other half. Across 458 industrial keywords, Google\'s AI Overviews went from 38% of search volume to 57% in those seven months. More of the reading now happens before anyone reaches your site, and the supplier who isn\'t in that text doesn\'t know there was a question.',
        {h: 'Being known already helps. Being specific helps the rest', p: 'In the Zen Media test, the top 100 automation vendors came up for about 4% of questions on average. Siemens led with 21%. You won\'t outrank Siemens on fame. You can be the clearest source on a 12 mm stainless coupling, and that is the question with an order behind it.'},
        {h: 'So measure inquiries', p: 'Add "How did you find us?" to your RFQ form, with AI as an option. Give sales the same question. Then set one good contract against a year of our fee and decide whether it\'s worth the shelf space. We have a longer piece on [how to measure the return](/Blog-Page/roi-of-aeo-services-ways-answer-engine-optimization-drives-results).'}]
    }],
    ['field', {
      tag: 'Before anything is published', h: 'Four claims we stop and check', p: 'An assistant will repeat what you write, to people you\'ll never meet. These are the lines that cause trouble.',
      items: [
        {t: '"Made in USA"', p: 'The FTC is enforcing this. It ran a sweep in April 2026, sent seven letters in July, and on 17 November announced its fourth action of the year, against a maker of fall protection gear. Final assembly here is not enough for an unqualified claim. We ask for your proof file, or write something narrower your lawyers accept.', src: ['McGuireWoods, November 2026', 'https://www.mcguirewoods.com/client-resources/alerts/2026/11/latest-made-in-usa-action-signals-sustained-ftc-enforcement-warning-to-companies-using-imported-components/']},
        {t: 'Anything from a defense drawing', p: 'Drawings for defense parts can be controlled technical data, and publishing first and asking later is a risk in itself. Your export officer clears each page. Please don\'t send us controlled files: we don\'t want them and don\'t need them.', src: ['Stony Brook University on 22 CFR 120.34', 'https://www.stonybrook.edu/research-security/export-controls/reference_guides/publicly-available.html']},
        {t: 'Certificates', p: 'A logo with no number reads as decoration. We print the standard, the scope, the issuing body and the expiry date, and the page has to change before the certificate lapses. If the scope covers one plant out of three, the page says which.'},
        {t: 'Star ratings and prices in Google', p: 'Google\'s product results need a price offer, a review or a rating. A part sold by quote often has none of them, so we won\'t promise you a fancy listing. Product markup still helps software read a part number correctly. That\'s all we claim for it.', src: ['Google Search Central', 'https://developers.google.com/search/docs/appearance/structured-data/product-snippet']}]
    }],
    ['asks', {
      engine: 'Claude', tag: 'Test it', h: 'Ask like an engineer with a deadline', p: 'Use one of these, or type in one of your own part numbers. That second test tends to be the uncomfortable one.',
      items: [
        ['Contract manufacturer for 316L machined parts, 500 units a month, ISO 13485, in the Midwest', 'Material, volume, certificate, region. Miss one on your site and you drop out.'],
        ['Who can die cast aluminum housings up to 2 kg in Germany or Czechia?', 'Maximum part weight is rarely written down. It should be.'],
        ['What is the maximum continuous temperature for PEEK gaskets compared with PPS?', 'A materials question today, a purchase order next month. Answer it on your gasket page.'],
        ['Injection molder that will take over our existing tools from another supplier', 'Tool transfer is its own service. Give it a page with your press sizes.'],
        ['Equivalent to a discontinued IP67 connector with a shorter lead time', 'Cross-reference tables win this. List the part numbers you replace.'],
        ['Low-volume sheet metal shop that quotes within 24 hours', 'If you really do quote in a day, say so in those words.']]
    }],
    ['score', {
      tag: 'Ten minutes, one part', h: 'Take your best-selling part number and check seven things', p: 'Open its page on your phone, the way a buyer on a shop floor would. Tick what is true.',
      end: 'All seven. Now try your worst-selling one.',
      items: [
        ['You can select the torque, size or rating with your cursor', 'If you can\'t, it\'s a picture. Retype it as a table.'],
        ['The page names the older part it replaces', 'Buyers search with the number stamped on the broken one.'],
        ['There is a minimum order and a lead time, with a date', 'A range is fine. Silence sends people to a distributor.'],
        ['Certificates have numbers and expiry dates', 'Copy them from the certificate itself.'],
        ['The page says what this part is wrong for', 'It saves your sales team a call and makes the rest believable.'],
        ['Your Thomasnet profile lists this material and process', 'If it was last edited by someone who has left, start there.'],
        ['Your distributor\'s page agrees with yours', 'Send them your table. Most will be glad to have it.']]
    }],
    ['steps', {
      dark: 1, tag: 'What happens when', h: 'The first three months', p: 'We start with one product family. If it works there, the next one is quicker.',
      items: [
        ['Week 1', 'Ask the buying questions', 'Your sales engineers tell us what people ask on the phone. We put those questions to the assistants and save who gets named.'],
        ['Weeks 2 to 4', 'Dig out the data', 'We pull figures from datasheets and brochures into tables. Your engineer checks every number before it goes up.'],
        ['Month 2', 'Publish and align', 'Part and capability pages go live. Thomasnet, GlobalSpec and distributor entries are changed to match.'],
        ['Month 3', 'Prove it elsewhere', 'Trade magazines, association listings and comparison articles that were quoted in week 1. Then the same questions again.']]
    }]
  ],
  related: [
    ['b2b-aeo', 'AEO when a whole committee decides', 'For complex projects and services without a part number.'],
    ['claude-aeo', 'Getting recommended by Claude', 'It can search Thomasnet, and it weighs sources its own way.'],
    ['aeo-germany', 'AEO for German-speaking markets', 'If you sell to or from the DACH region.'],
    ['ecommerce-aeo', 'How products get picked by AI shoppers', 'For stocked parts people buy with a card.'],
    ['Blog-Page/aeo-agency-for-b2b-businesses', 'What a B2B AEO agency should do for you', 'Our long guide, with questions to ask any agency.']],
  faq: {h: 'Questions from manufacturers', p: 'Mostly from sales directors. One from an export officer.', q: [
    ['Our customers don\'t use ChatGPT. Why bother?', 'Some of them do. In the 2026 survey by TREW Marketing and GlobalSpec, 69% of technical buyers used generative AI during a purchase. They were wary of it, and only 6% stopped at the summary. So the answer gets you onto the list, and your page has to survive the check that follows.'],
    ['Won\'t putting specs online help our competitors?', 'They probably have your brochure already. We publish what a buyer needs to decide whether to call: size, material, rating, standards, order size. Process settings, drawings and supplier names stay with you.'],
    ['We are ITAR registered. Can you still work with us?', 'Yes, on public material only. Your export control officer approves each page before it goes live, and we don\'t accept controlled technical data by email, portal or any other way. If a page needs controlled data to be useful, it doesn\'t get written.'],
    ['Should we pay for Thomasnet?', 'Complete the free listing first, then test. Ask Claude or ChatGPT with the Thomasnet connector for what you make and see whether you come up. If a full free profile does the job, keep your money.'],
    ['Can assistants read our PDFs?', 'Often, when the PDF contains real text. A scan, a drawing or a table saved as an image is far harder to use. Keep the PDF for engineers who want it, and repeat the key figures on the page that links to it. Our [technical audit checklist](/Blog-Page/answer-engine-optimization-technical-audit) covers the rest of what a crawler trips over.'],
    ['We have 4,000 part numbers. Where would you start?', 'With one family, usually the one with the best margin. Our plans cover 7, 15 or 30 existing pages plus 2 to 6 new ones a month, for $1,999 to $4,499. [Compare the three plans](/Pricing-page). Once the template is right, your own team can roll it out to the remaining parts.'],
    ['Can you guarantee we\'ll be recommended?', 'No, and neither can anyone else. We can show you which questions you lost, why, and whether the changes moved anything when we ask again the following month.']]},
  c: {h: 'Who does ChatGPT name for your parts?', p: 'Enter your website. We\'ll test ten questions buyers ask in your line of work and show you which suppliers come up. No drawings needed.'}
};
