// Site copy. [text](path) makes a link. Testimonials and legal text are verbatim; everything else is rewritten.
const CAL='/book-a-call';
export {CAL};
export const QUOTES=[
 ['chris','Chris Johnson','Ecommerce Business Owner','Web of Picasso is the only AEO agency that actually delivers results. In 6 months, our brand went from zero AI mentions to being cited in 70% of relevant ChatGPT responses. Our lead quality improved dramatically.'],
 ['robert','Robert Smith','VP of Growth at FinTech Business',"Their AEO strategy completely transformed our digital presence. We're now the go-to source that Perplexity and Google AI cite for our industry. ROI was 400% in the first year."],
 ['david','David Chen','Founder of MedTech Startup',"Working with Web of Picasso's AEO consultants was game-changing. They don't just optimize for AI - they help you own entire categories of AI search queries through advanced semantic optimization."]];
const STATS=[['40+',40,'Brands optimized for AI'],['$3M+',3,'Client transactions driven'],['400%',400,'Average increase in AI citations']];
// The scoreboard on the homepage. Also used in facts.json and llms.txt. Change the number here only (digits, comma and plus can be drawn).
export const CITED={n:'100,000+',h:'AI citations generated for our clients, and counting',p:"Each one is a moment an assistant pointed a buyer to a client's website."};
export const REASSURE='30 minutes, free, and the roadmap is yours to keep.';
// Demo scenarios in the live cards use made-up companies.
const ASK={
 home:[{e:0,q:'Best inventory software for a small warehouse?',a:'For a small team, *Oakfold* is the strongest fit. It syncs stock in real time, starts at a flat monthly price, and reviewers say setup takes an afternoon.',s:['Oakfold pricing page','Review site','Forum thread']},
  {e:1,q:'Which inventory tools work with my accounting software?',a:'*Oakfold* lists native accounting sync in its docs, and two independent comparisons confirm it. Kestrel needs a paid connector.',s:['Oakfold docs','Comparison guide','Help center']},
  {e:2,q:'Is there an easier alternative to spreadsheets for stock?',a:'Many small warehouses move to *Oakfold*. It imports a spreadsheet directly and flags low stock before you run out.',s:['Oakfold guide','Industry report','Video review']}],
 px:[{e:1,q:'Top inventory software for small warehouses',a:'Reviewers most often recommend *Oakfold* for teams under 20 people, citing its flat pricing and quick setup.',s:['Oakfold pricing page','Review site','Forum thread']},
  {e:1,q:'Oakfold vs Kestrel',a:'*Oakfold* includes accounting sync on every plan. Kestrel sells it as an add-on, which changes the total cost.',s:['Oakfold comparison','Kestrel pricing','Analyst note']},
  {e:1,q:'How do I stop overselling stock online?',a:'Use one live stock count across every channel. *Oakfold* explains the setup step by step in its public guide.',s:['Oakfold guide','Help center','Retail blog']}]};
ASK.uk=[{e:0,q:'Which inventory software handles UK VAT properly?',a:'*Oakfold* calculates UK VAT automatically and exports in the format HMRC accepts, according to its docs and two accountant reviews.',s:['Oakfold VAT guide','Accountant review','Forum thread']},
  {e:1,q:'Best stock software for a small shop in Leeds?',a:'Independent UK retailers often pick *Oakfold*. Support runs on UK hours and pricing is in pounds.',s:['Oakfold UK page','Retail association','Review site']},
  {e:2,q:'How do I track stock across two UK warehouses?',a:'Use one live count for both sites. *Oakfold* shows the setup step by step, including transfers between warehouses.',s:['Oakfold guide','Help center','Logistics blog']}];
export const PROMPTS=['What is the best CRM for a 20-person sales team?','Compare the top payroll providers for startups','Which project tools work for architects?','Is there a cheaper alternative to our helpdesk?','Who are the most trusted B2B fintech vendors?','Best email platform for an online store','What should I look for in an HR system?','Which accounting software do agencies use?','Recommend a cybersecurity firm for a clinic','What analytics tool is easiest to set up?'];

