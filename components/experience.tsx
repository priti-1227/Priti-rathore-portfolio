import { Badge } from "@/components/ui/badge"
import { MapPin } from "lucide-react"
import SkillsVisualization from "./skills-visualization"

export default function Experience() {
  const experiences = [
    {
      title: "Graduate Apprentice",
      company: "Indian Space Research Organisation (ISRO), Space Applications Centre (SAC)",
      period: "Mar 2026 - Present",
      location: "Ahmedabad, India",
      bullets: [
        "Built and improved core modules—frequency monitoring, remote baseband system info, data interface, and network/device tracking—for a Remote Monitoring & Control Application using Python (Flask), HTML/CSS/JS, jQuery, and SQLite3.",
        "Turned UDP and terminal-based hardware data into clear, real-time status visibility for operators.",
        "Resolved frontend UI issues and strengthened backend APIs, database functionality, and overall application stability through debugging and code improvements.",
      ],
    },
    {
      title: "Jr Software Engineer",
      company: "Tecblic Private Limited",
      period: "Jul 2025 - Sep 2025",
      location: "Ahmedabad, India",
      bullets: [
        "Built and enhanced scalable React.js web application modules with responsive UI and seamless API integration.",
        "Troubleshot and optimised production modules by resolving bugs and performance issues, contributing to stable releases.",
      ],
    },
    {
      title: "Software Engineer Intern",
      company: "Tecblic Private Limited",
      period: "Sep 2023 - Jun 2025",
      location: "Ahmedabad, India",
      bullets: [
        "Built and published a reusable React component library (Hooks + Redux) adopted across multiple ERP modules—cutting duplicate frontend code and standardising UI patterns team-wide.",
        "Delivered core modules—team creation, tournament workflows, and user profiles—for a live e-Sports Tournament Platform (React.js, TypeScript), integrating REST APIs end-to-end and fixing structural/loading bugs across 3–4 modules post-launch to improve reliability for active users.",
        "Collaborated cross-functionally via Git/GitHub in Agile sprints, participating in code reviews and sprint planning.",
      ],
    },
  ]

  return (
    <section id="experience" className="bg-gradient-to-b from-background to-muted/10 py-12 sm:py-16 lg:py-20">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="space-y-10 md:space-y-12">
          <div className="space-y-4 text-center max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold sm:text-4xl md:text-5xl">Experience</h2>
            <p className="text-lg text-muted-foreground">
              My professional journey in software development and technology
            </p>
          </div>

          <div className="mx-auto max-w-3xl space-y-6">
            {experiences.map((experience, index) => (
              <article key={`${experience.company}-${experience.title}`} className="timeline-item !pb-8 sm:!pb-10" style={{ animationDelay: `${index * 0.15}s` }}>
                <div className="glass-hover rounded-xl p-5 sm:p-6 md:p-8">
                  <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                    <div>
                      <h3 className="text-xl font-bold text-foreground sm:text-2xl">{experience.title}</h3>
                      <p className="text-primary font-semibold mt-1">{experience.company}</p>
                    </div>
                    <Badge className="w-fit bg-primary/20 text-primary hover:bg-primary/30 border-0 font-medium text-nowrap">
                      {experience.period}
                    </Badge>
                  </div>
                  
                  <div className="flex items-center gap-2 text-muted-foreground mb-4">
                    <MapPin className="h-4 w-4" />
                    <span className="text-sm">{experience.location}</span>
                  </div>
                  
                  <ul className="space-y-2.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {experience.bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>

          {/* Skills Section */}
          <div className="mt-8 sm:mt-10" id="skills">
            <SkillsVisualization />
          </div>
        </div>
      </div>
    </section>
  )
}
