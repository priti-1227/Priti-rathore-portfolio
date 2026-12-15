"use client"

import { motion } from "framer-motion"
import { useEffect, useRef, useState } from "react"

const PORTRAIT_SRC = "/priti-cutout.webp"
const SAMPLE_WIDTH = 96
const SAMPLE_HEIGHT = 128
const ASSEMBLY_DURATION = 1800

interface PortraitSample {
  x: number
  y: number
  brightness: number
  edge: number
}

interface Particle extends PortraitSample {
  startX: number
  startY: number
  targetX: number
  targetY: number
  x: number
  y: number
  radius: number
  color: string
  interactive: boolean
}

function samplePortrait(image: HTMLImageElement): PortraitSample[] {
  const sampler = document.createElement("canvas")
  sampler.width = SAMPLE_WIDTH
  sampler.height = SAMPLE_HEIGHT

  const context = sampler.getContext("2d", { willReadFrequently: true })
  if (!context) return []

  context.drawImage(image, 0, 0, SAMPLE_WIDTH, SAMPLE_HEIGHT)
  const { data } = context.getImageData(0, 0, SAMPLE_WIDTH, SAMPLE_HEIGHT)
  const samples: PortraitSample[] = []

  for (let y = 1; y < SAMPLE_HEIGHT - 1; y += 1) {
    for (let x = 1; x < SAMPLE_WIDTH - 1; x += 1) {
      const index = (y * SAMPLE_WIDTH + x) * 4
      const alpha = data[index + 3]
      if (alpha < 72) continue

      const brightness = (data[index] + data[index + 1] + data[index + 2]) / 3
      const left = (y * SAMPLE_WIDTH + x - 1) * 4
      const right = (y * SAMPLE_WIDTH + x + 1) * 4
      const above = ((y - 1) * SAMPLE_WIDTH + x) * 4
      const below = ((y + 1) * SAMPLE_WIDTH + x) * 4
      const alphaEdge =
        Math.abs(data[left + 3] - data[right + 3]) +
        Math.abs(data[above + 3] - data[below + 3])
      const brightnessEdge =
        Math.abs(data[left] - data[right]) +
        Math.abs(data[above] - data[below])
      const edge = Math.min(1, alphaEdge / 510 + brightnessEdge / 900)

      samples.push({ x, y, brightness, edge })
    }
  }

  return samples
}

function shuffled<T>(items: T[]): T[] {
  const result = [...items]
  for (let index = result.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1))
    ;[result[index], result[swapIndex]] = [result[swapIndex], result[index]]
  }
  return result
}

