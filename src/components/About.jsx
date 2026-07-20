import { motion } from 'framer-motion'
import { FaCode, FaLaptopCode, FaBriefcase, FaMapMarkerAlt } from 'react-icons/fa'

const highlights = [
  {
    icon: <FaBriefcase size={22} />,
    title: '2.7+ Years Experience',
    desc: 'Building scalable enterprise applications in Banking and Healthcare domains.',
  },
  {
    icon: <FaLaptopCode size={22} />,
    title: 'Java Full Stack Developer',
    desc: 'Specializing in Java, Spring Boot, Microservices, React.js, and cloud-native architectures.',
  },
  {
    icon: <FaCode size={22} />,
    title: 'Enterprise Applications',
    desc: 'Delivering secure, scalable software for Barclays Bank and Medicaid Management Systems.',
  },
  {
    icon: <FaMapMarkerAlt size={22} />,
    title: 'Pune, Maharashtra',
    desc: 'Based in Pune — open to opportunities across India and remote collaborations.',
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
    <section id="about" className="py-24 bg-[#0F172A]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-[#2563EB] font-semibold text-sm uppercase tracking-widest mb-2">
            Get to know me
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            About Me
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-[#2563EB] to-[#06B6D4] rounded-full mx-auto" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Left — Bio */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-bold text-white mb-5">
              Hi, I'm{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2563EB] to-[#06B6D4]">
                Nikhil Bhujbal
              </span>
            </h3>
            <div className="space-y-4 text-[#94A3B8] text-[15px] leading-relaxed">
              <p>
                I am a <strong className="text-white">Java Full Stack Developer</strong> with 2.7+ years of experience
                building scalable enterprise applications in Banking and Healthcare domains.
              </p>
              <p>
                I specialize in <strong className="text-white">Java, Spring Boot, Microservices, REST APIs, React.js, Angular,
                PostgreSQL, OracleDB, AWS, Docker, and CI/CD pipelines</strong>.
              </p>
              <p>
                I enjoy solving complex backend problems, building responsive frontend applications, and delivering
                secure, scalable software following <strong className="text-white">Agile methodologies</strong>.
              </p>
              <p>
                Currently working at <strong className="text-[#2563EB]">VENTAS SOFTECH PVT LTD</strong> where I contribute to
                enterprise banking platforms and healthcare management systems.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {['Java', 'Spring Boot', 'Microservices', 'React.js', 'AWS', 'Docker'].map((tag) => (
                <span
                  key={tag}
                  className="px-4 py-1.5 bg-[#1E293B] text-[#2563EB] text-sm font-medium rounded-full border border-[#334155]"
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
                className="bg-[#1E293B] border border-[#334155] rounded-2xl p-5 hover:shadow-lg hover:shadow-[#2563EB]/8 hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#2563EB]/20 to-[#06B6D4]/20 flex items-center justify-center text-[#2563EB] mb-3">
                  {item.icon}
                </div>
                <h4 className="text-white font-semibold text-sm mb-1">{item.title}</h4>
                <p className="text-[#94A3B8] text-xs leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
