import { Github, Linkedin, Mail } from "lucide-react"

export function Footer() {
  return (
    <footer className="py-10 bg-black border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo & Copyright */}
          <div className="flex flex-col items-center md:items-start gap-2">
            <div className="flex items-center gap-3">
              <div className="relative w-8 h-8">
                <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-[#007BFF] via-black to-[#D4AF37] p-0.5">
                  <div className="w-full h-full rounded-lg bg-black flex items-center justify-center">
                    <span className="text-sm font-bold bg-gradient-to-r from-[#007BFF] via-[#D4AF37] to-[#007BFF] bg-clip-text text-transparent">
                      NW
                    </span>
                  </div>
                </div>
              </div>
              <span className="text-sm font-bold text-white">
                <span className="text-[#D4AF37]">NW</span> ENTERPRISE{" "}
                <span className="text-[#007BFF]">SOLUTIONS</span>
              </span>
            </div>
            <p className="text-gray-500 text-sm">
              © {new Date().getFullYear()} Naomi Wambui. All rights reserved.
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            <a
              href="mailto:naomiwambui728@gmail.com"
              aria-label="Send email"
              className="p-3 rounded-full bg-gray-900 text-gray-400 hover:text-[#D4AF37] hover:bg-gray-800 transition-all"
            >
              <Mail size={20} />
            </a>
            <a
              href="https://github.com/NaomiWambuiN"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit GitHub profile"
              className="p-3 rounded-full bg-gray-900 text-gray-400 hover:text-white hover:bg-gray-800 transition-all"
            >
              <Github size={20} />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit LinkedIn profile"
              className="p-3 rounded-full bg-gray-900 text-gray-400 hover:text-[#007BFF] hover:bg-gray-800 transition-all"
            >
              <Linkedin size={20} />
            </a>
          </div>

          {/* Email */}
          <div className="text-center md:text-right">
            <p className="text-gray-400 text-sm">Get in touch</p>
            <a
              href="mailto:naomiwambui728@gmail.com"
              className="text-[#D4AF37] hover:text-[#007BFF] transition-colors font-medium"
            >
              naomiwambui728@gmail.com
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
