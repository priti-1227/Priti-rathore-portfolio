import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github } from "lucide-react"
import Link from "next/link"
import OpenSource from "./open-source"

export default function Projects() {
  const projects = [
    {
      title: "Warehouse Management System",
      description:
        "A comprehensive full-stack solution for managing warehouse operations. Built with React.js, Node.js, MongoDB, and integrated with real-time inventory tracking.",
      tags: ["React.js", "Node.js", "MongoDB", "Express.js"],
      codeLink: "https://github.com/priti-1227/warehouse-management",
    },
    {
      title: "e-Sports Tournament Platform",
      description: "A dynamic platform for organizing and managing e-sports tournaments. Features user registration, team management, bracket generation, and real-time score updates.",
      tags: ["React.js", "Redux", "Node.js", "PostgreSQL"],
      codeLink: "https://github.com/priti-1227/esports-tournament",
    },
    {
      title: "File Sharing Application",
      description: "A secure file sharing platform with encryption support. Built with React.js frontend and Node.js backend, featuring drag-and-drop uploads and share links.",
      tags: ["React.js", "Node.js", "Express.js", "File Upload"],
      codeLink: "https://github.com/priti-1227/file-sharing-app",
    },
    {
      title: "Internal Company Website",
      description: "A responsive company portal with employee directory, project management, and internal communication tools. Modern design with Tailwind CSS.",
      tags: ["React.js", "Tailwind CSS", "Node.js", "MongoDB"],
      codeLink: "https://github.com/priti-1227/company-portal",
    },
  ]

  return (
    <section id="projects" className="py-32 bg-gradient-to-b from-muted/10 to-background">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="space-y-16">
          <div className="space-y-4 text-center max-w-2xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold">Featured Projects</h2>
            <p className="text-lg text-muted-foreground">
              Showcasing my experience with full-stack development and modern web technologies
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((project, index) => (
              <div 
                key={index} 
                className="project-card"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="glass-hover rounded-2xl p-7 h-full flex flex-col">
                  <div className="flex-1 mb-6">
                    <h3 className="project-title text-2xl mb-3">{project.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{project.description}</p>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="project-tags flex flex-wrap gap-2">
                      {project.tags.map((tag, i) => (
                        <span key={i} className="project-tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                    
                    <div className="project-links">
                      <Button size="sm" asChild className="bg-primary hover:bg-accent rounded-lg">
                        <Link href={project.codeLink} target="_blank" rel="noopener noreferrer">
                          <Github className="mr-2 h-4 w-4" /> View Code
                        </Link>
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Include Open Source section directly under Projects */}
          <div className="mt-20">
            <OpenSource />
          </div>
        </div>
      </div>
    </section>
  )
}
