import type { MetadataRoute } from "next"
import { insights } from "@/lib/insights"
import { serviceSlugs } from "@/lib/services"
import { cms } from "@/lib/cms"
import { sectorSlugs } from "@/lib/sectors"

const siteUrl = "https://www.dreampixel.co.uk"
const routes = ["/", "/about", "/portfolio", "/services", "/contact", "/locations", "/testimonials", "/glossary", "/insights", "/insights/web-design", "/insights/seo"]
const workSlugs = ["rcs-tuning", "truck-bracket", "withymead-cottage", "rjh-construction", "bandpress", "capstones-lookout", "upcoming-bands", "bishops-tawton", "meg-scoins"]
const locationSlugs = ["barnstaple", "north-devon", "bideford", "braunton", "ilfracombe", "south-molton", "exeter", "plymouth", "torquay"]
const siteLastModified = new Date("2026-09-29")

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const cmsEntries = await cms.getEntries("portfolio").catch(() => [])
  const cmsWorkSlugs = cmsEntries.filter((entry) => entry.data.status === "published").map((entry) => entry.slug).filter((slug) => !workSlugs.includes(slug))
  return [
    ...routes.map((route) => ({ url: `${siteUrl}${route}`, lastModified: siteLastModified })),
    ...serviceSlugs.map((slug) => ({ url: `${siteUrl}/services/${slug}`, lastModified: siteLastModified })),
    ...workSlugs.map((slug) => ({ url: `${siteUrl}/work/${slug}`, lastModified: siteLastModified })),
    ...cmsWorkSlugs.map((slug) => ({ url: `${siteUrl}/work/${slug}`, lastModified: siteLastModified })),
    ...sectorSlugs.map((slug) => ({ url: `${siteUrl}/sectors/${slug}`, lastModified: siteLastModified })),
    ...insights.map((item) => ({ url: `${siteUrl}/insights/${item.slug}`, lastModified: new Date(item.isoDate) })),
    ...locationSlugs.map((slug) => ({ url: `${siteUrl}/web-design-${slug}`, lastModified: siteLastModified })),
  ]
}
