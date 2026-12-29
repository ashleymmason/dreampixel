import type { Metadata } from "next"
import { getLocation } from "@/lib/locations"

const copy: Record<string, { title: string; description: string; ogImage?: string }> = {
  barnstaple: {
    title: "Web Design Barnstaple | Websites & Local SEO",
    description:
      "Web design in Barnstaple by Dream Pixel, a local studio. Fast, search-ready websites, redesigns, e-commerce and local SEO for North Devon businesses.",
  },
  "north-devon": {
    title: "Web Design North Devon | Websites, E-commerce & Local SEO",
    description:
      "Web design across North Devon by Dream Pixel. Websites, e-commerce and local SEO for businesses in Barnstaple, Bideford, Braunton, Ilfracombe and South Molton.",
    ogImage: "/images/dream-pixel-social-default.jpeg",
  },
  bideford: {
    title: "Web Design Bideford | Websites & Local SEO",
    description:
      "Web design for Bideford and Torridge businesses, from our Barnstaple studio nearby. Fast, search-ready websites, redesigns and local SEO.",
  },
  exeter: {
    title: "Web Design Exeter | Websites, SEO & E-commerce",
    description:
      "Web design for Exeter businesses from Dream Pixel, a Devon studio. Strategic, search-ready websites, e-commerce and SEO built to generate enquiries.",
  },
  plymouth: {
    title: "Web Design Plymouth | Websites & SEO",
    description:
      "Web design for Plymouth businesses from Dream Pixel, a Devon studio. Fast, search-ready websites, redesigns and SEO built to generate enquiries.",
  },
  braunton: {
    title: "Web Design Braunton | Websites & Local SEO",
    description:
      "Web design in Braunton by Dream Pixel, a North Devon studio near Barnstaple. Fast, search-ready websites, e-commerce and local SEO for surf-coast businesses.",
  },
  ilfracombe: {
    title: "Web Design Ilfracombe | Websites & Local SEO",
    description:
      "Web design in Ilfracombe by Dream Pixel, a North Devon studio. Fast, search-ready websites, redesigns and local SEO for harbour and tourism businesses.",
  },
  "south-molton": {
    title: "Web Design South Molton | Websites & Local SEO",
    description:
      "Web design in South Molton by Dream Pixel, a North Devon studio. Fast, search-ready websites, redesigns and local SEO for market town businesses.",
  },
  torquay: {
    title: "Web Design Torquay | Websites & SEO",
    description:
      "Web design for Torquay and English Riviera businesses from Dream Pixel, a Devon studio. Memorable, search-ready websites and local SEO.",
  },
}

export function locationMetadata(slug: string): Metadata {
  const location = getLocation(slug)
  const { title, description } = copy[slug]
  const path = `/web-design-${slug}`
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      title: `${title} | Dream Pixel`,
      description,
      url: path,
      images: location ? [{ url: copy[slug].ogImage ?? location.image, alt: location.imageAlt }] : undefined,
    },
    twitter: { card: "summary_large_image", title: `${title} | Dream Pixel`, description },
  }
}
