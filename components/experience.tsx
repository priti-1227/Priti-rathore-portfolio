import { Badge } from "@/components/ui/badge"
import { MapPin } from "lucide-react"
import SkillsVisualization from "./skills-visualization"

export default function Experience() {
  const experiences = [
    {
      title: "Graduate Apprentice",
      company: "ISRO Space Applications Centre",
      period: "March 2026 - Present",
      location: "Ahmedabad, Gujarat",
      description: "Contributing to space technology initiatives while building hands-on experience in an applied engineering environment.",
    },
    {
      title: "Jr Software Engineer",
      company: "Tecblic",
      period: "July 2025 - Sep 2025",
      location: "Remote",
      description: "Built and maintained full-stack web applications with React.js, Node.js, and MongoDB across multiple project releases.",
    },
    {
      title: "Software Engineer Intern",
      company: "Tecblic",
      period: "Sep 2023 - June 2025",
      location: "Remote",
      description: "Worked across React.js frontend, Node.js/Express backend, and MongoDB/PostgreSQL data design.",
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
                    <Badge className="w-fit bg-primary/20 text-primary hover:bg-primary/30 border-0 font-medium">
                      {experience.period}
                    </Badge>
                  </div>
                  
                  <div className="flex items-center gap-2 text-muted-foreground mb-4">
                    <MapPin className="h-4 w-4" />
                    <span className="text-sm">{experience.location}</span>
                  </div>
                  
                  <p className="leading-relaxed text-muted-foreground">
                    {experience.description}
                  </p>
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
