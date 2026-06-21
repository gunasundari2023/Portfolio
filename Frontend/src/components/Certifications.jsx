import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import { FiAward, FiExternalLink } from 'react-icons/fi'

const certifications = [
  {
    id: 'nptel-python',
    title: 'The Joy of Computing Using Python',
    issuer: 'NPTEL',
    issuerFull: 'National Programme on Technology Enhanced Learning',
    description:
      'Comprehensive course covering Python programming fundamentals, data manipulation, problem-solving, and computational thinking.',
    category: 'Programming',
    date: '2022',
    gradient: 'from-orange-500 to-amber-600',
    borderColor: 'border-orange-500/30',
    badgeColor: 'bg-orange-500/10 text-orange-400 border-orange-500/30',
    logo: '🎓',
    credentialId: 'NPTEL-PY-001',
  },
  {
    id: 'hackerrank-python',
    title: 'Python (Basic)',
    issuer: 'HackerRank',
    issuerFull: 'HackerRank Certification',
    description:
      'Verified proficiency in Python fundamentals including data types, control flow, functions, and object-oriented programming concepts.',
    category: 'Python',
    date: '2023',
    gradient: 'from-green-500 to-emerald-600',
    borderColor: 'border-green-500/30',
    badgeColor: 'bg-green-500/10 text-green-400 border-green-500/30',
    logo: '🏆',
    credentialId: 'HR-PY-BASIC',
  },
  {
    id: 'hackerrank-sql',
    title: 'SQL (Advanced)',
    issuer: 'HackerRank',
    issuerFull: 'HackerRank Certification',
    description:
      'Advanced SQL certification covering complex queries, joins, subqueries, window functions, and database optimization techniques.',
    category: 'Database',
    date: '2023',
    gradient: 'from-blue-500 to-cyan-600',
    borderColor: 'border-blue-500/30',
    badgeColor: 'bg-blue-500/10 text-blue-400 border-blue-500/30',
    logo: '⚡',
    credentialId: 'HR-SQL-ADV',
  },
]

function CertCard({ cert, index, inView }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.12 }}
      className={`glass-card-hover border ${cert.borderColor} overflow-hidden relative`}
    >
      {/* Top gradient strip */}
      <div className={`h-1 w-full bg-gradient-to-r ${cert.gradient}`} />

      <div className="p-7">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 mb-5">
          <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl bg-white/5 border border-white/10 shrink-0">
            {cert.logo}
          </div>
          <div className="flex-1">
            <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${cert.badgeColor} mb-2 inline-block`}>
              {cert.category}
            </span>
            <div className="flex items-center gap-2">
              <FiAward className="text-yellow-400 shrink-0" size={14} />
              <span className="text-slate-500 text-xs font-medium">{cert.issuer}</span>
            </div>
          </div>
        </div>

        {/* Title */}
        <h3 className="text-base font-bold text-white mb-2 leading-snug">{cert.title}</h3>
        <p className="text-slate-500 text-xs mb-1 font-medium">{cert.issuerFull}</p>

        <p className="text-slate-400 text-sm leading-relaxed mt-3 mb-5">{cert.description}</p>

        {/* Footer */}
        <div className="flex items-center justify-between">
          <div className="text-xs text-slate-600 font-mono">
            ID: {cert.credentialId} · {cert.date}
          </div>
          <a
            id={`cert-${cert.id}-link`}
            href="#"
            onClick={(e) => e.preventDefault()}
            className="flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-white transition-colors group"
          >
            Verify
            <FiExternalLink size={11} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </div>
      </div>
    </motion.div>
  )
}

export default function Certifications() {
  const { ref, inView } = useInView(0.1)

  return (
    <section id="certifications" className="relative py-28 overflow-hidden">
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div ref={ref} className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="tag-cyan mb-4 inline-block">Achievements</span>
          <h2 className="section-title">
            Licenses & <span className="gradient-text">Certifications</span>
          </h2>
          <p className="section-subtitle">
            Verified credentials demonstrating continuous learning and skill validation
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-accent to-primary rounded-full mx-auto" />
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {certifications.map((cert, i) => (
            <CertCard key={cert.id} cert={cert} index={i} inView={inView} />
          ))}
        </div>

        {/* Bottom decorative text */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          className="text-center text-slate-600 text-sm mt-12 font-mono"
        >
          // Continuously learning & growing 🚀
        </motion.p>
      </div>
    </section>
  )
}
