import { Badge } from "@/components/ui/badge"
import { MapPin, Calendar } from "lucide-react"
import Skills from "./skills-content"

export default function Experience() {
  const experiences = [
    {
      title: "Graduate Apprentice",
      company: "ISRO Space Applications Centre",
      period: "March 2026 - Present",
      location: "Ahmedabad, Gujarat",
      description: "Contributing to space technology initiatives and gaining hands-on experience with cutting-edge technologies.",
    },
    {
      title: "Jr Software Engineer",
      company: "Tecblic",
      period: "July 2025 - Sep 2025",
      location: "Remote",
      description: "Developed and maintained full-stack web applications using React.js, Node.js, and MongoDB. Contributed to multiple project releases.",
    },
    {
      title: "Software Engineer Intern",
      company: "Tecblic",
      period: "Sep 2023 - June 2025",
      location: "Remote",
      description: "Worked on frontend development with React.js, backend with Node.js/Express, and database design with MongoDB and PostgreSQL.",
    },
  ]

  return (
    <section id="experience" className="py-32 bg-gradient-to-b from-background to-muted/10">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="space-y-16">
          <div className="space-y-4 text-center max-w-2xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold">Experience</h2>
            <p className="text-lg text-muted-foreground">
              My professional journey in software development and technology
            </p>
          </div>

          <div className="space-y-6 max-w-3xl mx-auto">
            {experiences.map((experience, index) => (
              <div key={index} className="timeline-item animate-slide-in-up" style={{ animationDelay: `${index * 0.15}s` }}>
                <div className="glass-hover rounded-xl p-6 md:p-8">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                    <div>
                      <h3 className="text-2xl font-bold text-foreground">{experience.title}</h3>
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
                  
                  <p className="text-muted-foreground leading-relaxed">
                    {experience.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Skills Section */}
          <div className="mt-12" id="skills">
            <Skills />
          </div>
        </div>
      </div>
    </section>
  )
}
