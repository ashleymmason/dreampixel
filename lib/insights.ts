export type Insight = {
  slug: string
  category: "Web Design" | "SEO"
  title: string
  metaTitle?: string
  metaDescription?: string
  excerpt: string
  date: string
  isoDate: string
  readTime: string
  image: string
  alt: string
  intro: string
  sections: { heading: string; paragraphs: string[]; bullets?: string[]; ordered?: boolean }[]
  faqs?: { question: string; answer: string }[]
  table?: { caption: string; headers: string[]; rows: string[][] }
  related: string[]
}

export const insights: Insight[] = [
  {
    slug: "web-design-barnstaple-guide",
    category: "Web Design",
    title: "The complete guide to web design in Barnstaple",
    metaTitle: "Web Design in Barnstaple: The Complete Guide | Dream Pixel",
    metaDescription: "The complete guide to web design in Barnstaple: what a website costs, what it should include, how to choose a designer and how local SEO gets you found.",
    excerpt: "Costs, timelines, what to look for and how local search works — everything a Barnstaple business needs to know before commissioning a website.",
    date: "10 December 2026",
    isoDate: "2026-12-10",
    readTime: "10 min read",
    image: "/images/responsive-showcase.png",
    alt: "Responsive website layouts displayed across devices",
    intro: "If you run a business in Barnstaple and you are thinking about a new website — or wondering why your current one is not bringing in enquiries — this guide covers the things that actually matter: what a website costs here, what it should include, how to choose a designer, and how local search decides who gets found.",
    sections: [
      { heading: "Why a Barnstaple website has to work locally", paragraphs: ["Most small businesses in Barnstaple do not need the whole internet. They need the people searching in Barnstaple, Bideford, Braunton, Ilfracombe and the villages in between — on a phone, usually with a specific job in mind: a number to call, a menu to check, a service to compare, a shop to find.", "That changes what a good website looks like. It has to load fast on patchy rural connections, make contact effortless, show real proof — finished work, real reviews, real local knowledge — and be structured so Google understands exactly where you are and what you do. A pretty website that fails at those things is an expensive brochure nobody reads."] },
      { heading: "What a good small business website includes", paragraphs: ["Whatever the sector, the sites that perform share the same foundations. If a quote does not cover these, ask why."], bullets: ["A clear homepage that says what you do, where, and what to do next — in the first screen", "Dedicated pages for each service, written for customers rather than copied from competitors", "Real photography and real reviews, placed where they build trust", "Click-to-call, enquiry forms and opening information that work perfectly on mobile", "Local SEO built into the structure: locations named naturally, correct business details, descriptive headings", "Speed: pages that load quickly on a phone, on real North Devon connections", "Analytics, so you can see what the website is actually doing"] },
      { heading: "How much does web design cost in Barnstaple?", paragraphs: ["For many small businesses, a focused professional website in Barnstaple sits between £800 and £2,500. Larger sites with more pages, bespoke functionality or e-commerce start from £3,000+. The table below summarises the typical ranges; our separate guide breaks down exactly what drives the price up or down, and what ongoing costs to expect after launch."] },
      { heading: "How to choose a web designer in Barnstaple", paragraphs: ["There are good designers, agencies and freelancers across North Devon, and plenty of cheap template offers from further afield. The questions below separate them quickly."], bullets: ["Can they show you live websites they built for businesses like yours — and the results?", "Do they write the words, or hand you a blank site to fill?", "Is SEO part of the build, or an upsell afterwards?", "Who owns the website, the domain and the content if you ever move?", "What happens after launch — updates, backups, security, support — and what does it cost?", "Are they actually local? Someone who knows Barnstaple can write copy that sounds like it, and meet you in person."] },
      { heading: "Local SEO: how Barnstaple customers actually find you", paragraphs: ["When someone searches for a service in Barnstaple, Google weighs three things: how relevant your website is to the search, how close and well-described your business is, and how much it trusts you. Your website controls the first of those almost entirely.", "The practical version: a page properly about web design in Barnstaple will outrank a generic page that mentions the town once. Service pages, location pages, consistent business details, reviews and a complete Google Business Profile all compound. It is not a trick and it is not instant — it is structure, done properly, then given time."] },
      { heading: "Different businesses need different websites", paragraphs: ["A builder needs finished-job galleries and quote requests. A holiday cottage needs bookings and photography. A shop needs product journeys and a checkout that does not leak sales. We have written dedicated guides for the sectors we work with most — trades and construction, hospitality and accommodation, and shops and retail — each covering what that kind of website has to do, with real North Devon examples."] },
      { heading: "How long does it take, and what happens next?", paragraphs: ["A focused small business website usually takes one to two months from first conversation to launch, depending on content and feedback rounds. Larger and e-commerce builds take longer. The honest sequence is: conversation and proposal, design direction, build, content, testing on real devices, launch — then the part most people skip: measuring, improving and keeping the site current, because a website is a working part of the business, not a one-off purchase.", "Dream Pixel is based in Bishops Tawton, Barnstaple, and builds websites for businesses across North Devon. If you are planning a site — or your current one is not earning its keep — start with a conversation. The advice in this guide is free either way."] },
    ],
    table: { caption: "Typical website costs for Barnstaple small businesses", headers: ["Website type", "Typical cost", "Best for"], rows: [["Focused brochure website", "£800–£2,500", "Trades, services and small businesses that need enquiries"], ["Larger bespoke website", "From £3,000+", "More pages, custom functionality, larger organisations"], ["Online shop (e-commerce)", "From £3,000+", "Retailers selling online as well as in store"], ["Hosting and ongoing care", "From £25/month", "Keeping the site secure, updated and backed up"]] },
    faqs: [
      { question: "How much does a website cost in Barnstaple?", answer: "For many small businesses, between £800 and £2,500 for a focused professional website. Larger bespoke builds and online shops start from £3,000+. The price depends on pages, functionality and who writes the content — a good quote explains all three before work begins." },
      { question: "How long does a new website take?", answer: "One to two months for a typical small business website, from first conversation to launch. E-commerce and larger builds take longer. Most delays come from content and feedback, so a designer who helps with both keeps things moving." },
      { question: "Can a new website get us to the top of Google in Barnstaple?", answer: "No honest designer can promise a position. What can be done is everything that earns one: proper local structure, service and location pages, reviews, a complete Google Business Profile and fast, mobile-friendly pages — then time for it to compound." },
      { question: "We already have a website. Should we redesign or improve it?", answer: "If the structure and platform are sound, improving content, speed and local SEO is often better value than starting again. If the site is slow, hard to update or invisible in local search, a rebuild usually pays for itself faster. A short audit answers it honestly." },
    ],
    related: ["barnstaple-website-cost", "local-seo-for-devon-businesses", "the-website-redesign-question"],
  },
  {
    slug: "why-good-web-design-starts-before-the-design",
    category: "Web Design",
    title: "Why good web design starts before the design",
    excerpt: "The strongest websites are shaped by better questions long before a colour palette or component is chosen.",
    date: "22 September 2026",
    isoDate: "2026-09-22",
    readTime: "6 min read",
    image: "/images/responsive-showcase.png",
    alt: "Responsive website layouts displayed across devices",
    intro: "A website is not a poster. It is a working part of a business, and the design gets better when the thinking underneath it is clear.",
    sections: [
      { heading: "Start with the job", paragraphs: ["Before we ask what a website should look like, we ask what it needs to do. That might be making a complicated service easier to understand, helping the right people find a business, or giving an existing reputation somewhere better to land.", "The answer gives the project a useful centre of gravity. Without it, design decisions become a collection of preferences."], bullets: ["What needs to change for the business?", "What does the visitor need to understand next?", "What should feel easier after launch?"] },
      { heading: "Structure creates confidence", paragraphs: ["Good design often feels effortless because the structure has done the hard work. Clear navigation, purposeful content and a considered page hierarchy help people move without having to decode the interface."], },
      { heading: "Make the visual system earn its place", paragraphs: ["Colour, type and imagery should make the message more memorable, not distract from it. We like visual identities with a point of view, but every distinctive decision still has to help someone understand, trust or act."], },
    ],
    related: ["the-website-redesign-question", "seo-is-not-a-layer-you-add-later"],
  },
  {
    slug: "seo-is-not-a-layer-you-add-later",
    category: "SEO",
    title: "SEO is not a layer you add later",
    excerpt: "Search visibility is shaped by the same decisions that make a website clearer, faster and more useful.",
    date: "15 September 2026",
    isoDate: "2026-09-15",
    readTime: "7 min read",
    image: "/images/portfolio/rcs-tuning.png",
    alt: "RCS Tuning website project shown on screen",
    intro: "The best SEO work rarely looks like SEO. It looks like a website that understands its audience, answers useful questions and makes the next step obvious.",
    sections: [
      { heading: "Search follows clarity", paragraphs: ["Search engines need to understand a page, but so do people. A clear page title, sensible structure and useful language are not separate SEO tricks; they are the basic ingredients of a good experience."], },
      { heading: "Performance is part of the message", paragraphs: ["A slow page changes how a business feels before a visitor has read a word. Technical foundations, responsive imagery and disciplined front-end decisions protect both discoverability and trust."], bullets: ["Useful page architecture", "Descriptive, human language", "Fast, accessible experiences"] },
      { heading: "Build a system, not a spike", paragraphs: ["Organic visibility compounds when every service page, article and case study supports the next one. That is why SEO belongs in the planning conversation, not in a handover checklist."], },
    ],
    related: ["why-good-web-design-starts-before-the-design", "the-website-redesign-question"],
  },
  {
    slug: "the-website-redesign-question",
    category: "Web Design",
    title: "The question to ask before redesigning your website",
    excerpt: "A redesign should solve a real business problem, not simply make the old version feel dated.",
    date: "8 September 2026",
    isoDate: "2026-09-08",
    readTime: "5 min read",
    image: "/images/portfolio/withymead-cottage.png",
    alt: "Withymead Cottage website project",
    intro: "Before replacing a website, look closely at what is not working. The answer usually points to a more useful brief than ‘make it look better’. ",
    sections: [
      { heading: "Find the friction", paragraphs: ["Maybe the site no longer reflects the business. Maybe the right visitors cannot find the right information. Maybe the team has stopped updating it because doing so feels difficult. Each problem asks for a different response."], },
      { heading: "Keep what is working", paragraphs: ["A redesign is not an excuse to throw away recognition, useful content or the parts of the experience people already understand. Good work edits with intent."], },
      { heading: "Give the next version a job", paragraphs: ["The most useful redesigns leave a business with more than a new front door. They create a clearer system for communicating, marketing and growing."], },
    ],
    related: ["why-good-web-design-starts-before-the-design", "seo-is-not-a-layer-you-add-later"],
  },
  {
    slug: "how-much-does-a-website-cost",
    category: "Web Design",
    title: "How much does a website cost?",
    excerpt: "A useful way to think about website cost — and the questions that matter more than a headline price.",
    date: "25 September 2026",
    isoDate: "2026-09-25",
    readTime: "7 min read",
    image: "/images/responsive-showcase.png",
    alt: "Responsive website layouts displayed across devices",
    intro: "There is no honest one-size-fits-all price for a useful website. The cost follows the decisions the project needs to make and the work required to make them well.",
    sections: [
      { heading: "Scope changes the shape of the project", paragraphs: ["A small brochure site, a growing service business and an e-commerce catalogue have different needs. The number of pages, templates, products and user journeys all affect the work involved.", "The useful question is not simply how many pages you need. It is what each part of the website needs to help someone understand or do."] },
      { heading: "The main factors that influence cost", paragraphs: ["Website cost can be shaped by strategy and discovery, bespoke design, development functionality, content, integrations, e-commerce requirements, SEO and ongoing support. A project that needs a content model, booking system or product catalogue will need a different plan from a simple marketing site."], bullets: ["The number and complexity of pages", "Design and interaction requirements", "Functionality, integrations or e-commerce", "Content creation and migration", "SEO foundations and ongoing improvement"] },
      { heading: "Ask what is included", paragraphs: ["A useful proposal should make the work visible: what is being designed, what is being built, what content is needed, how revisions work and what happens after launch. Clarity at the start makes it easier to compare approaches and avoid surprises later."] },
      { heading: "Start with the problem", paragraphs: ["The best starting point is a conversation about the business, the audience and the change the website needs to create. From there, the right scope can be shaped around the opportunity rather than a fixed package."] },
    ],
    related: ["why-good-web-design-starts-before-the-design", "the-website-redesign-question"],
  },
  {
    slug: "local-seo-for-devon-businesses",
    category: "SEO",
    title: "Local SEO for Devon businesses: what actually helps",
    excerpt: "A practical guide to becoming more visible for the local searches that matter to a Devon business.",
    date: "22 September 2026", isoDate: "2026-09-22", readTime: "8 min read", image: "/images/barnstaple-reflected-in-water.webp", alt: "Barnstaple riverside in North Devon",
    intro: "Local SEO is not about repeating a town name. It is about making your business, service area and evidence clear enough for people and search engines to trust.",
    sections: [
      { heading: "Start with the real service area", paragraphs: ["Decide where you genuinely serve customers and which places matter commercially. A useful local page explains the relationship between the business and the place; it does not simply swap a location name into a template."] },
      { heading: "Make the business easy to verify", paragraphs: ["Consistent business details, a complete Google Business Profile, useful reviews, local evidence and clear contact information all help reduce uncertainty. The website should support those signals with specific, readable service content."] },
      { heading: "Build local relevance into useful pages", paragraphs: ["Service pages, case studies, FAQs and genuinely helpful insights can each answer a different local question. Together they create a stronger topical footprint than a single thin location page."] },
    ],
    related: ["seo-is-not-a-layer-you-add-later", "how-to-write-a-service-page-that-ranks"]
  },
  {
    slug: "how-to-write-a-service-page-that-ranks",
    category: "SEO",
    title: "How to write a service page that ranks and converts",
    excerpt: "The structure, evidence and language that make a service page useful to both searchers and search engines.",
    date: "19 September 2026", isoDate: "2026-09-19", readTime: "9 min read", image: "/images/responsive-showcase.png", alt: "Responsive website service page layouts",
    intro: "A strong service page does more than target a phrase. It helps the right visitor decide that your business understands their problem and has a credible way to solve it.",
    sections: [{ heading: "Match the page to the question", paragraphs: ["A page targeting web design should explain web design. A page targeting technical SEO should not make the reader hunt through generic agency copy to understand what is included."] }, { heading: "Use headings as a useful route", paragraphs: ["Good H2s answer the next questions: who is the service for, what does the process involve, what does it include, what evidence supports it and what should someone do next?"] }, { heading: "Add proof without making claims you cannot support", paragraphs: ["Case studies, specific deliverables, experience, testimonials and clear process details are stronger than vague superlatives. Make the evidence easy to find and easy to understand."] }], related: ["local-seo-for-devon-businesses", "why-good-web-design-starts-before-the-design"]
  },
  {
    slug: "website-accessibility-basics-for-businesses",
    category: "Web Design",
    title: "Website accessibility basics every business should understand",
    excerpt: "Accessible websites are clearer, more usable and more resilient for everyone—not just people using assistive technology.",
    date: "16 September 2026", isoDate: "2026-09-16", readTime: "7 min read", image: "/images/responsive-showcase.png", alt: "Responsive website interfaces",
    intro: "Accessibility is part of good web design. It helps more people use the site, improves clarity and often exposes friction that affects every visitor.",
    sections: [{ heading: "Make the content operable", paragraphs: ["Keyboard access, visible focus states, sensible heading order, readable contrast and large enough touch targets make a site easier to navigate across devices and abilities."] }, { heading: "Write and design for understanding", paragraphs: ["Plain language, descriptive link text, meaningful labels and useful error messages help people complete tasks without guessing what the interface wants from them."] }, { heading: "Treat accessibility as ongoing quality", paragraphs: ["Testing is not a final checkbox. Content changes, new components and third-party tools can introduce issues, so accessibility should remain part of maintenance and improvement."] }], related: ["the-website-redesign-question", "why-good-web-design-starts-before-the-design"]
  },
  {
    slug: "website-speed-and-core-web-vitals",
    category: "SEO",
    title: "Website speed and Core Web Vitals: a practical guide",
    excerpt: "What makes a website feel fast, what Core Web Vitals measure and where a business should start improving.",
    date: "13 September 2026", isoDate: "2026-09-13", readTime: "8 min read", image: "/images/responsive-showcase.png", alt: "Website layouts on mobile and desktop",
    intro: "Performance is part of the experience. A fast website feels more trustworthy, is easier to use on mobile and gives search engines a healthier technical foundation.",
    sections: [{ heading: "Speed is more than a score", paragraphs: ["Lab tools can reveal useful problems, but real people experience the page through different phones, networks and browsers. Look at both measured signals and the moments that feel slow to a customer."] }, { heading: "Start with the biggest causes", paragraphs: ["Oversized images, unnecessary scripts, slow hosting, layout shifts and heavy third-party tools are common places to investigate. Fixing the largest bottleneck usually matters more than polishing tiny details."] }, { heading: "Protect performance as the site grows", paragraphs: ["New content, tracking, integrations and campaigns can change a page. Build performance into the publishing and maintenance process rather than treating it as a one-off launch task."] }], related: ["seo-is-not-a-layer-you-add-later", "the-website-redesign-question"]
  },
  {
    slug: "ecommerce-website-content-that-sells",
    category: "Web Design",
    title: "E-commerce website content that helps people buy",
    excerpt: "Product pages, category structure and buying information that reduce doubt in an online shop.",
    date: "10 September 2026", isoDate: "2026-09-10", readTime: "8 min read", image: "/images/portfolio/truck-bracket.png", alt: "E-commerce website project interface",
    intro: "E-commerce design is not only about making products look good. It is about helping people understand the choice, trust the business and complete the purchase with confidence.",
    sections: [{ heading: "Give each product a useful job", paragraphs: ["A product page should answer what it is, who it is for, why it is different, what it includes and what happens after someone orders. Images and copy should work together rather than repeat each other."] }, { heading: "Make categories useful", paragraphs: ["A clear catalogue structure helps shoppers browse and helps search engines understand the relationship between products. Use the language customers use, not only internal product names."] }, { heading: "Remove uncertainty near the decision", paragraphs: ["Delivery, returns, availability, sizing, specifications, payment and support information can all affect a purchase. Make the important reassurance easy to find on mobile."] }], related: ["why-good-web-design-starts-before-the-design", "website-speed-and-core-web-vitals"]
  },
  {
    slug: "website-content-planning-for-small-business",
    category: "Web Design",
    title: "Website content planning for a small business",
    excerpt: "A realistic content plan for businesses that need a clearer website without creating a publishing burden.",
    date: "7 September 2026", isoDate: "2026-09-07", readTime: "7 min read", image: "/images/portfolio/rjh-construction.png", alt: "Business website project for a construction company",
    intro: "Small businesses do not need endless content. They need the right pages, written for the right questions, and a practical way to keep those pages useful.",
    sections: [{ heading: "Start with the buying journey", paragraphs: ["List the questions someone asks before contacting you, then make sure the website answers them in the order they arise. This usually reveals a better structure than copying a competitor’s navigation."] }, { heading: "Choose a sustainable publishing rhythm", paragraphs: ["A helpful article every few weeks can be more valuable than a burst of generic posts followed by silence. Choose topics from customer conversations, sales objections and the work you actually do."] }, { heading: "Connect content to commercial pages", paragraphs: ["Insights should guide people towards the service, product or contact page that makes sense next. Internal links are part of the user journey, not just an SEO afterthought."] }], related: ["how-to-write-a-service-page-that-ranks", "local-seo-for-devon-businesses"]
  },
  {
    slug: "affordable-web-design-small-business-costs",
    category: "Web Design",
    title: "Affordable Web Design: Small Business Guide & Costs (2026)",
    excerpt: "Discover what affordable web design really costs, which website features matter most, hidden fees to avoid and how to build a site that grows your business.",
    date: "28 September 2026", isoDate: "2026-09-28", readTime: "12 min read",
    image: "/images/affordable-web-design-small-business.jpg",
    alt: "Dream Pixel website displayed on a smartphone between colourful abstract shapes",
    intro: "Affordable web design is not about buying the cheapest website. It is about investing in a fast, secure and persuasive online presence that gives a small business the best possible return from its budget.",
    sections: [
      { heading: "What does affordable web design actually mean?", paragraphs: ["For a small business, affordable web design means prioritising the parts of a website that help people understand, trust and contact you. That usually means a clear value proposition, useful service pages, strong calls to action, mobile-first layouts and a solid technical SEO foundation.", "It does not mean accepting broken code, a generic template or a website that you cannot control. A £10,000 website that produces no enquiries is more expensive than a £1,200 website that consistently brings in the right conversations. True affordability is measured by usefulness and return, not the lowest quote."] },
      { heading: "How much does affordable web design cost?", paragraphs: ["For many small businesses, professional web design sits between £800 and £2,500 for a focused custom-template or multi-page website. The right figure depends on the number of pages, content, custom design, functionality, SEO requirements and whether content needs to be written or migrated.", "These are planning ranges rather than fixed packages. A transparent proposal should explain what is included, what the business needs to supply and what happens after launch."] },
      { heading: "Choose the right route for your budget", paragraphs: ["DIY builders can be sensible for a very early-stage business that needs to validate an idea quickly. Freelance web designers are often the sweet spot for established small businesses that need strategy, design, development and direct communication without the overhead of a large agency. Agencies become more valuable when a project involves complex e-commerce, multiple stakeholders, integrations or a large content operation."] },
      { heading: "The website features that deserve your budget", paragraphs: ["An affordable website should spend money where it changes the customer journey. Start with a clear homepage message, well-structured service pages, proof such as testimonials or case studies, a frictionless contact route and content that answers the questions customers ask before enquiring.", "Performance, accessibility and SEO should be part of the build rather than optional extras. A fast responsive site is easier for people to use, easier for search engines to understand and more credible on mobile."], bullets: ["A clear value proposition above the fold", "Service pages written around customer questions", "Visible, specific calls to action", "Fast loading images and accessible structure", "Ownership of your domain, content and website platform"] },
      { heading: "Three hidden costs to avoid", paragraphs: ["A low headline price can hide costs that make a website expensive over time. Ask who owns the site, what content is included and whether essential features are locked behind recurring upgrades before you agree to a proposal.", "Watch for proprietary CMS lock-in, excluded copywriting and SEO, and recurring hosting, maintenance, plugin, licensing or support charges that were not obvious in the initial quote."] },
      { heading: "How to hire an affordable web designer", paragraphs: ["Look for someone who can explain decisions in business terms, show relevant work and make the scope visible. A good designer should ask about your audience, services, competitors, existing content and the action you want visitors to take—not just which colours you like.", "Before choosing, ask what platform will be used, who owns the final files, how SEO is handled, how revisions work, what is included in launch support and how the site can grow."] },
      { heading: "A practical checklist before you sign", paragraphs: ["Define the audience, commercial goal, pages required, evidence you can provide and content you need help creating. Then compare proposals on the quality and clarity of the work, not just the headline number."], bullets: ["Is the total scope written down?", "Are content, SEO and revisions clearly included?", "Will you own the domain, website and content?", "Is the website responsive, accessible and fast?", "Can the site support future services and articles?", "Are ongoing costs and support terms transparent?"] },
      { heading: "Affordable web design should create room to grow", paragraphs: ["A budget-conscious website can still feel distinctive, professional and ambitious. Put effort into the pages that support decisions, remove complexity that does not serve the business and build a foundation that can improve over time."] }
    ],
    table: { caption: "Typical affordable web design routes for small businesses", headers: ["Route", "Typical budget", "Best for", "Main trade-off"], rows: [["DIY website builder", "Under £500", "Testing an idea or launching quickly", "You manage the copy, design and troubleshooting"], ["Freelance web designer", "£800–£2,500", "Small businesses wanting a professional lead-generation site", "Capacity and turnaround depend on the freelancer"], ["Web design agency", "£3,000+", "Complex websites, e-commerce or larger teams", "Higher overheads and a larger project process"]] },
    related: ["how-much-does-a-website-cost", "how-to-write-a-service-page-that-ranks", "website-content-planning-for-small-business"]
  },
  {
    slug: "barnstaple-website-cost",
    category: "Web Design",
    title: "How much does a website cost in Barnstaple?",
    metaTitle: "How Much Does a Website Cost in Barnstaple?",
    metaDescription: "How much does a website cost in Barnstaple? A local studio explains the £800–£2,500 range, what pushes a quote up or down, and what to ask before you sign.",
    excerpt: "How much does a website cost in Barnstaple? A local studio explains the £800–£2,500 range, what pushes a quote up or down, and what to ask before you sign.",
    date: "3 December 2026",
    isoDate: "2026-12-03",
    readTime: "6 min read",
    image: "/images/barnstaple-reflected-in-water.webp",
    alt: "Barnstaple town centre reflected in the River Taw at sunset",
    intro: "It’s the first question most Barnstaple businesses ask us, and it’s a fair one. If you’re a trader on Boutport Street, a trades firm out at Roundswell or Pottington, or a small service business in Sticklepath, Bickington or Fremington, you don’t need a sales pitch. You need a straight answer.",
    sections: [
      {
        heading: "What drives the cost up or down",
        paragraphs: [
          "**Number of pages.** A clear five-page site, with a homepage, a page for each main service, an about page and a contact page, costs less than a site with a page for every service in every town you cover.",
          "**Content.** If you can supply good photos and roughly written text, that saves time. If the words need writing from scratch, or old content needs moving from a tired site, that adds to the job. It’s often money well spent, because the words turn a visit into an enquiry.",
          "**Functionality.** A brochure site is straightforward. Online booking, e-commerce, membership areas or integrations with other systems all add design, build and testing time.",
          "**Design.** A clean, well-structured design built around your branding costs less than a completely bespoke design with custom illustration and animation on every page.",
          "**SEO groundwork.** Sensible page structure, proper headings and pages written around the questions your customers actually ask should be part of the build, not an extra. That’s how [web design in Barnstaple](/) earns its keep after launch day. A site nobody can find is cheap at any price."
        ]
      },
      {
        heading: "The £800–£2,500 range, broken down",
        paragraphs: [
          "Towards the **lower end**, roughly £800 to £1,200, expect a focused site for a business that knows what it offers: a strong homepage, a small number of service pages, a contact route that works properly on mobile, and the technical basics done right. This suits sole traders and new businesses across Barnstaple, from Seven Brethren to Fremington, who need to look credible and be contactable.",
          "In the **middle**, around £1,200 to £1,800, you get more pages, help with the copy, and more thought given to local search: separate pages for your services and the areas you cover, whether that’s Bideford, Braunton, South Molton, Ilfracombe or Croyde.",
          "Towards the **top end**, £1,800 to £2,500, the site is doing more: more content, e-commerce or booking functionality, or content migrated from an old site in a redesign.",
          "Above that range, you’re usually into larger projects or complex e-commerce, and a good designer should tell you honestly if that’s what you need. Below it, be careful: a very cheap site that you don’t own, can’t update, or that locks basic features behind monthly upgrades usually costs more in the long run. Our [local web design service for Barnstaple businesses](/web-design-barnstaple) explains how we scope a project before work begins, so the figure you’re given is the figure you pay."
        ]
      },
      {
        heading: "What Barnstaple traders most often get wrong",
        paragraphs: ["We see the same handful of mistakes locally:"],
        bullets: [
          "Buying on the headline price alone, without asking who owns the domain, the website and the content if you ever want to move.",
          "A site built for desktop when most of their customers are searching on a phone, often on the move.",
          "No clear next step. The site looks fine, but a visitor can’t quickly find a phone number, a quote form or a reason to choose that business.",
          "Treating Google as an afterthought. If local search matters to you, and for a Barnstaple business it usually does, the structure and content that help you show up locally need to be planned in from the start.",
          "Paying monthly, forever, for very little. Hosting and support are normal. Charges that were never explained in the original quote are not."
        ]
      },
      {
        heading: "What to ask before you sign",
        paragraphs: ["Before you agree to any quote, ours included, ask:"],
        ordered: true,
        bullets: [
          "Is the total scope written down, including content, revisions and launch support?",
          "Who owns the domain, the website and the content at the end?",
          "What are the ongoing costs, exactly, and what do they cover?",
          "How will the site be set up for local search in Barnstaple and North Devon?",
          "What do you need from me, and by when, to keep the project on track?"
        ]
      },
      {
        heading: "How long does it take?",
        paragraphs: [
          "Most projects take **1–2 months** from brief to launch. A focused site with content ready can move faster; a larger site, or one where feedback takes time, sits at the longer end. A realistic timescale should be agreed at the start, so you know what happens at each stage.",
          "We’ve built websites for local businesses and organisations including RJH Construction, RCS Tuning, Meg Scoins, Withymead Cottage and the School of Reflexology, working from our base in Bishops Tawton. We work remotely with businesses in Barnstaple, across Devon and the UK. To talk a project through, start with our [Barnstaple web design page](/web-design-barnstaple) or email info@dreampixel.co.uk."
        ]
      }
    ],
    faqs: [
      { question: "How much does a website cost in Barnstaple?", answer: "For most small businesses, between £800 and £2,500 for a focused, professionally built site. The final figure depends on pages, content, functionality and how much help you need with copy and local SEO. You should get a clear scope and an honest quote before work begins." },
      { question: "How long will my website take to build?", answer: "Most projects take 1–2 months. Timescales depend on the size of the site, the content needed and how quickly feedback comes back, and should be agreed at the start." },
      { question: "Can you redesign my existing website?", answer: "Yes. A redesign can improve your messaging, mobile usability, speed, accessibility and how easily people can find and contact you. Often the content and structure need as much attention as the design itself." },
      { question: "Can you build an e-commerce website?", answer: "Yes. We can plan and build an online shop around your products and customers. E-commerce sits towards the top of the cost range above, because there’s more to set up, test and explain before launch." },
      { question: "Will my business show up on Google locally?", answer: "A website alone doesn’t guarantee rankings, but building local SEO into the structure, content and technical setup from the start gives you the best chance of showing up when people in Barnstaple and across North Devon search for what you do." },
      { question: "Can we work together remotely?", answer: "Yes. Dream Pixel is based in Bishops Tawton, Barnstaple, and works remotely with businesses across Devon and the UK." }
    ],
    related: ["affordable-web-design-small-business-costs", "local-seo-for-devon-businesses", "how-much-does-a-website-cost"]
  }
]

export const categories = ["All", "Web Design", "SEO"] as const
export function getInsight(slug: string) { return insights.find((item) => item.slug === slug) }
export function getRelated(slugs: string[]) { return slugs.map((slug) => getInsight(slug)).filter(Boolean) as Insight[] }
