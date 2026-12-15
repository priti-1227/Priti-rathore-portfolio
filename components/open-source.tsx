import { Button } from "@/components/ui/button"
import { Github, GitPullRequest, ArrowUpRight } from "lucide-react"
import Link from "next/link"

export default function OpenSource() {
  const contributions = [
    {
      title: "React Query Utils",
      description:
        "Utility library for simplifying React Query setup with common patterns and hooks for data fetching and caching.",
      tags: ["React.js", "TypeScript", "Data Fetching"],
      link: "https://github.com/priti-1227",
      badge: "Utility library",
    },
    {
      title: "Component Library",
      description:
        "Reusable React component library built with TypeScript and Tailwind CSS for modern web applications.",
      tags: ["React.js", "Tailwind CSS", "Components"],
      link: "https://github.com/priti-1227",
      badge: "Component system",
    },
    {
      title: "Web Development Resources",
      description:
        "Curated collection of web development resources, tutorials, and best practices for full-stack development.",
      tags: ["Educational", "Web Development", "Resources"],
      link: "https://github.com/priti-1227",
      badge: "Community resource",
    },
  ]

  return (
    <section id="open-source" className="bg-gradient-to-b from-background to-muted/10 py-8 sm:py-10 lg:py-12">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="space-y-8 md:space-y-10">
          <div className="space-y-4 text-center max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold sm:text-3xl md:text-4xl">Open Source & Contributions</h3>
            <p className="text-lg text-muted-foreground">
              Contributing to the developer community through open source projects and libraries
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {contributions.map((contribution, index) => (
              <article
                key={contribution.title}
                className="glass-hover flex h-full flex-col rounded-xl p-5 sm:p-6"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="mb-5 flex items-center justify-between">
                  <div className="p-3 bg-cyan/[0.08] border border-cyan/20 rounded-lg w-fit">
                    <GitPullRequest className="h-6 w-6 text-cyan" />
                  </div>
                  <span className="rounded-full border border-violet/25 bg-violet/[0.08] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-violet">
                    {contribution.badge}
                  </span>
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
                    <Github className="mr-2 h-4 w-4" /> View profile
                    <ArrowUpRight className="ml-auto h-4 w-4" />
                  </Link>
                </Button>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
