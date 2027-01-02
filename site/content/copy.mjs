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
 ['What does an AEO agency do?','An AEO agency gets your company named and quoted when buyers ask ChatGPT, Google AI or Perplexity for advice. It finds the questions that matter, sees who is named today, fixes the pages and outside mentions behind those answers, and asks again every month. That is all we do.'],
 ['What is AEO in marketing and why does my business need it?',"AEO is how you get your business recommended by AI assistants. When a buyer asks ChatGPT who to hire and your name doesn't come up, you lose the deal without ever knowing it existed."],
 ['How quickly can we expect results from professional AEO services?','Most clients see their first AI citations within 30 to 60 days of the first changes going live. More qualified leads usually follow around day 120.'],
 ['Which AI platforms should we prioritize for maximum enterprise impact?',"We cover ChatGPT, Perplexity, Google AI Overviews, Gemini, Microsoft Copilot and Claude. Which one comes first depends on where your buyers ask their questions, and the audit tells us that."],
 ['What makes Web of Picasso different from other AEO agencies?',"We write content that answers the questions your buyers actually ask, then add the schema markup that shows AI systems what you're an expert in."],
 ['How do you measure and prove AEO ROI for our business?','We test your buyers\' questions every month, record which ones bring you up, and follow those visitors through to sales. You get a report every week.'],
 ['How much do your AEO services cost?','There are three monthly plans, with every price on our [pricing page](/Pricing-page) and no setup fee. They differ in how many pages we work on, how many buyer prompts we optimize and monitor, and how many assistants we cover. Nothing goes live until you approve it, and everything we publish on your site stays yours.'],
 ['Is AEO a real service, or just a new name?','It is real, and you can check it: ask an assistant the same buying question before and after the work, and read both answers. We save every one for you. The job is clear facts, pages a machine can read, and mentions you have earned on other websites.'],
 ['Can AEO work alongside our existing search and marketing work?','Yes. Search work helps your pages rank and AEO gets you into the AI answer. They share the same foundations, so progress on one usually helps the other.']];

export const SERVICE={
'':{title:'AEO Services | #1 Answer Engine Optimization Agency USA',desc:'Professional AEO agency and AEO consulting services for B2B brands. See who ChatGPT and Google AI recommend in your market, then become the answer. Free call.',
 shape:'bird',ask:ASK.home,tab:['ChatGPT','Perplexity','Google AI'],
 h1:'Best Answer Engine Optimization (AEO) Services',
 lede:"When a buyer asks ChatGPT, Google AI Overviews or Perplexity who to hire, they get a few names. We're an Answer Engine Optimization (AEO) and Generative Engine Optimization (GEO) agency, and we get B2B brands onto that list.",
 pr:{t:'Ask an AI for the best company in your category.',p:"If it doesn't name you, your buyers didn't see you either. Try it now with your own category.",ph:'payroll software for startups',q:'Who are the best companies for {x}? Name your top five and say why.',o:['oa','px','gg']},
 trust:'40+ brands trust us',stats:STATS,
 s:{tag:'What our AEO experts do for you',h:'Get more customers from AI-driven search',p:'Assistants name companies whose pages they can read, check and trust. We fix all three: the content, the structured data behind it, and the mentions that back it up. Brands we work with average about 400% more AI citations.'},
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
 blog:{tag:'From the blog',h:'Latest AEO tips and strategies',p:"What works for getting cited by AI, written for the people who have to act on it."},
 faq:{h:'Everything you need to know about our AEO expert services',p:'Straight answers to the questions we get most.',q:FAQ_HOME},
 c:{h:'Find out who AI recommends in your market',p:"On a free call, we ask the assistants your buyers' questions while you watch. You see who gets named, and you leave with a roadmap that's yours to keep."}}
};