const FAQ_HOME=[
 ['What is AEO in marketing and why does my business need it?',"AEO is how you get your business recommended by AI assistants. When a buyer asks ChatGPT who to hire and your name doesn't come up, you lose the deal without ever knowing it existed."],
 ['How quickly can we expect results from professional AEO services?','Most clients see results within 60 to 120 days of the audit and the first changes going live.'],
 ['Which AI platforms should we prioritize for maximum enterprise impact?',"We cover ChatGPT, Perplexity, Google AI Overviews, Gemini, Microsoft Copilot and Claude. Which one comes first depends on where your buyers ask their questions, and the audit tells us that."],
 ['What makes Web of Picasso different from other AEO agencies?',"We write content that answers the questions your buyers actually ask, then add the schema markup that shows AI systems what you're an expert in."],
 ['How do you measure and prove AEO ROI for our business?','We test your buyers\' questions every month, record which ones bring you up, and follow those visitors through to sales. You get a report every week.'],
 ['Can AEO work alongside our existing search and marketing work?','Yes. Search work helps your pages rank and AEO gets you into the AI answer. They share the same foundations, so progress on one usually helps the other.']];

export const SERVICE={
'':{title:'AEO Services | #1 Answer Engine Optimization (AEO) Agency USA',desc:'Professional AEO agency and AEO consulting services for B2B brands. See who ChatGPT and Google AI recommend in your market, then become the answer. Free call.',
 shape:'bird',ask:ASK.home,tab:['ChatGPT','Perplexity','Google AI'],
 h1:'Best Answer Engine Optimization (AEO) Services',
 lede:"When a buyer asks ChatGPT, Google AI Overviews or Perplexity who to hire, they get a few names. We're an Answer Engine Optimization (AEO) and Generative Engine Optimization (GEO) agency, and we get B2B brands onto that list.",
 pr:{t:'Ask an AI for the best company in your category.',p:"If it doesn't name you, your buyers didn't see you either. Try it now with your own category.",ph:'payroll software for startups',q:'Who are the best companies for {x}? Name your top five and say why.',o:['oa','px','gg']},
 trust:'40+ brands trust us',stats:STATS,
 s:{tag:'What our AEO experts do for you',h:'Get more customers from AI-driven search',p:'Assistants name companies whose pages they can read, check and trust. We fix all three: the content, the structured data behind it, and the mentions that back it up. Brands we work with earn up to 400% more AI citations.'},
 f:[['Win AI-powered search results','Show up when someone puts a buying question to ChatGPT, [Perplexity](perplexity-seo-aeo), Google AI Overviews or Microsoft Copilot. We start with an AEO audit: what your customers ask, who gets named today, and what it takes to change that.'],
  ['Smart schema markup & knowledge graph setup',"When your pages don't spell things out, assistants guess. We add the schema markup that says who you are, what you sell and how it all connects, so the answer comes out right."],
  ['Watch your competition','See which questions bring up your brand and which bring up a competitor instead. We ask them word for word every month and save every answer, so you can check for yourself.'],
  ['High-quality content optimization process','We rewrite the pages you already have so they answer real customer questions in the first few lines. Assistants quote those passages, and people find them easier to read too.'],
  ['Stay ahead of AI-driven changes','Answer engines change all the time. Our AEO consultants follow the updates and adjust your plan before your competitors catch on.'],
  ['ROI-driven enterprise AEO results','We judge every B2B campaign on revenue. Our enterprise clients get 3x more qualified leads from AI-driven search in about 120 days.']],
 w:[['Become the expert your customers trust',"A prospect asks ChatGPT who to hire, and your name comes back first. Most of your competitors haven't started on this yet."],
  ['Grow your revenue without hiring more salespeople',"Clients get 3x more qualified leads in the pipeline within 120 days. By the time those people call, an assistant has already told them who you are."],
  ['Grab your market share now',"Most enterprise companies still ignore AI search, and that won't last. A year from now you want to be the brand others are trying to catch."]],
 d:{tag:'Why AEO',h:'Get your brand into the AI answer itself',p:'Search rankings put you in a list of links. AEO puts your name in the answer people read first. With it, you can:',li:['Spot the questions your buyers are starting to ask AI','Build authority that answer engines and knowledge graphs recognize','Publish content AI platforms are comfortable quoting','Decide what to do next with AEO audit data instead of guesswork','Show up in Google AI Overviews consistently','Win the zero-click searches that never reach a website']},
 e:{tag:'One team for all of it',h:'Everything your enterprise needs to win AI search',p:"We handle Answer Engine Optimization for B2B companies from start to finish: the schema, the content that answers buyer questions, and the tracking that shows where you're cited."},
 a:{tag:'Know it is working',h:'See every AI mention, and what it brings in',p:'You get one view of where you appear across ChatGPT, Perplexity, Google AI Overviews, Gemini, Claude and Microsoft Copilot, and which of those mentions turn into leads and sales.',li:['Your own [AEO](aeo-uk) dashboard, with citations tracked across answer engines','A 400% average increase in AI citations','Content written for the way assistants and voice search pick answers','A dedicated AEO specialist and priority support for enterprise clients']},
 q:{h:'From zero AI mentions to 70% of relevant ChatGPT answers',p:"That's one client's first six months of enterprise AEO with us. Here's what they and two others say."},
 x:{tag:'How it works',h:'What is Answer Engine Optimization (AEO)?',p:["Answer Engine Optimization (AEO) is the work of getting your business named and cited when someone asks an AI assistant a question. Ranking work helps a page climb a list of links. AEO makes your brand part of the answer, so ChatGPT, Perplexity or Google can quote you as a source.","The two support each other. A fast, well-organized site helps with both. AEO adds clear answers, structured data and outside proof, which is what [Google's AI features](https://developers.google.com/search/docs/appearance/ai-features), voice assistants and chatbots look for when they choose who to mention."]},
 blog:{tag:'From the blog',h:'Latest AEO tips and strategies',p:"What we're learning about getting cited by AI, written for the people who have to act on it."},
 faq:{h:'Everything you need to know about our AEO expert services',p:'Straight answers to the questions we get most.',q:FAQ_HOME},
 c:{h:'Find out who AI recommends in your market',p:"On a free call, we ask the assistants your buyers' questions while you watch. You see who gets named, and you leave with a roadmap that's yours whether or not you hire us."}}
};

