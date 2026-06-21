import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import {
  SiPython, SiJavascript, SiMysql, SiHtml5, SiCss, SiReact,
  SiNodedotjs, SiExpress, SiMongodb, SiGit, SiVscodium,
} from 'react-icons/si'
import { FiCode, FiLayout, FiServer, FiDatabase, FiCpu, FiBook, FiTool } from 'react-icons/fi'
import { TbBrandOpenai } from 'react-icons/tb'

const skillCategories = [
  {
    title: 'Programming Languages',
    icon: FiCode,
    color: 'from-blue-500 to-blue-600',
    glow: 'shadow-blue-500/20',
    borderColor: 'border-blue-500/30',
    skills: [
      { name: 'Python', icon: SiPython, level: 88, color: '#3B82F6' },
      { name: 'JavaScript', icon: SiJavascript, level: 82, color: '#F59E0B' },
      { name: 'SQL', icon: SiMysql, level: 80, color: '#06B6D4' },
    ],
  },
  {
    title: 'Frontend',
    icon: FiLayout,
    color: 'from-cyan-500 to-cyan-600',
    glow: 'shadow-cyan-500/20',
    borderColor: 'border-cyan-500/30',
    skills: [
      { name: 'HTML5', icon: SiHtml5, level: 90, color: '#F97316' },
      { name: 'CSS3', icon: SiCss, level: 85, color: '#3B82F6' },
      { name: 'React.js', icon: SiReact, level: 78, color: '#06B6D4' },
    ],
  },
  {
    title: 'Backend',
    icon: FiServer,
    color: 'from-green-500 to-emerald-600',
    glow: 'shadow-green-500/20',
    borderColor: 'border-green-500/30',
    skills: [
      { name: 'Node.js', icon: SiNodedotjs, level: 75, color: '#22C55E' },
      { name: 'Express.js', icon: SiExpress, level: 73, color: '#94A3B8' },
      { name: 'REST APIs', icon: FiServer, level: 78, color: '#6366F1' },
    ],
  },
  {
    title: 'Databases',
    icon: FiDatabase,
    color: 'from-orange-500 to-amber-600',
    glow: 'shadow-orange-500/20',
    borderColor: 'border-orange-500/30',
    skills: [
      { name: 'MySQL', icon: SiMysql, level: 80, color: '#06B6D4' },
      { name: 'MongoDB', icon: SiMongodb, level: 72, color: '#22C55E' },
    ],
  },
  {
    title: 'Machine Learning',
    icon: FiCpu,
    color: 'from-purple-500 to-violet-600',
    glow: 'shadow-purple-500/20',
    borderColor: 'border-purple-500/30',
    skills: [
      { name: 'NLP Basics', icon: TbBrandOpenai, level: 70, color: '#A855F7' },
      { name: 'Text Classification', icon: FiCpu, level: 65, color: '#8B5CF6' },
    ],
  },
  {
    title: 'Core Concepts',
    icon: FiBook,
    color: 'from-pink-500 to-rose-600',
    glow: 'shadow-pink-500/20',
    borderColor: 'border-pink-500/30',
    skills: [
      { name: 'OOP', icon: FiCode, level: 85, color: '#EC4899' },
      { name: 'CRUD Operations', icon: FiDatabase, level: 88, color: '#F43F5E' },
      { name: 'Data Structures', icon: FiBook, level: 78, color: '#FB7185' },
    ],
  },
  {
    title: 'Tools',
    icon: FiTool,
    color: 'from-slate-400 to-slate-500',
    glow: 'shadow-slate-500/20',
    borderColor: 'border-slate-500/30',
    skills: [
      { name: 'Git', icon: SiGit, level: 80, color: '#F97316' },
      { name: 'VS Code', icon: SiVscodium, level: 90, color: '#3B82F6' },
    ],
  },
]

function SkillBar({ name, icon: Icon, level, color, inView }) {
  return (
    <div className="group">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <Icon className="text-base" style={{ color }} />
          <span className="text-sm font-medium text-slate-300">{name}</span>
        </div>
        <span className="text-xs font-mono text-slate-500 group-hover:text-slate-300 transition-colors">
          {level}%
        </span>
      </div>
      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1.2, ease: 'easeOut', delay: 0.3 }}
          className="h-full rounded-full"
          style={{ background: `linear-gradient(to right, ${color}99, ${color})` }}
        />
      </div>
    </div>
  )
}

function SkillCard({ category, inView, index }) {
  const Icon = category.icon
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className={`glass-card-hover p-6 border ${category.borderColor}`}
    >
      {/* Header */}
      <div className="flex items-center gap-3 mb-5">
        <div className={`w-9 h-9 rounded-lg bg-gradient-to-br ${category.color} flex items-center justify-center shadow-lg ${category.glow}`}>
          <Icon className="text-white" size={17} />
        </div>
        <h3 className="font-bold text-white text-sm">{category.title}</h3>
      </div>

      {/* Skills */}
      <div className="space-y-4">
        {category.skills.map((skill) => (
          <SkillBar key={skill.name} {...skill} inView={inView} />
        ))}
      </div>
    </motion.div>
  )
}

export default function Skills() {
  const { ref, inView } = useInView(0.1)

  return (
    <section id="skills" className="relative py-28 bg-navy-800/30 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-grid opacity-50 pointer-events-none" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl pointer-events-none" />

      <div ref={ref} className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="tag mb-4 inline-block">My Arsenal</span>
          <h2 className="section-title">
            Skills & <span className="gradient-text">Technologies</span>
          </h2>
          <p className="section-subtitle">
            A comprehensive toolkit built through hands-on projects and continuous learning
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent rounded-full mx-auto" />
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {skillCategories.map((category, i) => (
            <SkillCard key={category.title} category={category} inView={inView} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
