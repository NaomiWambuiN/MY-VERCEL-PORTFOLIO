import { ExternalLink, Github } from "lucide-react"

const projects = [
  {
    title: "E-Commerce Platform",
    description: "Full-stack e-commerce solution with payment integration, inventory management, and admin dashboard.",
    tags: ["Next.js", "Stripe", "PostgreSQL"],
    color: "from-[#007BFF]/20 to-[#007BFF]/5",
  },
  {
    title: "Marketing Dashboard",
    description: "Analytics dashboard for tracking marketing campaigns, social media metrics, and ROI calculations.",
    tags: ["React", "Chart.js", "Node.js"],
    color: "from-[#D4AF37]/20 to-[#D4AF37]/5",
  },
  {
    title: "Portfolio Generator",
    description: "SaaS tool that helps professionals create stunning portfolios with customizable templates.",
    tags: ["TypeScript", "Tailwind", "Vercel"],
    color: "from-[#007BFF]/20 to-[#D4AF37]/10",
  },
  {
    title: "Lead Capture System",
    description: "Automated lead capture and nurturing system with email sequences and CRM integration.",
    tags: ["Python", "FastAPI", "Redis"],
    color: "from-[#D4AF37]/20 to-[#007BFF]/10",
  },
]

export function ProjectsSection() {
  return (
    <section id="projects" className="py-20 md:py-32 bg-gray-950 relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-[#007BFF]/5 to-[#D4AF37]/5 rounded-full blur-3xl" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            Project <span className="text-[#D4AF37]">Gallery</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            A showcase of projects demonstrating technical proficiency and creative problem-solving
          </p>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {projects.map((project) => (
            <div
              key={project.title}
              className="group relative rounded-2xl overflow-hidden bg-gradient-to-br from-gray-900/90 to-gray-900/50 border border-gray-800 hover:border-[#D4AF37] transition-all duration-500"
            >
              {/* Glassmorphism Background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-50 group-hover:opacity-100 transition-opacity duration-500`} />
              <div className="absolute inset-0 backdrop-blur-sm" />
              
              <div className="relative z-10 p-6 md:p-8">
                {/* Project Header */}
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-xl font-bold text-white group-hover:text-[#D4AF37] transition-colors">
                    {project.title}
                  </h3>
                  <div className="flex gap-2">
                    <button 
                      aria-label="View on GitHub"
                      className="p-2 rounded-full bg-black/50 text-gray-400 hover:text-white hover:bg-black transition-all"
                    >
                      <Github size={18} />
                    </button>
                    <button 
                      aria-label="View live demo"
                      className="p-2 rounded-full bg-black/50 text-gray-400 hover:text-[#D4AF37] hover:bg-black transition-all"
                    >
                      <ExternalLink size={18} />
                    </button>
                  </div>
                </div>

                {/* Description */}
                <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs font-medium rounded-full bg-black/50 text-[#007BFF] border border-[#007BFF]/30"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Hover Glow */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#007BFF] to-[#D4AF37] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