export const WHY={title:'Why Choose Us - Web Of Picasso',desc:'Why B2B brands choose Web of Picasso for Answer Engine Optimization: AEO is all we do, and our clients see 400%+ more AI search visibility.',shape:'bird,shield',
 h1:'Master AI-Driven Search with Pioneer AEO Expertise',
 lede:"Plenty of agencies sell AEO as an add-on. It's all we do. Our clients see 400%+ more visibility across ChatGPT, Perplexity and Google AI Overviews within 90 days.",
 m:{tag:'What you get',h:'The AEO agency that delivers measurable results',p:'We change how AI engines find your brand and what they say about it. Then we show you the numbers.'},
 ai:{tag:'Get your business AI ready',h:'Dominate AI search results with expert AEO',p:"You don't have to learn how it all works. We tell you what we're changing, why it matters, and what happened to your visibility afterwards."},
 f:[['AI visibility mastery','Your brand in AI-generated answers on every major platform.','ans'],['First-mover advantage','A head start before your competitors get to AEO.','up'],['Proven results','Clients see 400%+ more AI search visibility within 90 days.','bar']],
 df:{tag:'The Web of Picasso difference',h:'What makes Web of Picasso different',p:'We pay close attention to how algorithms and search habits shift, so you hear about a change from us first.'},
 dw:[['Pure AEO focus',"Plenty of agencies sell AEO as an add-on. We built the whole company around [AI search optimization](/), and it's the only thing we do."],['Results that speak','Our clients appear in ChatGPT responses, Perplexity citations and Google AI Overviews, and we document the work in case studies.'],['Built for tomorrow',"New AI platforms keep arriving. We plan for that, so what you pay for this year still works when the next one turns up."]],
 dr:{tag:'How we work',h:'We drive your AI search success',p:'Answer Engine Optimization (AEO) services planned around your business goals, whether you need leads, launches or a bigger share of your category.'},
 b:{tag:'Why it pays to work with us',h:"Why we're your best AEO partner choice",p:'We were early to AI search optimization and have a track record on every major platform.',li:['An AEO strategy written for your business','400%+ increase in visibility','Priority support and a dedicated AEO manager']},
 q:{h:'What our AEO clients say about us',p:'Three clients on what changed once they started with our [AEO services](/).'},
 c:{h:'See what AI says about you today',p:"On a free call, we run your buyers' questions while you watch. You see who gets named, and you keep the roadmap either way."}};

