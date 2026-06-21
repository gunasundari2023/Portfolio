import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import { FiUser, FiZap, FiTarget, FiCoffee } from 'react-icons/fi'

const stats = [
  { value: '8.37', label: 'CGPA', icon: FiTarget, color: 'text-primary' },
  { value: '2+', label: 'Projects Built', icon: FiZap, color: 'text-accent' },
  { value: '3+', label: 'Certifications', icon: FiUser, color: 'text-secondary-light' },
  { value: '∞', label: 'Cups of Coffee', icon: FiCoffee, color: 'text-yellow-400' },
]

const highlights = [
  { label: 'Languages', value: 'Python · JavaScript · SQL' },
  { label: 'Frameworks', value: 'React · Node.js · Express.js' },
  { label: 'Databases', value: 'MySQL · MongoDB' },
  { label: 'Interests', value: 'ML · NLP · Full Stack Dev' },
]

export default function About() {
  const { ref, inView } = useInView(0.15)

  return (
    <section id="about" className="relative py-28 overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div ref={ref} className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="tag-cyan mb-4 inline-block">Who I Am</span>
          <h2 className="section-title">
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent rounded-full mx-auto mt-4" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Main content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <div className="glass-card p-8 mb-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
                  <FiUser className="text-primary" size={20} />
                </div>
                <h3 className="text-xl font-bold text-white">Professional Summary</h3>
              </div>
              <p className="text-slate-400 leading-relaxed text-base mb-6">
                Computer Science Engineering student with strong fundamentals in{' '}
                <span className="text-primary font-semibold">software development</span>,{' '}
                <span className="text-accent font-semibold">object-oriented programming</span>, machine learning basics, and{' '}
                <span className="text-secondary-light font-semibold">full-stack web development</span>.
              </p>
              <p className="text-slate-400 leading-relaxed text-base mb-8">
                Skilled in Python, JavaScript, SQL, React, Node.js, Express.js, MySQL, MongoDB, REST APIs, and NLP concepts.
                Seeking opportunities to build impactful software solutions that drive real-world impact.
              </p>

              {/* Quick facts */}
              <div className="grid grid-cols-2 gap-3">
                {highlights.map(({ label, value }) => (
                  <div key={label} className="bg-white/5 rounded-xl p-3 border border-white/5">
                    <p className="text-xs text-slate-500 mb-1 font-medium uppercase tracking-wide">{label}</p>
                    <p className="text-sm text-slate-200 font-semibold">{value}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA row */}
            <div className="flex flex-wrap gap-3">
              <a
                href="#"
                onClick={(e) => e.preventDefault()}
                className="btn-primary text-sm"
              >
                Download Resume
              </a>
              <button
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-ghost text-sm"
              >
                Get in Touch
              </button>
            </div>
          </motion.div>

          {/* Right: Stats */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex flex-col gap-6"
          >
            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map(({ value, label, icon: Icon, color }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                  className="glass-card-hover p-6 flex flex-col items-center text-center"
                >
                  <div className={`${color} mb-2`}>
                    <Icon size={24} />
                  </div>
                  <div className={`text-3xl font-black ${color} mb-1`}>{value}</div>
                  <div className="text-slate-500 text-xs font-medium uppercase tracking-wide">{label}</div>
                </motion.div>
              ))}
            </div>

            {/* Decorative code snippet */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="glass-card p-6 font-mono text-sm"
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-red-500/70" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
                <div className="w-3 h-3 rounded-full bg-green-500/70" />
                <span className="text-slate-600 text-xs ml-2">profile.js</span>
              </div>
              <div className="space-y-1 text-xs">
                <p><span className="text-purple-400">const</span> <span className="text-primary">gunasundari</span> <span className="text-white">=</span> {'{'}</p>
                <p className="ml-4"><span className="text-accent">name</span><span className="text-white">:</span> <span className="text-green-400">'Mekala Gunasundari'</span>,</p>
                <p className="ml-4"><span className="text-accent">role</span><span className="text-white">:</span> <span className="text-green-400">'Full Stack Developer'</span>,</p>
                <p className="ml-4"><span className="text-accent">location</span><span className="text-white">:</span> <span className="text-green-400">'Bangalore, India'</span>,</p>
                <p className="ml-4"><span className="text-accent">passion</span><span className="text-white">:</span> <span className="text-green-400">'Building cool things'</span>,</p>
                <p className="ml-4"><span className="text-accent">available</span><span className="text-white">:</span> <span className="text-yellow-400">true</span></p>
                <p>{'}'}</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
