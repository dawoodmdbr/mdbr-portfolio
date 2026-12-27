import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { navSections } from '../../data/nav'

interface Props { onNav: (id: string) => void }

export default function TopNav({ onNav }: Props) {
  const [open, setOpen] = useState(false)

  const handleNav = (id: string) => {
    onNav(id)
    setOpen(false)
  }

  return (
    <motion.header
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50"
    >
      <div
        className="flex items-center justify-between px-6 sm:px-8 py-5"
        style={{ background: 'linear-gradient(to bottom, var(--bg) 65%, transparent)' }}
      >
        {/* MDBR Logo */}
        <button
          onClick={() => handleNav('hero')}
          className="group"
          aria-label="Back to top"
        >
          <span
            className="font-mono font-bold text-sm tracking-[0.22em] text-white uppercase
                       transition-opacity duration-200 group-hover:opacity-60"
          >
            MDBR
          </span>
        </button>

        {/* Right actions — desktop only */}
        <div className="hidden lg:flex items-center gap-4">
          <a
            href="/resume.pdf"
            download
            className="font-mono text-xs tracking-widest uppercase
                       text-white/40 hover:text-white/80 transition-colors duration-200"
          >
            Resume ↓
          </a>
          <span className="w-px h-3 bg-white/10" />
          <a
            href="https://github.com/dawoodmdbr"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs tracking-widest uppercase
                       text-white/40 hover:text-white/80 transition-colors duration-200"
          >
            GitHub
          </a>
        </div>

        {/* Hamburger — mobile only */}
        <button
          onClick={() => setOpen(o => !o)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          className="lg:hidden w-9 h-9 flex items-center justify-center rounded-lg"
          style={{ border: '1px solid var(--border)' }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" style={{ color: 'var(--white)' }}>
            {open ? (
              <><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></>
            ) : (
              <><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" /></>
            )}
          </svg>
        </button>
      </div>

      {/* Mobile dropdown panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden mx-6 mt-1 rounded-xl overflow-hidden glass"
          >
            <div className="flex flex-col py-2">
              {navSections.map(sec => (
                <button
                  key={sec.id}
                  onClick={() => handleNav(sec.id)}
                  className="text-left px-5 py-3 font-mono text-xs tracking-widest uppercase
                             transition-colors duration-150 hover:bg-white/5"
                  style={{ color: 'var(--white)' }}
                >
                  {sec.label}
                </button>
              ))}
              <div className="rule my-1 mx-5" style={{ width: 'auto' }} />
              <div className="flex items-center gap-4 px-5 py-3">
                <a
                  href="/resume.pdf"
                  download
                  className="font-mono text-xs tracking-widest uppercase text-white/40 hover:text-white/80 transition-colors duration-200"
                >
                  Resume ↓
                </a>
                <a
                  href="https://github.com/dawoodmdbr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs tracking-widest uppercase text-white/40 hover:text-white/80 transition-colors duration-200"
                >
                  GitHub
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
