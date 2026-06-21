import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { FiArrowDown, FiGithub, FiLinkedin, FiDownload, FiMail, FiCode } from 'react-icons/fi'

const TYPING_TITLES = [
  'Software Engineer',
  'Full Stack Developer',
  'Computer Science Student',
  'Python Developer',
  'React Developer',
]

function useTypingEffect(titles) {
  const [displayed, setDisplayed] = useState('')
  const [titleIdx, setTitleIdx] = useState(0)
  const [charIdx, setCharIdx] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = titles[titleIdx]
    const speed = deleting ? 40 : 80
    const pause = deleting ? 400 : 1800

    const timeout = setTimeout(() => {
      if (!deleting) {
        if (charIdx < current.length) {
          setDisplayed(current.slice(0, charIdx + 1))
          setCharIdx(c => c + 1)
        } else {
          setTimeout(() => setDeleting(true), pause)
        }
      } else {
        if (charIdx > 0) {
          setDisplayed(current.slice(0, charIdx - 1))
          setCharIdx(c => c - 1)
        } else {
          setDeleting(false)
          setTitleIdx(i => (i + 1) % titles.length)
        }
      }
    }, speed)

    return () => clearTimeout(timeout)
  }, [charIdx, deleting, titleIdx, titles])

  return displayed
}

const floatingTech = ['Python', 'React', 'Node.js', 'MongoDB', 'SQL', 'ML', 'REST API', 'Git']

export default function Hero() {
  const typedTitle = useTypingEffect(TYPING_TITLES)

  const scrollToNext = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
  }

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden bg-grid"
    >
      {/* Background orbs */}
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <div className="orb orb-3" />

      {/* Mesh gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-navy via-navy/95 to-navy/80 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 py-32 md:py-0 w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left: Text */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="order-2 md:order-1"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 text-primary text-sm font-medium mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              Available for Opportunities
            </motion.div>

            {/* Name */}
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black leading-tight mb-4">
              <span className="text-white">Mekala</span>
              <br />
              <span className="gradient-text">Gunasundari</span>
            </h1>

            {/* Typing Title */}
            <div className="h-10 mb-6 flex items-center">
              <span className="text-xl md:text-2xl font-semibold text-slate-300">
                {typedTitle}
                <span className="cursor text-primary ml-0.5">|</span>
              </span>
            </div>

            {/* Tagline */}
            <p className="text-slate-400 text-lg leading-relaxed mb-10 max-w-lg">
              Building{' '}
              <span className="text-accent font-semibold">scalable web applications</span>{' '}
              and{' '}
              <span className="text-secondary-light font-semibold">intelligent software solutions</span>
              {' '}that make a difference.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 mb-12">
              <button
                id="hero-view-projects"
                onClick={() => scrollTo('projects')}
                className="btn-primary"
              >
                <FiCode />
                View Projects
              </button>
              <a
                id="hero-download-resume"
                href="#"
                className="btn-outline"
                onClick={(e) => e.preventDefault()}
              >
                <FiDownload />
                Download Resume
              </a>
              <button
                id="hero-contact"
                onClick={() => scrollTo('contact')}
                className="btn-ghost"
              >
                <FiMail />
                Contact Me
              </button>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-6">
              <span className="text-slate-500 text-sm">Find me on</span>
              <div className="flex gap-4">
                {[
                  { icon: FiGithub, href: 'https://github.com/', label: 'GitHub' },
                  { icon: FiLinkedin, href: 'https://linkedin.com/', label: 'LinkedIn' },
                ].map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="w-10 h-10 rounded-xl glass-card flex items-center justify-center text-slate-400 hover:text-primary hover:border-primary/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-glow"
                  >
                    <Icon size={18} />
                  </a>
                ))}
              </div>
              <div className="h-px flex-1 bg-gradient-to-r from-white/10 to-transparent" />
            </div>
          </motion.div>

          {/* Right: Photo Placeholder */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
            className="order-1 md:order-2 flex justify-center"
          >
            <div className="relative">
              {/* Outer glow ring */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary via-secondary to-accent opacity-20 blur-2xl animate-pulse-slow scale-110" />

              {/* Rotating dashed ring */}
              <div className="absolute inset-0 rounded-full border-2 border-dashed border-primary/30 animate-spin-slow" />

              {/* Floating tech badges */}
              {floatingTech.map((tech, i) => {
                const angle = (i / floatingTech.length) * 360
                const rad = (angle * Math.PI) / 180
                const r = 170
                const x = Math.cos(rad) * r
                const y = Math.sin(rad) * r
                return (
                  <motion.div
                    key={tech}
                    className="absolute text-xs font-mono font-semibold px-2 py-1 rounded-lg bg-navy-800/90 border border-white/10 text-slate-300 whitespace-nowrap"
                    style={{
                      left: `calc(50% + ${x}px)`,
                      top: `calc(50% + ${y}px)`,
                      transform: 'translate(-50%, -50%)',
                    }}
                    animate={{ y: [0, -6, 0] }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      delay: i * 0.3,
                      ease: 'easeInOut',
                    }}
                  >
                    {tech}
                  </motion.div>
                )
              })}

              {/* Photo circle */}
              <div className="relative w-64 h-64 md:w-72 md:h-72 lg:w-80 lg:h-80 rounded-full overflow-hidden border-2 border-white/10 shadow-2xl z-10">
                {/* Gradient placeholder */}
                <div className="absolute inset-0 bg-gradient-to-br from-navy-800 via-primary/10 to-secondary/20 flex flex-col items-center justify-center gap-3 p-6">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary/30 to-secondary/30 flex items-center justify-center border-2 border-white/10">
                    <svg className="w-10 h-10 text-slate-500" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z"/>
                    </svg>
                  </div>
                  <p className="text-slate-500 text-xs text-center font-medium leading-relaxed">
                    📷 Upload Professional<br />Photo Here
                  </p>
                  <span className="text-primary/60 text-xs font-mono">profile.jpg</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer"
          onClick={scrollToNext}
        >
          <span className="text-slate-500 text-xs tracking-widest uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <FiArrowDown className="text-slate-500" size={20} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
