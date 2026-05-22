import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin, FaDownload, FaEnvelope } from 'react-icons/fa'
import { HiLocationMarker } from 'react-icons/hi'

export default function Hero() {
  const scrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="home"
      className="min-h-screen flex items-center pt-16 bg-gradient-to-br from-[#F9FAFB] via-white to-[#EEF2FF] relative overflow-hidden"
    >
      {/* Decorative blobs */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-[#4F46E5]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 left-10 w-64 h-64 bg-[#06B6D4]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-12">

          {/* Left — Text Content */}
          <motion.div
            className="flex-1 text-center lg:text-left"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-[#4F46E5] font-semibold text-sm uppercase tracking-widest mb-3"
            >
              Hello, I&apos;m
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#111827] leading-tight mb-4"
            >
              Nikhil{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4F46E5] to-[#06B6D4]">
                Bhujbal
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-lg sm:text-xl text-[#6B7280] font-medium mb-4"
            >
              MCA Student &nbsp;|&nbsp; Full MERN Stack Developer &nbsp;|&nbsp; React &amp; Node.js
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 }}
              className="flex items-center justify-center lg:justify-start gap-2 text-[#6B7280] text-sm mb-6"
            >
              <HiLocationMarker className="text-[#4F46E5]" size={16} />
              <span>Nagpur, Maharashtra, India</span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-[#6B7280] text-base sm:text-lg leading-relaxed max-w-xl mx-auto lg:mx-0 mb-8"
            >
              I build modern, scalable web applications — from sleek frontends with{' '}
              <span className="text-[#4F46E5] font-semibold">React</span> to powerful backends
              with <span className="text-[#4F46E5] font-semibold">Node.js</span> &amp;{' '}
              <span className="text-[#06B6D4] font-semibold">Django</span>. Currently crafting
              enterprise HRMS systems and SaaS platforms.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-8"
            >
              <a
                href="/resume.pdf.pdf"
                download="Nikhil_Bhujbal_Resume.pdf"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#4F46E5] text-white font-semibold rounded-xl shadow-lg shadow-[#4F46E5]/25 hover:bg-[#4338CA] hover:shadow-[#4338CA]/30 transition-all duration-200 active:scale-95"
              >
                <FaDownload size={14} />
                Download Resume
              </a>
              <button
                onClick={scrollToContact}
                className="inline-flex items-center gap-2 px-6 py-3 border-2 border-[#4F46E5] text-[#4F46E5] font-semibold rounded-xl hover:bg-[#4F46E5] hover:text-white transition-all duration-200 active:scale-95"
              >
                <FaEnvelope size={14} />
                Contact Me
              </button>
            </motion.div>

            {/* Social Icons */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="flex items-center justify-center lg:justify-start gap-4"
            >
              {/* REPLACE: Update href to your actual GitHub profile URL */}
              <a
                href="https://github.com/Nbhujbal123"
                target="_blank"
                rel="noreferrer"
                className="p-3 bg-white rounded-xl shadow-md shadow-black/5 text-[#374151] hover:text-[#4F46E5] hover:shadow-[#4F46E5]/15 transition-all duration-200 hover:-translate-y-0.5"
                aria-label="GitHub"
              >
                <FaGithub size={20} />
              </a>
              {/* REPLACE: Update href to your actual LinkedIn profile URL */}
              <a
                href="https://www.linkedin.com/in/nikhil-bhujbal-7666nb"
                target="_blank"
                rel="noreferrer"
                className="p-3 bg-white rounded-xl shadow-md shadow-black/5 text-[#374151] hover:text-[#4F46E5] hover:shadow-[#4F46E5]/15 transition-all duration-200 hover:-translate-y-0.5"
                aria-label="LinkedIn"
              >
                <FaLinkedin size={20} />
              </a>
            </motion.div>
          </motion.div>

          {/* Right — Profile Image */}
          <motion.div
            className="flex-shrink-0"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut', delay: 0.2 }}
          >
            <div className="relative">
              {/* Decorative ring */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#4F46E5] to-[#06B6D4] p-1 scale-[1.06]" />
              <div className="relative w-56 h-56 sm:w-64 sm:h-64 lg:w-72 lg:h-72 rounded-full overflow-hidden bg-gradient-to-br from-[#EEF2FF] to-[#E0F2FE] border-4 border-white shadow-2xl shadow-[#4F46E5]/20">
                <img
                  src="/profile.jpg"
                  alt="Nikhil Bhujbal"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Floating badges */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-4 -right-4 bg-white rounded-xl px-3 py-2 shadow-lg shadow-black/10 border border-gray-100"
              >
                <span className="text-xs font-semibold text-[#4F46E5]">React Dev</span>
              </motion.div>
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                className="absolute -bottom-4 -left-4 bg-white rounded-xl px-3 py-2 shadow-lg shadow-black/10 border border-gray-100"
              >
                <span className="text-xs font-semibold text-[#06B6D4]">MCA Student</span>
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
