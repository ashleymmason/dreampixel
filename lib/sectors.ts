export type Sector = {
  slug: string
  name: string
  title: string
  metaDescription: string
  intro: string
  needs: { title: string; text: string }[]
  detail: string
  relatedWork: { label: string; slug: string }[]
  faqs: { question: string; answer: string }[]
}

export const sectors: Sector[] = [
  {
    slug: "trades-construction",
    name: "Trades & construction",
    title: "Websites for trades & construction businesses",
    metaDescription: "Websites for trades and construction businesses in Barnstaple & North Devon: show finished jobs, collect reviews and turn searches into quotes. Dream Pixel.",
    intro: "For a trade or construction business, your website has one main job: turn local searches into quote requests. We build sites that show your finished work properly, carry your reviews where people can see them, and make phoning or requesting a quote effortless on a mobile.",
    needs: [
      { title: "Show the work", text: "Galleries of finished jobs, organised by service, so a customer in Barnstaple or Bideford can see the standard you work to before they ever call." },
      { title: "Reviews up front", text: "Your Google and Trustpilot reviews placed where they build trust — not buried — with clear routes for happy customers to leave more." },
      { title: "Areas you cover", text: "Proper pages and wording for the towns and villages you actually serve, so you show up for the searches people make near you." },
      { title: "Quote requests that work", text: "Short, mobile-friendly enquiry forms and click-to-call throughout, because most trade searches happen on a phone, often mid-job." },
    ],
    detail: "Dream Pixel is based in Bishops Tawton, Barnstaple, and we have built websites for North Devon construction businesses — including RJH Construction, whose site we designed to turn local trust into enquiries. We understand that a trade website is judged in seconds: clear services, real photos, proof you are reliable, and a phone number that is impossible to miss.",
    relatedWork: [{ label: "RJH Construction", slug: "rjh-construction" }, { label: "Truck Bracket", slug: "truck-bracket" }],
    faqs: [
      { question: "How much does a website for a trade business cost?", answer: "For many small businesses, a focused professional website sits between £800 and £2,500. Larger sites with more services, areas and functionality start from £3,000+. We explain what is included before work begins." },
      { question: "Can you use photos of our finished jobs?", answer: "Yes — real photos of your work are the strongest content a trade website can have. We will structure galleries around your services and areas so the photos also help you get found." },
      { question: "Will the site help us appear in local searches?", answer: "Yes. We build local SEO into the structure: service pages, area coverage, descriptive headings and content that answers the questions local customers actually ask." },
    ],
  },
  {
    slug: "hospitality-accommodation",
    name: "Hospitality & accommodation",
    title: "Websites for hospitality & accommodation",
    metaDescription: "Websites for hotels, cottages, cafés and venues in North Devon: bookings, menus and seasonal content that looks as good as the place itself. Dream Pixel.",
    intro: "Guests decide in moments, usually on a phone. We build hospitality websites that look as good as the place itself, load quickly, and make booking, checking a menu or finding you completely effortless — in season and out of it.",
    needs: [
      { title: "Bookings without friction", text: "Clear availability routes and booking journeys that work with the systems you already use, so fewer visitors drift off to a booking platform." },
      { title: "Menus and seasons, easy to update", text: "Menus, opening times and seasonal offers structured so they are simple to change — and so Google shows the right information." },
      { title: "Photography-led design", text: "Layouts that give your rooms, food and setting room to breathe, optimised so big imagery does not mean slow pages." },
      { title: "Found by visitors and locals", text: "Local SEO for the searches guests make — near the beach, near the harbour, near me — across Barnstaple, Braunton, Ilfracombe and the North Devon coast." },
    ],
    detail: "We have designed and built websites for North Devon hospitality businesses, including Withymead Cottage, a rural Devon escape whose booking experience we rooted in its landscape, and Capstones Lookout, a refurbished Ilfracombe apartment positioned for visitors. We know the rhythm of a seasonal business and build sites that keep working between peaks.",
    relatedWork: [{ label: "Withymead Cottage", slug: "withymead-cottage" }, { label: "Capstones Lookout", slug: "capstones-lookout" }, { label: "The Solid Strike Arena", slug: "solid-strike-arena" }],
    faqs: [
      { question: "Can the website take bookings?", answer: "Yes. We can build your site around your existing booking system or help you choose one, with clear availability and booking journeys on every device." },
      { question: "How much does a hospitality website cost?", answer: "For many small businesses, a focused professional website sits between £800 and £2,500. Larger, bespoke or e-commerce builds start from £3,000+. We explain what is included before work begins." },
      { question: "Can we update menus and offers ourselves?", answer: "Yes. We structure menus, opening times and offers so they are straightforward to update, and we can also handle updates for you as part of ongoing support." },
    ],
  },
  {
    slug: "shops-retail",
    name: "Shops & retail",
    title: "Websites & online shops for retailers",
    metaDescription: "Websites and online shops for retailers in Barnstaple & North Devon: bring people through the door and keep selling when you are closed. Dream Pixel.",
    intro: "A good retail website does two jobs at once: it brings people through the door, and it keeps selling when you are closed. We build online shops with clear product journeys and friction-free checkout, wrapped in a site that still works hard for your physical shop.",
    needs: [
      { title: "Product journeys that sell", text: "Categories, filters and product pages structured around how your customers actually shop, with the details they need to buy with confidence." },
      { title: "Checkout without friction", text: "Tested checkout journeys with the payment, delivery and collection options your customers expect — including the checks your products legally need, where relevant." },
      { title: "Local footfall as well as online sales", text: "Opening times, directions and local search visibility so the shop itself benefits, not just the online store." },
      { title: "Easy to run day to day", text: "Stock, orders and offers you can manage without a developer, with training and support when you want it." },
    ],
    detail: "Recent retail work includes The Solid Strike Arena in Barnstaple — a brand-new website with an integrated online shop, including UKARA defence checks built into the buying journey — plus e-commerce sites for RCS Tuning and Truck Bracket. We build on proven platforms and stay involved after launch, so the shop keeps improving.",
    relatedWork: [{ label: "The Solid Strike Arena", slug: "solid-strike-arena" }, { label: "RCS Tuning", slug: "rcs-tuning" }, { label: "Truck Bracket", slug: "truck-bracket" }],
    faqs: [
      { question: "Which e-commerce platform do you build on?", answer: "We most often build on WooCommerce for its flexibility and ownership, and we can advise honestly on whether it or another platform fits your products, budget and plans." },
      { question: "How much does an online shop cost?", answer: "Online shops are larger builds and start from £3,000+, depending on products, functionality and integrations. Brochure websites for retailers sit in the usual £800–£2,500 range. We explain what is included before work begins." },
      { question: "Can you move our existing shop to a new website?", answer: "Yes. We can plan a migration that keeps your products, customers and search visibility intact, and improves the journey at the same time." },
    ],
  },
]

export const getSector = (slug: string) => sectors.find((sector) => sector.slug === slug)
export const sectorSlugs = sectors.map((sector) => sector.slug)
