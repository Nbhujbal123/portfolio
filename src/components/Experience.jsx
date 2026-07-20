import { motion } from 'framer-motion'
import { FaBriefcase, FaCheckCircle } from 'react-icons/fa'
import { HiCalendar, HiLocationMarker } from 'react-icons/hi'

const experiences = [
  {
    company: 'VENTAS SOFTECH PVT LTD',
    role: 'Full Stack Developer',
    duration: 'December 2023 – Present',
    location: 'Pune, Maharashtra',
    type: 'Full-time',
    description:
      'Working as a Full Stack Developer on enterprise banking and healthcare applications, building scalable microservices and modern frontend solutions.',
    projects: [
      {
        name: 'Barclays Bank',
        role: 'Java Full Stack Developer',
        responsibilities: [
          'Developed Spring Boot Microservices for enterprise banking applications (OBVAM, OBPM, OBDX)',
          'Designed and implemented REST APIs for banking operations',
          'Built React frontend modules for banking workflows',
          'Migrated legacy systems into Microservices architecture',
          'Integrated Oracle Database for data persistence',
          'Docker deployment and containerization',
          'Jenkins CI/CD pipeline implementation',
          'AWS deployment and cloud infrastructure management',
          'JUnit & Mockito testing for code quality',
          'Agile development and sprint planning',
        ],
        techUsed: ['Java', 'Spring Boot', 'Microservices', 'React', 'OracleDB', 'AWS', 'Docker', 'Jenkins'],
      },
      {
        name: 'Medicaid Management Information System (MMIS)',
        role: 'Java Full Stack Developer',
        responsibilities: [
          'Built backend modules using Spring Boot',
          'Developed REST APIs for healthcare operations',
          'PostgreSQL optimization and query tuning',
          'React frontend development',
          'Swagger API documentation',
          'Git version control and collaboration',
          'Production support and maintenance',
        ],
        techUsed: ['Java', 'Spring Boot', 'React', 'PostgreSQL', 'Swagger', 'Git'],
      },
    ],
  },
]

export default function Experience() {
  return (
    <section id="experience" className="py-24 bg-[#0F172A]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-[#2563EB] font-semibold text-sm uppercase tracking-widest mb-2">
            Where I've worked
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Experience
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-[#2563EB] to-[#06B6D4] rounded-full mx-auto" />
        </motion.div>

        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-[#2563EB] to-[#06B6D4] hidden sm:block" />

          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              className="relative sm:pl-16 mb-10 last:mb-0"
            >
              {/* Timeline dot */}
              <div className="absolute left-4 top-5 w-5 h-5 rounded-full bg-gradient-to-br from-[#2563EB] to-[#06B6D4] border-4 border-[#0F172A] shadow-md hidden sm:block" />

              {/* Company Card */}
              <div className="bg-[#1E293B] border border-[#334155] rounded-3xl p-7 shadow-sm hover:shadow-lg hover:shadow-[#2563EB]/8 transition-all duration-300 mb-6">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                  <div className="flex items-start gap-3">
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#2563EB]/20 to-[#06B6D4]/20 flex items-center justify-center text-[#2563EB] flex-shrink-0">
                      <FaBriefcase size={18} />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white">{exp.role}</h3>
                      <p className="text-[#2563EB] font-semibold text-sm">{exp.company}</p>
                    </div>
                  </div>
                  <div className="flex flex-col items-start sm:items-end gap-1.5 text-xs text-[#94A3B8]">
                    <span className="flex items-center gap-1.5">
                      <HiCalendar size={13} />
                      {exp.duration}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <HiLocationMarker size={13} />
                      {exp.location}
                    </span>
                    <span className="px-2.5 py-0.5 bg-[#2563EB]/20 text-[#2563EB] rounded-full font-medium">
                      {exp.type}
                    </span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-[#94A3B8] text-sm leading-relaxed mb-5">{exp.description}</p>

                {/* Projects */}
                {exp.projects.map((project, pi) => (
                  <div key={pi} className="mb-6 last:mb-0">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-2 h-2 rounded-full bg-[#06B6D4]" />
                      <h4 className="text-white font-semibold text-sm">{project.name}</h4>
                      <span className="text-[#94A3B8] text-xs">— {project.role}</span>
                    </div>
                    <ul className="space-y-2 mb-4 ml-4">
                      {project.responsibilities.map((r, ri) => (
                        <li key={ri} className="flex items-start gap-2.5 text-sm text-[#CBD5E1]">
                          <FaCheckCircle size={13} className="text-[#2563EB] mt-0.5 flex-shrink-0" />
                          {r}
                        </li>
                      ))}
                    </ul>
                    {/* Tech tags */}
                    <div className="flex flex-wrap gap-2 ml-4">
                      {project.techUsed.map((t) => (
                        <span
                          key={t}
                          className="px-3 py-1 bg-[#0F172A] text-[#94A3B8] text-xs font-medium rounded-full border border-[#334155]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
