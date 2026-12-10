import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { FounderVisual } from "@/components/founder-visual"
import { ArrowUpRight, Check, MoveRight, Sparkles } from "lucide-react"
import ContactForm from "@/components/contact-form"
import { insights } from "@/lib/insights"
import OurProcess from "@/components/our-process"

export const metadata: Metadata = {
  alternates: { canonical: "/" },
}

const projects = [
  { name: "The Solid Strike Arena", industry: "Airsoft / Entertainment", service: "Web design · WooCommerce", description: "A brand-new website and integrated online shop for Barnstaple's airsoft and entertainment arena.", image: "/images/portfolio/solid-strike-arena.png", href: "/work/solid-strike-arena", tone: "bg-[hsl(var(--foreground))]" },
  { name: "RCS Tuning", industry: "Automotive", service: "E-commerce · Performance", description: "A sharper digital home for a specialist tuning business ready to move faster.", image: "/images/portfolio/rcs-tuning.png", href: "/work/rcs-tuning", tone: "bg-[hsl(var(--primary))]" },
  { name: "Withymead Cottage", industry: "Hospitality", service: "Booking · Web design", description: "A calm, characterful booking experience rooted in the landscape it represents.", image: "/images/portfolio/withymead-cottage.png", href: "/work/withymead-cottage", tone: "bg-[hsl(var(--accent))]" },
  { name: "Meg Scoins", industry: "Music / Entertainment", service: "Web design · Development · SEO", description: "A distinctive digital home for a North Devon vocalist, built to showcase her work and make booking straightforward.", image: "/images/portfolio/meg-scoins.jpeg", href: "/work/meg-scoins", tone: "bg-[hsl(var(--foreground))]" },
  { name: "Truck Bracket", industry: "E-commerce", service: "Web design · Development · SEO", description: "A clearer product journey for a specialist automotive parts business.", image: "/images/portfolio/truck-bracket.png", href: "/work/truck-bracket", tone: "bg-[hsl(var(--accent))]" },
]

const services = [
  { title: "Websites", intro: "The centre of your digital world.", items: ["Web design", "UX/UI", "Development", "E-commerce", "Website redesign"], href: "/services/web-design" },
  { title: "Growth", intro: "More of the right people finding you.", items: ["SEO", "Local SEO", "Content", "Digital PR", "Conversion optimisation"], href: "/services/seo" },
  { title: "Ongoing", intro: "A better site, month after month.", items: ["Hosting", "Maintenance", "Technical support", "Continuous optimisation"], href: "/services/website-maintenance" },
]

const faqs = [
  ["Where is Dream Pixel based?", "Dream Pixel is a web design studio in Barnstaple, North Devon. We work with businesses in Barnstaple, Bideford and across North Devon, in person and remotely."],
  ["Do you offer web design in Barnstaple and Bideford?", "Yes. Barnstaple is our home base and Bideford is on our doorstep, so we can meet locally to plan your website, review progress and launch it with confidence."],
  ["How much does a website cost?", "Every project is different, but we will give you a clear scope and honest quote before work begins."],
  ["How long does a website take to build?", "A focused small-business website can often move from discovery to launch in a few weeks, depending on content and feedback."],
  ["Can you help with SEO after launch?", "Yes. We can support technical SEO, content, local search and ongoing optimisation after your website is live."],
  ["Do you work with businesses outside Devon?", "Yes. Dream Pixel is based in Barnstaple, Devon, and works with ambitious businesses wherever they are."],
]

