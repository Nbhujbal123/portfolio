import { motion } from 'framer-motion'
import {
  FaJava, FaJs, FaDatabase, FaReact, FaNodeJs, FaGithub, FaDocker, FaAws, FaCss3Alt,
} from 'react-icons/fa'
import {
  SiSpringboot, SiHibernate, SiExpress, SiRedux, SiAngular, SiHtml5, SiBootstrap,
  SiPostgresql, SiMysql, SiMongodb, SiJenkins, SiPostman, SiGit,
} from 'react-icons/si'
import { VscVscode } from 'react-icons/vsc'

const groups = [
  {
    label: 'Languages',
    color: '#2563EB',
    bg: '#1E3A5F',
    skills: [
      { name: 'Java 17', icon: <FaJava size={28} className="text-orange-500" /> },
      { name: 'JavaScript', icon: <FaJs size={28} className="text-yellow-400" /> },
      { name: 'SQL', icon: <FaDatabase size={28} className="text-[#2563EB]" /> },
    ],
  },
  {
    label: 'Backend',
    color: '#06B6D4',
    bg: '#164E63',
    skills: [
      { name: 'Spring Boot', icon: <SiSpringboot size={28} className="text-green-500" /> },
      { name: 'Hibernate', icon: <SiHibernate size={28} className="text-red-500" /> },
      { name: 'Node.js', icon: <FaNodeJs size={28} className="text-green-600" /> },
      { name: 'Express.js', icon: <SiExpress size={28} className="text-gray-300" /> },
    ],
  },
  {
    label: 'Frontend',
    color: '#8B5CF6',
    bg: '#4C1D95',
    skills: [
      { name: 'React.js', icon: <FaReact size={28} className="text-cyan-400" /> },
      { name: 'Redux', icon: <SiRedux size={28} className="text-purple-500" /> },
      { name: 'Angular 15', icon: <SiAngular size={28} className="text-red-500" /> },
      { name: 'HTML5', icon: <SiHtml5 size={28} className="text-orange-500" /> },
      { name: 'CSS3', icon: <FaCss3Alt size={28} className="text-blue-500" /> },
      { name: 'Bootstrap', icon: <SiBootstrap size={28} className="text-purple-600" /> },
    ],
  },
  {
    label: 'Database',
    color: '#10B981',
    bg: '#064E3B',
    skills: [
      { name: 'PostgreSQL', icon: <SiPostgresql size={28} className="text-blue-600" /> },
      { name: 'MySQL', icon: <SiMysql size={28} className="text-orange-500" /> },
      { name: 'MongoDB', icon: <SiMongodb size={28} className="text-green-500" /> },
      { name: 'OracleDB', icon: <FaDatabase size={28} className="text-red-500" /> },
      { name: 'MSSQL', icon: <FaDatabase size={28} className="text-gray-300" /> },
    ],
  },
  {
    label: 'Cloud & DevOps',
    color: '#F59E0B',
    bg: '#78350F',
    skills: [
      { name: 'AWS', icon: <FaAws size={28} className="text-orange-400" /> },
      { name: 'Docker', icon: <FaDocker size={28} className="text-blue-400" /> },
      { name: 'Jenkins', icon: <SiJenkins size={28} className="text-red-500" /> },
    ],
  },
  {
    label: 'Testing',
    color: '#EC4899',
    bg: '#831843',
    skills: [
      { name: 'JUnit', icon: <FaJava size={28} className="text-red-500" /> },
      { name: 'Mockito', icon: <FaJava size={28} className="text-green-500" /> },
      { name: 'PowerMockito', icon: <FaJava size={28} className="text-purple-500" /> },
    ],
  },
  {
    label: 'Tools',
    color: '#6366F1',
    bg: '#312E81',
    skills: [
      { name: 'Git', icon: <SiGit size={28} className="text-orange-500" /> },
      { name: 'GitHub', icon: <FaGithub size={28} className="text-gray-300" /> },
      { name: 'Postman', icon: <SiPostman size={28} className="text-orange-500" /> },
      { name: 'VS Code', icon: <VscVscode size={28} className="text-blue-400" /> },
    ],
  },
  {
    label: 'Architecture',
    color: '#14B8A6',
    bg: '#134E4A',
    skills: [
      { name: 'Microservices', icon: <FaNodeJs size={28} className="text-green-500" /> },
      { name: 'REST APIs', icon: <SiExpress size={28} className="text-gray-300" /> },
      { name: 'Event Driven', icon: <FaReact size={28} className="text-cyan-400" /> },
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
    <section id="skills" className="py-24 bg-[#0F172A]">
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
            Technical Proficiency
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Skills & Technologies
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-[#2563EB] to-[#06B6D4] rounded-full mx-auto" />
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
                <div className="flex-1 h-px bg-[#334155]" />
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
                    className="flex flex-col items-center justify-center gap-2 w-24 h-24 bg-[#1E293B] rounded-2xl shadow-sm shadow-black/10 border border-[#334155] hover:shadow-md hover:shadow-[#2563EB]/10 transition-all duration-200 cursor-default"
                  >
                    {skill.icon}
                    <span className="text-xs font-medium text-[#94A3B8] text-center leading-tight">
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
