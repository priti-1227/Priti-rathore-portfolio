import { Badge } from "@/components/ui/badge"

export default function Skills() {
  const skillCategories = [
    {
      category: "Frontend",
      skills: ["JavaScript", "React.js", "TypeScript", "HTML/CSS", "Tailwind CSS"],
    },
    {
      category: "Backend",
      skills: ["Node.js", "Express.js", "Python", "REST APIs", "Server Design"],
    },
    {
      category: "Databases",
      skills: ["MongoDB", "PostgreSQL", "MySQL", "Data Modeling", "SQL"],
    },
    {
      category: "Tools & DevOps",
      skills: ["Git", "VS Code", "npm/pnpm", "Linux", "Postman"],
    },
    {
      category: "Soft Skills",
      skills: ["Problem Solving", "Team Collaboration", "Communication", "Project Management"],
    },
  ]

  return (
    <section id="skills" className="py-32 bg-gradient-to-b from-muted/20 to-background">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="space-y-16">
          <div className="space-y-4 text-center max-w-2xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold">Technical Skills</h2>
            <p className="text-lg text-muted-foreground">
              Comprehensive expertise across modern web development technologies and practices
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {skillCategories.map((category, index) => (
              <div 
                key={index} 
                className="skill-card"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="glass-hover rounded-xl p-6 h-full flex flex-col border-t-2 border-t-primary">
                  <h3 className="text-xl font-bold mb-4 text-foreground">{category.category}</h3>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, i) => (
                      <Badge key={i} variant="secondary" className="text-sm bg-primary/15 text-primary hover:bg-primary/25 border-0">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
