import { motion } from 'framer-motion'
import { FaBriefcase, FaCheckCircle } from 'react-icons/fa'
import { HiCalendar, HiLocationMarker } from 'react-icons/hi'

const experiences = [
  {
    company: 'Kavya Infoweb Pvt. Ltd.',
    role: 'Web Developer / MERN Stack Developer',
    // REPLACE: Update with your actual start and end dates (e.g., "Jan 2024 – Present")
    duration: '2024 – Present',
    location: 'Nagpur, Maharashtra',
    type: 'Full-time',
    description:
      'Working as a MERN Stack Developer building production-grade enterprise dashboards, REST APIs, and role-based full-stack systems for the HRMS portal.',
    responsibilities: [
      'Developed and maintained the HRMS portal frontend UI using React.js and Tailwind CSS',
      'Created fully responsive dashboards for Admin, HR, Project Manager, Team Lead, and Employee roles',
      'Designed and implemented role-based frontend pages with protected routing',
      'Collaborated closely with the backend team to integrate Django REST APIs',
      'Maintained consistent UI/UX design system across multiple modules',
      'Participated in team code reviews and sprint planning sessions',
    ],
    techUsed: ['React', 'Tailwind CSS', 'JavaScript', 'REST API', 'Figma', 'GitHub'],
  },
]

export default function Experience() {
  return (
    <section id="experience" className="py-24 bg-[#F9FAFB]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-[#4F46E5] font-semibold text-sm uppercase tracking-widest mb-2">
            Where I&apos;ve worked
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#111827] mb-4">
            Experience
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-[#4F46E5] to-[#06B6D4] rounded-full mx-auto" />
        </motion.div>

        {/* Timeline */}
        <div className="relative max-w-3xl mx-auto">
          {/* Vertical line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-[#4F46E5] to-[#06B6D4] hidden sm:block" />

          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              className="relative sm:pl-16 mb-8 last:mb-0"
            >
              {/* Timeline dot */}
              <div className="absolute left-4 top-5 w-5 h-5 rounded-full bg-gradient-to-br from-[#4F46E5] to-[#06B6D4] border-4 border-white shadow-md hidden sm:block" />

              {/* Card */}
              <div className="bg-white border border-gray-100 rounded-3xl p-7 shadow-sm hover:shadow-lg hover:shadow-[#4F46E5]/8 transition-all duration-300">

                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                  <div className="flex items-start gap-3">
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#4F46E5]/10 to-[#06B6D4]/10 flex items-center justify-center text-[#4F46E5] flex-shrink-0">
                      <FaBriefcase size={18} />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-[#111827]">{exp.role}</h3>
                      <p className="text-[#4F46E5] font-semibold text-sm">{exp.company}</p>
                    </div>
                  </div>
                  <div className="flex flex-col items-start sm:items-end gap-1.5 text-xs text-[#9CA3AF]">
                    <span className="flex items-center gap-1.5">
                      <HiCalendar size={13} />
                      {exp.duration}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <HiLocationMarker size={13} />
                      {exp.location}
                    </span>
                    <span className="px-2.5 py-0.5 bg-[#EEF2FF] text-[#4F46E5] rounded-full font-medium">
                      {exp.type}
                    </span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-[#6B7280] text-sm leading-relaxed mb-5">{exp.description}</p>

                {/* Responsibilities */}
                <ul className="space-y-2 mb-5">
                  {exp.responsibilities.map((r, ri) => (
                    <li key={ri} className="flex items-start gap-2.5 text-sm text-[#374151]">
                      <FaCheckCircle size={13} className="text-[#4F46E5] mt-0.5 flex-shrink-0" />
                      {r}
                    </li>
                  ))}
                </ul>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-2">
                  {exp.techUsed.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 bg-[#F3F4F6] text-[#374151] text-xs font-medium rounded-full"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
