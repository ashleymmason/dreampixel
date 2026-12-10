import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowUpRight, Check } from "lucide-react"
import { getSector, sectorSlugs } from "@/lib/sectors"
import ContactForm from "@/components/contact-form"

export function generateStaticParams() { return sectorSlugs.map((slug) => ({ slug })) }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const sector = getSector(slug)
  if (!sector) return {}
  return { title: `${sector.title} | Barnstaple & North Devon`, description: sector.metaDescription, alternates: { canonical: `/sectors/${sector.slug}` }, openGraph: { title: `${sector.title} | Dream Pixel`, description: sector.metaDescription, type: "website" } }
}

export default async function SectorPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const sector = getSector(slug)
  if (!sector) notFound()
  const pageUrl = `https://www.dreampixel.co.uk/sectors/${sector.slug}`
  const structuredData = { "@context": "https://schema.org", "@graph": [
    { "@type": "Service", "@id": `${pageUrl}#service`, name: sector.title, description: sector.metaDescription, url: pageUrl, serviceType: "Web design", provider: { "@id": "https://www.dreampixel.co.uk/#organization" }, areaServed: [{ "@type": "City", name: "Barnstaple" }, { "@type": "AdministrativeArea", name: "North Devon" }, { "@type": "AdministrativeArea", name: "Devon" }] },
    { "@type": "BreadcrumbList", "@id": `${pageUrl}#breadcrumb`, itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://www.dreampixel.co.uk" }, { "@type": "ListItem", position: 2, name: "Sectors", item: pageUrl }, { "@type": "ListItem", position: 3, name: sector.name, item: pageUrl }] },
    { "@type": "FAQPage", "@id": `${pageUrl}#faq`, mainEntity: sector.faqs.map((item) => ({ "@type": "Question", name: item.question, acceptedAnswer: { "@type": "Answer", text: item.answer } })) },
  ] }
  return <main className="overflow-hidden bg-background">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
    <section className="px-6 py-24 text-foreground md:px-12 md:py-36"><div className="container"><p className="mb-8 font-mono text-xs uppercase tracking-[0.3em] text-primary">Sectors / {sector.name}</p><h1 className="max-w-5xl font-display text-6xl font-black leading-[0.9] tracking-[-0.07em] md:text-8xl">{sector.title}</h1><p className="mt-10 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">{sector.intro}</p><div className="mt-10 flex flex-wrap gap-3"><Link href="/contact" className="inline-flex items-center gap-3 bg-primary px-5 py-4 font-mono text-xs uppercase tracking-[.18em] text-primary-foreground transition hover:bg-accent">Start a project <ArrowUpRight className="size-4" /></Link><Link href="/web-design-barnstaple" className="inline-flex items-center gap-3 border border-border px-5 py-4 font-mono text-xs uppercase tracking-[.18em] transition hover:border-primary hover:text-primary">Web design in Barnstaple</Link></div></div></section>
    <section className="border-y border-border bg-card px-6 py-20 md:px-12 md:py-28"><div className="container"><div className="mb-12"><p className="font-mono text-xs uppercase tracking-[.3em] text-accent">What your website needs to do</p><h2 className="mt-5 font-display text-5xl font-black leading-[.9] tracking-[-.06em] md:text-7xl">Built around<br /><span className="text-primary">your customers.</span></h2></div><div className="grid gap-px bg-border md:grid-cols-2">{sector.needs.map((need) => <div key={need.title} className="bg-background p-6"><div className="flex items-start gap-3"><Check className="mt-1 size-5 shrink-0 text-primary" /><div><h3 className="text-2xl font-semibold">{need.title}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{need.text}</p></div></div></div>)}</div></div></section>
    <section className="px-6 py-20 md:px-12 md:py-28"><div className="container grid gap-12 lg:grid-cols-[.7fr_1.3fr]"><div><p className="font-mono text-xs uppercase tracking-[.3em] text-primary">Local proof</p><h2 className="mt-6 max-w-lg font-display text-5xl font-black leading-[.9] tracking-[-.06em] md:text-7xl">Work we have done in this sector.</h2></div><div><p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">{sector.detail}</p><p className="mt-8 text-sm leading-relaxed text-muted-foreground">See the work: {sector.relatedWork.map((work, index) => <span key={work.slug}>{index > 0 ? ", " : ""}<Link href={`/work/${work.slug}`} className="font-semibold text-foreground underline decoration-primary underline-offset-4">{work.label}</Link></span>)}.</p><p className="mt-6 text-sm leading-relaxed text-muted-foreground">Relevant services: <Link href="/services/web-design" className="font-semibold text-foreground underline decoration-primary underline-offset-4">Web design</Link>, <Link href="/services/ecommerce" className="font-semibold text-foreground underline decoration-primary underline-offset-4">E-commerce</Link>, <Link href="/services/local-seo" className="font-semibold text-foreground underline decoration-primary underline-offset-4">Local SEO</Link>.</p></div></div></section>
    <section className="border-y border-border bg-background px-6 py-20 md:px-12 md:py-28"><div className="container grid gap-12 lg:grid-cols-[.7fr_1.3fr]"><div><p className="font-mono text-xs uppercase tracking-[.3em] text-primary">Common questions</p><h2 className="mt-6 max-w-lg font-display text-5xl font-black leading-[.9] tracking-[-.06em] md:text-7xl">Questions, answered.</h2></div><div className="divide-y divide-border">{sector.faqs.map((item) => <details key={item.question} className="group py-6"><summary className="cursor-pointer list-none pr-8 text-xl font-semibold marker:hidden">{item.question}</summary><p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">{item.answer}</p></details>)}</div></div></section>
    <section className="bg-foreground px-6 py-20 text-background md:px-12 md:py-28"><div className="container grid gap-12 lg:grid-cols-[.7fr_1.3fr] lg:items-start"><div><p className="font-mono text-xs uppercase tracking-[.3em] text-primary">Start a conversation</p><h2 className="mt-6 max-w-lg font-display text-5xl font-black leading-[.9] tracking-[-.06em] md:text-7xl">Ready for a website that works harder?</h2><p className="mt-8 max-w-md text-lg leading-relaxed text-background/70">Tell us what you are building, what is not working or where you want to go next.</p></div><ContactForm dark /></div></section>
  </main>
}
