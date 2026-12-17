"use client"

import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react"
import {
  ArrowRight,
  Bot,
  Code2,
  Layout,
  Server,
  Sparkles,
  Wrench,
  type LucideIcon,
} from "lucide-react"

interface Skill {
  name: string
  appliedIn: string
  focus?: string
}

interface SkillCategory {
  id: string
  category: string
  tagline: string
  icon: LucideIcon
  isHighlighted?: boolean
  skills: Skill[]
}

const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    category: "Languages",
    tagline: "Core programming languages used across frontend, backend, and systems coursework",
    icon: Code2,
    skills: [
      { name: "JavaScript (ES6+)", appliedIn: "Frontend modules and application interfaces" },
      { name: "TypeScript", appliedIn: "Typed React applications and reusable components" },
      { name: "Python", appliedIn: "Flask applications and remote monitoring modules" },
      { name: "C", appliedIn: "Computer science and software fundamentals" },
      { name: "HTML5 / CSS3", appliedIn: "Responsive interfaces and cross-browser layouts" },
      { name: "SQL", appliedIn: "Relational database queries and application data" },
    ],
  },
  {
    id: "frontend",
    category: "Frontend",
    tagline: "Interactive interfaces, reusable state patterns, and responsive web UIs",
    icon: Layout,
    skills: [
      { name: "React.js", appliedIn: "ERP modules, tournament workflows, and live platform interfaces" },
      { name: "Redux / Hooks", appliedIn: "Reusable component logic and application state" },
      { name: "Tailwind CSS", appliedIn: "Responsive interface styling" },
      { name: "Chakra UI / Material-UI", appliedIn: "Component-based application UI" },
      { name: "jQuery", appliedIn: "ISRO remote monitoring frontend modules" },
      { name: "Responsive / Cross-Browser", appliedIn: "Consistent layouts across devices and browsers" },
    ],
  },
  {
    id: "backend-data",
    category: "Backend & Data",
    tagline: "REST APIs, server logic, and relational/document storage powering real apps",
    icon: Server,
    skills: [
      { name: "Node.js / Express.js", appliedIn: "REST APIs and file sharing backend workflows" },
      { name: "Python / Flask", appliedIn: "Remote monitoring and control application" },
      { name: "RESTful API Design", appliedIn: "End-to-end frontend and backend integration" },
      { name: "MongoDB", appliedIn: "Document data for backend applications" },
      { name: "PostgreSQL", appliedIn: "Relational application data" },
      { name: "SQLite3", appliedIn: "Database functionality for the ISRO monitoring application" },
    ],
  },
  {
    id: "practices-tools",
    category: "Practices & Tools",
    tagline: "Version control, API verification, debugging, and collaborative delivery",
    icon: Wrench,
    skills: [
      { name: "Git / GitHub", appliedIn: "Cross-functional collaboration and code reviews" },
      { name: "Agile / SDLC", appliedIn: "Sprint planning and iterative software delivery" },
      { name: "Debugging", appliedIn: "Production issue resolution and application stability" },
      { name: "VS Code", appliedIn: "Daily development and debugging" },
      { name: "Postman / Swagger", appliedIn: "API testing and documentation" },
      { name: "Vercel / npm", appliedIn: "Application deployment and package workflows" },
    ],
  },
  {
    id: "agentic-ai",
    category: "Agentic AI",
    tagline: "Structured workflows, guardrails, and API-ready patterns for AI-assisted engineering",
    icon: Bot,
    isHighlighted: true,
    skills: [
      {
        name: "Agentic Coding Workflows",
        focus: "Daily Workflow",
        appliedIn:
          "Directing AI coding agents with structured rules, phased plans, and build checks to ship clean UI faster",
      },
      {
        name: "Prompt Design & Guardrails",
        focus: "Control",
        appliedIn:
          "Writing constrained instructions, role boundaries, and approval gates to keep outputs accurate and predictable",
      },
      {
        name: "Tool Calling & API Readiness",
        focus: "API Pattern",
        appliedIn:
          "Structuring REST endpoints and JSON schemas so backend services integrate cleanly with automated tools",
      },
      {
        name: "Plan → Execute → Verify Loops",
        focus: "Architecture",
        appliedIn:
          "Breaking multi-step engineering tasks into inspect, propose, implement, and test cycles instead of blind edits",
      },
      {
        name: "Context & State Structuring",
        focus: "Memory",
        appliedIn:
          "Organizing single-source JSON schemas, typed interfaces, and clear repo context to minimize hallucinations",
      },
      {
        name: "Eval & Human-in-the-Loop",
        focus: "Reliability",
        appliedIn:
          "Pairing TypeScript checks, production builds, debugging, and manual review gates before merging AI-assisted code",
      },
    ],
  },
]