export const WHY={title:'Why Choose Web of Picasso | AEO Agency for B2B Brands',desc:'Why B2B brands choose Web of Picasso for Answer Engine Optimization: AEO is all we do, and our clients average about a 400% increase in AI citations.',shape:'bird,shield',
 h1:'Master AI-Driven Search with Pioneer AEO Expertise',
 lede:"Plenty of agencies sell AEO as an add-on. It's all we do. Our clients average about a 400% increase in AI citations across ChatGPT, Perplexity and Google AI Overviews.",
 m:{tag:'What you get',h:'The AEO agency that delivers measurable results',p:'We change how AI engines find your brand and what they say about it. Then we show you the numbers.'},
 ai:{tag:'Get your business AI ready',h:'Dominate AI search results with expert AEO',p:"You don't have to learn how it all works. We tell you what we're changing, why it matters, and what happened to your visibility afterwards."},
 f:[['AI visibility mastery','Your brand in AI-generated answers on every major platform.','ans'],['First-mover advantage','A head start before your competitors get to AEO.','up'],['Proven results','Clients average about a 400% increase in AI citations.','bar']],
 df:{tag:'The Web of Picasso difference',h:'What makes Web of Picasso different',p:'We pay close attention to how algorithms and search habits shift, so you hear about a change from us first.'},
 dw:[['Pure AEO focus',"Plenty of agencies sell AEO as an add-on. We built the whole company around [AI search optimization](/), and it's the only thing we do."],['Results that speak','Our clients appear in ChatGPT responses, Perplexity citations and Google AI Overviews, and we document the work in case studies.'],['Built for tomorrow',"New AI platforms keep arriving. We plan for that, so what you pay for this year still works when the next one turns up."]],
 dr:{tag:'How we work',h:'We drive your AI search success',p:'Answer Engine Optimization (AEO) services planned around your business goals, whether you need leads, launches or a bigger share of your category.'},
 b:{tag:'Why it pays to work with us',h:"Why we're your best AEO partner choice",p:'We were early to AI search optimization and have a track record on every major platform.',li:['An AEO strategy written for your business','Every AI answer we test, saved for you to read','Priority support and a dedicated AEO manager']},
 q:{h:'What our AEO clients say about us',p:'Three clients on what changed once they started with our [AEO services](/).'},
 c:{h:'See what AI says about you today',p:"On a free call, we run your buyers' questions while you watch. You see who gets named, and you keep the roadmap either way."}};

