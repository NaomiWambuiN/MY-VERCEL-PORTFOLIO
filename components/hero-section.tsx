"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"

export function HeroSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let animationFrameId: number
    const particles: Array<{
      x: number
      y: number
      vx: number
      vy: number
      size: number
      color: string
    }> = []

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    const createParticles = () => {
      const colors = ["#007BFF", "#D4AF37"]
      for (let i = 0; i < 50; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5,
          size: Math.random() * 2 + 1,
          color: colors[Math.floor(Math.random() * colors.length)],
        })
      }
    }

    const animate = () => {
      ctx.fillStyle = "rgba(0, 0, 0, 0.05)"
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      particles.forEach((p) => {
        p.x += p.vx
        p.y += p.vy

        if (p.x < 0 || p.x > canvas.width) p.vx *= -1
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fillStyle = p.color
        ctx.globalAlpha = 0.6
        ctx.fill()
        ctx.globalAlpha = 1
      })

      animationFrameId = requestAnimationFrame(animate)
    }

    resize()
    createParticles()
    animate()

    window.addEventListener("resize", resize)

    return () => {
      window.removeEventListener("resize", resize)
      cancelAnimationFrame(animationFrameId)
    }
  }, [])

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black pt-20">
      <canvas ref={canvasRef} className="absolute inset-0 z-0" />
      
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        {/* Profile Image with Dual Border */}
        <div className="relative w-40 h-40 md:w-56 md:h-56 mx-auto mb-8 group">
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-[#007BFF] to-[#D4AF37] p-1 animate-pulse group-hover:animate-none group-hover:scale-105 transition-transform duration-500">
            <div className="w-full h-full rounded-full bg-gradient-to-r from-[#D4AF37] to-[#007BFF] p-1">
              <div className="w-full h-full rounded-full overflow-hidden">
                <Image
                  src="/images/naomi-profile.jpg"
                  alt="Naomi Wambui"
                  width={224}
                  height={224}
                  className="w-full h-full object-cover"
                  priority
                />
              </div>
            </div>
          </div>
          {/* Glow Effect */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-[#007BFF]/30 to-[#D4AF37]/30 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />
        </div>

        {/* Headline */}
        <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-6 text-white text-balance">
          <span className="bg-gradient-to-r from-[#007BFF] via-white to-[#D4AF37] bg-clip-text text-transparent">
            Naomi Wambui
          </span>
        </h1>
        <p className="text-xl md:text-2xl lg:text-3xl text-gray-300 mb-4 text-balance">
          Engineering Logic, <span className="text-[#D4AF37]">Marketing Growth</span>
        </p>
        <p className="text-gray-400 text-base md:text-lg max-w-2xl mx-auto mb-10">
          Software Engineer & Digital Marketer crafting innovative solutions that drive business success
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#services"
            className="px-8 py-3 bg-gradient-to-r from-[#007BFF] to-[#007BFF]/80 text-white font-semibold rounded-full hover:shadow-lg hover:shadow-[#007BFF]/40 transition-all duration-300 hover:scale-105"
          >
            View Services
          </a>
          <a
            href="#contact"
            className="px-8 py-3 border-2 border-[#D4AF37] text-[#D4AF37] font-semibold rounded-full hover:bg-[#D4AF37] hover:text-black transition-all duration-300 hover:scale-105"
          >
            Book Consultation
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-[#D4AF37]/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-[#D4AF37] rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  )
}
