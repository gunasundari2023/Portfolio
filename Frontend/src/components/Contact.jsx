import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import {
  FiMail, FiMapPin, FiSend, FiGithub, FiLinkedin,
  FiCode, FiCheckCircle,
} from 'react-icons/fi'
import { SiLeetcode, SiHackerrank } from 'react-icons/si'

const socialLinks = [
  {
    id: 'contact-github',
    icon: FiGithub,
    label: 'GitHub',
    href: 'https://github.com/gunasundari2023',
    color: 'hover:text-white hover:border-white/40',
    description: 'View my repositories',
  },
  {
    id: 'contact-linkedin',
    icon: FiLinkedin,
    label: 'LinkedIn',
    href: 'https://linkedin.com/',
    color: 'hover:text-blue-400 hover:border-blue-400/40',
    description: 'Connect professionally',
  },
  {
    id: 'contact-leetcode',
    icon: SiLeetcode,
    label: 'LeetCode',
    href: 'https://leetcode.com/',
    color: 'hover:text-orange-400 hover:border-orange-400/40',
    description: 'Problem solving',
  },
  {
    id: 'contact-hackerrank',
    icon: SiHackerrank,
    label: 'HackerRank',
    href: 'https://hackerrank.com/',
    color: 'hover:text-green-400 hover:border-green-400/40',
    description: 'Certified skills',
  },
]

export default function Contact() {
  const { ref, inView } = useInView(0.1)
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState(null) // null | 'sending' | 'success' | 'error'

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) return
    setStatus('sending')
    // Simulate sending
    await new Promise((r) => setTimeout(r, 1500))
    setStatus('success')
    setForm({ name: '', email: '', message: '' })
    setTimeout(() => setStatus(null), 4000)
  }

  return (
    <section id="contact" className="relative py-28 bg-navy-800/30 overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-30 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div ref={ref} className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="tag mb-4 inline-block">Let's Connect</span>
          <h2 className="section-title">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <p className="section-subtitle">
            Have a project in mind or want to collaborate? I'd love to hear from you!
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary rounded-full mx-auto" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="space-y-8"
          >
            {/* Greeting card */}
            <div className="glass-card p-8">
              <h3 className="text-2xl font-bold text-white mb-4">
                Let's Work Together! 🚀
              </h3>
              <p className="text-slate-400 leading-relaxed mb-6">
                I'm currently available for internship opportunities, freelance projects, and
                full-time roles. Whether you have a question, a project idea, or just want to
                say hi — my inbox is always open!
              </p>

              {/* Contact details */}
              <div className="space-y-4">
                <a
                  href="mailto:gunasundari8088@gmail.com"
                  className="flex items-center gap-4 p-4 rounded-xl bg-white/3 border border-white/5 hover:border-primary/30 hover:bg-white/5 transition-all duration-300 group"
                >
                  <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center shrink-0 group-hover:bg-primary/30 transition-colors">
                    <FiMail className="text-primary" size={18} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 mb-0.5 font-medium">Email</p>
                    <p className="text-slate-200 font-semibold text-sm">gunasundari8088@gmail.com</p>
                  </div>
                </a>

                <div className="flex items-center gap-4 p-4 rounded-xl bg-white/3 border border-white/5">
                  <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center shrink-0">
                    <FiMapPin className="text-accent" size={18} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 mb-0.5 font-medium">Location</p>
                    <p className="text-slate-200 font-semibold text-sm">Bangalore, India 🇮🇳</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="glass-card p-6">
              <h4 className="text-sm font-bold text-slate-300 uppercase tracking-widest mb-5 flex items-center gap-2">
                <FiCode size={14} className="text-primary" />
                Find Me Online
              </h4>
              <div className="grid grid-cols-2 gap-3">
                {socialLinks.map(({ id, icon: Icon, label, href, color, description }) => (
                  <a
                    key={id}
                    id={id}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center gap-3 p-3 rounded-xl border border-white/10 text-slate-400 transition-all duration-300 ${color} hover:-translate-y-0.5`}
                  >
                    <Icon size={18} />
                    <div>
                      <p className="text-xs font-bold">{label}</p>
                      <p className="text-xs opacity-60">{description}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} className="glass-card p-8 space-y-5">
              <h3 className="text-xl font-bold text-white mb-2">Send a Message</h3>

              {/* Name */}
              <div>
                <label htmlFor="contact-name" className="block text-xs font-semibold text-slate-400 mb-2 uppercase tracking-wide">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className="form-input"
                />
              </div>

              {/* Email */}
              <div>
                <label htmlFor="contact-email" className="block text-xs font-semibold text-slate-400 mb-2 uppercase tracking-wide">
                  Email Address
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  className="form-input"
                />
              </div>

              {/* Message */}
              <div>
                <label htmlFor="contact-message" className="block text-xs font-semibold text-slate-400 mb-2 uppercase tracking-wide">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project or opportunity..."
                  className="form-input resize-none"
                />
              </div>

              {/* Submit */}
              <button
                id="contact-submit"
                type="submit"
                disabled={status === 'sending' || status === 'success'}
                className="w-full btn-primary justify-center disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {status === 'sending' ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                      className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
                    />
                    Sending...
                  </>
                ) : status === 'success' ? (
                  <>
                    <FiCheckCircle size={16} />
                    Message Sent!
                  </>
                ) : (
                  <>
                    <FiSend size={16} />
                    Send Message
                  </>
                )}
              </button>

              {status === 'success' && (
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center text-green-400 text-sm font-medium"
                >
                  ✅ Thanks! I'll get back to you soon.
                </motion.p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
