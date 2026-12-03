import Link from "next/link"
import Image from "next/image"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowUpRight } from "lucide-react"
import { getInsight, getRelated, insights } from "@/lib/insights"

export function generateStaticParams() { return insights.map((item) => ({ slug: item.slug })) }

function renderInlineContent(text: string) {
  const parts = text.split(/(\[[^\]]+\]\(\/[^)]*\)|\*\*[^*]+\*\*)/g)

  return parts.map((part, index) => {
    const link = part.match(/^\[([^\]]+)\]\((\/[^)]*)\)$/)
    if (link) {
      return (
        <Link key={`${index}-${link[2]}`} href={link[2]} className="font-medium text-foreground underline underline-offset-4">
          {link[1]}
        </Link>
      )
    }

    const strong = part.match(/^\*\*(.+)\*\*$/)
    if (strong) return <strong key={index} className="font-semibold text-foreground">{strong[1]}</strong>

    return part
  })
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const item = getInsight(slug)
  if (!item) return {}
  const title = item.metaTitle ?? item.title
  const description = item.metaDescription ?? item.excerpt
  return { title, description, alternates: { canonical: `/insights/${item.slug}` }, openGraph: { type: "article", title, description, publishedTime: item.isoDate, images: [item.image] }, twitter: { card: "summary_large_image", title, description, images: [item.image] } }
}

export default async function InsightPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const item = getInsight(slug)
  if (!item) notFound()
  const related = getRelated(item.related)
  const jsonLd = { "@context": "https://schema.org", "@type": "Article", headline: item.title, description: item.excerpt, datePublished: item.isoDate, dateModified: item.isoDate, articleSection: item.category, author: { "@type": "Organization", name: "Dream Pixel", url: "https://www.dreampixel.co.uk" }, publisher: { "@type": "Organization", name: "Dream Pixel", url: "https://www.dreampixel.co.uk", logo: { "@type": "ImageObject", url: "https://www.dreampixel.co.uk/images/dream-pixel-logo.png" } }, image: `https://www.dreampixel.co.uk${item.image}`, mainEntityOfPage: { "@type": "WebPage", "@id": `https://www.dreampixel.co.uk/insights/${item.slug}` } }

  return <div className="bg-background"><article><header className="section-dark px-6 py-24 md:px-12 md:py-32"><div className="mx-auto max-w-5xl"><Link href="/insights" className="eyebrow inline-flex items-center gap-2 text-accent"><ArrowLeft className="size-4" aria-hidden="true" /> Back to insights</Link><p className="eyebrow mt-16 text-muted-foreground">{item.category} / {item.date} / {item.readTime}</p><h1 className="mt-6 max-w-5xl text-5xl font-semibold tracking-tight text-balance md:text-8xl">{item.title}</h1><p className="mt-8 max-w-2xl text-xl leading-relaxed text-muted-foreground">{item.intro}</p><p className="mt-8 text-sm text-muted-foreground">WORDS BY DREAM PIXEL</p></div></header><div className="mx-auto max-w-7xl px-6 md:px-12"><div className="relative -mt-8 aspect-[16/7] overflow-hidden md:-mt-16"><Image src={item.image} alt={item.alt} fill className="object-cover" priority sizes="100vw" /></div></div><div className="mx-auto grid min-w-0 max-w-6xl gap-12 overflow-hidden px-6 py-20 md:grid-cols-[minmax(0,1fr)_220px] md:px-12"><div className="min-w-0 max-w-3xl space-y-16 break-words">{item.sections.map((section) => <section key={section.heading} id={section.heading.toLowerCase().replaceAll(" ", "-")} className="scroll-mt-24"><h2 className="text-3xl font-semibold tracking-tight md:text-4xl">{section.heading}</h2><div className="mt-6 space-y-5 text-lg leading-relaxed text-muted-foreground">{section.paragraphs.map((paragraph) => <p key={paragraph}>{renderInlineContent(paragraph)}</p>)}</div>{section.bullets && (section.ordered ? <ol className="mt-6 list-decimal space-y-2 pl-6 text-lg leading-relaxed text-muted-foreground">{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ol> : <ul className="mt-6 list-disc space-y-2 pl-6 text-lg leading-relaxed text-muted-foreground">{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>)}</section>)}{item.faqs && <section aria-labelledby="article-faqs"><h2 id="article-faqs" className="text-3xl font-semibold tracking-tight md:text-4xl">FAQs</h2><dl className="mt-6 space-y-8">{item.faqs.map((faq) => <div key={faq.question}><dt className="font-semibold text-foreground">{faq.question}</dt><dd className="mt-2 text-lg leading-relaxed text-muted-foreground">{renderInlineContent(faq.answer)}</dd></div>)}</dl></section>}{item.table && <div className="overflow-hidden border border-border bg-card"><div className="overflow-x-auto"><table className="w-full min-w-[680px] text-left text-sm"><caption className="border-b border-border px-5 py-4 text-left text-base font-semibold text-foreground">{item.table.caption}</caption><thead className="bg-muted text-xs uppercase tracking-wider text-muted-foreground"><tr>{item.table.headers.map((header) => <th key={header} scope="col" className="px-5 py-4 font-semibold">{header}</th>)}</tr></thead><tbody className="divide-y divide-border">{item.table.rows.map((row) => <tr key={row[0]} className="align-top"><th scope="row" className="px-5 py-5 font-semibold text-foreground">{row[0]}</th>{row.slice(1).map((cell) => <td key={cell} className="px-5 py-5 leading-relaxed text-muted-foreground">{cell}</td>)}</tr>)}</tbody></table></div></div>}</div><aside className="hidden md:block"><div className="sticky top-24 border-t border-border pt-4"><p className="eyebrow text-muted-foreground">ON THIS PAGE</p><nav className="mt-5 space-y-3">{item.sections.slice(0, 6).map((section) => <a key={section.heading} href={`#${section.heading.toLowerCase().replaceAll(" ", "-")}`} className="block text-sm leading-relaxed text-muted-foreground hover:text-primary">{section.heading}</a>)}</nav></div></aside></div></article><section className="border-t border-border px-6 py-20 md:px-12"><div className="mx-auto max-w-6xl"><p className="eyebrow text-accent">KEEP READING</p><div className="mt-8 grid gap-8 md:grid-cols-3">{related.map((relatedItem) => <Link key={relatedItem.slug} href={`/insights/${relatedItem.slug}`} className="group border-t border-border pt-5"><p className="eyebrow text-muted-foreground">{relatedItem.category}</p><h2 className="mt-4 text-2xl font-semibold tracking-tight group-hover:text-primary">{relatedItem.title}</h2><span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold">Read article <ArrowUpRight className="size-4" aria-hidden="true" /></span></Link>)}</div></div></section><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} /></div>
}

// Article body intentionally stays server-rendered so search engines receive the full copy and table markup in the initial HTML.