export default function ParticlePortrait() {
  const stageRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const pointerRef = useRef({ x: -1000, y: -1000, lastMove: 0 })
  const requestFrameRef = useRef<(() => void) | null>(null)
  const [formed, setFormed] = useState(false)

  useEffect(() => {
    const stage = stageRef.current
    const canvas = canvasRef.current
    const context = canvas?.getContext("2d")
    if (!stage || !canvas || !context) return

    const image = new Image()
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)")
    let reducedMotion = motionPreference.matches
    let particles: Particle[] = []
    let animationStart = 0
    let animationFrame = 0
    let hasFormed = false
    let width = 0
    let height = 0

    const createParticles = (samples: PortraitSample[]) => {
      const bounds = stage.getBoundingClientRect()
      width = bounds.width
      height = bounds.height
      if (!width || !height) return

      const mobile = width < 520
      const pixelRatio = Math.min(window.devicePixelRatio || 1, mobile ? 1.25 : 1.6)
      canvas.width = Math.round(width * pixelRatio)
      canvas.height = Math.round(height * pixelRatio)
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)

      const count = mobile ? 82 : 164
      const edgeSamples = shuffled(samples.filter((sample) => sample.edge > 0.16))
      const selected = edgeSamples.slice(0, Math.floor(count * 0.38))
      const selectedKeys = new Set(selected.map((sample) => `${sample.x}:${sample.y}`))
      const remaining = shuffled(
        samples.filter((sample) => !selectedKeys.has(`${sample.x}:${sample.y}`)),
      )
      const chosen = [...selected, ...remaining.slice(0, count - selected.length)]
      const scale = Math.min((width * 0.92) / SAMPLE_WIDTH, (height * 0.92) / SAMPLE_HEIGHT)
      const imageWidth = SAMPLE_WIDTH * scale
      const imageHeight = SAMPLE_HEIGHT * scale
      const offsetX = (width - imageWidth) / 2
      const offsetY = (height - imageHeight) / 2

      particles = chosen.map((sample) => {
        const targetX = offsetX + sample.x * scale
        const targetY = offsetY + sample.y * scale
        const normalizedX = sample.x / SAMPLE_WIDTH
        const normalizedY = sample.y / SAMPLE_HEIGHT
        const spreadX = width * 0.72
        const spreadY = height * 0.58

        return {
          ...sample,
          startX: Math.max(-12, Math.min(width + 12, targetX + (Math.random() - 0.5) * spreadX)),
          startY: Math.max(-12, Math.min(height + 12, targetY + (Math.random() - 0.5) * spreadY)),
          targetX,
          targetY,
          x: targetX,
          y: targetY,
          radius: 0.75 + sample.edge * 0.8,
          color: sample.brightness > 150 ? "139, 92, 246" : "6, 182, 212",
          interactive: normalizedX < 0.19 || normalizedX > 0.81 || normalizedY > 0.72,
        }
      })

      animationStart = performance.now()
      hasFormed = false
      setFormed(false)
      if (reducedMotion) {
        for (const particle of particles) {
          particle.x = particle.targetX
          particle.y = particle.targetY
        }
        setFormed(true)
        draw(ASSEMBLY_DURATION)
      } else {
        requestFrame()
      }
    }

    const draw = (elapsed: number) => {
      context.clearRect(0, 0, width, height)
      const progress = Math.max(0, Math.min(1, elapsed / ASSEMBLY_DURATION))
      const easedProgress = 1 - (1 - progress) ** 3
      const pointer = pointerRef.current
      const pointerIsRecent = performance.now() - pointer.lastMove < 420

      for (const particle of particles) {
        const baseX = particle.startX + (particle.targetX - particle.startX) * easedProgress
        const baseY = particle.startY + (particle.targetY - particle.startY) * easedProgress
        let destinationX = baseX
        let destinationY = baseY

        if (progress === 1 && pointerIsRecent && particle.interactive) {
          const distanceX = baseX - pointer.x
          const distanceY = baseY - pointer.y
          const distance = Math.hypot(distanceX, distanceY)
          const radius = 108

          if (distance > 0 && distance < radius) {
            const force = (1 - distance / radius) * 18
            destinationX += (distanceX / distance) * force
            destinationY += (distanceY / distance) * force
          }
        }

        particle.x += (destinationX - particle.x) * (progress === 1 ? 0.16 : 1)
        particle.y += (destinationY - particle.y) * (progress === 1 ? 0.16 : 1)
      }

      const connections = new Uint8Array(particles.length)
      const maxConnections = 3
      const connectionDistance = width < 520 ? 36 : 46
      context.lineWidth = 0.7

      for (let first = 0; first < particles.length; first += 1) {
        if (connections[first] >= maxConnections) continue
        for (let second = first + 1; second < particles.length; second += 1) {
          if (connections[second] >= maxConnections) continue
          const a = particles[first]
          const b = particles[second]
          const distance = Math.hypot(a.x - b.x, a.y - b.y)
          if (distance > connectionDistance) continue

          const opacity = (1 - distance / connectionDistance) * (0.18 + (1 - progress) * 0.32)
          context.strokeStyle = `rgba(6, 182, 212, ${opacity})`
          context.beginPath()
          context.moveTo(a.x, a.y)
          context.lineTo(b.x, b.y)
          context.stroke()
          connections[first] += 1
          connections[second] += 1
        }
      }

      context.shadowBlur = 7
      for (const particle of particles) {
        context.fillStyle = `rgba(${particle.color}, ${0.72 + particle.edge * 0.28})`
        context.shadowColor = `rgba(${particle.color}, 0.72)`
        context.beginPath()
        context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2)
        context.fill()
      }
      context.shadowBlur = 0
    }

    const renderFrame = (time: number) => {
      animationFrame = 0
      const elapsed = time - animationStart
      draw(elapsed)

      if (elapsed >= ASSEMBLY_DURATION && !hasFormed) {
        hasFormed = true
        setFormed(true)
      }

      if (!reducedMotion && (elapsed < ASSEMBLY_DURATION || time - pointerRef.current.lastMove < 420)) {
        requestFrame()
      }
    }

    const requestFrame = () => {
      if (!animationFrame && !reducedMotion) {
        animationFrame = window.requestAnimationFrame(renderFrame)
      }
    }

    requestFrameRef.current = requestFrame

    const initializeFromImage = () => {
      if (!image.complete || !image.naturalWidth) return
      const samples = samplePortrait(image)
      if (samples.length) createParticles(samples)
    }

    const resizeObserver = new ResizeObserver(initializeFromImage)
    resizeObserver.observe(stage)
    image.onload = initializeFromImage
    image.src = PORTRAIT_SRC

    const handleMotionPreference = (event: MediaQueryListEvent) => {
      reducedMotion = event.matches
      if (reducedMotion) {
        window.cancelAnimationFrame(animationFrame)
        animationFrame = 0
        for (const particle of particles) {
          particle.x = particle.targetX
          particle.y = particle.targetY
        }
        setFormed(true)
        draw(ASSEMBLY_DURATION)
      } else if (particles.length) {
        animationStart = performance.now()
        hasFormed = false
        setFormed(false)
        requestFrame()
      }
    }
    motionPreference.addEventListener("change", handleMotionPreference)

    return () => {
      window.cancelAnimationFrame(animationFrame)
      resizeObserver.disconnect()
      motionPreference.removeEventListener("change", handleMotionPreference)
      image.onload = null
      requestFrameRef.current = null
    }
  }, [])

  return (
    <div
      ref={stageRef}
      role="img"
      aria-label="Portrait of Priti Rathore revealed as an interactive neural particle constellation"
      className="precision-grid relative mx-auto aspect-[4/5] w-full max-w-[420px] overflow-hidden rounded-[2rem] border border-cyan/20 bg-background/20 shadow-[0_0_70px_-35px_hsl(var(--cyan)/0.55)] backdrop-blur-sm"
      onPointerMove={(event) => {
        const bounds = event.currentTarget.getBoundingClientRect()
        pointerRef.current.x = event.clientX - bounds.left
        pointerRef.current.y = event.clientY - bounds.top
        pointerRef.current.lastMove = performance.now()
        requestFrameRef.current?.()
      }}
      onPointerLeave={() => {
        pointerRef.current.x = -1000
        pointerRef.current.y = -1000
        pointerRef.current.lastMove = performance.now()
        requestFrameRef.current?.()
      }}
    >
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />
      <motion.img
        src={PORTRAIT_SRC}
        alt=""
        aria-hidden="true"
        initial={false}
        animate={{ opacity: formed ? 1 : 0 }}
        transition={{ duration: 0.65, ease: "easeOut" }}
        className="absolute inset-0 z-10 h-full w-full object-contain p-[4%] drop-shadow-[0_0_16px_rgba(6,182,212,0.24)] motion-reduce:!opacity-100"
        decoding="async"
        fetchPriority="high"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 z-20 rounded-[1.65rem] border border-white/[0.12] shadow-[inset_0_0_40px_-25px_hsl(var(--violet)/0.65)]"
      />
    </div>
  )
}
