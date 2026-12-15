import { Button } from "@/components/ui/button"
import { ExternalLink } from "lucide-react"
import Link from "next/link"

export default function Blog() {
  return (
    <section id="blog" className="bg-gradient-to-b from-muted/10 to-background py-12 sm:py-16 lg:py-20">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="mx-auto max-w-3xl space-y-8 sm:space-y-10">
          <div className="space-y-4 text-center">
            <h2 className="text-3xl font-bold sm:text-4xl md:text-5xl">Latest Updates</h2>
            <p className="text-lg text-muted-foreground">
              Connect with me on social platforms to stay updated with my latest projects and insights
            </p>
          </div>

          <div className="flex flex-col items-center">
            <div className="glass-hover w-full max-w-2xl rounded-2xl p-5 text-center sm:p-8">
              <h3 className="mb-4 text-xl font-bold text-foreground sm:text-2xl">Follow My Work</h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                I actively contribute to open source projects and share my development journey on GitHub. 
                Check out my repositories, contributions, and latest work.
              </p>
              <Button asChild className="bg-gradient-to-r from-primary to-accent hover:shadow-lg hover:shadow-primary/50">
                <Link href="https://github.com/priti-1227" target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="mr-2 h-4 w-4" /> Visit GitHub
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
