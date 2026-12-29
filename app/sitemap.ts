import type { MetadataRoute } from "next"
import { insights } from "@/lib/insights"
import { serviceSlugs } from "@/lib/services"
import { cms } from "@/lib/cms"
import { sectorSlugs } from "@/lib/sectors"

const siteUrl = "https://www.dreampixel.co.uk"
const workSlugs = ["rcs-tuning", "truck-bracket", "withymead-cottage", "rjh-construction", "bandpress", "capstones-lookout", "upcoming-bands", "bishops-tawton", "meg-scoins"]
const locationSlugs = ["barnstaple", "north-devon", "bideford", "braunton", "ilfracombe", "south-molton", "exeter", "plymouth", "torquay"]

// lastModified dates reflect the last real content change for each page,
// taken from the project history rather than one shared site-wide date.
// Pages changed by the December 2026 SEO audit fixes use 2026-12-28.
const routeDates: Record<string, string> = {
  "/": "2026-12-28",
  "/about": "2026-12-28",
  "/portfolio": "2026-12-09",
  "/services": "2026-12-28",
  "/contact": "2026-12-28",
  "/locations": "2026-12-28",
  "/testimonials": "2026-12-28",
  "/glossary": "2026-12-28",
  "/insights": "2026-12-28",
  "/insights/web-design": "2026-12-28",
  "/insights/seo": "2026-12-28",
  "/privacy-policy": "2026-12-28",
  "/terms-of-service": "2026-12-28",
  "/accessibility": "2026-12-28",
}
const routes = Object.keys(routeDates)
const groupDate = new Date("2026-12-28")
const locationDate = new Date("2026-12-28")

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const cmsEntries = await cms.getEntries("portfolio").catch(() => [])
  const cmsWorkSlugs = cmsEntries.filter((entry) => entry.data.status === "published").map((entry) => entry.slug).filter((slug) => !workSlugs.includes(slug))
  return [
    ...routes.map((route) => ({ url: `${siteUrl}${route}`, lastModified: new Date(routeDates[route]) })),
    ...serviceSlugs.map((slug) => ({ url: `${siteUrl}/services/${slug}`, lastModified: groupDate })),
    ...workSlugs.map((slug) => ({ url: `${siteUrl}/work/${slug}`, lastModified: groupDate })),
    ...cmsWorkSlugs.map((slug) => ({ url: `${siteUrl}/work/${slug}`, lastModified: groupDate })),
    ...sectorSlugs.map((slug) => ({ url: `${siteUrl}/sectors/${slug}`, lastModified: groupDate })),
    ...insights.map((item) => ({ url: `${siteUrl}/insights/${item.slug}`, lastModified: new Date(item.isoDate) })),
    ...locationSlugs.map((slug) => ({ url: `${siteUrl}/web-design-${slug}`, lastModified: locationDate })),
  ]
}
