import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import { FiGithub, FiExternalLink, FiCpu, FiDatabase, FiArrowRight } from 'react-icons/fi'

const projects = [
  {
    id: 'review-detection',
    title: 'Deceptive Review Detection',
    subtitle: 'Machine Learning · NLP',
    description:
      'Built a machine learning model to identify fake online reviews using NLP techniques. Applied advanced text preprocessing and feature engineering to achieve high accuracy in fake review classification.',
    longDesc:
      'This project tackles the growing problem of fake online reviews by applying Natural Language Processing (NLP) and Machine Learning techniques. The pipeline includes data preprocessing, tokenization, feature extraction using TF-IDF, and model evaluation with multiple classifiers.',
    tags: ['Python', 'NLP', 'Machine Learning', 'Scikit-learn', 'NLTK', 'TF-IDF'],
    icon: FiCpu,
    gradient: 'from-purple-600 to-indigo-700',
    borderColor: 'border-purple-500/30',
    accentColor: 'text-purple-400',
    badgeColor: 'bg-purple-500/10 text-purple-400 border-purple-500/30',
    highlights: [
      'NLP preprocessing & tokenization',
      'Feature extraction with TF-IDF',
      'Accuracy & precision evaluation',
      'Multiple ML model comparison',
    ],
    github: 'https://github.com/',
    demo: '#',
    featured: true,
  },
  {
    id: 'student-management',
    title: 'Student Management System',
    subtitle: 'Full Stack · OOP',
    description:
      'Developed a comprehensive student record management application with modular OOP architecture. Focused on maintainability, scalability, and clean code principles.',
    longDesc:
      'A full-featured student management system implementing CRUD operations with clean OOP design patterns. Designed with scalability in mind, allowing easy extension for new modules like attendance tracking, grading, and reporting.',
    tags: ['Python', 'OOP', 'CRUD', 'Data Structures', 'File Handling'],
    icon: FiDatabase,
    gradient: 'from-cyan-600 to-blue-700',
    borderColor: 'border-cyan-500/30',
    accentColor: 'text-cyan-400',
    badgeColor: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30',
    highlights: [
      'Modular OOP architecture',
      'Full CRUD operations',
      'Scalable & maintainable design',
      'Clean code principles',
    ],
    github: 'https://github.com/',
    demo: '#',
    featured: false,
  },
]

function ProjectCard({ project, index, inView }) {
  const [expanded, setExpanded] = useState(false)
  const Icon = project.icon

  return (
    <motion.article
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className={`glass-card border ${project.borderColor} overflow-hidden group hover:-translate-y-1 transition-all duration-300`}
      style={{
        boxShadow: expanded ? '0 20px 60px rgba(0,0,0,0.3)' : undefined,
      }}
    >
      {/* Card top gradient bar */}
      <div className={`h-1 w-full bg-gradient-to-r ${project.gradient}`} />

      {/* Card header */}
      <div className={`p-8 bg-gradient-to-br ${project.gradient} relative overflow-hidden`}>
        <div className="absolute inset-0 opacity-10 bg-grid" />
        <div className="relative z-10 flex items-start justify-between">
          <div>
            {project.featured && (
              <span className="inline-flex items-center gap-1 text-xs font-bold text-yellow-300 bg-yellow-500/20 border border-yellow-500/30 px-2 py-0.5 rounded-full mb-3">
                ⭐ Featured Project
              </span>
            )}
            <h3 className="text-xl font-bold text-white mb-1">{project.title}</h3>
            <p className="text-white/70 text-sm font-medium">{project.subtitle}</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-white/10 backdrop-blur-sm flex items-center justify-center border border-white/20">
            <Icon className="text-white" size={22} />
          </div>
        </div>
      </div>

      {/* Card body */}
      <div className="p-8">
        <p className="text-slate-400 text-sm leading-relaxed mb-6">{project.description}</p>

        {/* Highlights */}
        <div className="grid grid-cols-2 gap-2 mb-6">
          {project.highlights.map((h) => (
            <div key={h} className="flex items-center gap-2 text-xs text-slate-400">
              <span className={`${project.accentColor} shrink-0`}>▹</span>
              {h}
            </div>
          ))}
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-6">
          {project.tags.map((tag) => (
            <span key={tag} className={`text-xs font-medium px-2.5 py-1 rounded-full border ${project.badgeColor}`}>
              {tag}
            </span>
          ))}
        </div>

        {/* Expandable details */}
        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <p className="text-slate-400 text-sm leading-relaxed mb-6 p-4 bg-white/3 rounded-xl border border-white/5">
                {project.longDesc}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Actions */}
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div className="flex gap-3">
            <a
              id={`${project.id}-github`}
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm font-semibold text-slate-400 hover:text-white border border-white/10 hover:border-white/30 px-4 py-2 rounded-xl transition-all duration-300 hover:bg-white/5"
            >
              <FiGithub size={15} />
              GitHub
            </a>
            <a
              id={`${project.id}-demo`}
              href={project.demo}
              onClick={(e) => e.preventDefault()}
              className={`flex items-center gap-2 text-sm font-semibold ${project.accentColor} border ${project.borderColor} px-4 py-2 rounded-xl transition-all duration-300 hover:bg-white/5`}
            >
              <FiExternalLink size={15} />
              Live Demo
            </a>
          </div>
          <button
            onClick={() => setExpanded(!expanded)}
            className={`text-xs font-medium ${project.accentColor} flex items-center gap-1 hover:opacity-80 transition-opacity`}
          >
            {expanded ? 'Less' : 'More details'}
            <FiArrowRight
              size={12}
              className={`transition-transform duration-300 ${expanded ? 'rotate-90' : ''}`}
            />
          </button>
        </div>
      </div>
    </motion.article>
  )
}

export default function Projects() {
  const { ref, inView } = useInView(0.1)

  return (
    <section id="projects" className="relative py-28 bg-navy-800/30 overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-30 pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div ref={ref} className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="tag mb-4 inline-block">My Work</span>
          <h2 className="section-title">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="section-subtitle">
            Real-world projects showcasing my technical skills and problem-solving abilities
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary rounded-full mx-auto" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} inView={inView} />
          ))}
        </div>

        {/* GitHub CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-16"
        >
          <p className="text-slate-500 text-sm mb-4">Want to see more of my work?</p>
          <a
            href="https://github.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline inline-flex"
          >
            <FiGithub />
            View All on GitHub
          </a>
        </motion.div>
      </div>
    </section>
  )
}
