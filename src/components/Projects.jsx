import { motion } from 'framer-motion'
import { FaExternalLinkAlt, FaGithub, FaNodeJs } from 'react-icons/fa'
import { SiExpress, SiReact, SiMongodb } from 'react-icons/si'

const projects = [
  {
    title: 'Banking Operations Platform',
    tagline: 'Full-stack tools for banking workflows',
    description:
      'A full-stack web application supporting common banking workflows with a React interface and Node.js services.',
    features: [
      'Responsive React interfaces for banking workflows',
      'Express.js REST APIs for application features',
      'MongoDB data storage and retrieval',
      'Frontend and backend integration',
    ],
    tech: [
      { name: 'MongoDB', icon: <SiMongodb className="text-green-500" /> },
      { name: 'Express.js', icon: <SiExpress className="text-gray-300" /> },
      { name: 'React', icon: <SiReact className="text-cyan-400" /> },
      { name: 'Node.js', icon: <FaNodeJs className="text-green-500" /> },
    ],
    badge: 'Enterprise Banking',
    badgeColor: '#2563EB',
    gradient: 'from-[#2563EB]/10 to-[#06B6D4]/10',
    border: 'border-[#2563EB]/20',
    liveUrl: null,
    githubUrl: null,
  },
  {
    title: 'Healthcare Management System',
    tagline: 'Full-stack tools for healthcare workflows',
    description:
      'A full-stack web application for managing healthcare workflows and presenting information through a responsive dashboard.',
    features: [
      'React dashboard for healthcare workflows',
      'Node.js and Express.js backend APIs',
      'MongoDB data persistence',
      'Integrated frontend and backend features',
    ],
    tech: [
      { name: 'MongoDB', icon: <SiMongodb className="text-green-500" /> },
      { name: 'Express.js', icon: <SiExpress className="text-gray-300" /> },
      { name: 'React', icon: <SiReact className="text-cyan-400" /> },
      { name: 'Node.js', icon: <FaNodeJs className="text-green-500" /> },
    ],
    badge: 'Healthcare',
    badgeColor: '#06B6D4',
    gradient: 'from-[#06B6D4]/10 to-[#2563EB]/10',
    border: 'border-[#06B6D4]/20',
    liveUrl: null,
    githubUrl: null,
  },
]

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-[#0F172A]">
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
            What I've built
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Featured Projects
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-[#2563EB] to-[#06B6D4] rounded-full mx-auto" />
        </motion.div>

        {/* Project Cards */}
        <div className="grid lg:grid-cols-2 gap-8">
          {projects.map((project, i) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.55 }}
              className={`relative bg-gradient-to-br ${project.gradient} border ${project.border} rounded-3xl p-7 hover:shadow-xl hover:shadow-black/8 hover:-translate-y-1 transition-all duration-300 group`}
            >
              {/* Badge */}
              <span
                className="inline-block px-3 py-1 rounded-full text-xs font-semibold text-white mb-4"
                style={{ backgroundColor: project.badgeColor }}
              >
                {project.badge}
              </span>

              {/* Title & tagline */}
              <h3 className="text-xl font-bold text-white mb-1">{project.title}</h3>
              <p className="text-[#2563EB] text-sm font-medium mb-3">{project.tagline}</p>
              <p className="text-[#94A3B8] text-sm leading-relaxed mb-5">{project.description}</p>

              {/* Features */}
              <ul className="space-y-2 mb-6">
                {project.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-[#CBD5E1]">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#2563EB] flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((t) => (
                  <span
                    key={t.name}
                    className="flex items-center gap-1.5 px-3 py-1 bg-[#1E293B] border border-[#334155] rounded-full text-xs font-medium text-[#94A3B8] shadow-sm"
                  >
                    {t.icon}
                    {t.name}
                  </span>
                ))}
              </div>

              {/* Links */}
              <div className="flex gap-3">
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-[#1E293B] text-white text-xs font-semibold rounded-xl hover:bg-[#334155] transition-colors border border-[#334155]"
                  >
                    <FaGithub size={13} /> View Code
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 px-4 py-2 bg-[#1E293B] text-[#64748B] text-xs font-medium rounded-xl cursor-not-allowed border border-[#334155]">
                    <FaGithub size={13} /> Private Repo
                  </span>
                )}
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-[#2563EB] text-white text-xs font-semibold rounded-xl hover:bg-[#1D4ED8] transition-colors"
                  >
                    <FaExternalLinkAlt size={11} /> Live Demo
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 px-4 py-2 bg-[#1E293B] text-[#64748B] text-xs font-medium rounded-xl cursor-not-allowed border border-[#334155]">
                    <FaExternalLinkAlt size={11} /> Coming Soon
                  </span>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
