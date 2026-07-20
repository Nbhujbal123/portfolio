import { motion } from 'framer-motion'
import { FaDownload, FaFileAlt, FaEye } from 'react-icons/fa'

export default function Resume() {
  return (
    <section id="resume" className="py-24 bg-[#0F172A]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-[#2563EB] font-semibold text-sm uppercase tracking-widest mb-2">
            My Credentials
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Resume
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-[#2563EB] to-[#06B6D4] rounded-full mx-auto" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="max-w-2xl mx-auto"
        >
          {/* Resume card */}
          <div className="bg-gradient-to-br from-[#1E293B] to-[#0F172A] border border-[#334155] rounded-3xl p-10 text-center shadow-sm">

            {/* Icon */}
            <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-[#2563EB] to-[#06B6D4] flex items-center justify-center text-white mx-auto mb-6 shadow-lg shadow-[#2563EB]/25">
              <FaFileAlt size={34} />
            </div>

            <h3 className="text-2xl font-bold text-white mb-2">Nikhil Bhujbal</h3>
            <p className="text-[#94A3B8] mb-2">Java Full Stack Developer · 2.7+ Years Experience</p>
            <p className="text-[#94A3B8] text-sm mb-8">
              Java · Spring Boot · Microservices · React.js · AWS · Docker
            </p>

            {/* Highlights */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              {[
                { label: 'Experience', value: '2.7+ Yrs' },
                { label: 'Projects', value: 'Enterprise' },
                { label: 'Skills', value: '25+' },
              ].map((stat) => (
                <div key={stat.label} className="bg-[#0F172A] rounded-2xl p-4 shadow-sm border border-[#334155]">
                  <div className="text-2xl font-bold text-[#2563EB]">{stat.value}</div>
                  <div className="text-xs text-[#94A3B8] mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/resume.pdf.pdf"
                download="Nikhil_Bhujbal_Resume.pdf"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#2563EB] text-white font-semibold rounded-xl shadow-lg shadow-[#2563EB]/25 hover:bg-[#1D4ED8] hover:shadow-[#1D4ED8]/30 transition-all duration-200 active:scale-95"
              >
                <FaDownload size={14} />
                Download Resume
              </a>
              <a
                href="/resume.pdf.pdf"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 border-2 border-[#2563EB] text-[#2563EB] font-semibold rounded-xl hover:bg-[#2563EB] hover:text-white transition-all duration-200 active:scale-95"
              >
                <FaEye size={14} />
                View Online
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