const AGENT_LOOP_STEPS = ["Plan", "Context", "Tool Call", "Verify", "Ship"]

export default function SkillsVisualization() {
  const [activeCategoryId, setActiveCategoryId] = useState(skillCategories[0].id)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])

  const activeData =
    skillCategories.find((category) => category.id === activeCategoryId) ?? skillCategories[0]
  const ActiveIcon = activeData.icon

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType === "touch") return
    const bounds = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty("--spotlight-x", `${event.clientX - bounds.left}px`)
    event.currentTarget.style.setProperty("--spotlight-y", `${event.clientY - bounds.top}px`)
  }

  const handlePointerLeave = (event: PointerEvent<HTMLElement>) => {
    event.currentTarget.style.setProperty("--spotlight-x", "50%")
    event.currentTarget.style.setProperty("--spotlight-y", "50%")
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const lastIndex = skillCategories.length - 1
    let nextIndex: number | null = null

    if (event.key === "ArrowRight") nextIndex = index === lastIndex ? 0 : index + 1
    else if (event.key === "ArrowLeft") nextIndex = index === 0 ? lastIndex : index - 1
    else if (event.key === "Home") nextIndex = 0
    else if (event.key === "End") nextIndex = lastIndex

    if (nextIndex === null) return
    event.preventDefault()
    setActiveCategoryId(skillCategories[nextIndex].id)
    tabRefs.current[nextIndex]?.focus()
  }

  return (
    <div className="mx-auto max-w-5xl space-y-5">
      {/* Tab Bar: 2x2 + full-width Agentic AI row on mobile, even 5-column row on desktop */}
      <div
        className="glass grid grid-cols-2 gap-2 rounded-xl p-2 md:grid-cols-5"
        role="tablist"
        aria-label="Skill categories"
      >
        {skillCategories.map((category, index) => {
          const Icon = category.icon
          const isActive = activeCategoryId === category.id

          return (
            <button
              key={category.id}
              ref={(el) => {
                tabRefs.current[index] = el
              }}
              id={`skills-tab-${category.id}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`skills-panel-${category.id}`}
              tabIndex={isActive ? 0 : -1}
              onClick={() => setActiveCategoryId(category.id)}
              onKeyDown={(event) => handleKeyDown(event, index)}
              className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border px-3 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan/60 ${
                category.isHighlighted ? "col-span-2 md:col-span-1" : ""
              } ${
                isActive
                  ? "border-transparent bg-cyan text-obsidian"
                  : category.isHighlighted
                    ? "border-cyan/25 bg-cyan/[0.06] text-cyan hover:bg-cyan/[0.12] hover:text-foreground"
                    : "border-transparent text-muted-foreground hover:bg-white/[0.05] hover:text-foreground"
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="truncate">{category.category}</span>
              {category.isHighlighted && !isActive && (
                <Sparkles className="h-3.5 w-3.5 shrink-0 opacity-80" aria-hidden="true" />
              )}
            </button>
          )
        })}
      </div>

      {/* Active Category Panel */}
      <div
        id={`skills-panel-${activeData.id}`}
        role="tabpanel"
        aria-labelledby={`skills-tab-${activeData.id}`}
        className="space-y-4"
      >
      

        {/* Agentic Execution Flow Strip (renders only on Agentic AI tab) */}
        {activeData.isHighlighted && (
          <div className="glass rounded-xl border-cyan/25 p-4">
            <div className="mb-2.5 flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-cyan">
                Agentic Workflow Loop
              </span>
              <span className="font-mono text-[11px] text-muted-foreground">
                Human-in-the-loop
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {AGENT_LOOP_STEPS.map((step, index) => (
                <div key={step} className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan/25 bg-cyan/[0.08] px-3 py-1 text-xs font-medium text-foreground">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-cyan animate-pulse"
                    />
                    {step}
                  </span>
                  {index < AGENT_LOOP_STEPS.length - 1 && (
                    <ArrowRight
                      className="h-3.5 w-3.5 shrink-0 text-muted-foreground"
                      aria-hidden="true"
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Skills Grid */}
        <div className="grid gap-3 md:grid-cols-2">
          {activeData.skills.map((skill) => (
            <article
              key={`${activeData.id}-${skill.name}`}
              className="spotlight-card glass rounded-xl p-5 transition-colors hover:border-cyan/30"
              onPointerMove={handlePointerMove}
              onPointerLeave={handlePointerLeave}
            >
              <div className="mb-2 flex items-start justify-between gap-3">
                <h4 className="font-semibold text-foreground">{skill.name}</h4>
                {skill.focus && (
                  <span className="shrink-0 rounded-full border border-cyan/25 bg-cyan/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-cyan">
                    {skill.focus}
                  </span>
                )}
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">{skill.appliedIn}</p>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}