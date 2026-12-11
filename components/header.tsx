"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, ChevronDown, X } from "lucide-react"
import { cn } from "@/lib/utils"

const locations = [["Barnstaple", "/web-design-barnstaple"], ["North Devon", "/web-design-north-devon"], ["Braunton", "/web-design-braunton"], ["Ilfracombe", "/web-design-ilfracombe"], ["South Molton", "/web-design-south-molton"], ["Bideford", "/web-design-bideford"], ["Exeter", "/web-design-exeter"], ["Plymouth", "/web-design-plymouth"], ["Torquay", "/web-design-torquay"]] as const
const resources = [["Insights", "/insights"], ["Dictionary", "/glossary"]] as const

const primaryLinks = [
  ["Work", "/portfolio"],
  ["About", "/about"],
  ["Insights", "/insights"],
] as const

const serviceGroups = [
  { label: "Websites", items: [["Web Design", "/services/web-design"], ["Web Development", "/services/website-development"], ["E-commerce", "/services/ecommerce"], ["Website Redesign", "/services/website-redesign"], ["UX / UI", "/services/web-design"]] },
  { label: "Growth", items: [["SEO", "/services/seo"], ["Local SEO", "/services/local-seo"], ["Technical SEO", "/services/technical-seo"], ["Content", "/services/content"], ["Digital PR", "/services/digital-pr"]] },
  { label: "Ongoing", items: [["Maintenance", "/services/website-maintenance"], ["Hosting", "/services/hosting"], ["Ongoing SEO", "/services/seo"], ["Optimisation", "/services/technical-seo"]] },
  { label: "Sectors", items: [["Trades & Construction", "/sectors/trades-construction"], ["Hospitality & Accommodation", "/sectors/hospitality-accommodation"], ["Shops & Retail", "/sectors/shops-retail"]] },
] as const

