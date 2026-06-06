import { Button } from "@/components/ui/button"
import { Github, GitPullRequest } from "lucide-react"
import Link from "next/link"

export default function OpenSource() {
  const contributions = [
    {
      title: "React Query Utils",
      description:
        "Utility library for simplifying React Query setup with common patterns and hooks for data fetching and caching.",
      tags: ["React.js", "TypeScript", "Data Fetching"],
      link: "https://github.com/priti-1227",
    },
    {
      title: "Component Library",
      description:
        "Reusable React component library built with TypeScript and Tailwind CSS for modern web applications.",
      tags: ["React.js", "Tailwind CSS", "Components"],
      link: "https://github.com/priti-1227",
    },
    {
      title: "Web Development Resources",
      description:
        "Curated collection of web development resources, tutorials, and best practices for full-stack development.",
      tags: ["Educational", "Web Development", "Resources"],
      link: "https://github.com/priti-1227",
    },
  ]

  return (
    <section id="open-source" className="py-32 bg-gradient-to-b from-background to-muted/10">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="space-y-16">
          <div className="space-y-4 text-center max-w-2xl mx-auto">
            <h3 className="text-3xl md:text-4xl font-bold">Open Source & Contributions</h3>
            <p className="text-lg text-muted-foreground">
              Contributing to the developer community through open source projects and libraries
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {contributions.map((contribution, index) => (
              <div 
                key={index}
                className="glass-hover rounded-xl p-6 h-full flex flex-col"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="mb-4 p-3 bg-primary/20 rounded-lg w-fit">
                  <GitPullRequest className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-foreground">{contribution.title}</h3>
                <p className="text-muted-foreground mb-4 flex-1 leading-relaxed">{contribution.description}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {contribution.tags.map((tag, i) => (
                    <span key={i} className="project-tag">
                      {tag}
                    </span>
                  ))}
                </div>
                <Button variant="outline" size="sm" asChild className="w-full glass hover:glass-hover border-primary/30 text-primary">
                  <Link href={contribution.link} target="_blank" rel="noopener noreferrer">
                    <Github className="mr-2 h-4 w-4" /> View on GitHub
                  </Link>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
