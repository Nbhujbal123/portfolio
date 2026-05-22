import { motion } from 'framer-motion'
import { FaReact, FaNodeJs, FaPython, FaDatabase, FaExternalLinkAlt, FaGithub } from 'react-icons/fa'
import { SiDjango, SiPostgresql, SiMongodb, SiExpress } from 'react-icons/si'

const projects = [
  {
    title: 'HRMS Portal',
    tagline: 'Enterprise Human Resource Management System',
    description:
      'A comprehensive, role-based Human Resource Management System designed for corporate companies. Built to streamline HR operations — from employee onboarding to payroll and asset tracking.',
    features: [
      'Role-based login (Admin, HR, PM, Team Lead, Employee)',
      'Multi-dashboard system per role',
      'Employee & attendance management',
      'Leave management with approval workflows',
      'Payroll dashboard & assets management',
      'Support ticket system',
    ],
    tech: [
      { name: 'React', icon: <FaReact className="text-cyan-400" /> },
      { name: 'Django', icon: <SiDjango className="text-green-700" /> },
      { name: 'PostgreSQL', icon: <SiPostgresql className="text-blue-600" /> },
    ],
    badge: 'Featured Project',
    badgeColor: '#4F46E5',
    gradient: 'from-[#4F46E5]/5 to-[#06B6D4]/5',
    border: 'border-[#4F46E5]/20',
    // REPLACE: Add your HRMS live demo URL below
    liveUrl: null,
    // REPLACE: Add your HRMS GitHub repo URL below
    githubUrl: null,
  },
  {
    title: 'Restaurant Management SaaS',
    tagline: 'Multi-tenant SaaS for Restaurant Operations',
    description:
      'A SaaS-based Restaurant Management System built to digitise and streamline restaurant operations. Supports multiple restaurants under a single platform with subscription-based access control.',
    features: [
      'Multi-restaurant SaaS architecture',
      'Admin & restaurant owner dashboards',
      'Menu, table & order management',
      'Billing system & staff management',
      'Customer management & analytics',
      'Subscription plan management',
    ],
    tech: [
      { name: 'React', icon: <FaReact className="text-cyan-400" /> },
      { name: 'Node.js', icon: <FaNodeJs className="text-green-600" /> },
      { name: 'Express.js', icon: <SiExpress className="text-gray-700" /> },
      { name: 'MongoDB', icon: <SiMongodb className="text-green-500" /> },
    ],
    badge: 'SaaS Project',
    badgeColor: '#06B6D4',
    gradient: 'from-[#06B6D4]/5 to-[#4F46E5]/5',
    border: 'border-[#06B6D4]/20',
    // REPLACE: Add your Restaurant SaaS live demo URL below
    liveUrl: null,
    // REPLACE: Add your Restaurant SaaS GitHub repo URL below
    githubUrl: null,
  },
]

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-white">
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
            What I&apos;ve built
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#111827] mb-4">
            Featured Projects
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-[#4F46E5] to-[#06B6D4] rounded-full mx-auto" />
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
              <h3 className="text-xl font-bold text-[#111827] mb-1">{project.title}</h3>
              <p className="text-[#4F46E5] text-sm font-medium mb-3">{project.tagline}</p>
              <p className="text-[#6B7280] text-sm leading-relaxed mb-5">{project.description}</p>

              {/* Features */}
              <ul className="space-y-2 mb-6">
                {project.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-[#374151]">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#4F46E5] flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((t) => (
                  <span
                    key={t.name}
                    className="flex items-center gap-1.5 px-3 py-1 bg-white border border-gray-200 rounded-full text-xs font-medium text-[#374151] shadow-sm"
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
                    className="inline-flex items-center gap-2 px-4 py-2 bg-[#111827] text-white text-xs font-semibold rounded-xl hover:bg-[#374151] transition-colors"
                  >
                    <FaGithub size={13} /> View Code
                  </a>
                ) : (
                  /* REPLACE: Remove this block once you add a real githubUrl above */
                  <span className="inline-flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-400 text-xs font-medium rounded-xl cursor-not-allowed">
                    <FaGithub size={13} /> Private Repo
                  </span>
                )}
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-[#4F46E5] text-white text-xs font-semibold rounded-xl hover:bg-[#4338CA] transition-colors"
                  >
                    <FaExternalLinkAlt size={11} /> Live Demo
                  </a>
                ) : (
                  /* REPLACE: Remove this block once you add a real liveUrl above */
                  <span className="inline-flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-400 text-xs font-medium rounded-xl cursor-not-allowed">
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
