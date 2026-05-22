import { motion } from 'framer-motion'
import {
  FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs, FaGithub, FaFigma, FaDatabase,
} from 'react-icons/fa'
import {
  SiTailwindcss, SiExpress, SiMongodb, SiPostman, SiNetlify, SiDjango,
} from 'react-icons/si'
import { VscVscode } from 'react-icons/vsc'

const groups = [
  {
    label: 'Frontend',
    color: '#4F46E5',
    bg: '#EEF2FF',
    skills: [
      { name: 'HTML5', icon: <FaHtml5 size={28} className="text-orange-500" /> },
      { name: 'CSS3', icon: <FaCss3Alt size={28} className="text-blue-500" /> },
      { name: 'JavaScript', icon: <FaJs size={28} className="text-yellow-400" /> },
      { name: 'React', icon: <FaReact size={28} className="text-cyan-400" /> },
      { name: 'Tailwind CSS', icon: <SiTailwindcss size={28} className="text-cyan-500" /> },
    ],
  },
  {
    label: 'Backend',
    color: '#0891B2',
    bg: '#E0F2FE',
    skills: [
      { name: 'Node.js', icon: <FaNodeJs size={28} className="text-green-600" /> },
      { name: 'Express.js', icon: <SiExpress size={28} className="text-gray-700" /> },
      { name: 'Django', icon: <SiDjango size={28} className="text-green-700" /> },
      { name: 'REST API', icon: <FaDatabase size={28} className="text-[#4F46E5]" /> },
    ],
  },
  {
    label: 'Database',
    color: '#059669',
    bg: '#ECFDF5',
    skills: [
      { name: 'MongoDB', icon: <SiMongodb size={28} className="text-green-600" /> },
      { name: 'PostgreSQL', icon: <FaDatabase size={28} className="text-blue-700" /> },
    ],
  },
  {
    label: 'Tools',
    color: '#7C3AED',
    bg: '#F5F3FF',
    skills: [
      { name: 'GitHub', icon: <FaGithub size={28} className="text-gray-800" /> },
      { name: 'VS Code', icon: <VscVscode size={28} className="text-blue-500" /> },
      { name: 'Figma', icon: <FaFigma size={28} className="text-pink-500" /> },
      { name: 'Netlify', icon: <SiNetlify size={28} className="text-teal-500" /> },
      { name: 'Postman', icon: <SiPostman size={28} className="text-orange-500" /> },
    ],
  },
]

const cardVariants = {
  hidden: { opacity: 0, scale: 0.92, y: 20 },
  visible: (i) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.45, ease: 'easeOut' },
  }),
}

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-[#F9FAFB]">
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
            What I work with
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#111827] mb-4">
            Skills &amp; Technologies
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-[#4F46E5] to-[#06B6D4] rounded-full mx-auto" />
        </motion.div>

        {/* Skill Groups */}
        <div className="space-y-10">
          {groups.map((group, gi) => (
            <motion.div
              key={group.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: gi * 0.1, duration: 0.5 }}
            >
              {/* Group label */}
              <div className="flex items-center gap-3 mb-5">
                <span
                  className="px-4 py-1.5 rounded-full text-sm font-semibold"
                  style={{ backgroundColor: group.bg, color: group.color }}
                >
                  {group.label}
                </span>
                <div className="flex-1 h-px bg-gray-200" />
              </div>

              {/* Skill cards */}
              <div className="flex flex-wrap gap-4">
                {group.skills.map((skill, si) => (
                  <motion.div
                    key={skill.name}
                    custom={si}
                    variants={cardVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    whileHover={{ y: -4, scale: 1.04 }}
                    className="flex flex-col items-center justify-center gap-2 w-24 h-24 bg-white rounded-2xl shadow-sm shadow-black/5 border border-gray-100 hover:shadow-md hover:shadow-[#4F46E5]/10 transition-all duration-200 cursor-default"
                  >
                    {skill.icon}
                    <span className="text-xs font-medium text-[#374151] text-center leading-tight">
                      {skill.name}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
