"use client"

import { useState } from "react"

interface Skill {
  name: string
  appliedIn: string
}

interface SkillCategory {
  category: string
  skills: Skill[]
}

export default function SkillsVisualization() {
  const [activeCategory, setActiveCategory] = useState("Core SWE")

  const skillCategories: SkillCategory[] = [
    {
      category: "Core SWE",
      skills: [
        { name: "JavaScript", appliedIn: "Full-stack web applications and React interfaces" },
        { name: "TypeScript", appliedIn: "React and reusable component development" },
        { name: "Git", appliedIn: "Collaborative version control and project delivery" },
        { name: "Agile / Scrum", appliedIn: "Tecblic project workflows and iterative releases" },
        { name: "RESTful APIs", appliedIn: "Node.js and Express application integrations" },
        { name: "Problem Solving", appliedIn: "CS coursework and software engineering projects" },
      ],
    },
    {
      category: "Agentic AI & LLMs",
      skills: [
        { name: "Workflow Design", appliedIn: "2027 portfolio direction; project evidence will be added as work is completed" },
        { name: "Tool Use", appliedIn: "Target capability for agentic engineering workflows" },
        { name: "Verification Loops", appliedIn: "Target capability for reliable agent evaluation and correction" },
      ],
    },
    {
      category: "Backend & Cloud",
      skills: [
        { name: "Node.js", appliedIn: "Backend services across portfolio projects" },
        { name: "Express.js", appliedIn: "REST APIs and file sharing application" },
        { name: "MongoDB", appliedIn: "Warehouse system and internal company portal" },
        { name: "PostgreSQL", appliedIn: "e-Sports tournament platform" },
        { name: "AWS", appliedIn: "Cloud and serverless technology experience" },
        { name: "Docker / CI-CD", appliedIn: "Build, integration, and deployment workflows" },
      ],
    },
    {
      category: "Frontend & UI",
      skills: [
        { name: "React.js", appliedIn: "Warehouse, esports, sharing, and company web interfaces" },
        { name: "Redux", appliedIn: "Tournament platform state management" },
        { name: "Tailwind CSS", appliedIn: "Responsive layouts and the portfolio interface" },
        { name: "HTML / CSS", appliedIn: "Responsive semantic interface development" },
        { name: "Figma", appliedIn: "Design collaboration and developer handoff" },
      ],
    },
  ]

  const activeSkills =
    skillCategories.find((category) => category.category === activeCategory)?.skills ?? []

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="glass grid grid-cols-2 gap-2 rounded-xl p-2 md:grid-cols-4" role="tablist">
        {skillCategories.map((category) => (
          <button
            key={category.category}
            type="button"
            role="tab"
            aria-selected={activeCategory === category.category}
            onClick={() => setActiveCategory(category.category)}
            className={`min-h-12 rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
              activeCategory === category.category
                ? "bg-cyan text-obsidian"
                : "text-muted-foreground hover:bg-white/[0.05] hover:text-foreground"
            }`}
          >
            {category.category}
          </button>
        ))}
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        {activeSkills.map((skill) => (
          <article
            key={skill.name}
            className="spotlight-card glass rounded-xl p-5 transition-colors hover:border-cyan/30"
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
            <h3 className="mb-2 font-semibold text-foreground">{skill.name}</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">{skill.appliedIn}</p>
          </article>
        ))}
      </div>
    </div>
  )
}
