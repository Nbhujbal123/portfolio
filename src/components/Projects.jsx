import { motion } from 'framer-motion'
import { FaExternalLinkAlt, FaGithub, FaJava, FaAws } from 'react-icons/fa'
import { SiSpringboot, SiReact, SiPostgresql, SiDocker } from 'react-icons/si'

const projects = [
  {
    title: 'Barclays Banking Platform',
    tagline: 'Enterprise Banking Applications — OBVAM, OBPM, OBDX',
    description:
      'Enterprise banking platform supporting deposits, withdrawals, payments and migration of legacy banking applications into scalable microservices.',
    features: [
      'Spring Boot Microservices architecture for banking operations',
      'React.js frontend modules for banking workflows',
      'Oracle Database integration for transaction processing',
      'Docker containerization and AWS deployment',
      'Jenkins CI/CD pipeline for automated deployments',
      'JUnit & Mockito testing for code quality assurance',
    ],
    tech: [
      { name: 'Java', icon: <FaJava className="text-orange-500" /> },
      { name: 'Spring Boot', icon: <SiSpringboot className="text-green-500" /> },
      { name: 'Microservices', icon: <SiDocker className="text-blue-400" /> },
      { name: 'React', icon: <SiReact className="text-cyan-400" /> },
      { name: 'OracleDB', icon: <SiPostgresql className="text-red-500" /> },
      { name: 'AWS', icon: <FaAws className="text-orange-400" /> },
      { name: 'Docker', icon: <SiDocker className="text-blue-400" /> },
    ],
    badge: 'Enterprise Banking',
    badgeColor: '#2563EB',
    gradient: 'from-[#2563EB]/10 to-[#06B6D4]/10',
    border: 'border-[#2563EB]/20',
    liveUrl: null,
    githubUrl: null,
  },
  {
    title: 'Medicaid Management Information System',
    tagline: 'Healthcare Claims Processing & Member Management',
    description:
      'Healthcare claims processing system supporting provider management, member eligibility, reporting and federal compliance.',
    features: [
      'Spring Boot backend modules for healthcare operations',
      'REST APIs for claims processing and member management',
      'PostgreSQL optimization for large-scale data operations',
      'React frontend for healthcare dashboards',
      'Swagger API documentation',
      'Git version control and collaborative development',
    ],
    tech: [
      { name: 'Java', icon: <FaJava className="text-orange-500" /> },
      { name: 'Spring Boot', icon: <SiSpringboot className="text-green-500" /> },
      { name: 'React', icon: <SiReact className="text-cyan-400" /> },
      { name: 'PostgreSQL', icon: <SiPostgresql className="text-blue-600" /> },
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
