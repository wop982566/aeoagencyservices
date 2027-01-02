// Checks the structured data of the built site. No dependencies.
//   node build.mjs && node tools/schema-check.mjs            all pages
//   node build.mjs && node tools/schema-check.mjs aeo-uk     only these
// An ERROR stops with exit code 1: Google would reject it, or it says something the page doesn't show. "look" is advice.
// It reads the finished HTML on its own and shares no code with src/schema.mjs, so a mistake there can't hide here.
import fs from 'node:fs';
const DIST = new URL('../dist/', import.meta.url).pathname, SITE = 'https://aeoagencyservices.com', only = process.argv.slice(2);

/* types we use, with every property schema.org gives them: Type<parents>properties. From the npm package schema-dts 2.1.0 (January 2027).
   A new type goes here first. Left out on purpose: see BANNED */
const VOCAB = `
Organization<Thing>acceptedPaymentMethod actionableFeedbackPolicy address agentInteractionStatistic aggregateRating alumni areaServed authorizedRepresentative award awards brand companyRegistration contactPoint contactPoints correctionsPolicy department dissolutionDate diversityPolicy diversityStaffingReport duns email employee employees ethicsPolicy event events faxNumber founder founders foundingDate foundingLocation funder funding globalLocationNumber hasCertification hasCredential hasGS1DigitalLink hasMemberProgram hasMerchantReturnPolicy hasOfferCatalog hasPOS hasProductReturnPolicy hasShippingService interactionStatistic isicV4 iso6523Code keywords knowsAbout knowsLanguage legalAddress legalName legalRepresentative leiCode location logo makesOffer member memberOf members naics nonprofitStatus numberOfEmployees ownershipFundingInfo owns parentOrganization publishingPrinciples review reviews seeks serviceArea skills slogan sponsor subOrganization taxID telephone unnamedSourcesPolicy vatID
Thing<>additionalType alternateName description disambiguatingDescription identifier image mainEntityOfPage name owner potentialAction sameAs subjectOf url
WebSite<CreativeWork>issn
CreativeWork<Thing>about abstract accessibilityAPI accessibilityControl accessibilityFeature accessibilityHazard accessibilitySummary accessMode accessModeSufficient accountablePerson acquireLicensePage aggregateRating alternativeHeadline archivedAt assesses associatedMedia audience audio author award awards character citation comment commentCount conditionsOfAccess contentLocation contentRating contentReferenceTime contributor copyrightHolder copyrightNotice copyrightYear correction countryOfOrigin creativeWorkStatus creator creditText dateCreated dateModified datePublished digitalSourceType discussionUrl displayLocation editEIDR editor educationalAlignment educationalLevel educationalUse encoding encodingFormat encodings exampleOfWork expires fileFormat funder funding genre hasPart headline inLanguage interactionStatistic interactivityType interpretedAsClaim isAccessibleForFree isBasedOn isBasedOnUrl isFamilyFriendly isPartOf keywords learningResourceType license locationCreated mainEntity maintainer material materialExtent mentions offers pattern position producer provider publication publisher publisherImprint publishingPrinciples recordedAt releasedEvent review reviews schemaVersion sdDatePublished sdLicense sdPublisher size sourceOrganization spatial spatialCoverage sponsor teaches temporal temporalCoverage text thumbnail thumbnailUrl timeRequired translationOfWork translator typicalAgeRange usageInfo version video wordCount workExample workTranslation
WebPage<CreativeWork>breadcrumb lastReviewed mainContentOfPage primaryImageOfPage relatedLink reviewedBy significantLink significantLinks speakable specialty
AboutPage<WebPage>
ContactPage<WebPage>
CollectionPage<WebPage>
ProfilePage<WebPage>
FAQPage<WebPage>
BreadcrumbList<ItemList>
ItemList<Thing>aggregateElement itemListElement itemListOrder numberOfItems
ListItem<Thing>item nextItem position previousItem
BlogPosting<SocialMediaPosting>
SocialMediaPosting<Article>sharedContent
Article<CreativeWork>articleBody articleSection backstory pageEnd pageStart pagination speakable wordCount
Service<Thing>aggregateRating areaServed audience availableChannel award brand broker category hasCertification hasOfferCatalog hoursAvailable isRelatedTo isSimilarTo logo offers produces provider providerMobility review serviceArea serviceAudience serviceOutput serviceType slogan termsOfService
Person<Thing>additionalName address affiliation agentInteractionStatistic alumniOf award awards birthDate birthPlace brand callSign children colleague colleagues contactPoint contactPoints deathDate deathPlace duns email familyName faxNumber follows funder funding gender givenName globalLocationNumber hasCertification hasCredential hasOccupation hasOfferCatalog hasPOS height homeLocation honorificPrefix honorificSuffix interactionStatistic isicV4 jobTitle knows knowsAbout knowsLanguage lifeEvent makesOffer memberOf naics nationality netWorth owns parent parents performerIn pronouns publishingPrinciples relatedTo seeks sibling siblings skills sponsor spouse taxID telephone vatID weight workLocation worksFor
ImageObject<MediaObject>caption embeddedTextCaption exifData representativeOfPage
MediaObject<CreativeWork>associatedArticle bitrate contentSize contentUrl duration embedUrl encodesCreativeWork encodingFormat endTime height ineligibleRegion interpretedAsClaim playerType productionCompany regionsAllowed requiresSubscription sha256 startTime uploadDate width
PostalAddress<ContactPoint>addressCountry addressLocality addressRegion extendedAddress postalCode postOfficeBoxNumber streetAddress
ContactPoint<Thing>areaServed availableLanguage contactOption contactType email faxNumber hoursAvailable productSupported serviceArea telephone
OpeningHoursSpecification<Thing>closes dayOfWeek opens validFrom validThrough
Offer<Thing>acceptedPaymentMethod additionalProperty addOn advanceBookingRequirement aggregateRating areaServed asin availability availabilityEnds availabilityStarts availableAtOrFrom availableDeliveryMethod businessFunction category checkoutPageURLTemplate deliveryLeadTime eligibleCustomerType eligibleDuration eligibleQuantity eligibleRegion eligibleTransactionVolume gtin gtin12 gtin13 gtin14 gtin8 hasAdultConsideration hasDigitalProductPassport hasGS1DigitalLink hasMeasurement hasMerchantReturnPolicy includesObject ineligibleRegion inventoryLevel isFamilyFriendly itemCondition itemOffered itemPopularity leaseLength mobileUrl mpn offeredBy price priceCurrency priceSpecification priceValidUntil review reviews seller serialNumber shippingDetails sku validForMemberTier validFrom validThrough warranty
OfferCatalog<ItemList>
UnitPriceSpecification<PriceSpecification>billingDuration billingIncrement billingStart priceComponentType priceType referenceQuantity unitCode unitText
PriceSpecification<Thing>eligibleQuantity eligibleTransactionVolume maxPrice membershipPointsEarned minPrice price priceCurrency validForMemberTier validFrom validThrough valueAddedTaxIncluded
QuantitativeValue<Thing>additionalProperty maxValue minValue unitCode unitText value valueReference
ScheduleAction<PlanAction>
PlanAction<Action>scheduledTime
Action<Thing>actionProcess actionStatus agent endTime error instrument location object participant provider result startTime target
EntryPoint<Thing>actionApplication actionPlatform application contentType encodingType httpMethod urlTemplate
BusinessAudience<Audience>numberOfEmployees yearlyRevenue yearsInOperation
Audience<Thing>audienceType geographicArea
Country<Place>
Place<Thing>additionalProperty address aggregateRating amenityFeature branchCode containedIn containedInPlace containsPlace event events faxNumber geo geoContains geoCoveredBy geoCovers geoCrosses geoDisjoint geoEquals geoIntersects geoOverlaps geoTouches geoWithin globalLocationNumber hasCertification hasDriveThroughService hasGS1DigitalLink hasMap isAccessibleForFree isicV4 keywords latitude logo longitude map maps maximumAttendeeCapacity openingHoursSpecification photo photos publicAccess review reviews slogan smokingAllowed specialOpeningHoursSpecification telephone tourBookingPage
Continent<Place>
Question<Comment>acceptedAnswer answerCount eduQuestionType parentItem suggestedAnswer
Comment<CreativeWork>downvoteCount parentItem sharedContent upvoteCount
Answer<Comment>answerExplanation parentItem
Occupation<Thing>educationRequirements estimatedSalary experienceRequirements occupationalCategory occupationLocation qualifications responsibilities skills
EducationalOccupationalCredential<Credential>competencyRequired educationalLevel
Credential<CreativeWork>credentialCategory recognizedBy validFor validIn
CollegeOrUniversity<EducationalOrganization>
EducationalOrganization<Organization,CivicStructure>alumni
CivicStructure<Place>openingHours`;
const BANNED = {Review: 'nobody can verify reviews of ourselves, and Google ignores them', AggregateRating: 'nobody can verify ratings of ourselves, and Google ignores them', Rating: 'no ratings', VideoObject: 'there is no video on this site', HowTo: 'Google retired it', LocalBusiness: 'customers don\'t visit an office', ProfessionalService: 'customers don\'t visit an office', SoftwareApplication: 'Google rejects it without a rating', WebApplication: 'Google rejects it without a rating', Product: 'Google rejects it without a price or rating, and we sell services'};
const NOPROP = /^(aggregateRating|reviews?|starRating|video|awards?|geo|priceRange)$/;
// what Google asks for, by type. https://developers.google.com/search/docs/appearance/structured-data/search-gallery
const NEED = {BreadcrumbList: ['itemListElement'], ItemList: ['itemListElement'], ProfilePage: ['mainEntity'], FAQPage: ['mainEntity'], Question: ['name', 'acceptedAnswer'], Answer: ['text'], WebSite: ['name', 'url'], Organization: ['name', 'url', 'logo'], Person: ['name'], BlogPosting: ['headline', 'image', 'datePublished', 'dateModified', 'author', 'publisher'], Service: ['name', 'provider', 'description|hasOfferCatalog'], Offer: ['price|priceSpecification'], UnitPriceSpecification: ['price', 'priceCurrency', 'referenceQuantity'], ListItem: ['position', 'name|url|item'], PostalAddress: ['streetAddress', 'addressLocality', 'addressRegion', 'postalCode', 'addressCountry'], OpeningHoursSpecification: ['dayOfWeek', 'opens', 'closes']};
const HOME = ['alternateName', 'description', 'email', 'telephone', 'address', 'foundingDate', 'founder', 'sameAs'], IMAGE = ['contentUrl', 'creator', 'creditText', 'copyrightNotice', 'license', 'acquireLicensePage'];
// shown to visitors under a shorter name
const SHORT = {'United Kingdom': 'UK', 'United Arab Emirates': 'UAE'};

