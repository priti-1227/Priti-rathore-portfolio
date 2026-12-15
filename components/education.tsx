import { GraduationCap, Award } from "lucide-react"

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

          <div className="max-w-2xl mx-auto">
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
                  <p className="text-muted-foreground flex items-center gap-2">
                    <span>2021 - 2025</span>
                    <span className="text-primary font-bold">•</span>
                    <span className="text-primary font-semibold">CGPA: 9.27</span>
                  </p>
                </div>
              </div>

              <div className="space-y-3 border-t border-border pt-6">
                <h4 className="font-semibold flex items-center gap-2">
                  <Award className="h-5 w-5 text-accent" />
                  Key Coursework
                </h4>
                <div className="grid grid-cols-1 gap-2 text-sm text-muted-foreground sm:grid-cols-2">
                  <div>• Data Structures</div>
                  <div>• Algorithms</div>
                  <div>• Database Design</div>
                  <div>• Web Development</div>
                  <div>• Software Engineering</div>
                  <div>• Operating Systems</div>
                </div>
              </div>

              <div className="space-y-3 border-t border-border pt-6 mt-6">
                <h4 className="font-semibold">Academic Excellence</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Consistent Dean&apos;s List achiever with outstanding academic performance</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Strong foundation in computer science principles and modern development practices</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