const localLinks = [["Web design Barnstaple", "/web-design-barnstaple"], ["Web design Bideford", "/web-design-bideford"], ["Web design North Devon", "/web-design-north-devon"], ["Web design Exeter", "/web-design-exeter"], ["Web design Plymouth", "/web-design-plymouth"], ["Web design Torquay", "/web-design-torquay"]]

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": ["Organization", "ProfessionalService"], "@id": "https://www.dreampixel.co.uk/#organization", name: "Dream Pixel", description: "Web design studio in Barnstaple, North Devon, offering web design, website development, e-commerce and SEO.", url: "https://www.dreampixel.co.uk", logo: "https://www.dreampixel.co.uk/images/dream-pixel-logo-white.png", image: "https://www.dreampixel.co.uk/images/dream-pixel-social-default.jpeg", email: "info@dreampixel.co.uk", telephone: "+44 7714 028676", foundingDate: "2023", priceRange: "£799–£1,499", address: { "@type": "PostalAddress", streetAddress: "Bishops Tawton", addressLocality: "Barnstaple", addressRegion: "Devon", postalCode: "EX32 0AT", addressCountry: "GB" }, sameAs: ["https://uk.trustpilot.com/review/dreampixel.co.uk", "https://dreampixel.freeindex.co.uk/"], areaServed: ["Barnstaple", "Bideford", "North Devon", "Exeter", "Plymouth", "Torquay"].map((name) => ({ "@type": "Place", name })), knowsAbout: ["Web design", "Website development", "E-commerce", "Local SEO"] },
    { "@type": "WebSite", "@id": "https://www.dreampixel.co.uk/#website", url: "https://www.dreampixel.co.uk", name: "Dream Pixel", publisher: { "@id": "https://www.dreampixel.co.uk/#organization" } },
    { "@type": "WebPage", "@id": "https://www.dreampixel.co.uk/#webpage", url: "https://www.dreampixel.co.uk/", name: "Web design in Barnstaple that gets you seen, remembered and found", isPartOf: { "@id": "https://www.dreampixel.co.uk/#website" }, about: { "@id": "https://www.dreampixel.co.uk/#organization" }, breadcrumb: { "@id": "https://www.dreampixel.co.uk/#breadcrumb" } },
    { "@type": "BreadcrumbList", "@id": "https://www.dreampixel.co.uk/#breadcrumb", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://www.dreampixel.co.uk/" }] },
    { "@type": "FAQPage", mainEntity: faqs.map(([question, answer]) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })) },
  ],
}

