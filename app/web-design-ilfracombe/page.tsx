import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { LocationPage } from "@/components/location-page"
import { getLocation } from "@/lib/locations"
import { locationMetadata } from "@/lib/location-metadata"

const location = getLocation("ilfracombe")!
export const metadata: Metadata = locationMetadata("ilfracombe")
export default function IlfracombePage() { if (!location) notFound(); return <LocationPage location={location} /> }