export function Header() {
  const [open, setOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [locationsOpen, setLocationsOpen] = useState(false)
  const [resourcesOpen, setResourcesOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const menuPanelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
    return () => { document.body.style.overflow = "" }
  }, [open])

  const closeMenu = () => {
    setOpen(false)
    setServicesOpen(false)
    setLocationsOpen(false)
    setResourcesOpen(false)
    requestAnimationFrame(() => menuButtonRef.current?.focus())
  }

  useEffect(() => {
    if (!open) return
    const panel = menuPanelRef.current
    const focusable = panel?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])")
    focusable?.[0]?.focus()
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMenu()
        return
      }
      if (event.key !== "Tab" || !focusable?.length) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    document.addEventListener("keydown", onKeyDown)
    return () => document.removeEventListener("keydown", onKeyDown)
  }, [open])

  return (
    <header className={cn("sticky top-0 z-50 border-b border-border/70 bg-background/90 backdrop-blur-xl transition-[box-shadow,background-color] duration-300", scrolled && "bg-background/95 shadow-[0_12px_40px_hsl(var(--background)/.35)]")}>
      <div className="container flex h-[4.5rem] items-center justify-between transition-[height] duration-300 md:h-20" data-scrolled={scrolled}>
        <Link href="/" className="shrink-0" onClick={closeMenu} aria-label="Dream Pixel home">
          <Image src="/images/dream-pixel-logo-white.png" alt="Dream Pixel" width={1549} height={298} className="h-auto w-32 md:w-40" priority />
        </Link>
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary navigation">
          <Link href="/portfolio" className="nav-link">Work</Link>
          <Link href="/about" className="nav-link">About</Link>
          <div className="relative" onMouseEnter={() => setServicesOpen(true)} onMouseLeave={() => setServicesOpen(false)}>
            <button type="button" className="nav-link inline-flex items-center gap-1" aria-expanded={servicesOpen} onClick={() => setServicesOpen(!servicesOpen)}>
              Services <ChevronDown className={cn("size-3 transition-transform", servicesOpen && "rotate-180")} aria-hidden="true" />
            </button>
            <div className={cn("absolute left-1/2 right-auto top-full mt-5 w-[56rem] max-w-[calc(100vw-2rem)] -translate-x-1/2 border border-border bg-card p-6 shadow-2xl transition-all duration-200 xl:left-auto xl:right-0 xl:translate-x-0", servicesOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0")}>
              <div className="grid grid-cols-4 gap-6">
                {serviceGroups.map((group) => <div key={group.label}><p className="eyebrow mb-4 text-primary">{group.label}</p><div className="flex flex-col gap-3">{group.items.map(([label, href]) => <Link key={label} href={href} className="text-sm text-muted-foreground transition-colors hover:text-foreground" onClick={closeMenu}>{label}</Link>)}</div></div>)}
              </div>
              <Link href="/services" className="link-arrow mt-7 inline-flex border-t border-border pt-4 text-sm font-semibold" onClick={closeMenu}>View all services <ArrowUpRight aria-hidden="true" /></Link>
            </div>
          </div>
          <div className="relative" onMouseEnter={() => setLocationsOpen(true)} onMouseLeave={() => setLocationsOpen(false)}>
            <button type="button" className="nav-link inline-flex items-center gap-1" aria-expanded={locationsOpen} onClick={() => setLocationsOpen(!locationsOpen)}>
              Locations <ChevronDown className={cn("size-3 transition-transform", locationsOpen && "rotate-180")} aria-hidden="true" />
            </button>
            <div className={cn("absolute right-0 top-full mt-5 w-72 border border-border bg-card p-6 shadow-2xl transition-all duration-200", locationsOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0")}>
              <p className="eyebrow mb-4 text-primary">Web design across Devon</p>
              <div className="flex flex-col gap-3">{locations.map(([label, href]) => <Link key={label} href={href} className="text-sm text-muted-foreground transition-colors hover:text-foreground" onClick={closeMenu}>{label}</Link>)}</div>
              <Link href="/locations" className="link-arrow mt-7 inline-flex border-t border-border pt-4 text-sm font-semibold" onClick={closeMenu}>View all locations <ArrowUpRight aria-hidden="true" /></Link>
            </div>
          </div>
          <Link href="/testimonials" className="nav-link">Testimonials</Link>
          <div className="relative" onMouseEnter={() => setResourcesOpen(true)} onMouseLeave={() => setResourcesOpen(false)}>
            <button type="button" className="nav-link inline-flex items-center gap-1" aria-expanded={resourcesOpen} onClick={() => setResourcesOpen(!resourcesOpen)}>Resources <ChevronDown className={cn("size-3 transition-transform", resourcesOpen && "rotate-180")} aria-hidden="true" /></button>
            <div className={cn("absolute right-0 top-full mt-5 w-64 border border-border bg-card p-6 shadow-2xl transition-all duration-200", resourcesOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0")}><p className="eyebrow mb-4 text-primary">Useful things</p><div className="flex flex-col gap-3">{resources.map(([label, href]) => <Link key={label} href={href} className="text-sm text-muted-foreground transition-colors hover:text-foreground" onClick={closeMenu}>{label}</Link>)}</div></div>
          </div>
          <Link href="/contact" className="button-primary header-contact-button inline-flex" onClick={closeMenu}>Contact <ArrowUpRight data-icon="inline-end" aria-hidden="true" /></Link>
        </nav>
        <button ref={menuButtonRef} type="button" className="inline-flex size-11 items-center justify-center border border-border text-foreground transition-colors hover:border-primary hover:text-primary lg:hidden" aria-expanded={open} aria-controls="mobile-navigation" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>{open ? <X aria-hidden="true" /> : <span className="flex flex-col gap-1.5" aria-hidden="true"><span className="block h-px w-5 bg-current" /><span className="block h-px w-5 bg-current" /></span>}</button>
      </div>
      <div ref={menuPanelRef} id="mobile-navigation" aria-hidden={!open} className={cn("absolute inset-x-0 top-full z-[60] h-[calc(100dvh-4.5rem)] overflow-y-auto bg-[hsl(var(--background))] px-6 pb-8 pt-6 transition-[opacity,visibility] duration-300 lg:hidden", open ? "visible opacity-100" : "invisible opacity-0")}>
        <nav className="flex flex-col gap-4" aria-label="Mobile navigation">
          <Link href="/portfolio" className="font-display text-4xl leading-none tracking-[-0.06em]" onClick={closeMenu}>Work</Link>
          <Link href="/about" className="font-display text-4xl leading-none tracking-[-0.06em]" onClick={closeMenu}>About</Link>
          <div className="border-y border-border py-4"><button type="button" className="flex w-full items-center justify-between font-display text-4xl leading-none tracking-[-0.06em]" aria-expanded={servicesOpen} onClick={() => setServicesOpen(!servicesOpen)}>Services <ChevronDown className={cn("size-5 transition-transform", servicesOpen && "rotate-180")} aria-hidden="true" /></button>{servicesOpen && <div className="mt-4 grid gap-4 pl-1"><p className="eyebrow text-primary">Websites · Growth · Ongoing · Sectors</p><div className="grid grid-cols-2 gap-x-4 gap-y-2">{serviceGroups.flatMap((group) => group.items).map(([label, href]) => <Link key={label} href={href} className="text-base leading-6 text-muted-foreground" onClick={closeMenu}>{label}</Link>)}</div><Link href="/services" className="link-arrow text-sm font-semibold" onClick={closeMenu}>View all services <ArrowUpRight aria-hidden="true" /></Link></div>}</div>
          <div className="border-b border-border pb-4"><button type="button" className="flex w-full items-center justify-between font-display text-4xl leading-none tracking-[-0.06em]" aria-expanded={locationsOpen} onClick={() => setLocationsOpen(!locationsOpen)}>Locations <ChevronDown className={cn("size-5 transition-transform", locationsOpen && "rotate-180")} aria-hidden="true" /></button>{locationsOpen && <div className="mt-4 grid gap-3 pl-1"><p className="eyebrow text-primary">Web design across Devon</p>{locations.map(([label, href]) => <Link key={label} href={href} className="text-base leading-6 text-muted-foreground" onClick={closeMenu}>{label}</Link>)}<Link href="/locations" className="link-arrow text-sm font-semibold" onClick={closeMenu}>View all locations <ArrowUpRight aria-hidden="true" /></Link></div>}</div>
          <Link href="/testimonials" className="font-display text-4xl leading-none tracking-[-0.06em]" onClick={closeMenu}>Testimonials</Link>
          <div className="border-b border-border pb-4"><button type="button" className="flex w-full items-center justify-between font-display text-4xl leading-none tracking-[-0.06em]" aria-expanded={resourcesOpen} onClick={() => setResourcesOpen(!resourcesOpen)}>Resources <ChevronDown className={cn("size-5 transition-transform", resourcesOpen && "rotate-180")} aria-hidden="true" /></button>{resourcesOpen && <div className="mt-4 grid gap-3 pl-1"><p className="eyebrow text-primary">Useful things</p>{resources.map(([label, href]) => <Link key={label} href={href} className="text-base leading-6 text-muted-foreground" onClick={closeMenu}>{label}</Link>)}</div>}</div>
          <Link href="/contact" className="button-primary header-contact-button mt-2 w-full justify-between" onClick={closeMenu}>Contact <ArrowUpRight data-icon="inline-end" aria-hidden="true" /></Link>
        </nav>
      </div>
    </header>
  )
}

export default Header
