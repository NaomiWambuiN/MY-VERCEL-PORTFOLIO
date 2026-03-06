import { Code2, TrendingUp, Target } from "lucide-react"

const services = [
  {
    icon: Code2,
    title: "Fullstack Development",
    description:
      "End-to-end web application development using modern frameworks like Next.js, React, and Node.js. From database design to deployment.",
    features: [
      "Custom Web Applications",
      "API Development",
      "Database Design",
      "Cloud Deployment",
    ],
  },
  {
    icon: TrendingUp,
    title: "Digital Marketing Strategy",
    description:
      "Data-driven marketing strategies that increase brand visibility, engage your target audience, and drive measurable growth.",
    features: [
      "Social Media Marketing",
      "Content Strategy",
      "SEO Optimization",
      "Email Campaigns",
    ],
  },
  {
    icon: Target,
    title: "Technical CRO",
    description:
      "Conversion Rate Optimization combining technical expertise with marketing insights to maximize your website's conversion potential.",
    features: [
      "A/B Testing",
      "Landing Page Optimization",
      "Analytics Setup",
      "Performance Audits",
    ],
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="py-20 md:py-32 bg-gradient-to-b from-black to-gray-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            Specialized <span className="text-[#007BFF]">Services</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Combining technical excellence with marketing expertise to deliver comprehensive digital solutions
          </p>
        </div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service) => (
            <div
              key={service.title}
              className="group relative p-6 md:p-8 rounded-2xl bg-gradient-to-br from-gray-900/90 to-gray-900/50 border border-gray-800 hover:border-[#D4AF37]/50 transition-all duration-500 backdrop-blur-sm"
            >
              {/* Glow Effect */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#007BFF]/10 to-[#D4AF37]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10">
                {/* Icon */}
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#007BFF]/20 to-[#D4AF37]/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <service.icon className="w-7 h-7 text-[#D4AF37]" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
                <p className="text-gray-400 text-sm mb-6 leading-relaxed">{service.description}</p>

                {/* Features */}
                <ul className="space-y-2 mb-8">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-gray-400 text-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#007BFF]" />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Book Now Button */}
                <a
                  href="#contact"
                  className="block w-full text-center py-3 rounded-full bg-gradient-to-r from-[#007BFF] to-[#D4AF37] text-black font-semibold hover:shadow-lg hover:shadow-[#D4AF37]/30 transition-all duration-300 hover:scale-105"
                >
                  Book Now
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
