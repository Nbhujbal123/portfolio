import { useState } from 'react'
import { motion } from 'framer-motion'
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaGithub, FaLinkedin, FaPaperPlane } from 'react-icons/fa'

const contactInfo = [
  {
    icon: <FaEnvelope size={18} />,
    label: 'Email',
    value: 'nbhujbal321@gmail.com',
    href: 'mailto:nbhujbal321@gmail.com',
  },
  {
    icon: <FaPhone size={18} />,
    label: 'Phone',
    value: '+91 76667 56419',
    href: 'tel:+917666756419',
  },
  {
    icon: <FaMapMarkerAlt size={18} />,
    label: 'Location',
    value: 'Nagpur, Maharashtra, India',
    href: null,
  },
  {
    icon: <FaGithub size={18} />,
    label: 'GitHub',
    value: 'github.com/Nbhujbal123',
    href: 'https://github.com/Nbhujbal123',
  },
  {
    icon: <FaLinkedin size={18} />,
    label: 'LinkedIn',
    value: 'linkedin.com/in/nikhil-bhujbal-7666nb',
    href: 'https://www.linkedin.com/in/nikhil-bhujbal-7666nb',
  },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setLoading(true)
    /*
      REPLACE: Integrate with a real form service such as:
      - Formspree: https://formspree.io
      - EmailJS: https://www.emailjs.com
      - Netlify Forms: add netlify attribute to the <form> tag
      The current implementation is a UI-only placeholder.
    */
    setTimeout(() => {
      setLoading(false)
      setSubmitted(true)
      setForm({ name: '', email: '', message: '' })
    }, 1200)
  }

  return (
    <section id="contact" className="py-24 bg-[#F9FAFB]">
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
            Get in touch
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#111827] mb-4">
            Contact Me
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-[#4F46E5] to-[#06B6D4] rounded-full mx-auto mb-4" />
          <p className="text-[#6B7280] text-sm max-w-md mx-auto">
            Have a project in mind or want to collaborate? Feel free to reach out — I&apos;d love to connect!
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">

          {/* Left — Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-xl font-bold text-[#111827] mb-6">Let&apos;s Connect</h3>
            <p className="text-[#6B7280] text-sm leading-relaxed mb-8">
              I am open to freelance projects, full-time opportunities, and exciting collaborations.
              Whether you need an HRMS system, a SaaS dashboard, or a business website — let&apos;s
              build something great together.
            </p>

            <div className="space-y-4">
              {contactInfo.map((item) => (
                <motion.div
                  key={item.label}
                  whileHover={{ x: 4 }}
                  className="flex items-center gap-4"
                >
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#4F46E5]/10 to-[#06B6D4]/10 flex items-center justify-center text-[#4F46E5] flex-shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-xs text-[#9CA3AF] font-medium">{item.label}</p>
                    {item.href ? (
                      <a
                        href={item.href}
                        target={item.href.startsWith('http') ? '_blank' : undefined}
                        rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                        className="text-sm font-medium text-[#374151] hover:text-[#4F46E5] transition-colors"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <span className="text-sm font-medium text-[#374151]">{item.value}</span>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right — Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-white border border-gray-100 rounded-3xl p-8 shadow-sm">
              {submitted ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <FaPaperPlane size={24} className="text-green-500" />
                  </div>
                  <h4 className="text-lg font-bold text-[#111827] mb-2">Message Sent!</h4>
                  <p className="text-[#6B7280] text-sm mb-6">
                    Thanks for reaching out. I&apos;ll get back to you as soon as possible.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-2.5 border-2 border-[#4F46E5] text-[#4F46E5] text-sm font-semibold rounded-xl hover:bg-[#4F46E5] hover:text-white transition-all"
                  >
                    Send Another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-[#374151] mb-1.5">
                      Your Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      placeholder="e.g. Rahul Sharma"
                      className="w-full px-4 py-3 bg-[#F9FAFB] border border-gray-200 rounded-xl text-[#111827] text-sm placeholder-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/30 focus:border-[#4F46E5] transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#374151] mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      placeholder="rahul@example.com"
                      className="w-full px-4 py-3 bg-[#F9FAFB] border border-gray-200 rounded-xl text-[#111827] text-sm placeholder-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/30 focus:border-[#4F46E5] transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#374151] mb-1.5">
                      Message
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      placeholder="Tell me about your project or opportunity..."
                      className="w-full px-4 py-3 bg-[#F9FAFB] border border-gray-200 rounded-xl text-[#111827] text-sm placeholder-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/30 focus:border-[#4F46E5] transition-all resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#4F46E5] text-white font-semibold rounded-xl shadow-lg shadow-[#4F46E5]/20 hover:bg-[#4338CA] disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-200 active:scale-95"
                  >
                    {loading ? (
                      <>
                        <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                        </svg>
                        Sending...
                      </>
                    ) : (
                      <>
                        <FaPaperPlane size={13} />
                        Send Message
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
