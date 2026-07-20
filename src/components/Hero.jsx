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
      className="min-h-screen flex items-center pt-16 bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#0F172A] relative overflow-hidden"
    >
      {/* Decorative blobs */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-[#2563EB]/10 rounded-full blur-3xl pointer-events-none" />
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
              className="text-[#2563EB] font-semibold text-sm uppercase tracking-widest mb-3"
            >
              Hello, I'm
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-4"
            >
              Nikhil{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2563EB] to-[#06B6D4]">
                Bhujbal
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-lg sm:text-xl text-[#94A3B8] font-medium mb-4"
            >
              Java Full Stack Developer
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 }}
              className="flex items-center justify-center lg:justify-start gap-2 text-[#94A3B8] text-sm mb-6"
            >
              <HiLocationMarker className="text-[#2563EB]" size={16} />
              <span>Pune, Maharashtra, India</span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-[#94A3B8] text-base sm:text-lg leading-relaxed max-w-xl mx-auto lg:mx-0 mb-8"
            >
              2.7+ Years of Experience building enterprise applications using{' '}
              <span className="text-[#2563EB] font-semibold">Java</span>,{' '}
              <span className="text-[#2563EB] font-semibold">Spring Boot</span>,{' '}
              <span className="text-[#2563EB] font-semibold">Microservices</span>,{' '}
              <span className="text-[#06B6D4] font-semibold">React.js</span>,{' '}
              <span className="text-[#06B6D4] font-semibold">REST APIs</span>,{' '}
              <span className="text-[#06B6D4] font-semibold">AWS</span> and{' '}
              <span className="text-[#06B6D4] font-semibold">PostgreSQL</span>.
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
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#2563EB] text-white font-semibold rounded-xl shadow-lg shadow-[#2563EB]/25 hover:bg-[#1D4ED8] hover:shadow-[#1D4ED8]/30 transition-all duration-200 active:scale-95"
              >
                <FaDownload size={14} />
                Download Resume
              </a>
              <button
                onClick={scrollToContact}
                className="inline-flex items-center gap-2 px-6 py-3 border-2 border-[#2563EB] text-[#2563EB] font-semibold rounded-xl hover:bg-[#2563EB] hover:text-white transition-all duration-200 active:scale-95"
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
              <a
                href="https://github.com/Nbhujbal123"
                target="_blank"
                rel="noreferrer"
                className="p-3 bg-[#1E293B] rounded-xl shadow-md shadow-black/20 text-[#94A3B8] hover:text-[#2563EB] hover:shadow-[#2563EB]/15 transition-all duration-200 hover:-translate-y-0.5"
                aria-label="GitHub"
              >
                <FaGithub size={20} />
              </a>
              <a
                href="https://www.linkedin.com/in/nikhil-bhujbal-7666nb"
                target="_blank"
                rel="noreferrer"
                className="p-3 bg-[#1E293B] rounded-xl shadow-md shadow-black/20 text-[#94A3B8] hover:text-[#2563EB] hover:shadow-[#2563EB]/15 transition-all duration-200 hover:-translate-y-0.5"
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
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#2563EB] to-[#06B6D4] p-1 scale-[1.06]" />
              <div className="relative w-56 h-56 sm:w-64 sm:h-64 lg:w-72 lg:h-72 rounded-full overflow-hidden bg-gradient-to-br from-[#1E293B] to-[#0F172A] border-4 border-[#1E293B] shadow-2xl shadow-[#2563EB]/20">
                <img
                  src="/profile.jpg"
                  alt="Nikhil Bhujbal"
                  className="w-full object-cover"
                />
              </div>

              {/* Floating badges */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-4 -right-4 bg-[#1E293B] rounded-xl px-3 py-2 shadow-lg shadow-black/20 border border-[#334155]"
              >
                <span className="text-xs font-semibold text-[#2563EB]">Java Full Stack</span>
              </motion.div>
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                className="absolute -bottom-4 -left-4 bg-[#1E293B] rounded-xl px-3 py-2 shadow-lg shadow-black/20 border border-[#334155]"
              >
                <span className="text-xs font-semibold text-[#06B6D4]">2.7+ Yrs Exp</span>
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
