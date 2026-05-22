import { motion } from 'framer-motion'
import { FaDownload, FaFileAlt, FaEye } from 'react-icons/fa'

export default function Resume() {
  return (
    <section id="resume" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-[#4F46E5] font-semibold text-sm uppercase tracking-widest mb-2">
            My Credentials
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#111827] mb-4">
            Resume
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-[#4F46E5] to-[#06B6D4] rounded-full mx-auto" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="max-w-2xl mx-auto"
        >
          {/* Resume card */}
          <div className="bg-gradient-to-br from-[#EEF2FF] to-[#E0F2FE] border border-[#4F46E5]/15 rounded-3xl p-10 text-center shadow-sm">

            {/* Icon */}
            <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-[#4F46E5] to-[#06B6D4] flex items-center justify-center text-white mx-auto mb-6 shadow-lg shadow-[#4F46E5]/25">
              <FaFileAlt size={34} />
            </div>

            <h3 className="text-2xl font-bold text-[#111827] mb-2">Nikhil Bhujbal</h3>
            <p className="text-[#6B7280] mb-2">MCA Student · Full MERN Stack Developer</p>
            <p className="text-[#6B7280] text-sm mb-8">
              React · Node.js · Django · PostgreSQL · MongoDB · Tailwind CSS
            </p>

            {/* Highlights */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              {[
                { label: 'Projects', value: '2+' },
                { label: 'Experience', value: '1 yr' },
                { label: 'Skills', value: '15+' },
              ].map((stat) => (
                <div key={stat.label} className="bg-white rounded-2xl p-4 shadow-sm">
                  <div className="text-2xl font-bold text-[#4F46E5]">{stat.value}</div>
                  <div className="text-xs text-[#9CA3AF] mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/resume.pdf.pdf"
                download="Nikhil_Bhujbal_Resume.pdf"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#4F46E5] text-white font-semibold rounded-xl shadow-lg shadow-[#4F46E5]/25 hover:bg-[#4338CA] hover:shadow-[#4338CA]/30 transition-all duration-200 active:scale-95"
              >
                <FaDownload size={14} />
                Download Resume
              </a>
              <a
                href="/resume.pdf.pdf"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 border-2 border-[#4F46E5] text-[#4F46E5] font-semibold rounded-xl hover:bg-[#4F46E5] hover:text-white transition-all duration-200 active:scale-95"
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
