"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { ArrowDown, Download, Github, Linkedin, Mail } from "lucide-react"
import Link from "next/link"
import ParticlePortrait from "./particle-portrait"
import Magnetic from "@/components/magnetic"

type EngineerMode = "software" | "agentic"

export default function Hero() {
  const [mode, setMode] = useState<EngineerMode>("software")

  const roleContent = {
    software: {
      eyebrow: "SOFTWARE ENGINEER",
      summary:
        "I build scalable full-stack systems with React, Node.js, cloud services, and reliable engineering practices.",
    },
    agentic: {
      eyebrow: "AGENTIC AI ENGINEER",
      summary:
        "I design practical AI workflows that combine engineering rigor, tool use, verification, and measurable outcomes.",
    },
  } as const

  const content = roleContent[mode]

  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100svh-4rem)] items-center overflow-hidden py-12 sm:py-16 md:py-20"
    >
      <div className="dot-grid pointer-events-none absolute inset-0 opacity-60" />

      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <div className="grid items-center gap-8 sm:gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
          <div className="max-w-3xl space-y-5 sm:space-y-6">
            <div
              className="glass inline-flex items-center gap-2 rounded-full px-3 py-1.5"
              role="status"
              aria-label="Current availability"
            >
              <span className="h-2 w-2 rounded-full bg-cyan shadow-[0_0_14px_hsl(var(--cyan))]" />
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
                Open to 2027 opportunities
              </span>
            </div>

            <h1 className="text-balance text-4xl font-bold tracking-tight sm:text-5xl md:text-7xl">
              Hi, I&apos;m <span className="gradient-text">Priti Rathore</span>
            </h1>

            <div className="space-y-3">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-cyan">
                {content.eyebrow}
              </p>
              <p className="max-w-2xl text-lg leading-relaxed text-foreground sm:text-xl md:text-2xl">
                {content.summary}
              </p>
              <p className="text-sm text-muted-foreground">
                Graduate Apprentice at ISRO Space Applications Centre
              </p>
            </div>

            <div
              className="glass inline-grid w-full max-w-md grid-cols-2 rounded-xl p-1"
              role="tablist"
              aria-label="Choose engineering identity"
            >
              {(
                [
                  ["software", "Software Engineer"],
                  ["agentic", "Agentic AI Engineer"],
                ] as const
              ).map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  role="tab"
                  aria-selected={mode === value}
                  onClick={() => setMode(value)}
                  className={`rounded-lg px-3 py-2.5 text-sm font-semibold transition-colors ${
                    mode === value
                      ? "bg-cyan text-obsidian shadow-[0_8px_24px_-12px_hsl(var(--cyan))]"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Magnetic>
                <Button
                  asChild
                  size="lg"
                  className="rounded-lg bg-cyan text-obsidian hover:bg-cyan/90"
                >
                  <Link href="#projects">View selected work</Link>
                </Button>
              </Magnetic>
              <Magnetic>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="rounded-lg glass border-cyan/25 hover:border-cyan/50"
                >
                  <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
                    <Download className="mr-2 h-4 w-4" /> Resume
                  </a>
                </Button>
              </Magnetic>
              <div className="flex gap-2">
                <Button variant="outline" size="icon" className="glass h-11 w-11 rounded-lg" asChild>
                  <Link href="https://github.com/priti-1227" target="_blank" rel="noopener noreferrer">
                    <Github className="h-5 w-5" />
                    <span className="sr-only">GitHub</span>
                  </Link>
                </Button>
                <Button variant="outline" size="icon" className="glass h-11 w-11 rounded-lg" asChild>
                  <Link
                    href="https://linkedin.com/in/priti-rathore-987683237"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Linkedin className="h-5 w-5" />
                    <span className="sr-only">LinkedIn</span>
                  </Link>
                </Button>
                <Button variant="outline" size="icon" className="glass h-11 w-11 rounded-lg" asChild>
                  <Link href="mailto:priti704607@gmail.com">
                    <Mail className="h-5 w-5" />
                    <span className="sr-only">Email</span>
                  </Link>
                </Button>
              </div>
            </div>
          </div>

          <ParticlePortrait />
        </div>

        <div className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex">
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
            Explore
          </span>
          <ArrowDown className="h-4 w-4 text-cyan" />
        </div>
      </div>
    </section>
  )
}
