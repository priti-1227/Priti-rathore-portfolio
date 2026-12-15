import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Mail, MapPin, Phone } from "lucide-react"

export default function Contact() {
  const contactInfo = [
    {
      icon: <Mail className="h-6 w-6 text-primary" />,
      title: "Email",
      value: "priti704607@gmail.com",
      link: "mailto:priti704607@gmail.com",
    },
    {
      icon: <Phone className="h-6 w-6 text-primary" />,
      title: "Phone",
      value: "+91 7046073566",
      link: "tel:+917046073566",
    },
    {
      icon: <MapPin className="h-6 w-6 text-primary" />,
      title: "Location",
      value: "Ahmedabad, Gujarat",
      link: "https://maps.google.com/?q=Ahmedabad,Gujarat",
    },
  ]

  return (
    <div className="w-full bg-gradient-to-b from-muted/20 to-background">
      <section id="contact" className="py-12 sm:py-16 lg:py-20">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="space-y-10 md:space-y-12">
            <div className="space-y-4 text-center max-w-2xl mx-auto">
              <h2 className="text-3xl font-bold sm:text-4xl md:text-5xl">Get In Touch</h2>
              <p className="text-lg text-muted-foreground">
                I&apos;d love to connect and discuss opportunities. Feel free to reach out!
              </p>
            </div>

            <div className="mx-auto grid max-w-5xl grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-3 lg:gap-8">
              <div className="lg:col-span-2">
                <div className="glass-hover rounded-2xl p-5 sm:p-6 md:p-8">
                  <form action="https://formspree.io/f/xanoenzo" method="POST" className="space-y-5 sm:space-y-6">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <label htmlFor="name" className="text-sm font-semibold">
                            Name
                          </label>
                          <Input id="name" name="name" placeholder="Your name" required className="bg-background/50 border-border" />
                        </div>
                        <div className="space-y-2">
                          <label htmlFor="email" className="text-sm font-semibold">
                            Email
                          </label>
                          <Input id="email" name="email" type="email" placeholder="Your email" required className="bg-background/50 border-border" />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="subject" className="text-sm font-semibold">
                          Subject
                        </label>
                        <Input id="subject" name="subject" placeholder="Subject of your message" required className="bg-background/50 border-border" />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="message" className="text-sm font-semibold">
                          Message
                        </label>
                        <Textarea
                          id="message"
                          name="message"
                          placeholder="Your message"
                          className="min-h-[150px] bg-background/50 border-border"
                          required
                        />
                      </div>
                      <Button type="submit" className="w-full bg-gradient-to-r from-primary to-accent hover:shadow-lg hover:shadow-primary/50 text-white font-semibold rounded-lg">
                        Send Message
                      </Button>
                      <noscript>
                        <p className="text-sm text-center text-muted-foreground mt-2">
                          Please enable JavaScript to use the form, or email me directly.
                        </p>
                      </noscript>
                    </form>
                </div>
              </div>

              <div className="space-y-4 sm:space-y-5 lg:space-y-6">
                {contactInfo.map((info, index) => (
                  <div key={index} className="glass-hover rounded-xl p-6 flex items-start gap-4">
                    <div className="bg-primary/20 p-3 rounded-lg mt-0.5 text-primary">{info.icon}</div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground">{info.title}</h3>
                      {info.link ? (
                        <a
                          href={info.link}
                          className="text-muted-foreground hover:text-primary transition-colors text-sm mt-1 inline-block"
                          target={info.title === "Location" ? "_blank" : undefined}
                          rel={info.title === "Location" ? "noopener noreferrer" : undefined}
                        >
                          {info.value}
                        </a>
                      ) : (
                        <p className="text-muted-foreground text-sm mt-1">{info.value}</p>
                      )}
                    </div>
                  </div>
                ))}

                <div className="glass-hover rounded-xl p-6">
                  <h3 className="font-semibold text-foreground mb-3">Connect with me</h3>
                  <p className="text-sm text-muted-foreground mb-4">Find me on these platforms</p>
                  <div className="flex gap-3">
                    <Button variant="outline" size="icon" className="glass hover:glass-hover rounded-lg h-10 w-10" asChild>
                      <a href="https://github.com/priti-1227" target="_blank" rel="noopener noreferrer">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="h-5 w-5"
                          >
                            <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path>
                            <path d="M9 18c-4.51 2-5-2-7-2"></path>
                          </svg>
                          <span className="sr-only">GitHub</span>
                        </a>
                      </Button>
                    <Button variant="outline" size="icon" className="glass hover:glass-hover rounded-lg h-10 w-10" asChild>
                      <a href="https://linkedin.com/in/priti-rathore-987683237" target="_blank" rel="noopener noreferrer">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="h-5 w-5"
                          >
                            <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                            <rect width="4" height="12" x="2" y="9"></rect>
                            <circle cx="4" cy="4" r="2"></circle>
                          </svg>
                          <span className="sr-only">LinkedIn</span>
                        </a>
                      </Button>
                    <Button variant="outline" size="icon" className="glass hover:glass-hover rounded-lg h-10 w-10" asChild>
                      <a href="mailto:priti704607@gmail.com">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="h-5 w-5"
                          >
                            <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                          </svg>
                          <span className="sr-only">Email</span>
                        </a>
                      </Button>
                    </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
