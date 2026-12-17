import { GraduationCap } from "lucide-react"

export default function Education() {
  return (
    <section id="education" className="bg-gradient-to-b from-background to-muted/20 py-12 sm:py-16 lg:py-20">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="space-y-10 md:space-y-12">
          <div className="space-y-4 text-center max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold sm:text-4xl md:text-5xl">Education</h2>
            <p className="text-lg text-muted-foreground">
              My academic journey and achievements
            </p>
          </div>

          <div className="mx-auto max-w-2xl space-y-6">
            <div className="glass-hover animate-fade-in-scale rounded-2xl p-5 sm:p-7 md:p-8">
              <div className="mb-5 flex items-start gap-3 sm:mb-6 sm:gap-4">
                <div className="p-3 rounded-lg bg-primary/20 text-primary flex-shrink-0">
                  <GraduationCap className="h-6 w-6" />
                </div>
                <div className="flex-1">
                  <h3 className="mb-1 text-xl font-bold text-foreground sm:text-2xl">
                    Bachelor of Technology - Computer Science Engineering
                  </h3>
                  <p className="text-primary font-semibold mb-2">Silver Oak University</p>
                  <p className="flex flex-wrap items-center gap-2 text-muted-foreground">
                    <span>Sep 2021 - May 2025</span>
                    <span className="text-primary font-bold">•</span>
                    <span className="text-primary font-semibold">CGPA: 9.27</span>
                    <span className="text-primary font-bold">•</span>
                    <span>Ahmedabad, Gujarat, India</span>
                  </p>
                </div>
              </div>

              <div className="glass-hover animate-fade-in-scale rounded-2xl p-5 sm:p-7 md:p-8">
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="flex-shrink-0 rounded-lg bg-primary/20 p-3 text-primary">
                    <GraduationCap className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="mb-1 text-xl font-bold text-foreground sm:text-2xl">
                      Higher Secondary Certificate (H.S.C, 12th)
                    </h3>
                    <p className="mb-2 font-semibold text-primary">Kendriya Vidyalaya</p>
                    <p className="flex flex-wrap items-center gap-2 text-muted-foreground">
                      <span>Apr 2020 - Jun 2021</span>
                      <span className="font-bold text-primary">•</span>
                      <span className="font-semibold text-primary">80%</span>
                      <span className="font-bold text-primary">•</span>
                      <span>Dhrangadhra, Gujarat, India</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
