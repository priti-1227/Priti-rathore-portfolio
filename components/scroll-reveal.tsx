"use client"

import type { PropsWithChildren } from "react"
import { motion, useReducedMotion } from "framer-motion"

interface ScrollRevealProps extends PropsWithChildren {
  className?: string
}

export default function ScrollReveal({ children, className }: ScrollRevealProps) {
  const reducedMotion = useReducedMotion()

  return (
    <motion.div
      className={className}
      initial={reducedMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: reducedMotion ? 0 : 0.48, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  )
}
