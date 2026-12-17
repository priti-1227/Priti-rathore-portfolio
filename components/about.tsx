"use client"

import { useCallback, type MouseEvent, type ReactNode } from "react"
import {
  ArrowUpRight,
  Cpu,
  GraduationCap,
  Layers,
  MapPin,
  Radio,
  ShieldCheck,
  Terminal,
  Wrench,
} from "lucide-react"

interface SpotlightCardProps {
  children: ReactNode
  className?: string
}

function SpotlightCard({ children, className = "" }: SpotlightCardProps) {
  const handleMouseMove = useCallback((event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`)
    event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`)
  }, [])

  return (
    <div
      onMouseMove={handleMouseMove}
      className={`group relative overflow-hidden rounded-2xl border border-border/60 bg-card/60 backdrop-blur-md transition-all duration-300 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5 ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(360px circle at var(--mx, 50%) var(--my, 50%), rgba(6, 182, 212, 0.13), transparent 70%)",
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  )
}

const careerSteps = [
  {
    period: "Sep 2023 – Jun 2025",
    role: "SWE Intern",
    org: "Tecblic Pvt. Ltd.",
    active: false,
  },
  {
    period: "Jul – Sep 2025",
    role: "Jr. Software Engineer",
    org: "Tecblic Pvt. Ltd.",
    active: false,
  },
  {
    period: "Mar 2026 – Present",
    role: "Graduate Apprentice",
    org: "ISRO (SAC)",
    active: true,
  },
]

const proofMetrics = [
  {
    icon: Layers,
    label: "TRACK RECORD",
    value: "2023 – Now",
    subtitle: "Production Web & Backend Systems",
    detail:
      "Moved from building reusable React ERP libraries and live platform features at Tecblic to hardware monitoring tools at ISRO.",
  },
  {
    icon: GraduationCap,
    label: "ACADEMICS",
    value: "9.27 / 10",
    subtitle: "B.Tech CSE · Silver Oak University",
    detail:
      "Completed 2021–2025 with strong computer science fundamentals balanced alongside real Agile sprints, code reviews, and releases.",
  },
  {
    icon: Cpu,
    label: "RANGE",
    value: "End-to-End",
    subtitle: "React · TypeScript · Node.js · Flask",
    detail:
      "Comfortable across responsive UIs, RESTful API design, authentication, and MongoDB, PostgreSQL, and SQLite3 databases.",
  },
]

const engineeringPrinciples = [
  {
    icon: ShieldCheck,
    title: "Reliability Over Hype",
    description:
      "Trace production bugs to their root cause, tighten API and state handling, and ship changes that stay stable under real usage.",
  },
  {
    icon: Wrench,
    title: "Reusable Systems",
    description:
      "Turn repeated interface patterns into clean, shared Hooks and component libraries so teams ship faster with less duplication.",
  },
  {
    icon: Terminal,
    title: "Data-Clear Interfaces",
    description:
      "Cut unnecessary re-renders on heavy ERP screens and translate raw UDP or hardware telemetry into clear, actionable views.",
  },
]

export default function About() {
  return (
    <section
      id="about"
      className="relative w-full overflow-hidden bg-gradient-to-b from-background via-background to-muted/20 py-16 sm:py-20 lg:py-20"
    >
      <div className="container mx-auto max-w-6xl px-4 md:px-6">
        <div className="space-y-8 md:space-y-10">
          {/* Section Header */}
          <div className="mx-auto max-w-3xl space-y-2 text-center">
            {/* <span className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-muted/40 px-3.5 py-1 font-mono text-xs font-medium uppercase tracking-widest text-primary">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"
              />
              About Me
            </span> */}

            <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              About Me
              {/* <span className="bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">
                Since 2023.
              </span> */}
            </h2>

            <p className="mx-auto max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Most entry-level portfolios stop at classroom demos. I bring real
              release experience—from enterprise ERP systems to live hardware
              monitoring tools at ISRO.
            </p>
          </div>

          {/* Primary Bento Row: Story (7 cols) + Snapshot & Current Role (5 cols) */}
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* Story + Career Progression */}
            <SpotlightCard className="p-6 sm:p-8 lg:col-span-7">
              <div className="flex h-full flex-col justify-between gap-7">
                <div className="space-y-4">
                  <p className="font-mono text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                    The Story
                  </p>
                  <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
                    Full stack focus, grounded in how software actually runs.
                  </h3>
                  <div className="space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    <p>
                      I&apos;m <span className="font-medium text-foreground">Priti Rathore</span>, a
                      Full Stack Software Engineer based in Ahmedabad who enjoys
                      working close to both the interface users touch and the API
                      and database logic underneath it.
                    </p>
                    <p>
                      Right now, I&apos;m a{" "}
                      <span className="font-medium text-foreground">
                        Graduate Apprentice at ISRO&apos;s Space Applications Centre (SAC)
                      </span>
                      , building core modules for a remote monitoring and control
                      application with Python (Flask) and SQLite3—turning UDP and
                      terminal-based hardware data into clear, real-time status
                      visibility.
                    </p>
                    <p>
                      Before ISRO, I spent nearly two years at{" "}
                      <span className="font-medium text-foreground">Tecblic Pvt. Ltd.</span>
                      —progressing from intern to Junior Software Engineer. I
                      built a reusable React component library (Hooks + Redux)
                      adopted across multiple ERP modules, optimized high-volume
                      inventory screens, and stabilized production releases on a
                      live e-Sports platform.
                    </p>
                  </div>
                </div>

                {/* Inline Career Progression Strip */}
                <div className="border-t border-border/60 pt-5">
                  <p className="mb-4 font-mono text-[11px] font-medium uppercase tracking-widest text-muted-foreground">
                    Career Progression
                  </p>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    {careerSteps.map((step) => (
                      <div key={step.period} className="relative flex flex-col gap-1">
                        <div className="flex items-center gap-2">
                          <span
                            className={`h-2.5 w-2.5 shrink-0 rounded-full ${
                              step.active
                                ? "bg-emerald-500 ring-4 ring-emerald-500/20"
                                : "bg-primary/50"
                            }`}
                          />
                          <span className="font-mono text-[11px] text-muted-foreground">
                            {step.period}
                          </span>
                        </div>
                        <p className="pl-4 text-sm font-semibold text-foreground">
                          {step.role}
                        </p>
                        <p className="pl-4 text-xs text-muted-foreground">
                          {step.org}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </SpotlightCard>

            {/* Right Stack: Current Mission + Recruiter Quick Snapshot */}
            <div className="flex flex-col gap-5 lg:col-span-5">
              {/* Current Role Spotlight */}
              <SpotlightCard className="p-6">
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/15 text-primary ring-1 ring-primary/25">
                      <Radio className="h-5 w-5" />
                    </div>
                    <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-500">
                      CURRENT ROLE
                    </span>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold leading-snug">
                      ISRO — Space Applications Centre
                    </h3>
                    <p className="font-mono text-xs text-muted-foreground">
                      Graduate Apprentice · Mar 2026 – Present
                    </p>
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    Working across frequency monitoring, remote baseband system
                    info, data-interface, and network/device tracking modules in
                    Python (Flask), JavaScript, jQuery, and SQLite3.
                  </p>
                </div>
              </SpotlightCard>

              {/* Quick Recruiter Snapshot */}
              <SpotlightCard className="flex-1 p-6">
                <div className="flex h-full flex-col justify-between gap-5">
                  <div className="space-y-3.5">
                    <p className="font-mono text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                      At a Glance
                    </p>
                    <dl className="space-y-2.5 text-sm">
                      <div className="flex items-center justify-between gap-3 border-b border-border/50 pb-2">
                        <dt className="text-muted-foreground">Status</dt>
                        <dd className="inline-flex items-center gap-1.5 font-medium text-emerald-500">
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 rounded-full bg-emerald-500"
                          />
                          Open to SWE Roles
                        </dd>
                      </div>
                      <div className="flex items-center justify-between gap-3 border-b border-border/50 pb-2">
                        <dt className="inline-flex items-center gap-1.5 text-muted-foreground">
                          <MapPin className="h-3.5 w-3.5" />
                          Location
                        </dt>
                        <dd className="text-right font-medium text-foreground">
                          Ahmedabad · Open to Relocate
                        </dd>
                      </div>
                      <div className="flex items-center justify-between gap-3 border-b border-border/50 pb-2">
                        <dt className="text-muted-foreground">Focus</dt>
                        <dd className="text-right font-medium text-foreground">
                          Full Stack · MERN &amp; Flask
                        </dd>
                      </div>
                      <div className="flex items-center justify-between gap-3">
                        <dt className="text-muted-foreground">Degree</dt>
                        <dd className="text-right font-medium text-foreground">
                          B.Tech CSE · 2025
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <a
                      href="#projects"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3.5 py-2 text-xs font-semibold text-primary-foreground transition-transform duration-200 hover:-translate-y-0.5 hover:opacity-90"
                    >
                      Explore Projects
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-border/80 bg-background/60 px-3.5 py-2 text-xs font-semibold text-foreground transition-colors duration-200 hover:border-primary/40 hover:text-primary"
                    >
                      Let&apos;s Talk
                    </a>
                  </div>
                </div>
              </SpotlightCard>
            </div>
          </div>

          {/* 3-Column Balanced Proof Row (Zero Orphan Card) */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {proofMetrics.map((metric) => {
              const Icon = metric.icon
              return (
                <SpotlightCard key={metric.label} className="p-6">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
                        {metric.label}
                      </span>
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <Icon className="h-4.5 w-4.5" />
                      </div>
                    </div>
                    <div>
                      <p className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                        {metric.value}
                      </p>
                      <p className="mt-0.5 text-sm font-medium text-primary/90">
                        {metric.subtitle}
                      </p>
                    </div>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {metric.detail}
                    </p>
                  </div>
                </SpotlightCard>
              )
            })}
          </div>

          {/* How I Engineer Strip */}
          <div className="rounded-2xl border border-border/60 bg-muted/20 p-6 backdrop-blur-sm sm:p-7">
            <p className="mb-5 font-mono text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              How I Approach Engineering
            </p>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {engineeringPrinciples.map((principle) => {
                const Icon = principle.icon
                return (
                  <div key={principle.title} className="flex gap-3.5">
                    <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="text-sm font-semibold text-foreground">
                        {principle.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {principle.description}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}