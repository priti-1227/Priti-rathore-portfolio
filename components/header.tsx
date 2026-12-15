"use client"

import type { MouseEvent } from "react"
import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Download, Menu, X } from "lucide-react"
import Link from "next/link"

import { ModeToggle } from "./mode-toggle"
import Magnetic from "@/components/magnetic"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const navItems = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Education", href: "#education" },
  { name: "Blog", href: "#blog" },
  { name: "Contact Me", href: "#contact" },
] as const

const observedSectionIds = [...navItems.map((item) => item.href.slice(1)), "open-source", "skills"]

function getNavigationSection(sectionId: string) {
  if (sectionId === "open-source") return "projects"
  if (sectionId === "skills") return "experience"
  return sectionId
}

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("home")
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const observed = new Map<Element, IntersectionObserverEntry>()
    const elements = observedSectionIds
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null)
    const activeBandTop = Math.round(window.innerHeight * 0.22)
    const activeBandBottom = Math.round(window.innerHeight * 0.62)

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) observed.set(entry.target, entry)
          else observed.delete(entry.target)
        })

        const current = Array.from(observed.values()).sort(
          (first, second) => second.intersectionRatio - first.intersectionRatio,
        )[0]

        if (current) setActiveSection(getNavigationSection((current.target as HTMLElement).id))
      },
      {
        rootMargin: `-${activeBandTop}px 0px -${activeBandBottom}px 0px`,
        threshold: [0, 0.1, 0.25, 0.5, 0.75],
      },
    )

    elements.forEach((element) => observer.observe(element))

    const handleScroll = () => setScrolled(window.scrollY > 12)
    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })

    return () => {
      observer.disconnect()
      window.removeEventListener("scroll", handleScroll)
    }
  }, [])

  const navigateToSection = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    const target = document.getElementById(href.slice(1))
    if (!target) return

    event.preventDefault()
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const targetTop = window.scrollY + target.getBoundingClientRect().top - 100

    window.scrollTo({
      top: targetTop,
      behavior: reducedMotion ? "auto" : "smooth",
    })
    window.history.replaceState(null, "", href)
    setActiveSection(getNavigationSection(href.slice(1)))
    setIsMenuOpen(false)
  }

  return (
    <div className="fixed inset-x-0 top-3 z-50 px-3 sm:px-5" role="banner">
      <div
        className={cn(
          "relative mx-auto max-w-7xl rounded-full border border-white/10 bg-background/80 px-3 shadow-lg shadow-black/10 backdrop-blur-2xl transition-shadow sm:px-5",
          scrolled && "shadow-xl shadow-black/20",
        )}
      >
        <div className="flex h-[60px] items-center justify-between gap-2 sm:h-16 sm:gap-4">
          <div className="flex min-w-0 items-center gap-2 sm:gap-3">
            <Link href="/" aria-label="Priti Rathore home" className="shrink-0">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-cyan to-violet text-sm font-bold text-white shadow-[0_0_24px_-10px_hsl(var(--cyan))] sm:h-10 sm:w-10 sm:text-base">
                PR
              </span>
            </Link>
            <span className="hidden text-sm font-semibold sm:inline">Priti</span>
            <span className="flex min-w-0 items-center gap-1.5 rounded-full border border-cyan/20 bg-cyan/[0.06] px-2 py-1 text-cyan sm:gap-2 sm:px-3">
              <span className="h-1.5 w-1.5 shrink-0 animate-pulse rounded-full bg-cyan shadow-[0_0_10px_hsl(var(--cyan))]" />
              <span className="hidden whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.12em] min-[380px]:inline sm:text-[11px]">
                Open to 2027 Roles
              </span>
              <span className="whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.1em] min-[380px]:hidden">
                Open 2027
              </span>
            </span>
          </div>

          <nav className="hidden items-center gap-0.5 xl:flex" aria-label="Primary navigation">
            {navItems.map((item) => {
              const isActive = activeSection === item.href.slice(1)

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={(event) => navigateToSection(event, item.href)}
                  aria-current={isActive ? "location" : undefined}
                  className={cn(
                    "relative whitespace-nowrap rounded-full px-2.5 py-2 text-xs font-medium transition-colors 2xl:px-3 2xl:text-sm",
                    isActive ? "text-cyan" : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="header-active-section"
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full bg-cyan/10"
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{item.name}</span>
                </Link>
              )
            })}
          </nav>

          <div className="hidden shrink-0 items-center gap-2 xl:flex">
            <Link
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-2 rounded-full border border-white/10 px-3 text-sm font-medium text-foreground transition-colors hover:border-cyan/40 hover:text-cyan"
            >
              <Download className="h-4 w-4" />
              Resume
            </Link>
            <Magnetic>
              <Link
                href="#contact"
                onClick={(event) => navigateToSection(event, "#contact")}
                className="inline-flex h-10 items-center rounded-full bg-cyan px-4 text-sm font-semibold text-obsidian transition-colors hover:bg-cyan/90"
              >
                Hire / Refer
              </Link>
            </Magnetic>
            <ModeToggle />
          </div>

          <div className="ml-auto flex shrink-0 items-center gap-1 xl:hidden">
            <Link
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open resume in a new tab"
              title="Resume"
              className="flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-white/10 hover:text-cyan"
            >
              <Download className="h-4 w-4" />
            </Link>
            <Magnetic>
              <Link
                href="#contact"
                onClick={(event) => navigateToSection(event, "#contact")}
                className="inline-flex h-9 items-center rounded-full bg-cyan px-3 text-xs font-semibold text-obsidian transition-colors hover:bg-cyan/90 sm:px-4 sm:text-sm"
              >
                <span className="sm:hidden">Hire</span>
                <span className="hidden sm:inline">Hire / Refer</span>
              </Link>
            </Magnetic>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="h-9 w-9 rounded-full"
              aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-primary-navigation"
              onClick={() => setIsMenuOpen((open) => !open)}
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        <AnimatePresence initial={false}>
          {isMenuOpen && (
            <motion.nav
              id="mobile-primary-navigation"
              aria-label="Mobile primary navigation"
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              className="absolute left-0 right-0 top-[calc(100%+0.625rem)] rounded-3xl border border-white/10 bg-background/95 p-3 shadow-2xl shadow-black/30 backdrop-blur-2xl xl:hidden"
              onKeyDown={(event) => {
                if (event.key === "Escape") setIsMenuOpen(false)
              }}
            >
              <div className="grid gap-1">
                {navItems.map((item) => {
                  const isActive = activeSection === item.href.slice(1)

                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      onClick={(event) => navigateToSection(event, item.href)}
                      aria-current={isActive ? "location" : undefined}
                      className={cn(
                        "flex min-h-11 items-center rounded-xl px-4 text-sm font-medium transition-colors",
                        isActive
                          ? "bg-cyan/10 text-cyan"
                          : "text-muted-foreground hover:bg-white/[0.06] hover:text-foreground",
                      )}
                    >
                      {item.name}
                    </Link>
                  )
                })}
              </div>
              <div className="mt-2 flex items-center justify-between border-t border-border/70 px-3 pt-3">
                <span className="text-xs text-muted-foreground">Appearance</span>
                <ModeToggle />
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
