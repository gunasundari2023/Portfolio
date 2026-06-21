import { FiGithub, FiLinkedin, FiMail, FiHeart, FiCode } from 'react-icons/fi'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative border-t border-white/5 bg-navy-800/50 overflow-hidden">
      {/* Top gradient line */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-primary/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Brand */}
          <div className="flex flex-col items-center md:items-start gap-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <FiCode className="text-white text-sm" />
              </div>
              <span className="font-bold text-white">Mekala Gunasundari</span>
            </div>
            <p className="text-slate-500 text-sm text-center md:text-left">
              Software Engineer · Full Stack Developer · CS Student
            </p>
          </div>

          {/* Nav links */}
          <nav className="flex flex-wrap justify-center gap-6">
            {['Home', 'About', 'Skills', 'Projects', 'Contact'].map((item) => (
              <button
                key={item}
                onClick={() =>
                  document.getElementById(item.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })
                }
                className="text-slate-500 hover:text-white text-sm transition-colors duration-200"
              >
                {item}
              </button>
            ))}
          </nav>

          {/* Social */}
          <div className="flex items-center gap-3">
            {[
              { icon: FiGithub, href: 'https://github.com/', label: 'GitHub' },
              { icon: FiLinkedin, href: 'https://linkedin.com/', label: 'LinkedIn' },
              { icon: FiMail, href: 'mailto:gunasundari8088@gmail.com', label: 'Email' },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                aria-label={label}
                className="w-9 h-9 rounded-xl glass-card flex items-center justify-center text-slate-500 hover:text-primary hover:border-primary/30 transition-all duration-300 hover:-translate-y-0.5"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-10 pt-6 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-slate-600 text-sm text-center">
            © {currentYear} Mekala Gunasundari. All Rights Reserved.
          </p>
          <p className="text-slate-700 text-xs flex items-center gap-1.5">
            Crafted with{' '}
            <FiHeart className="text-red-500 animate-pulse-slow" size={12} />
            {' '}using React & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  )
}