export const ABOUT={title:'About Web of Picasso | Leading AEO Agency and Team',desc:`Meet the AEO specialists at Web of Picasso: 40+ brands, ${CITED.n} AI citations generated for clients, and a method we test every month. Founded in 2019.`,shape:'bird,palette',
 h1:`The AEO specialists behind ${CITED.n} AI citations`,
 lede:'A buyer asks AI who to hire, and a few names come back. We make our clients those names. It is a craft with its own rules, and it is the only one we practice: 40+ brands, a method we test every month, and the founder still in the work.',
 o:{tag:'About Web of Picasso',h:'We know how AI chooses, because we take its answers apart',p:"[Tanuj Sarva](author/tanuj-sarva) founded Web of Picasso in 2019 to help brands get found, trusted and chosen. As an [Answer Engine Optimization agency](/), we do that where the choice is made today: inside the answer. We know what a buyer wants to hear, and what an assistant has to read before it will say it."},
 k:{tag:'What experience teaches you',h:'Three things we know about AI answers that most plans miss',p:'You learn these by reading real answers line by line, month after month, and checking where each name came from.',li:[
  ['The choice is often made on someone else\'s page','An assistant reads reviews, directories and comparison articles before it recommends anyone. So we work on [what other websites say about you](/generative-engine-optimization) with the same care as your own pages.','doc'],
  ['Your page title may do more than your page','In [one study](https://searchengineland.com/chatgpt-retrieval-stack-index-cache-pages-485036), ChatGPT\'s quick answers opened no page at all 93% of the time. They worked from titles and short excerpts. We write yours so [the facts travel with them](/chatgpt-seo-aeo).','ans'],
  ['One good answer proves nothing','Ask twice and the names can change. We repeat every question, save every answer and report how often you are named. That is the difference between [a measurement and a screenshot](/aeo-audit).','bar']]},
 t:{tag:'The team',h:'The people who built the method run it',p:'Tanuj sets the strategy and writes the guides on this site. Pritesh leads the AEO work. Behind them is a team spread across time zones, and all of them do this one job.'},
 p:[['tanuj-full','Tanuj Sarva','CEO & Founder'],['pritesh','Pritesh S.','Head of AEO']],
 faq:{h:'Questions about the company',p:'Who we are, how we work, and how to reach us.',q:[
  ['What does Web of Picasso do?',`We get companies named and cited by AI assistants such as ChatGPT, Claude, Perplexity, Gemini and Google\'s AI answers. Founded in 2019 by Tanuj Sarva, we have worked with 40+ brands, generated ${CITED.n} AI citations for clients. AEO is all we do.`],
  ['What makes you experts in AEO?','Practice, and proof you can read. We put real buyer questions to the major assistants every month, save each answer word for word, and trace it back to the pages behind it. Our advice comes from that record. On a first call we can do it live, with your own market.'],
  ['Who will work on my account?','A dedicated AEO manager is your contact from the first week, with writers and technical specialists behind them. Tanuj and Pritesh set the method everyone works to. You approve each page before it goes live.'],
  ['Do you work with companies in other countries?','Yes. We work with clients in North America, Europe, Asia and Oceania. AI answers change from country to country, so we test your questions in the markets where you sell and adapt the plan to each one.'],
  ['How can I contact Web of Picasso?','Email info@webofpicasso.net, call +1 (980) 998-2563, or book a call at a time that suits you. We work across time zones, so an hour that fits your day is easy to find.'],
  ['Do you offer any AEO discounts or promotions?','Our prices are public, and no plan has a setup fee. If an offer is running when we speak, we will tell you about it on the call.']]},
 c:{h:'Meet us on a call',p:"Bring your website. We'll look at what AI says about you today, and you'll leave with a roadmap you can keep."}};

// its Google title and description are written from content/plans.mjs, in src/templates.mjs
export const PRICING={shape:'bird,bars',
 h1:'AEO pricing: three monthly plans, and every price is on this page',
 lede:'Three monthly plans. They differ in how many questions you want to win, how many AI platforms we test, and how much work we do beyond your own website.',
 h:'Choose the perfect plan for your business',p:'Slide to the number of buyer prompts you want to win and we will point at a plan.',
 q:{h:'What our customers say about us',p:'One reports 400% ROI in the first year. Another went from zero AI mentions to 70% of relevant ChatGPT answers.'},
 faq:{h:"Got questions? We've got answers!",p:'What people ask before they pick a plan.',q:[
  ['Which plan is right for my business?','Core is for proving that AEO works, on two AI platforms. We recommend Pro if your buyers compare you with competitors before they call, because it adds the work on other websites that AI reads. Elite covers all five platforms and tracks how often AI names your rivals.'],
  ['How quickly will I see results from AEO services?','Most businesses see their first AI citations 30 to 60 days in. By day 120, clients typically have 3x more qualified leads from AI search traffic.'],
  ['What does AEO cost in total?','Your plan times the months you stay. There is no setup fee and nothing is added at the end. Three months of Core comes to $5,997 paid monthly or $5,097 paid upfront, and that includes the [full setup](/aeo-implementation-services), seven optimized pages, six new ones and ten buyer prompts optimized and monitored every month.'],
  ['Is there an affordable plan for a startup or small business?','Yes, Core. It costs $1,999 a month and puts the whole budget where it works hardest: two AI platforms, ten questions and seven pages. Pick the two assistants your buyers use and win there first. You can add more whenever it pays.'],
  ['Do you offer performance-based pricing?','We charge a fixed monthly price, so you always know the bill and we never have a reason to chase easy citations that bring no buyers. You see every answer we test, each month, and you can judge us on those.'],
  ['Can I pay month to month, or for longer?','Yes, on every plan, with no setup fee. If you would rather pay ahead, 3 months costs 15% less and 6 months costs 25% less. Prepaid months you don\'t use aren\'t refunded.'],
  ['Can I upgrade or downgrade my plan later?','Yes, both. Move up whenever you need more pages, questions or platforms. If your needs shrink, we will help you move down.'],
  ["What's included in the weekly performance reports?",'What we did, which buyer prompts we worked on, what each AI platform answered, and what comes next. You can also see tasks, results and every saved answer live in your client portal.'],
  ['Do you offer custom enterprise packages for larger organizations?','Yes. If you need more than 45 buyer prompts or 30 optimized pages, book a call and we will price it for you.']]},
 c:{h:'Not sure which plan fits?',p:"On a free call, we look at what AI says about you today and tell you which plan makes sense for your goals."}};

