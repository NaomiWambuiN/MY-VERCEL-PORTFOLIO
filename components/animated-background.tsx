"use client"

import { useEffect, useRef } from "react"

export function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let animationFrameId: number
    let particles: Particle[] = []
    let mouseX = 0
    let mouseY = 0

    const colors = {
      blue: "#007BFF",
      gold: "#D4AF37",
      darkBlue: "#0056b3",
    }

    class Particle {
      x: number
      y: number
      size: number
      speedX: number
      speedY: number
      color: string
      opacity: number
      pulseSpeed: number
      pulsePhase: number

      constructor(canvasWidth: number, canvasHeight: number) {
        this.x = Math.random() * canvasWidth
        this.y = Math.random() * canvasHeight
        this.size = Math.random() * 3 + 1
        this.speedX = (Math.random() - 0.5) * 0.5
        this.speedY = (Math.random() - 0.5) * 0.5
        this.color = Math.random() > 0.5 ? colors.blue : colors.gold
        this.opacity = Math.random() * 0.5 + 0.1
        this.pulseSpeed = Math.random() * 0.02 + 0.01
        this.pulsePhase = Math.random() * Math.PI * 2
      }

      update(canvasWidth: number, canvasHeight: number, mouseX: number, mouseY: number) {
        this.x += this.speedX
        this.y += this.speedY

        // Mouse interaction - particles gently move away from cursor
        const dx = mouseX - this.x
        const dy = mouseY - this.y
        const distance = Math.sqrt(dx * dx + dy * dy)
        if (distance < 150) {
          const force = (150 - distance) / 150
          this.x -= (dx / distance) * force * 0.5
          this.y -= (dy / distance) * force * 0.5
        }

        // Pulse opacity
        this.pulsePhase += this.pulseSpeed
        this.opacity = 0.1 + Math.sin(this.pulsePhase) * 0.15 + 0.15

        // Wrap around edges
        if (this.x < 0) this.x = canvasWidth
        if (this.x > canvasWidth) this.x = 0
        if (this.y < 0) this.y = canvasHeight
        if (this.y > canvasHeight) this.y = 0
      }

      draw(ctx: CanvasRenderingContext2D) {
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
        ctx.fillStyle = this.color + Math.floor(this.opacity * 255).toString(16).padStart(2, "0")
        ctx.fill()
      }
    }

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = document.body.scrollHeight
      initParticles()
    }

    const initParticles = () => {
      particles = []
      const particleCount = Math.floor((canvas.width * canvas.height) / 15000)
      for (let i = 0; i < Math.min(particleCount, 150); i++) {
        particles.push(new Particle(canvas.width, canvas.height))
      }
    }

    const drawConnections = () => {
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const distance = Math.sqrt(dx * dx + dy * dy)

          if (distance < 120) {
            const opacity = (1 - distance / 120) * 0.15
            ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            
            // Gradient line between two particles
            const gradient = ctx.createLinearGradient(
              particles[i].x,
              particles[i].y,
              particles[j].x,
              particles[j].y
            )
            gradient.addColorStop(0, particles[i].color + Math.floor(opacity * 255).toString(16).padStart(2, "0"))
            gradient.addColorStop(1, particles[j].color + Math.floor(opacity * 255).toString(16).padStart(2, "0"))
            
            ctx.strokeStyle = gradient
            ctx.lineWidth = 0.5
            ctx.stroke()
          }
        }
      }
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Draw floating orbs/blurs in background
      drawFloatingOrbs(ctx, canvas.width, canvas.height)

      // Update and draw particles
      particles.forEach((particle) => {
        particle.update(canvas.width, canvas.height, mouseX, mouseY)
        particle.draw(ctx)
      })

      drawConnections()

      animationFrameId = requestAnimationFrame(animate)
    }

    let orbPhase = 0
    const drawFloatingOrbs = (ctx: CanvasRenderingContext2D, width: number, height: number) => {
      orbPhase += 0.002

      const orbs = [
        { x: width * 0.2, y: height * 0.15, radius: 200, color: colors.blue },
        { x: width * 0.8, y: height * 0.3, radius: 250, color: colors.gold },
        { x: width * 0.5, y: height * 0.6, radius: 180, color: colors.darkBlue },
        { x: width * 0.15, y: height * 0.75, radius: 220, color: colors.gold },
        { x: width * 0.85, y: height * 0.85, radius: 200, color: colors.blue },
      ]

      orbs.forEach((orb, index) => {
        const offsetX = Math.sin(orbPhase + index * 1.5) * 30
        const offsetY = Math.cos(orbPhase + index * 1.5) * 30
        const pulsingRadius = orb.radius + Math.sin(orbPhase * 2 + index) * 20

        const gradient = ctx.createRadialGradient(
          orb.x + offsetX,
          orb.y + offsetY,
          0,
          orb.x + offsetX,
          orb.y + offsetY,
          pulsingRadius
        )
        gradient.addColorStop(0, orb.color + "15")
        gradient.addColorStop(0.5, orb.color + "08")
        gradient.addColorStop(1, orb.color + "00")

        ctx.beginPath()
        ctx.arc(orb.x + offsetX, orb.y + offsetY, pulsingRadius, 0, Math.PI * 2)
        ctx.fillStyle = gradient
        ctx.fill()
      })
    }

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY + window.scrollY
    }

    const handleResize = () => {
      resize()
    }

    // Observe body height changes for dynamic content
    const resizeObserver = new ResizeObserver(() => {
      canvas.height = document.body.scrollHeight
    })
    resizeObserver.observe(document.body)

    window.addEventListener("resize", handleResize)
    window.addEventListener("mousemove", handleMouseMove)

    resize()
    animate()

    return () => {
      window.removeEventListener("resize", handleResize)
      window.removeEventListener("mousemove", handleMouseMove)
      resizeObserver.disconnect()
      cancelAnimationFrame(animationFrameId)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 0 }}
      aria-hidden="true"
    />
  )
}
