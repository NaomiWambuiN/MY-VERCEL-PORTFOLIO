"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"

const navLinks = [
  { href: "#hero", label: "Home" },
  { href: "#education", label: "Education" },
  { href: "#services", label: "Services" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
]

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-[#D4AF37]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo and Title */}
          <a href="#hero" className="flex items-center gap-3">
            {/* Logo with blue, black, gold */}
            <div className="relative w-10 h-10 md:w-12 md:h-12">
              <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-[#007BFF] via-black to-[#D4AF37] p-0.5">
                <div className="w-full h-full rounded-lg bg-black flex items-center justify-center">
                  <span className="text-lg md:text-xl font-bold bg-gradient-to-r from-[#007BFF] via-[#D4AF37] to-[#007BFF] bg-clip-text text-transparent">
                    NW
                  </span>
                </div>
              </div>
            </div>
            <span className="text-sm md:text-lg font-bold text-white tracking-wide">
              <span className="text-[#D4AF37]">NW</span> ENTERPRISE{" "}
              <span className="text-[#007BFF]">SOLUTIONS</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-gray-300 hover:text-[#D4AF37] transition-colors duration-300 text-sm font-medium"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="px-5 py-2 bg-gradient-to-r from-[#007BFF] to-[#D4AF37] text-black font-semibold rounded-full hover:shadow-lg hover:shadow-[#D4AF37]/30 transition-all duration-300"
            >
              Book Now
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white p-2"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pb-4 border-t border-[#D4AF37]/20 mt-2">
            <div className="flex flex-col gap-4 pt-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-gray-300 hover:text-[#D4AF37] transition-colors duration-300 text-sm font-medium px-2"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setIsOpen(false)}
                className="mx-2 px-5 py-2 bg-gradient-to-r from-[#007BFF] to-[#D4AF37] text-black font-semibold rounded-full text-center hover:shadow-lg hover:shadow-[#D4AF37]/30 transition-all duration-300"
              >
                Book Now
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