export default function Home() {
  const recentInsights = [...insights].sort((a, b) => b.isoDate.localeCompare(a.isoDate)).slice(0, 3)
  return (
    <div className="overflow-hidden">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <section className="relative isolate bg-background text-foreground">
        <div className="container flex min-h-0 flex-col justify-between pb-10 pt-12 md:min-h-[calc(100svh-5rem)] md:pt-20">
          <div className="relative py-12 md:py-20">
            <h1 className="max-w-6xl font-display text-[clamp(3.5rem,9.6vw,10rem)] font-medium leading-[0.83] tracking-[-0.08em] text-balance">Web design in Barnstaple that <span className="text-[hsl(var(--primary))]">gets you seen,</span><br />remembered <span className="text-[hsl(var(--accent))]">and found.</span></h1>
            <p className="mt-8 max-w-sm text-sm leading-6 text-foreground/65">Dream Pixel is a web design studio in Barnstaple, North Devon. We design and build high-performance websites, e-commerce experiences and SEO foundations that help local businesses explain their value, earn trust and get found.</p>
            <div className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-center"><Link href="/contact" className="inline-flex items-center gap-3 bg-[hsl(var(--primary))] px-5 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-1">Start a project <ArrowUpRight aria-hidden="true" /></Link><Link href="/web-design-barnstaple" className="inline-flex items-center gap-3 text-sm font-semibold text-foreground/75 transition-colors hover:text-[hsl(var(--accent))]">Explore Barnstaple web design <MoveRight aria-hidden="true" /></Link><Link href="/portfolio" className="inline-flex items-center gap-3 text-sm font-semibold text-foreground/75 transition-colors hover:text-[hsl(var(--accent))]">View our work <MoveRight aria-hidden="true" /></Link></div>
          </div>
          <div className="flex items-end justify-between border-t border-background/20 pt-4 text-xs uppercase tracking-[0.18em] text-foreground/50"><span>Design · Development · Growth</span><span>Scroll to explore</span></div>
          <div className="pointer-events-none absolute bottom-28 right-[10%] hidden size-44 rounded-full border border-[hsl(var(--accent))]/60 md:block" /><div className="pointer-events-none absolute bottom-36 right-[13%] hidden size-8 rounded-full bg-[hsl(var(--accent))] md:block" />
        </div>
      </section>

      <section className="border-b border-border bg-secondary py-3 text-secondary-foreground md:py-5"><div className="container flex flex-col gap-1 text-xs uppercase tracking-[0.18em] text-muted-foreground md:flex-row md:items-center md:justify-between"><span>Trusted by businesses across Devon and beyond</span><span className="font-display text-base normal-case tracking-normal text-secondary-foreground">The Solid Strike Arena · RCS Tuning · Truck Bracket · Withymead Cottage · Meg Scoins</span></div></section>

      <section id="work" className="container py-24 md:py-36"><div className="mb-16 flex flex-col gap-5 md:flex-row md:items-end md:justify-between"><div><p className="mb-5 text-sm uppercase tracking-[0.18em] text-[hsl(var(--primary))]">Selected work</p><h2 className="max-w-3xl font-display text-6xl leading-[0.86] tracking-[-0.07em] md:text-9xl">Ideas made<br /><span className="text-muted-foreground">visible.</span></h2></div><p className="max-w-xs text-sm leading-6 text-muted-foreground">A handful of recent projects for people building something worth finding.</p></div><div className="grid gap-16 md:grid-cols-2 md:gap-x-10 md:gap-y-28">{projects.map((project, index) => <article key={project.name} className={index % 2 === 1 ? "md:mt-28" : ""}><Link href={project.href} className="group block"><div className={`relative aspect-[4/3] overflow-hidden ${project.tone}`}><Image src={project.image} alt={`${project.name} website project`} fill className="object-cover transition duration-700 group-hover:scale-105" sizes="(min-width: 768px) 50vw, 100vw" /><div className="absolute inset-0 bg-foreground/10 transition group-hover:bg-transparent" /><span className="absolute bottom-5 right-5 bg-background px-3 py-2 text-xs uppercase tracking-[0.15em]">View case study <ArrowUpRight className="ml-2 inline size-3" aria-hidden="true" /></span></div><div className="mt-5 flex items-start justify-between gap-4"><div><p className="text-xs uppercase tracking-[0.18em] text-[hsl(var(--primary))]">{project.industry} · {project.service}</p><h3 className="mt-2 font-display text-3xl tracking-[-0.05em] md:text-4xl">{project.name}</h3><p className="mt-3 max-w-md text-sm leading-6 text-muted-foreground">{project.description}</p></div><ArrowUpRight className="mt-1 shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" aria-hidden="true" /></div></Link></article>)}</div></section>

      <section className="bg-[hsl(var(--primary))] py-24 text-primary-foreground md:py-36"><div className="container grid gap-12 md:grid-cols-[0.8fr_1.2fr] md:items-end"><p className="text-sm uppercase tracking-[0.18em] text-primary-foreground/70">The Dream Pixel approach</p><div><h2 className="max-w-5xl font-display text-6xl leading-[0.86] tracking-[-0.07em] md:text-8xl">Design that looks good. Technology that works. <span className="text-primary-foreground">SEO that gets you found.</span></h2><p className="mt-10 max-w-xl text-lg leading-7 text-primary-foreground/80">Design, development and search should not pull in different directions. We bring them together from the start, so your website is distinctive, useful and ready to perform.</p></div></div></section>

      <section className="container py-24 md:py-36"><div className="mb-14 flex items-end justify-between gap-6"><div><p className="mb-5 text-sm uppercase tracking-[0.18em] text-[hsl(var(--accent))]">How we help</p><h2 className="font-display text-6xl leading-[0.86] tracking-[-0.07em] md:text-8xl">A better digital<br />foundation.</h2></div></div><div className="grid border-t border-border md:grid-cols-3">{services.map((group) => <Link key={group.title} href={group.href} className="group border-b border-border py-8 md:border-b-0 md:border-r md:px-8 md:first:pl-0 md:last:border-r-0"><div className="flex items-start justify-between"><h3 className="font-display text-4xl tracking-[-0.05em]">{group.title}</h3><MoveRight className="transition-transform group-hover:translate-x-2" aria-hidden="true" /></div><p className="mt-3 text-sm text-muted-foreground">{group.intro}</p><ul className="mt-8 flex flex-col gap-3 text-sm">{group.items.map((item) => <li key={item} className="flex items-center gap-2"><Check className="size-4 text-[hsl(var(--accent))]" aria-hidden="true" />{item}</li>)}</ul></Link>)}</div></section>

      <section className="border-y border-border bg-card py-24 md:py-32">
        <div className="container grid gap-12 md:grid-cols-[0.7fr_1.3fr]">
          <div>
            <p className="mb-5 text-sm uppercase tracking-[0.18em] text-[hsl(var(--primary))]">Web design in Barnstaple</p>
            <h2 className="font-display text-6xl leading-[0.86] tracking-[-0.07em] md:text-8xl">Local studio.<br /><span className="text-muted-foreground">Local know-how.</span></h2>
          </div>
          <div>
            <p className="max-w-3xl text-lg leading-8 text-muted-foreground">Dream Pixel is based in <Link href="/web-design-barnstaple" className="font-semibold text-foreground underline decoration-[hsl(var(--primary))] underline-offset-4">Barnstaple</Link>, so we understand the businesses, customers and search habits of North Devon first-hand. Whether you need a new website, a redesign, an online shop or help being found on Google, we plan it around how people in your area actually look for you.</p>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-muted-foreground">We work with businesses in Barnstaple and <Link href="/web-design-bideford" className="font-semibold text-foreground underline decoration-[hsl(var(--primary))] underline-offset-4">Bideford</Link>, across <Link href="/web-design-north-devon" className="font-semibold text-foreground underline decoration-[hsl(var(--primary))] underline-offset-4">North Devon</Link>, and for clients in Exeter, Plymouth, Torquay and beyond.</p>
            <p className="mt-5 max-w-3xl text-base leading-7 text-muted-foreground">See how we put that local understanding into practice in our <Link href="/work/rcs-tuning" className="font-semibold text-foreground underline decoration-[hsl(var(--primary))] underline-offset-4">RCS Tuning</Link>, <Link href="/work/withymead-cottage" className="font-semibold text-foreground underline decoration-[hsl(var(--primary))] underline-offset-4">Withymead Cottage</Link> and <Link href="/work/meg-scoins" className="font-semibold text-foreground underline decoration-[hsl(var(--primary))] underline-offset-4">Meg Scoins</Link> case studies.</p>
            <ul className="mt-8 flex flex-wrap gap-3">{localLinks.map(([label, href]) => <li key={href}><Link href={href} className="inline-flex border border-border px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:border-[hsl(var(--primary))] hover:text-[hsl(var(--primary))]">{label}</Link></li>)}</ul>
          </div>
        </div>
      </section>

      <section className="bg-secondary py-24 text-secondary-foreground md:py-32"><div className="container grid gap-12 md:grid-cols-[0.7fr_1.3fr]"><div><p className="text-sm uppercase tracking-[0.18em] text-[hsl(var(--primary))]">No made-up numbers</p><h2 className="mt-5 font-display text-6xl leading-[0.86] tracking-[-0.07em] md:text-8xl">Good work<br />speaks clearly.</h2></div><div className="border-t border-border"><div className="flex gap-5 border-b border-border py-6"><Sparkles className="mt-1 size-5 text-[hsl(var(--accent))]" aria-hidden="true" /><p className="max-w-xl text-lg leading-7">We believe in clear outcomes, honest conversations and websites that make a real difference to the people using them.</p></div><div className="grid gap-5 py-6 text-sm text-muted-foreground md:grid-cols-3"><span>Thoughtful launches</span><span>Better enquiries</span><span>Long-term partnerships</span></div></div></div></section>

      <section className="container py-24 md:py-36"><div className="grid gap-12 md:grid-cols-[0.7fr_1.3fr]"><div><p className="mb-5 text-sm uppercase tracking-[0.18em] text-[hsl(var(--primary))]">A client perspective</p><h2 className="font-display text-6xl leading-[0.86] tracking-[-0.07em] md:text-8xl">Made with<br />care.</h2></div><div><blockquote className="max-w-4xl font-display text-4xl leading-[0.98] tracking-[-0.05em] md:text-6xl">“I cannot recommend Dream Pixel enough. They created my website within a tight deadline, working very closely with me to get it how I had visualised it.”</blockquote><p className="mt-8 text-sm uppercase tracking-[0.16em] text-muted-foreground">Sheila Shepherd · School of Reflexology</p><blockquote className="mt-16 max-w-4xl border-t border-border pt-10 font-display text-3xl leading-[1.05] tracking-[-0.04em] md:text-5xl">“We’ve been working with Ashley at Dream Pixel for a few years now and couldn’t recommend him highly enough.”</blockquote><p className="mt-8 text-sm uppercase tracking-[0.16em] text-muted-foreground">Jason · The Solid Strike Arena</p></div></div></section>

      <OurProcess />

      <section className="container py-24 md:py-36"><div className="grid gap-12 md:grid-cols-[1fr_1fr] md:items-center"><FounderVisual /><div><p className="mb-5 text-sm uppercase tracking-[0.18em] text-[hsl(var(--primary))]">About Dream Pixel</p><h2 className="font-display text-6xl leading-[0.86] tracking-[-0.07em] md:text-8xl">Small studio.<br /><span className="text-muted-foreground">Big care.</span></h2><p className="mt-8 max-w-lg text-lg leading-7 text-muted-foreground">We are an independent digital studio in Barnstaple, Devon. Close enough to know the local landscape, ambitious enough to build for anywhere.</p><Link href="/about" className="mt-8 inline-flex items-center gap-3 border-b border-foreground pb-3 text-sm font-semibold uppercase tracking-[0.16em] hover:text-[hsl(var(--primary))]">Meet Dream Pixel <ArrowUpRight aria-hidden="true" /></Link></div></div></section>

      <section className="container py-24 md:py-36"><div className="mb-12 flex flex-col gap-5 md:flex-row md:items-end md:justify-between"><div><p className="mb-5 text-sm uppercase tracking-[0.18em] text-[hsl(var(--primary))]">Recent articles</p><h2 className="font-display text-6xl leading-[0.86] tracking-[-0.07em] md:text-8xl">Useful things<br /><span className="text-muted-foreground">to know.</span></h2></div><Link href="/insights" className="link-arrow text-sm font-semibold">View all insights <ArrowUpRight aria-hidden="true" /></Link></div><div className="grid gap-8 md:grid-cols-3">{recentInsights.map((article) => <Link key={article.slug} href={`/insights/${article.slug}`} className="group border-t border-border pt-5"><p className="eyebrow text-[hsl(var(--primary))]">{article.category} / {article.date}</p><h3 className="mt-5 font-display text-3xl leading-none tracking-[-0.05em] transition-colors group-hover:text-[hsl(var(--primary))]">{article.title}</h3><p className="mt-4 text-sm leading-6 text-muted-foreground">{article.excerpt}</p><span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold">Read article <ArrowUpRight className="size-4" aria-hidden="true" /></span></Link>)}</div></section>

      <section className="bg-primary py-24 text-primary-foreground md:py-36"><div className="container grid gap-12 md:grid-cols-[0.7fr_1.3fr]"><div><p className="mb-5 text-sm uppercase tracking-[0.18em] text-primary-foreground/75">Frequently asked</p><h2 className="font-display text-6xl leading-[0.86] tracking-[-0.07em] md:text-8xl">Questions,<br /><span className="text-primary-foreground/65">answered.</span></h2></div><div className="border-t border-primary-foreground/30">{faqs.map(([question, answer]) => <details key={question} className="group border-b border-border py-6"><summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-2xl tracking-[-0.04em] [&::-webkit-details-marker]:hidden"><span>{question}</span><span className="text-[hsl(var(--primary))] transition-transform group-open:rotate-45">+</span></summary><p className="mt-4 max-w-xl text-base leading-7 text-primary-foreground/75">{answer}</p></details>)}</div></div></section>

      <section className="bg-foreground py-24 text-background md:py-32"><div className="container grid gap-12 md:grid-cols-[0.65fr_1.35fr] md:items-start"><div><p className="mb-5 text-sm uppercase tracking-[0.18em] text-primary">Start a conversation</p><h2 className="font-display text-6xl leading-[0.86] tracking-[-0.07em] md:text-8xl">Tell us what<br />you&apos;re building.</h2><p className="mt-8 max-w-md text-lg leading-7 text-background/70">A rough idea is more than enough. We&apos;ll help you figure out what comes next.</p></div><ContactForm dark /></div></section>


    </div>
  )
}
