import { GraduationCap, Award, BookOpen } from "lucide-react"

const coursework = [
  "Data Structures & Algorithms",
  "Full-stack Frameworks",
  "Linear Algebra",
  "Database Systems",
  "Software Engineering",
  "Machine Learning Basics",
]

const certifications = [
  "Digital Marketing Fundamentals",
  "Google Analytics Certified",
  "Meta Blueprint Certified",
  "HubSpot Inbound Marketing",
]

export function EducationSection() {
  return (
    <section id="education" className="py-20 md:py-32 bg-black relative">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-[#007BFF]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-[#D4AF37]/5 rounded-full blur-3xl" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            Education & <span className="text-[#D4AF37]">Certifications</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            A strong foundation in computer science paired with industry-recognized certifications
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Main Education Card */}
          <div className="lg:col-span-2 p-6 md:p-8 rounded-2xl bg-gradient-to-br from-gray-900/80 to-gray-900/40 border border-[#D4AF37]/20 backdrop-blur-sm hover:border-[#D4AF37]/50 transition-all duration-500 group">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-xl bg-[#007BFF]/10 text-[#007BFF] group-hover:bg-[#007BFF]/20 transition-colors">
                <GraduationCap size={32} />
              </div>
              <div>
                <h3 className="text-xl md:text-2xl font-bold text-white mb-2">
                  Bachelor of Science in Computer Science
                </h3>
                <p className="text-[#D4AF37] font-medium mb-4">Currently Pursuing</p>
                <p className="text-gray-400">
                  Building a comprehensive foundation in software development, algorithms, and system design 
                  while exploring the intersection of technology and business growth strategies.
                </p>
              </div>
            </div>
          </div>

          {/* Certifications Card */}
          <div className="p-6 rounded-2xl bg-gradient-to-br from-gray-900/80 to-gray-900/40 border border-[#D4AF37]/20 backdrop-blur-sm hover:border-[#D4AF37]/50 transition-all duration-500 group">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-lg bg-[#D4AF37]/10 text-[#D4AF37] group-hover:bg-[#D4AF37]/20 transition-colors">
                <Award size={24} />
              </div>
              <h3 className="text-lg font-bold text-white">Certifications</h3>
            </div>
            <ul className="space-y-2">
              {certifications.map((cert) => (
                <li key={cert} className="flex items-center gap-2 text-gray-400 text-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
                  {cert}
                </li>
              ))}
            </ul>
          </div>

          {/* Coursework Grid */}
          <div className="lg:col-span-3 p-6 md:p-8 rounded-2xl bg-gradient-to-br from-gray-900/80 to-gray-900/40 border border-[#D4AF37]/20 backdrop-blur-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-lg bg-[#007BFF]/10 text-[#007BFF]">
                <BookOpen size={24} />
              </div>
              <h3 className="text-lg font-bold text-white">Relevant Coursework</h3>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
              {coursework.map((course) => (
                <div
                  key={course}
                  className="p-3 rounded-xl bg-black/50 border border-[#D4AF37]/30 text-center hover:border-[#D4AF37] hover:bg-[#D4AF37]/5 transition-all duration-300"
                >
                  <span className="text-gray-300 text-sm">{course}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
