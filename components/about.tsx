import { Code2, Database, Zap, Lightbulb } from "lucide-react"

export default function About() {
  const skills = [
    {
      icon: <Code2 className="h-6 w-6" />,
      title: "Frontend",
      items: ["React.js", "Tailwind CSS", "Redux", "TypeScript", "JavaScript"],
    },
    {
      icon: <Database className="h-6 w-6" />,
      title: "Backend",
      items: ["Node.js", "Express.js", "Python", "MongoDB", "PostgreSQL"],
    },
    {
      icon: <Zap className="h-6 w-6" />,
      title: "Tools & Tech",
      items: ["Git", "REST APIs", "C", "npm/pnpm", "VS Code"],
    },
    {
      icon: <Lightbulb className="h-6 w-6" />,
      title: "Specialization",
      items: ["Web Development", "Full Stack", "Problem Solving", "UI/UX", "Scalability"],
    },
  ]

  return (
    <div className="w-full bg-gradient-to-b from-background to-muted/20">
      <section id="about" className="py-32 w-full">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="space-y-16">
            <div className="space-y-6 text-center max-w-3xl mx-auto animate-fade-in-scale">
              <h2 className="text-4xl md:text-5xl font-bold">About Me</h2>
              <p className="text-xl text-muted-foreground leading-relaxed">
                I&apos;m a Graduate Apprentice at ISRO with a strong foundation in full-stack web development. 
                Currently pursuing my B.Tech in Computer Science Engineering (CGPA: 9.27) while gaining hands-on 
                experience building scalable applications.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {skills.map((skill, index) => (
                <div
                  key={index}
                  className="glass-hover rounded-xl p-6 flex flex-col space-y-4 animate-slide-in-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-lg bg-primary/20 text-primary">
                      {skill.icon}
                    </div>
                    <h3 className="text-lg font-semibold">{skill.title}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {skill.items.map((item, idx) => (
                      <span key={idx} className="project-tag">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="glass rounded-2xl p-8 md:p-12 max-w-3xl mx-auto">
              <h3 className="text-2xl font-bold mb-4">Background</h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                I'm a final-year B.Tech student from Silver Oak University with a passion for building scalable 
                web applications. My journey includes experience as a Jr Software Engineer and Software Engineer 
                Intern at Tecblic, where I contributed to multiple projects ranging from e-commerce platforms to 
                enterprise solutions.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Currently as a Graduate Apprentice at ISRO Space Applications Centre, I'm applying my skills to 
                contribute to space technology initiatives. I thrive on learning new technologies, solving complex 
                problems, and collaborating with talented teams.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
