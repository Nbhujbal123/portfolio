import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin, FaEnvelope, FaHeart } from 'react-icons/fa'

const footerLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Resume', href: '#resume' },
  { label: 'Contact', href: '#contact' },
]

export default function Footer() {
  const scrollTo = (href) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="bg-[#111827] text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="flex flex-col items-center text-center gap-8">

          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <a
              href="#home"
              onClick={(e) => { e.preventDefault(); scrollTo('#home') }}
              className="text-2xl font-bold text-white tracking-tight"
            >
              Nikhil<span className="text-[#06B6D4]">.</span>
            </a>
            <p className="text-[#9CA3AF] text-sm mt-2">
              MCA Student · Full MERN Stack Developer · Nagpur, India
            </p>
          </motion.div>

          {/* Nav links */}
          <motion.nav
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); scrollTo(link.href) }}
                    className="text-sm text-[#9CA3AF] hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.nav>

          {/* Social icons */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex items-center gap-4"
          >
            {/* REPLACE: Update href to your actual GitHub profile URL */}
            <a
              href="https://github.com/Nbhujbal123"
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center text-[#9CA3AF] hover:text-white hover:bg-[#4F46E5] transition-all duration-200"
              aria-label="GitHub"
            >
              <FaGithub size={16} />
            </a>
            {/* REPLACE: Update href to your actual LinkedIn profile URL */}
            <a
              href="https://www.linkedin.com/in/nikhil-bhujbal-7666nb"
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center text-[#9CA3AF] hover:text-white hover:bg-[#4F46E5] transition-all duration-200"
              aria-label="LinkedIn"
            >
              <FaLinkedin size={16} />
            </a>
            <a
              href="mailto:nbhujbal321@gmail.com"
              className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center text-[#9CA3AF] hover:text-white hover:bg-[#4F46E5] transition-all duration-200"
              aria-label="Email"
            >
              <FaEnvelope size={16} />
            </a>
          </motion.div>

          {/* Divider */}
          <div className="w-full h-px bg-white/10" />

          {/* Copyright */}
          <p className="text-[#6B7280] text-xs flex items-center gap-1.5 flex-wrap justify-center">
            &copy; {new Date().getFullYear()} Nikhil Bhujbal. Built with
            <FaHeart size={11} className="text-red-400 inline" />
            using React &amp; Tailwind CSS.
          </p>
        </div>
      </div>
    </footer>
  )
}