export const CONTACT={title:'Contact Web of Picasso | Talk to Our AEO Team',desc:'Talk to the AEO team at Web of Picasso. Send a message, call +1 (980) 998-2563, or book a free 30-minute call to see who AI recommends in your market.',shape:'bird,env',
 h1:'Contact Us',lede:"Tell us what you sell and what you'd like AI to say about it. Rather talk? Book a call and skip the form.",
 i:[['1600 Capitol Avenue<br>Cheyenne, WY 82001','pin'],['<b>Phone:</b> <a href="tel:+19809982563">+1 (980) 998-2563</a><br><b>Email:</b> <a href="mailto:info@webofpicasso.net">info@webofpicasso.net</a>','phone'],['<b>Business hours:</b><br>Monday to Friday, 9:00 AM to 5:00 PM<br>Saturday and Sunday, closed','clock']]};

export const BOOK={title:'Book a Free AEO Consultation | Web of Picasso',desc:'Book a free 30-minute AEO strategy call. See how ChatGPT, Perplexity and Google AI answer your buyers today, and leave with a roadmap.',shape:'bird,cal',
 h1:'Get found first when AI recommends a solution.',
 lede:"On a free 30-minute call, we'll show you where ChatGPT, Perplexity and Google's AI answers are sending your buyers today, and the fastest way to become the brand they recommend.",
 x:['A live look at how AI assistants answer your buyers\' questions right now','The 3 moves most likely to earn you AI citations in weeks','A clear roadmap to keep, whether or not we work together'],
 d:[['Visibility that compounds','We work on your content and entities so AI models cite you again and again.','up'],['Authority AI trusts','Structured data, sources and reviews make your brand the safe answer to recommend.','shield'],['Momentum from week one','A prioritized sprint plan gets you the first measurable wins early, then we scale what works.','clock']],
 st:[['40+',40,'Brands scaled in AI search'],['400%',400,'Average increase in AI citations'],['100,000+',100000,'AI citations generated for clients']]};
export const NF={title:'Page Not Found: Try One of These | Web of Picasso',desc:'This page does not exist or has moved. Search the site, open our AEO services, read the guides, or write to us and we will point you to the right place.',shape:'bird,n404',h1:"Uh-Oh! You've Hit a Dead End.",lede:"That page doesn't exist, or it moved. These are the places people usually want."};

// Real number of new clients you can still take, per quarter. Lower it when someone signs. A quarter with no number shows "Now booking Q2".
export const SPOTS={'2027-Q1':3};
export const HOW={tag:'What happens after you book',s:[['We check where you stand',"On the call, we ask the assistants your buyers' questions and show you who they name."],['We fix what is missing','Content, schema and outside mentions, starting with the moves most likely to get you cited.'],['You watch it work','You get a report every week. Most businesses see their first AI citations in 30 to 60 days.']]};