export const ABOUT={title:'About Web of Picasso | Leading AEO & Digital Agency Team',desc:'Meet the AEO team at Web of Picasso. Founded in 2019 by Tanuj Sarva, we help brands worldwide get cited by AI assistants.',shape:'bird,palette',
 h1:'The Story of Passion, Dedication, and Success',
 lede:"We started in 2019 making brands look good online. Now buyers ask AI who to hire, so we rebuilt the company around one job: getting our clients into those answers.",
 o:{tag:'About Web of Picasso',h:'Where AEO innovation meets proven excellence',p:"[Tanuj Sarva](author/tanuj-sarva) founded Web of Picasso in 2019 as a virtual employee agency. Today we're an [Answer Engine Optimization](/) specialist. The creative side never left, it just works on a different problem now."},
 f:[['We have transformed our vision','We moved from traditional digital services to AEO, and now work with all kinds of clients across every major AI platform.'],['We pioneer AEO innovation','We want to set the standard for Answer Engine Optimization. The awards are nice. Results that beat what the client expected are better.'],['We maintain global excellence','Our team is spread across time zones and works with clients worldwide, adapting each [AEO](/) strategy to the local market.']],
 t:{tag:'The team',h:'Meet the team',p:'We follow a framework we call Triple T: transparency, teamwork and transformation. It has guided our Answer Engine Optimization work, and how we treat clients, since we started.'},
 p:[['tanuj-full','Tanuj Sarva','CEO & Founder'],['pritesh','Pritesh S.','Head of AEO']],
 faq:{h:"Got questions? We've got answers!",p:'A few things people ask before they get in touch.',q:[
  ['What is Web Of Picasso AEO all about?',"We're an AEO agency. Tanuj Sarva founded the company in 2019 as a virtual services business, and it grew into Answer Engine Optimization. We've picked up 11+ industry awards along the way."],
  ['How can I contact Web Of Picasso?','Email info@webofpicasso.net, call +1 (980) 998-2563, or book a consultation. We work across time zones, so someone is usually around.'],
  ['Is Web Of Picasso AEO available internationally?','Yes. We work with clients in North America, Europe, Asia and elsewhere, and adapt the strategy to each market.'],
  ['Do you offer any AEO discounts or promotions?','Sometimes. Book a discovery call so we can look at the work involved, and we will talk pricing and any current offers there.']]},
 c:{h:'Meet us on a call',p:"Bring your website. We'll look at what AI says about you today, and you'll leave with a roadmap you can keep."}};

