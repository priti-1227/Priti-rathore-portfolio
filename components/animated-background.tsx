"use client"

import { useEffect, useRef } from "react"

export default function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const context = canvas.getContext("2d")
    if (!context) return

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const pointer = { x: -1000, y: -1000 }
    let frame = 0

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(window.innerWidth * dpr)
      canvas.height = Math.floor(window.innerHeight * dpr)
      canvas.style.width = `${window.innerWidth}px`
      canvas.style.height = `${window.innerHeight}px`
      context.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const draw = () => {
      context.clearRect(0, 0, window.innerWidth, window.innerHeight)
      context.fillStyle = "rgba(148, 163, 184, 0.11)"

      const spacing = window.innerWidth < 768 ? 32 : 26
      const offsetX = reducedMotion ? 0 : (pointer.x - window.innerWidth / 2) * 0.008
      const offsetY = reducedMotion ? 0 : (pointer.y - window.innerHeight / 2) * 0.008

      for (let x = 0; x < window.innerWidth; x += spacing) {
        for (let y = 0; y < window.innerHeight; y += spacing) {
          const distance = Math.hypot(x - pointer.x, y - pointer.y)
          if (distance < 180) {
            context.fillStyle = "rgba(6, 182, 212, 0.24)"
          } else {
            context.fillStyle = "rgba(148, 163, 184, 0.11)"
          }
          context.beginPath()
          context.arc(x + offsetX, y + offsetY, distance < 180 ? 1.1 : 0.65, 0, Math.PI * 2)
          context.fill()
        }
      }

      if (!reducedMotion) frame = window.requestAnimationFrame(draw)
    }

    const handlePointerMove = (event: PointerEvent) => {
      pointer.x = event.clientX
      pointer.y = event.clientY
    }

    const handlePointerLeave = () => {
      pointer.x = -1000
      pointer.y = -1000
    }

    resize()
    draw()
    window.addEventListener("resize", resize)
    window.addEventListener("pointermove", handlePointerMove, { passive: true })
    document.documentElement.addEventListener("pointerleave", handlePointerLeave)

    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener("resize", resize)
      window.removeEventListener("pointermove", handlePointerMove)
      document.documentElement.removeEventListener("pointerleave", handlePointerLeave)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-0 opacity-70 dark:opacity-100"
      aria-hidden="true"
    />
  )
}
