import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import { FiCalendar, FiMapPin, FiAward } from 'react-icons/fi'

const educationData = [
  {
    degree: 'B.Tech – Computer Science & Engineering',
    institution: 'Siddharth Institute of Engineering and Technology',
    period: '2023 – 2026 (Expected)',
    score: 'CGPA: 8.37 / 10',
    scoreLabel: 'CGPA',
    icon: '🎓',
    color: 'from-primary to-secondary',
    borderColor: 'border-primary/40',
    glowColor: 'shadow-primary/20',
    badge: 'Current',
    badgeColor: 'bg-green-500/20 text-green-400 border-green-500/30',
    location: 'Andhra Pradesh, India',
    details: [
      'Specialization in Software Engineering & Full Stack Development',
      'Active member of coding club and tech communities',
      'Worked on ML & Web Development projects',
    ],
  },
  {
    degree: 'Diploma – Computer Science & Engineering',
    institution: 'The Oxford Polytechnic, Bangalore',
    period: '2018 – 2022',
    score: 'Percentage: 78%',
    scoreLabel: 'Score',
    icon: '📚',
    color: 'from-accent to-primary',
    borderColor: 'border-accent/40',
    glowColor: 'shadow-accent/20',
    badge: 'Completed',
    badgeColor: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
    location: 'Bangalore, India',
    details: [
      'Strong foundation in programming & computer fundamentals',
      'Developed practical skills in web technologies',
      'Completed multiple mini-projects in Python & web dev',
    ],
  },
]

export default function Education() {
  const { ref, inView } = useInView(0.1)

  return (
    <section id="education" className="relative py-28 overflow-hidden">
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div ref={ref} className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="tag-purple mb-4 inline-block">Academic Journey</span>
          <h2 className="section-title">
            My <span className="gradient-text">Education</span>
          </h2>
          <p className="section-subtitle">
            A strong academic foundation combined with hands-on technical experience
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-secondary to-accent rounded-full mx-auto" />
        </motion.div>

        {/* Timeline */}
        <div className="max-w-4xl mx-auto relative">
          {/* Vertical line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-secondary to-accent opacity-30 md:-translate-x-px" />

          <div className="space-y-12">
            {educationData.map((edu, i) => (
              <motion.div
                key={edu.degree}
                initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.7, delay: i * 0.2 }}
                className={`relative flex flex-col md:flex-row gap-8 md:gap-12 ${
                  i % 2 === 1 ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-6 md:left-1/2 -translate-x-1/2 flex items-center justify-center z-10 mt-6">
                  <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${edu.color} flex items-center justify-center text-xl shadow-lg ${edu.glowColor} shadow-xl border-2 border-navy`}>
                    {edu.icon}
                  </div>
                </div>

                {/* Spacer for md layout */}
                <div className="hidden md:block flex-1" />

                {/* Card */}
                <div className="flex-1 ml-16 md:ml-0">
                  <div className={`glass-card-hover p-6 border ${edu.borderColor}`}>
                    {/* Top row */}
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                      <div>
                        <h3 className="text-lg font-bold text-white mb-1">{edu.degree}</h3>
                        <p className="text-primary font-semibold text-sm">{edu.institution}</p>
                      </div>
                      <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${edu.badgeColor}`}>
                        {edu.badge}
                      </span>
                    </div>

                    {/* Meta info */}
                    <div className="flex flex-wrap gap-4 mb-5 text-sm text-slate-400">
                      <div className="flex items-center gap-1.5">
                        <FiCalendar size={13} className="text-slate-500" />
                        {edu.period}
                      </div>
                      <div className="flex items-center gap-1.5">
                        <FiMapPin size={13} className="text-slate-500" />
                        {edu.location}
                      </div>
                      <div className="flex items-center gap-1.5">
                        <FiAward size={13} className="text-accent" />
                        <span className="text-accent font-semibold">{edu.score}</span>
                      </div>
                    </div>

                    {/* Details */}
                    <ul className="space-y-2">
                      {edu.details.map((d) => (
                        <li key={d} className="flex items-start gap-2 text-sm text-slate-400">
                          <span className="text-primary mt-1 shrink-0">▹</span>
                          {d}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