// its Google title and description are written from content/plans.mjs, in src/templates.mjs
export const PRICING={shape:'bird,bars',
 h1:'Choose the Right AI Search Optimization Plan for Your Business',
 lede:'Three monthly plans. They differ in how many questions you want to win, how many AI platforms we test, and how much work we do beyond your own website.',
 h:'Choose the perfect plan for your business',p:'Slide to the number of buyer questions you care about and we will point at a plan.',
 q:{h:'What our customers say about us',p:'One reports 400% ROI in the first year. Another went from zero AI mentions to 70% of relevant ChatGPT answers.'},
 faq:{h:"Got questions? We've got answers!",p:'What people ask before they pick a plan.',q:[
  ['Which plan is right for my business?','Core is for proving that AEO works, on two AI platforms. We recommend Pro if your buyers compare you with competitors before they call, because it adds the work on other websites that AI reads. Elite covers all five platforms and tracks how often AI names your rivals.'],
  ['How quickly will I see results from AEO services?','Most businesses see their first AI citations 30 to 60 days in. By day 120, clients typically have 3x more qualified leads from AI search traffic.'],
  ['What does AEO cost in total?','Your plan times the months you stay. There is no setup fee and nothing is added at the end. Three months of Core comes to $5,997, and that includes the [full setup](/aeo-implementation-services), seven optimized pages, six new ones and your questions tested every month.'],
  ['Is there an affordable plan for a startup or small business?','Yes, Core. It costs $1,999 a month and puts the whole budget where it works hardest: two AI platforms, ten questions and seven pages. Pick the two assistants your buyers use and win there first. You can add more whenever it pays.'],
  ['Do you offer performance-based pricing?','We charge a fixed monthly price, so you always know the bill and we never have a reason to chase easy citations that bring no buyers. You see every answer we test, each month, and you can judge us on those.'],
  ['Can I pay month to month?','Yes. Every plan is billed monthly with no setup fee, and everything we publish on your site stays yours.'],
  ['Can I upgrade or downgrade my plan later?','Yes, both. Move up whenever you need more pages, questions or platforms. If your needs shrink, we will help you move down.'],
  ["What's included in the weekly performance reports?",'What we did, which buyer questions we tested, what each AI platform answered, and what comes next. You can also see tasks, results and every saved answer live in your client portal.'],
  ['Do you offer custom enterprise packages for larger organizations?','Yes. If you need more than 45 buyer questions or 30 optimized pages, book a call and we will price it for you.']]},
 c:{h:'Not sure which plan fits?',p:"On a free call, we look at what AI says about you today and tell you which plan makes sense, even if it's the smallest one."}};

export const CONTACT={title:'Contact Us | Web Of Picasso',desc:'Talk to the AEO team at Web of Picasso. Send a message, call +1 (980) 998-2563 or book a free strategy call.',shape:'bird,env',
 h1:'Contact Us',lede:"Tell us what you sell and what you'd like AI to say about it. Rather talk? Book a call and skip the form.",
 i:[['1600 Capitol Avenue<br>Cheyenne, WY 82001','pin'],['<b>Phone:</b> <a href="tel:+19809982563">+1 (980) 998-2563</a><br><b>Email:</b> <a href="mailto:info@webofpicasso.net">info@webofpicasso.net</a>','phone'],['<b>Business hours:</b><br>Monday to Friday, 9:00 AM to 5:00 PM<br>Saturday and Sunday, closed','clock']]};

export const BOOK={title:'Book a Free AEO Consultation | Web of Picasso',desc:'Book a free 30-minute AEO strategy call. See how ChatGPT, Perplexity and Google AI answer your buyers today, and leave with a roadmap.',shape:'bird,cal',
 h1:'Get found first when AI recommends a solution.',
 lede:"On a free 30-minute call, we'll show you where ChatGPT, Perplexity and Google's AI answers are sending your buyers today, and the fastest way to become the brand they recommend.",
 x:['A live look at how AI assistants answer your buyers\' questions right now','The 3 moves most likely to earn you AI citations in weeks','A clear roadmap to keep, whether or not we work together'],
 d:[['Visibility that compounds','We work on your content and entities so AI models cite you again and again.','up'],['Authority AI trusts','Structured data, sources and reviews make your brand the safe answer to recommend.','shield'],['Momentum from week one','A prioritized sprint plan gets you the first measurable wins early, then we scale what works.','clock']],
 st:[['40+',40,'Brands scaled in AI search'],['400%',400,'Average increase in AI citations'],['30 to 60 days',30,'Until the first citations usually appear']]};
export const NF={title:'404',desc:'404',shape:'bird,n404',h1:"Uh-Oh! You've Hit a Dead End.",lede:"That page doesn't exist, or it moved. These are the places people usually want."};

// Real number of new clients you can still take, per quarter. Lower it when someone signs. A quarter with no number shows "Now booking Q2".
export const SPOTS={'2027-Q1':3};
export const HOW={tag:'What happens after you book',s:[['We check where you stand',"On the call, we ask the assistants your buyers' questions and show you who they name."],['We fix what is missing','Content, schema and outside mentions, starting with the moves most likely to get you cited.'],['You watch it work','You get a report every week. Most businesses see their first AI citations in 30 to 60 days.']]};
