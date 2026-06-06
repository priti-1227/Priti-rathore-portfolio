"use client"

import { Button } from "@/components/ui/button"
import { ArrowDown, Download, Github, Linkedin, Mail } from "lucide-react"
import Link from "next/link"

export default function Hero() {
  return (
    <section id="home" className="py-20 md:py-40 flex flex-col items-center justify-center min-h-screen relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-20 right-10 w-64 h-64 rounded-full glass opacity-20 -z-10" />
      <div className="absolute bottom-20 left-10 w-80 h-80 rounded-full glass opacity-15 -z-10" />
      
      <div className="container px-4 md:px-6 mx-auto">
        <div className="flex flex-col items-center space-y-6 text-center animate-slide-in-down">
          <div className="space-y-4">
            <div className="inline-block px-4 py-2 glass rounded-full mb-4">
              <p className="text-sm font-medium text-primary">Welcome to my portfolio</p>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter">
              Hi, I&apos;m <span className="gradient-text">Priti Rathore</span>
            </h1>
            
            <p className="mx-auto max-w-[700px] text-2xl md:text-3xl font-semibold text-foreground">
              Graduate Apprentice at ISRO
            </p>
            
            <p className="mx-auto max-w-[700px] text-lg text-muted-foreground leading-relaxed">
              Full-stack developer passionate about building scalable web applications. Specializing in React, Node.js, and cloud technologies with a strong foundation in computer science.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mt-8 w-full sm:w-auto justify-center">
            <Button asChild size="lg" className="rounded-full bg-gradient-to-r from-primary to-accent hover:shadow-lg hover:shadow-primary/50 transition-all duration-300">
              <Link href="#contact">Get In Touch</Link>
            </Button>
            
            <Button asChild variant="outline" size="lg" className="rounded-full glass hover:glass-hover">
              <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
                <Download className="mr-2 h-4 w-4" /> Download Resume
              </a>
            </Button>
          </div>

          <div className="flex gap-3 mt-8">
            <Button variant="ghost" size="icon" className="glass hover:glass-hover rounded-full h-12 w-12" asChild>
              <Link href="https://github.com/priti-1227" target="_blank" rel="noopener noreferrer">
                <Github className="h-5 w-5" />
                <span className="sr-only">GitHub</span>
              </Link>
            </Button>
            
            <Button variant="ghost" size="icon" className="glass hover:glass-hover rounded-full h-12 w-12" asChild>
              <Link href="https://linkedin.com/in/priti-rathore-987683237" target="_blank" rel="noopener noreferrer">
                <Linkedin className="h-5 w-5" />
                <span className="sr-only">LinkedIn</span>
              </Link>
            </Button>
            
            <Button variant="ghost" size="icon" className="glass hover:glass-hover rounded-full h-12 w-12" asChild>
              <Link href="mailto:priti704607@gmail.com">
                <Mail className="h-5 w-5" />
                <span className="sr-only">Email</span>
              </Link>
            </Button>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 hidden md:flex flex-col items-center gap-2 animate-bounce">
          <p className="text-xs text-muted-foreground font-medium">Scroll to explore</p>
          <ArrowDown className="h-5 w-5 text-primary" />
        </div>
      </div>
    </section>
  )
}
