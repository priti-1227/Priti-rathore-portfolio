import Hero from "@/components/hero"
import About from "@/components/about"
import Experience from "@/components/experience"
import Projects from "@/components/projects"
import Education from "@/components/education"
import Blog from "@/components/blog"
import Contact from "@/components/contact"
import ScrollReveal from "@/components/scroll-reveal"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Priti Rathore | Software Engineer & ISRO Graduate Apprentice",
  description:
    "Explore the portfolio of Priti Rathore, a full-stack developer and Graduate Apprentice at ISRO Space Applications Centre. Specializing in React.js, Node.js, and modern web technologies with a strong foundation in computer science.",
}

export default function Home() {
  return (
    <div className="w-full">
      <Hero />
      <ScrollReveal><About /></ScrollReveal>
      <ScrollReveal><Experience /></ScrollReveal>
      <ScrollReveal><Projects /></ScrollReveal>
      <ScrollReveal><Education /></ScrollReveal>
      <ScrollReveal><Blog /></ScrollReveal>
      <ScrollReveal><Contact /></ScrollReveal>
    </div>
  )
}
