"use client"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { ArrowUpRight, Github, Network } from "lucide-react"
import Link from "next/link"

export default function Projects() {
  const projects = [
    {
      title: "Remote Monitoring & Control Application",
      featured: "ISRO / SAC",
      description:
        "Built frontend interfaces and Python (Flask)/SQLite3 backend logic across frequency monitoring, remote baseband system info, data-interface, and device-tracking modules, turning hardware telemetry into clear status visualisation.",
      summary: "Real-time hardware visibility for mission-oriented monitoring systems.",
      tags: ["Python", "Flask", "SQLite3", "JavaScript", "jQuery", "HTML5", "CSS3"],
      codeLink: "https://github.com/priti-1227",
      problem: "Give operators clear, real-time visibility into hardware status and monitoring data.",
      flow: ["Hardware telemetry", "UDP / terminal data", "Flask API", "Operator status UI"],
    },
    {
      title: "i-WMS ERP",
      featured: "Pan-India Warehouse Management System",
      description:
        "Developed responsive React.js frontend modules to manage inventory, stock movement, and warehouse operations across multiple locations. Reduced unnecessary re-renders to improve responsiveness on data-intensive screens and worked closely with backend developers for smooth API integration.",
      summary: "Keeping high-volume, multi-location inventory dashboards fast and usable.",
      tags: ["React.js", "JavaScript (ES6+)", "REST APIs"],
      codeLink: "https://github.com/priti-1227",
      problem: "Keep high-volume inventory workflows responsive across multiple locations.",
      flow: ["Inventory UI", "React state", "REST API", "Warehouse operations"],
    },
    {
      title: "e-Sports Tournament Platform",
      featured: "Live competitive platform",
      description:
        "Developed core modules including team creation, tournament management, and user profiles with end-to-end REST API integration. Resolved UI, routing, and state management bugs across multiple modules to improve stability and user experience.",
      summary: "Core player and tournament flows for a live competitive platform.",
      tags: ["React.js", "TypeScript", "REST APIs"],
      codeLink: "https://github.com/priti-1227",
      problem: "Make player, team, and tournament flows reliable for active users.",
      flow: ["Player / team UI", "React routing", "REST API", "Tournament data"],
    },
    {
      title: "File Sharing App",
      featured: "Backend application",
      description:
        "Built secure backend APIs with Node.js, Express.js, and MongoDB powering file upload, storage, and download workflows in the frontend.",
      summary: "Simple, secure backend APIs for uploading, storing, and downloading files.",
      tags: ["Node.js", "Express.js", "MongoDB", "REST APIs"],
      codeLink: "https://github.com/priti-1227",
      problem: "Provide straightforward backend workflows for uploading, storing, and downloading files.",
      flow: ["Upload UI", "Express API", "MongoDB / storage", "Download"],
    },
  ]

  return (
    <section id="projects" className="relative py-10 sm:py-12 lg:py-14">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="space-y-6 md:space-y-8">
          <div className="mx-auto max-w-2xl space-y-2 text-center">
            <h2 className="text-3xl font-bold sm:text-4xl md:text-5xl">Featured Projects</h2>
            <p className="text-base text-muted-foreground sm:text-lg">
              Showcasing my experience with full-stack development and modern web technologies
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12">
            {projects.map((project, index) => (
              <Dialog key={project.title}>
                <DialogTrigger asChild>
                  <button
                    type="button"
                    className={`glass-hover group flex min-h-[190px] flex-col text-left sm:min-h-[210px] ${
                      index === 0
                        ? "lg:col-span-7"
                        : index === 1
                          ? "lg:col-span-5"
                          : index === 2
                            ? "lg:col-span-5"
                            : "lg:col-span-7"
                    } spotlight-card rounded-2xl p-4 sm:p-5`}
                    aria-label={`View details for ${project.title}`}
                    onPointerMove={(event) => {
                      if (event.pointerType === "touch") return
                      const bounds = event.currentTarget.getBoundingClientRect()
                      event.currentTarget.style.setProperty("--spotlight-x", `${event.clientX - bounds.left}px`)
                      event.currentTarget.style.setProperty("--spotlight-y", `${event.clientY - bounds.top}px`)
                    }}
                    onPointerLeave={(event) => {
                      event.currentTarget.style.setProperty("--spotlight-x", "50%")
                      event.currentTarget.style.setProperty("--spotlight-y", "50%")
                    }}
                  >
                    <div className="mb-4 flex items-start justify-between gap-4">
                      <div className="rounded-lg border border-cyan/20 bg-cyan/[0.06] p-2 text-cyan">
                        <Network className="h-5 w-5" />
                      </div>
                      <span className="max-w-[220px] text-right font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                        {project.featured}
                      </span>
                    </div>

                    <div className="mt-auto">
                      <h3 className="mb-2 text-xl font-bold tracking-tight text-foreground group-hover:text-cyan sm:text-xl">
                        {project.title}
                      </h3>
                      <p className="mb-3 line-clamp-2 leading-relaxed text-sm text-muted-foreground sm:text-base">
                        {project.summary}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <span key={tag} className="project-tag">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </button>
                </DialogTrigger>

                <DialogContent className="max-h-[88vh] max-w-3xl overflow-y-auto rounded-2xl border-white/[0.10] bg-background/95 p-0 backdrop-blur-xl">
                  <DialogHeader className="border-b border-border/70 p-6 pr-14">
                    <DialogTitle className="text-2xl">{project.title}</DialogTitle>
                    <DialogDescription className="leading-relaxed">
                      {project.description}
                    </DialogDescription>
                  </DialogHeader>

                  <div className="grid gap-5 p-6 md:grid-cols-2">
                    <div className="glass rounded-xl p-5">
                      <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-cyan">
                        Problem
                      </p>
                      <p className="leading-relaxed text-muted-foreground">{project.problem}</p>
                    </div>

                    <div className="glass rounded-xl p-5">
                      <p className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-violet">
                        System flow
                      </p>
                      <div className="flex flex-wrap items-center gap-2" aria-label="System workflow">
                        {project.flow.map((step, flowIndex) => (
                          <div key={step} className="flex items-center gap-2">
                            <span className="rounded-md border border-white/[0.10] bg-white/[0.04] px-2.5 py-2 text-xs font-medium">
                              {step}
                            </span>
                            {flowIndex < project.flow.length - 1 && (
                              <ArrowUpRight className="h-3.5 w-3.5 text-cyan" aria-hidden="true" />
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-border/70 p-6">
                    <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                      Tech stack
                    </p>
                    <div className="mb-6 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span key={tag} className="project-tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <Button asChild className="rounded-lg bg-cyan text-obsidian hover:bg-cyan/90">
                      <Link href={project.codeLink} target="_blank" rel="noopener noreferrer">
                        <Github className="mr-2 h-4 w-4" /> View GitHub
                      </Link>
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