/* ---------- a small HTML reader ---------- */
const VOID = /^(area|base|br|col|embed|hr|img|input|link|meta|source|track|wbr)$/, INLINE = /^(a|abbr|b|code|em|i|mark|q|small|span|strong|sub|sup|time|u)$/;
const ENT = {amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', copy: '\u00a9', larr: '\u2190', rarr: '\u2192'};
const decode = s => s.replace(/&(?:#(\d+)|#x([\da-f]+)|(\w+));/gi, (m, d, x, n) => d ? String.fromCodePoint(+d) : x ? String.fromCodePoint(parseInt(x, 16)) : ENT[n] ?? m);
function read(html) {
  const root = {tag: '#', at: {}, kids: []}, open = [root];
  for (const [t] of html.matchAll(/<!--[\s\S]*?-->|<(script|style)\b[\s\S]*?<\/\1>|<(?:"[^"]*"|'[^']*'|[^'">])*>|[^<]+/gi)) {
    const top = open[open.length - 1]; if (t[0] != '<') { top.kids.push(decode(t)); continue } if (/^<(!|script|style)/i.test(t)) continue;
    const [, end, name] = t.match(/^<(\/?)([a-z][\w-]*)/i) || []; if (!name) continue; const tag = name.toLowerCase();
    if (end) { const i = open.findLastIndex(n => n.tag == tag); if (i > 0) open.length = i; continue }
    const n = {tag, at: Object.fromEntries([...t.slice(tag.length + 1).matchAll(/([\w:-]+)(?:=(?:"([^"]*)"|'([^']*)'))?/g)].map(m => [m[1], decode(m[2] ?? m[3] ?? '')])), kids: []};
    top.kids.push(n); if (!VOID.test(tag) && !/\/>$/.test(t)) open.push(n);
  } return root }
const has = (n, c) => (' ' + (n.at?.class || '') + ' ').includes(' ' + c + ' ');
const all = (n, f, out = []) => { for (const k of n.kids || []) if (typeof k == 'object') { if (f(k)) out.push(k); all(k, f, out) } return out };
const raw = (n, skip) => typeof n == 'string' ? n : n.tag == 'svg' || 'hidden' in n.at && n.tag != 'div' || skip?.(n) ? ' ' : n.kids.map(k => raw(k, skip)).join('').replace(/^|$/g, INLINE.test(n.tag) ? '' : ' ');
const tidy = s => s.replace(/\s+/g, ' ').trim(), show = (n, skip) => tidy(raw(n, skip));
const bare = s => tidy(decode(s.replace(/<\/?(a|b|strong|i|em)\b[^>]*>/g, '').replace(/<[^>]+>/g, ' ')));
const arr = x => x == null ? [] : [].concat(x), kinds = n => arr(n['@type']);
/* width and height from the file itself */
function size(f) { const b = fs.readFileSync(f); if (/png$/.test(f)) return [b.readUInt32BE(16), b.readUInt32BE(20)];
  if (/webp$/.test(f)) return b.toString('latin1', 12, 16) == 'VP8 ' ? [b.readUInt16LE(26) & 16383, b.readUInt16LE(28) & 16383] : b.toString('latin1', 12, 16) == 'VP8X' ? [b.readUIntLE(24, 3) + 1, b.readUIntLE(27, 3) + 1] : [(b.readUInt32LE(21) & 16383) + 1, (b.readUInt32LE(21) >> 14 & 16383) + 1];
  for (let i = 2; i < b.length; i += 2 + b.readUInt16BE(i + 2)) if (b[i + 1] >= 0xc0 && b[i + 1] <= 0xc2) return [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)] }

const V = {}; for (const m of VOCAB.matchAll(/^(\w+)<([\w,]*)>(.*)$/gm)) V[m[1]] = {up: m[2].split(',').filter(Boolean), own: new Set(m[3].split(' '))};
const allowed = (t, p) => V[t].own.has(p) || V[t].up.some(u => allowed(u, p));
const isA = (t, k) => t == k || (V[t]?.up || []).some(u => isA(u, k));

/* ---------- the site ---------- */
const files = fs.readdirSync(DIST, {recursive: true}).filter(f => f.endsWith('.html') && !/__forms/.test(f)).sort(), HTML = new Map(files.map(f => [f, fs.readFileSync(DIST + f, 'utf8')]));
const fileOf = u => { const p = decodeURI(u.slice(SITE.length).split(/[?#]/)[0]); return p == '/' ? 'index.html' : p.slice(1) + '.html' };
const about = show(read(HTML.get('About-page.html').match(/<body[\s\S]*<\/body>/)[0]));
// pages another change is adding: said once, as a warning, until they are built
const COMING = new Set(['author/tanuj-sarva.html']);
const coming = new Set(), used = new Map(); let errors = 0, looks = 0, bytes = 0, pages = 0;

for (const [f, html] of HTML) {
  if (only.length && !only.includes(f.replace('.html', ''))) continue;
  const E = [], W = [], bad = s => E.push(s), look = s => W.push(s), home = f == 'index.html', lost = /^404/.test(f); if (f != '404.html') pages++;
  const scripts = [...html.matchAll(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/g)]; if (scripts.length != 1) bad(`${scripts.length} JSON-LD scripts, there must be one`);
  let data; try { data = JSON.parse(scripts[0][1]) } catch (e) { bad('the JSON does not parse: ' + e.message) }
  if (data) { bytes += scripts[0][1].length;
    const G = data['@graph'] || [], one = k => G.filter(n => kinds(n).some(t => isA(t, k))), dom = read(html.match(/<body[\s\S]*<\/body>/)[0]), [main] = all(dom, n => n.tag == 'main');
    const seen = show(dom), inMain = show(main), links = all(dom, n => n.tag == 'a').map(n => n.at.href), canon = decode((html.match(/<link rel="canonical" href="([^"]*)"/) || [])[1] || ''), desc = decode((html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || ''), h1 = show(all(dom, n => n.tag == 'h1')[0]);
    const shown = s => seen.toLowerCase().includes(String(s).toLowerCase()), words = (s, t = inMain) => tidy(s).split(/[\s,()]+/).filter(w => w.length > 2 && !/^(and|for|the)$/i.test(w) && !t.toLowerCase().includes(w.toLowerCase().replace(/(ies|s)$/, '')));
    if (all(dom, n => 'itemscope' in n.at || 'itemprop' in n.at || 'typeof' in n.at).length) bad('microdata or RDFa in the page as well: one format only');
    if (data['@context'] != 'https://schema.org') bad('@context should be https://schema.org'); if (!Array.isArray(data['@graph'])) bad('no @graph');

    /* every node: known type, known properties, complete, resolvable */
    const defs = new Map(), refs = [];
    const url = (u, k, where) => {
      if (!/^https:\/\//.test(u)) return bad(`${where}.${k} is not a full https address: ${u}`); if (!u.startsWith(SITE)) return k == 'sameAs' || k == '@id' ? 0 : bad(`${where}.${k} is on another site: ${u}`);
      if (/\/img\//.test(u)) { if (!fs.existsSync(DIST + u.slice(SITE.length + 1))) bad('no such image: ' + u); return }
      const g = fileOf(u), hash = k != '@id' && u.split('#')[1]; if (!HTML.has(g)) return COMING.has(g) ? coming.add(g) : bad(`${where}.${k} points to a page that isn't built: ${u}`);
      const real = decode((HTML.get(g).match(/<link rel="canonical" href="([^"]*)"/) || [])[1] || ''); if (u.split('#')[0] != real) bad(`${where}.${k} is ${u}, but that page's canonical is ${real}`);
      if (hash && !new RegExp(`id="${hash}"`).test(HTML.get(g))) bad(`${where}.${k}: nothing called #${hash} on that page`) };
    const walk = (n, where) => {
      if (Array.isArray(n)) return n.forEach((x, i) => walk(x, where)); if (!n || typeof n != 'object') return;
      const T = kinds(n), id = n['@id'], keys = Object.keys(n).filter(k => k[0] != '@'), name = T[0] || where;
      if (id) { url(id, '@id', name); if (keys.length) { if (defs.has(id)) bad('@id used twice: ' + id); defs.set(id, n) } else refs.push([id, where]) }
      if (!T.length) { if (keys.length || !id) bad(`no @type on ${where}`); return }
      for (const t of T) { used.set(t, (used.get(t) || 0) + 1); if (BANNED[t] || /^HowTo/.test(t)) bad(`${t} is not allowed: ${BANNED[t] || BANNED.HowTo}`); else if (!V[t]) bad(`unknown type ${t}`) }
      for (const k of keys) { const v = n[k]; if (NOPROP.test(k)) bad(`${name}.${k} is not allowed here`); else if (T.every(t => V[t] && !allowed(t, k))) bad(`${name} has no property called ${k}`);
        if (v === '' || v == null || Array.isArray(v) && !v.length) bad(`${name}.${k} is empty`); if (typeof v == 'string' && /undefined|NaN|\[object/.test(v)) bad(`${name}.${k} looks broken: ${v}`);
        if (typeof v == 'string' && k != 'text' && /<[a-z/]|&(amp|lt|quot|#\d+);/i.test(v)) bad(`${name}.${k} has HTML in it: ${v.slice(0, 60)}`);
        for (const x of arr(v)) if (typeof x == 'string' && /^(url|item|contentUrl|image|logo|license|acquireLicensePage|sameAs|urlTemplate|thumbnailUrl)$/.test(k)) url(x, k, name);
        if (/^date|Date$/.test(k) && !(k == 'foundingDate' ? /^\d{4}$/ : /^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(Z|[+-]\d\d:\d\d)$/).test(v) || /^date/.test(k) && !(Date.parse(v) < Date.now() + 864e5)) bad(`${name}.${k} should be a real past date with a time zone: ${v}`);
        walk(v, name + '.' + k) }
      for (const t of T) for (const p of NEED[t] || []) if (!p.split('|').some(x => n[x] != null)) bad(`${t} needs ${p}`);
      if (T.includes('ImageObject')) { const u = n.contentUrl || n.url || '', file = DIST + u.slice(SITE.length + 1); if (!u) bad('ImageObject without an address'); else if (n.width && fs.existsSync(file)) { const [w, h] = size(file); if (w != n.width || h != n.height) bad(`${u} is ${w} x ${h}, not ${n.width} x ${n.height}`) } if (IMAGE.slice(1).some(k => n[k])) for (const k of IMAGE) if (!n[k]) look('image credit without ' + k) } };
    walk(G, '@graph'); for (const [id, where] of refs) if (!defs.has(id)) bad(`${where} points to ${id}, which is not on this page`);

    /* one of each */
    const count = (k, want) => { const n = one(k).length; if (n != want) bad(`${n} ${k} nodes, expected ${want}`); return one(k)[0] };
    const org = count('Organization', 1), web = count('WebSite', 1), faq = one('FAQPage')[0], sheets = one('WebPage').filter(n => n != faq), crumb = count('BreadcrumbList', home || lost ? 0 : 1); if (one('FAQPage').length > 1) bad('more than one FAQPage');
    if (sheets.length != (lost ? 0 : 1)) bad(`${sheets.length} page nodes, expected ${lost ? 0 : 1}`);
    if (!lost && sheets[0]) { const p = sheets[0]; if (p['@id'] != canon || p.url && p.url != canon) bad(`the page node is ${p['@id']}, the canonical is ${canon}`); if (p.name && p.name != h1) bad(`page name "${p.name}" is not the heading "${h1}"`); if (p.description && p.description != desc) bad('page description differs from the meta description') }
    if (web && (web.url != SITE + '/' || web.potentialAction)) bad('WebSite: wrong address, or a search box we do not have'); if (web && (html.match(/og:site_name" content="([^"]*)/) || [])[1] != web.name) bad('WebSite name differs from og:site_name');

    /* the company: every fact must be on this page. The homepage may also use what the About page shows */
    if (org) { const fact = (v, k) => { if (v && !shown(v) && !(home && about.includes(v))) bad(`Organization.${k} "${v}" is not shown`) }, A = org.address || {}, tel = s => s.replace(/\D/g, '');
      fact(org.description, 'description'); fact(org.email, 'email'); for (const k of ['streetAddress', 'addressLocality', 'addressRegion', 'postalCode']) fact(A[k], k); fact(org.foundingDate, 'foundingDate'); fact(org.founder?.name, 'founder'); for (const x of arr(org.areaServed)) fact(x, 'areaServed'); for (const x of arr(org.knowsAbout)) fact(x, 'knowsAbout'); for (const x of arr(org.employee)) { fact(x.name, 'employee'); fact(x.jobTitle, 'employee') }
      for (const t of [org.telephone, org.contactPoint?.telephone]) if (t && !tel(seen).includes(tel(t))) bad('phone number is not shown: ' + t);
      for (const u of arr(org.sameAs)) if (!links.includes(u)) bad('Organization.sameAs is not linked on the page: ' + u);
      const h = org.contactPoint?.hoursAvailable, am = t => `${(+t.slice(0, 2) + 11) % 12 + 1}:${t.slice(3)} ${+t.slice(0, 2) < 12 ? 'AM' : 'PM'}`; if (h && !(shown(`${am(h.opens)} to ${am(h.closes)}`) && shown(`${h.dayOfWeek[0]} to ${h.dayOfWeek.at(-1)}`))) bad('opening hours differ from the page');
      if (home) for (const k of HOME) if (!org[k]) look('the homepage Organization has no ' + k) }

    /* breadcrumb: the links of the visible one, in order, then this page */
    if (crumb) { const L = arr(crumb.itemListElement), nav = all(main, n => n.tag == 'nav' && has(n, 'cr'))[0], want = nav ? all(nav, n => n.tag == 'a').map(a => [show(a), SITE + a.at.href]) : [['Home', SITE + '/']];
      if (L.length < 2) bad('a breadcrumb needs two steps'); L.forEach((x, i) => { if (x.position != i + 1) bad('breadcrumb positions are out of order'); if (!shown(x.name)) bad(`breadcrumb "${x.name}" is not shown`) });
      if (L.at(-1)?.item != canon) bad('the last breadcrumb is not this page'); if (JSON.stringify(L.slice(0, -1).map(x => [x.name, x.item])) != JSON.stringify(want)) bad('breadcrumb differs from the visible one: ' + want.map(x => x[0]).join(' / ')) }

    /* questions and answers, word for word */
    const boxes = all(main, n => has(n, 'fq')), pw = all(main, n => has(n, 'pw') && main.kids.length)[0], QA = []; let tail = false; if (boxes.length > 1) bad('two FAQ sections');
    if (boxes[0]) for (const d of all(boxes[0], n => n.tag == 'details')) QA.push([show(all(d, n => n.tag == 'summary')[0]), d.kids.filter(k => k.tag && k.tag != 'summary').map(k => show(k))]);
    else if (pw) { const K = pw.kids.filter(k => k.tag && !/^(aside|figure)$/.test(k.tag)), at = K.findLastIndex(k => k.tag == 'h2' && /^(frequently asked questions|faqs?)$/i.test(show(k)));
      if (at >= 0) { let i = at + 1; for (; i < K.length && K[i].tag != 'h2'; i++) if (K[i].tag == 'h3') QA.push([show(K[i]), []]); else QA.at(-1)?.[1].push(show(K[i])); tail = i == K.length } }
    const mine = arr(faq?.mainEntity); if (QA.length != mine.length) bad(`${QA.length} questions on the page, ${mine.length} in the markup`);
    else QA.forEach(([q, a], i) => { const m = mine[i], t = m.acceptedAnswer?.text || '', part = a.map((_, j) => a.slice(0, j + 1).join(' '));
      if (m.name != q) bad(`question ${i + 1} is "${m.name}", the page says "${q}"`);
      // the last answer of an article can be followed by closing paragraphs, which are not part of it
      if (!(tail && i == QA.length - 1 ? part : part.slice(-1)).includes(bare(t))) bad(`the answer to "${q}" differs from the page`);
      const odd = [...t.matchAll(/<\/?([a-z]\w*)/gi)].map(x => x[1]).find(x => !/^(p|ul|ol|li|br|a|b|strong|i|em)$/.test(x)); if (odd) bad(`<${odd}> is not allowed in an answer`) });
    if (new Set(mine.map(m => m.name)).size != mine.length) bad('the same question twice');

    /* articles */
    const post = one('BlogPosting')[0], isPost = /^Blog-Page\//.test(f); if (isPost != !!post) bad(isPost ? 'an article without BlogPosting' : 'BlogPosting on a page that is not an article');
    if (post) { const by = all(main, n => has(n, 'by'))[0], days = all(by, n => n.tag == 'time').map(n => n.at.datetime), day = s => String(s).slice(0, 10), meta = k => (html.match(new RegExp(`article:${k}_time" content="([^"]*)"`)) || [])[1];
      if (post.headline != h1) bad('headline differs from the heading'); if (post.description != desc) bad('article description differs from the meta description'); if (post.url != canon || post.mainEntityOfPage?.['@id'] != canon) bad('article address is not the canonical');
      if (!days.includes(day(post.datePublished)) || !days.includes(day(post.dateModified))) bad(`dates ${day(post.datePublished)} and ${day(post.dateModified)} are not both shown (${days})`); if (post.dateModified < post.datePublished) bad('updated before it was published'); if (day(meta('published')) != day(post.datePublished) || day(meta('modified')) != day(post.dateModified)) bad('dates differ from the article meta tags');
      for (const a of arr(post.author)) { if (!kinds(a).includes('Person')) bad('the author should be a Person'); if (!show(by).includes(a.name)) bad('the author is not named on the page'); if (!a.url && !a.sameAs) bad('the author has no url') }
      if (arr(post.image).length < 2) look('one image size only'); for (const i of arr(post.image)) { const u = i.contentUrl || i.url || i, p = DIST + u.slice(SITE.length + 1); if (fs.existsSync(p)) { const [w, h] = size(p); if (w * h < 5e4 || w < 1200) bad(`${u} is too small (${w} x ${h})`) } }
      if (post.articleSection && !shown(post.articleSection)) bad('articleSection is not shown');
      if (post.wordCount) { const n = show(pw, k => /^(aside|figure)$/.test(k.tag) || ['pkq', 'qz', 'ckr', 'lgo'].some(c => has(k, c))).split(' ').filter(w => /[\p{L}\p{N}]/u.test(w)).length; if (n != post.wordCount) bad(`wordCount is ${post.wordCount}, the article has ${n}`) } }

    /* lists: same order as the page */
    for (const l of one('ItemList').filter(n => n != crumb)) { const L = arr(l.itemListElement); if (L.length < 2 || l.numberOfItems != null && l.numberOfItems != L.length) bad('list length is wrong'); if (L.some((x, i) => x.position != i + 1)) bad('list positions are out of order');
      const keys = L.map(x => x.url || x.name); if (new Set(keys).size != keys.length) bad('the same item twice in a list');
      const order = L[0]?.url ? [...new Set(all(all(main, n => /\baul\b/.test(n.at?.class || ''))[0] || main, n => n.tag == 'a').map(a => SITE + a.at.href))].filter(u => keys.includes(u)) : all(pw, n => /^h[23]$/.test(n.tag)).map(n => show(n).match(/^(\d+)\. (.*)/)).filter(Boolean).slice(0, L.length).map((m, i) => +m[1] == i + 1 && m[2].startsWith(keys[i]) ? keys[i] : m[0]);
      if (JSON.stringify(order) != JSON.stringify(keys)) { const i = keys.findIndex((k, j) => k != order[j]); bad(`list item ${i + 1} is "${keys[i]}", the page shows "${order[i]}"`) } }

    /* services and prices */
    for (const s of one('Service')) { const miss = words(s.name, seen); if (miss.length) bad(`service name "${s.name}": not shown: ${miss}`); if (s.description && s.description != desc) bad('service description differs from the meta description');
      for (const a of arr(s.areaServed)) if (!inMain.includes(a.name) && !inMain.includes(SHORT[a.name])) bad(`area ${a.name} is not shown`); if (s.audience) { const m = words(s.audience.audienceType); if (m.length) bad(`audience "${s.audience.audienceType}": not shown: ${m}`) }
      for (const o of [...arr(s.offers), ...arr(s.hasOfferCatalog?.itemListElement)]) { const p = o.priceSpecification || o; if (p.priceCurrency != 'USD') bad('an offer without a currency'); if (o.name && !shown(o.name) || o.description && !shown(o.description)) bad(`offer "${o.name}" is not shown`);
        if (p.price ? !new RegExp(`\\$${p.price.toLocaleString('en-US')} per month`).test(inMain) || p.referenceQuantity?.unitCode != 'MON' : !/\bfree\b/i.test(inMain)) bad(`price ${p.price} is not shown that way`) } }
  }
  if (E.length || W.length) console.log(`${E.length ? 'FIX ' : 'ok  '}${f}`); E.forEach(x => console.log('     ERROR ' + x)); W.forEach(x => console.log('     look  ' + x)); errors += E.length; looks += W.length;
}
if (only.length == 0) { const banned = /127 (verified )?reviews|4\.9 ?(\/|out of) ?5|World's #1/; for (const f of ['facts.json', 'llms.txt', 'llms-full.txt', 'agent-skill.md', '.well-known/ai-catalog.json']) if (fs.existsSync(DIST + f) && banned.test(fs.readFileSync(DIST + f, 'utf8'))) { errors++; console.log(`FIX ${f}\n     ERROR repeats a rating or ranking nobody can verify`) } }
for (const g of coming) console.log(`WAIT ${g} is named as the author's page but isn't built yet. Don't publish before it is.`);
console.log([...used].sort((a, b) => b[1] - a[1]).map(([t, n]) => `${t} ${n}`).join(', '));
// every script carries its version, so nobody is left with an old one
if (only.length == 0) for (const [f, h] of HTML) if (/src="\/[a-z]+\.js"|\/icons\.svg#/.test(h)) { console.log('FIX ' + f + '\n     ERROR a script or icon file without a version: ' + h.match(/src="\/[a-z]+\.js"|\/icons\.svg#/)[0]); errors++ }
// every share image a page names has to exist
if (only.length == 0) for (const [f, h] of HTML) { const m = h.match(/property="og:image" content="https:\/\/aeoagencyservices\.com\/([^"]+)"/); if (m && !fs.existsSync(new URL('../dist/' + m[1], import.meta.url))) { console.log('FIX ' + f + '\n     ERROR share image missing: ' + m[1]); errors++ } }
// titles and descriptions: the same lengths everywhere, each one used once
if (only.length == 0) { const un = x => x.replace(/&amp;/g, '&').replace(/&#39;|&#x27;/g, "'").replace(/&quot;/g, '"'), T = new Map, D = new Map;
  for (const [f, h] of HTML) { if (/^(404\.html|__forms)/.test(f)) continue; const t = un(h.match(/<title>(.*?)<\/title>/s)?.[1] || ''), d = un(h.match(/<meta name="description" content="([^"]*)"/)?.[1] || ''), e = [];
    if (t.length < 45 || t.length > 60) e.push(`title has ${t.length} characters (45 to 60)`); if (d.length < 125 || d.length > 160) e.push(`description has ${d.length} characters (125 to 160)`);
    if (T.has(t)) e.push('same title as ' + T.get(t)); if (D.has(d)) e.push('same description as ' + D.get(d)); T.set(t, f); D.set(d, f);
    if (e.length) { console.log('FIX ' + f); e.forEach(x => console.log('     ERROR ' + x)); errors += e.length } } }
console.log(`${pages} pages, ${errors} errors, ${looks} to look at, ${Math.round(bytes / Math.max(pages, 1))} bytes of JSON-LD a page on average`); process.exitCode = errors ? 1 : 0;
