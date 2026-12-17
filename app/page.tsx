import Hero from "@/components/hero"
import About from "@/components/about"
import Experience from "@/components/experience"
import Projects from "@/components/projects"
import Education from "@/components/education"
import Contact from "@/components/contact"
import ScrollReveal from "@/components/scroll-reveal"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Priti Rathore | Full Stack Software Engineer",
  description:
    "Explore the portfolio of Priti Rathore, a Full Stack Software Engineer and Graduate Apprentice at ISRO's Space Applications Centre, working across React, TypeScript, Node.js, Python, and Flask.",
}

export default function Home() {
  return (
    <div className="w-full">
      <Hero />
      <ScrollReveal><About /></ScrollReveal>
      <ScrollReveal><Experience /></ScrollReveal>
      <ScrollReveal><Projects /></ScrollReveal>
      <ScrollReveal><Education /></ScrollReveal>
      <ScrollReveal><Contact /></ScrollReveal>
    </div>
  )
}
