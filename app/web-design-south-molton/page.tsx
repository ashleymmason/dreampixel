import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { LocationPage } from "@/components/location-page"
import { getLocation } from "@/lib/locations"
import { locationMetadata } from "@/lib/location-metadata"

const location = getLocation("south-molton")!
export const metadata: Metadata = locationMetadata("south-molton")
export default function SouthMoltonPage() { if (!location) notFound(); return <LocationPage location={location} /> }
