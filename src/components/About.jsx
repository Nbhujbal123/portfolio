import { motion } from 'framer-motion'
import { FaCode, FaLaptopCode, FaGraduationCap, FaMapMarkerAlt } from 'react-icons/fa'

const highlights = [
  {
    icon: <FaGraduationCap size={22} />,
    title: 'MCA — 4th Semester',
    desc: 'Pursuing Master of Computer Applications with focus on software engineering and web development.',
  },
  {
    icon: <FaLaptopCode size={22} />,
    title: 'Full MERN Stack Developer',
    desc: 'Building end-to-end web apps with React, Node.js, Django, and PostgreSQL / MongoDB.',
  },
  {
    icon: <FaCode size={22} />,
    title: 'HRMS & SaaS Builder',
    desc: 'Designed role-based HRMS portals and multi-tenant SaaS restaurant management systems.',
  },
  {
    icon: <FaMapMarkerAlt size={22} />,
    title: 'Nagpur, India',
    desc: 'Based in Nagpur, Maharashtra — open to remote opportunities and collaborations globally.',
  },
]

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.55, ease: 'easeOut' },
  }),
}

export default function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-[#4F46E5] font-semibold text-sm uppercase tracking-widest mb-2">
            Get to know me
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#111827] mb-4">
            About Me
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-[#4F46E5] to-[#06B6D4] rounded-full mx-auto" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Left — Bio */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-bold text-[#111827] mb-5">
              Hi, I&apos;m{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4F46E5] to-[#06B6D4]">
                Nikhil Bhujbal
              </span>
            </h3>
            <div className="space-y-4 text-[#6B7280] text-[15px] leading-relaxed">
              <p>
                I am an <strong className="text-[#111827]">MCA student and Full MERN Stack Developer</strong> with
                a strong passion for building modern, efficient, and user-friendly web applications.
                I specialise in creating scalable solutions that solve real-world business problems.
              </p>
              <p>
                My expertise lies in developing <strong className="text-[#111827]">HRMS systems</strong>,
                interactive dashboards, and business-grade SaaS platforms. I work across the full stack —
                from crafting polished React frontends to architecting robust backends with{' '}
                <strong className="text-[#111827]">Node.js, Express.js</strong>, and{' '}
                <strong className="text-[#111827]">Django</strong>, backed by{' '}
                <strong className="text-[#111827]">PostgreSQL</strong> and <strong className="text-[#111827]">MongoDB</strong>.
              </p>
              <p>
                I am deeply interested in building enterprise software — particularly HR portals, admin
                dashboards, and multi-tenant SaaS products. I focus on clean code, great UX, and
                maintainable architecture.
              </p>
              <p>
                Currently working at <strong className="text-[#4F46E5]">Kavya Infoweb Pvt. Ltd.</strong> where
                I contribute to frontend development, responsive UI design, and role-based application
                architecture using React and Tailwind CSS.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {['React', 'Node.js', 'Django', 'PostgreSQL', 'MongoDB', 'Tailwind CSS'].map((tag) => (
                <span
                  key={tag}
                  className="px-4 py-1.5 bg-[#EEF2FF] text-[#4F46E5] text-sm font-medium rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right — Highlight Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {highlights.map((item, i) => (
              <motion.div
                key={i}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="bg-[#F9FAFB] border border-gray-100 rounded-2xl p-5 hover:shadow-lg hover:shadow-[#4F46E5]/8 hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#4F46E5]/10 to-[#06B6D4]/10 flex items-center justify-center text-[#4F46E5] mb-3">
                  {item.icon}
                </div>
                <h4 className="text-[#111827] font-semibold text-sm mb-1">{item.title}</h4>
                <p className="text-[#9CA3AF] text-xs leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
