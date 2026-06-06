import { Button } from "@/components/ui/button"
import { ExternalLink } from "lucide-react"
import Link from "next/link"

export default function Blog() {
  return (
    <section id="blog" className="py-32 bg-gradient-to-b from-muted/10 to-background">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="space-y-12 max-w-3xl mx-auto">
          <div className="space-y-4 text-center">
            <h2 className="text-4xl md:text-5xl font-bold">Latest Updates</h2>
            <p className="text-lg text-muted-foreground">
              Connect with me on social platforms to stay updated with my latest projects and insights
            </p>
          </div>

          <div className="flex flex-col items-center">
            <div className="glass-hover rounded-2xl w-full max-w-2xl p-8 text-center">
              <h3 className="text-2xl font-bold mb-4 text-foreground">Follow My Work</h3>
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
