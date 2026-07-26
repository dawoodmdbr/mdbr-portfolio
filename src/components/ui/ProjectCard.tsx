import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { Project } from '../../types'
import ImageLightbox from './ImageLightbox'

interface Props { project: Project; index: number }

export default function ProjectCard({ project, index }: Props) {
  const [imgHov, setImgHov] = useState(false)
  const [imgErr, setImgErr] = useState(false)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState(0)

  const hasGallery = project.images.length > 1

  const openLightbox = () => {
    if (!hasGallery) return
    setLightboxIndex(0)
    setLightboxOpen(true)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ delay: index * 0.06, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="card flex flex-col overflow-hidden group hover:border-white/10 transition-colors duration-300"
    >
      {/* ── Image ─────────────────────────────────────────── */}
      <div
        className="relative overflow-hidden flex-shrink-0 aspect-video"
        onMouseEnter={() => setImgHov(true)}
        onMouseLeave={() => setImgHov(false)}
      >
        {imgErr ? (
          <div
            className="w-full h-full flex items-center justify-center"
            style={{ background: 'var(--surface)' }}
          >
            <span className="font-mono text-[0.65rem]" style={{ color: 'var(--subtle)' }}>
              img not found
            </span>
          </div>
        ) : (
          <img
            src={project.images[0]}
            alt={project.title}
            onError={() => setImgErr(true)}
            className="w-full h-full object-cover transition-transform duration-500"
            style={{
              transform: imgHov ? 'scale(1.05)' : 'scale(1)',
              transitionTimingFunction: 'cubic-bezier(0.16,1,0.3,1)',
            }}
          />
        )}

        {/* overlay */}
        <div
          className="absolute inset-0 transition-opacity duration-300"
          style={{
            background: 'linear-gradient(to bottom, rgba(0,0,0,0.1), rgba(8,8,8,0.72))',
            opacity: imgHov ? 0.1 : 1,
          }}
        />

        {/* tag badge */}
        {project.tag && (
          <div className="absolute bottom-2.5 left-3">
            <span
              className="font-mono text-[0.58rem] tracking-widest uppercase px-2 py-0.5 rounded-full"
              style={{
                background: 'rgba(8,8,8,0.85)',
                border: '1px solid var(--border)',
                color: 'var(--muted)',
                backdropFilter: 'blur(6px)',
              }}
            >
              {project.tag}
            </span>
          </div>
        )}

        {/* gallery / expand icon */}
        {hasGallery && (
          <AnimatePresence>
            {imgHov && (
              <motion.button
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={{ duration: 0.15 }}
                onClick={e => { e.stopPropagation(); openLightbox() }}
                aria-label="View gallery"
                className="absolute bottom-2.5 right-2.5 w-7 h-7 rounded-lg flex items-center justify-center
                           transition-transform duration-150 hover:scale-110"
                style={{
                  background: 'rgba(8,8,8,0.85)',
                  border: '1px solid var(--border)',
                  color: '#e8e8e8',
                  backdropFilter: 'blur(6px)',
                }}
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
                </svg>
              </motion.button>
            )}
          </AnimatePresence>
        )}

        {/* hover action buttons */}
        <AnimatePresence>
          {imgHov && (
            <motion.div
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.18 }}
              className="absolute top-2.5 right-2.5 flex gap-1.5"
            >
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={e => e.stopPropagation()}
                  className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[0.7rem] font-semibold
                             transition-transform duration-150 hover:scale-105"
                  style={{ background: 'rgba(255,255,255,0.95)', color: '#080808' }}
                >
                  <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                    <polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
                  </svg>
                  Live
                </a>
              )}
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={e => e.stopPropagation()}
                  className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[0.7rem] font-medium
                             transition-transform duration-150 hover:scale-105"
                  style={{
                    background: 'rgba(12,12,12,0.92)',
                    border: '1px solid rgba(255,255,255,0.14)',
                    color: '#e8e8e8',
                    backdropFilter: 'blur(6px)',
                  }}
                >
                  <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
                  </svg>
                  Code
                </a>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="flex flex-col gap-2.5 p-4">
        <h3 className="text-base font-semibold tracking-tight" style={{ color: 'var(--white)' }}>
          {project.title}
        </h3>
        <p
          className="font-mono text-[0.68rem] leading-relaxed tracking-tight"
          style={{ color: 'rgba(255,255,255,0.55)' }}
        >
          {project.techLine}
        </p>
        <p
          className="text-sm leading-relaxed"
          style={{ color: 'rgba(255,255,255,0.82)' }}
        >
          {project.descLine}
        </p>
      </div>

      {lightboxOpen && (
        <ImageLightbox
          images={project.images}
          index={lightboxIndex}
          alt={project.title}
          onClose={() => setLightboxOpen(false)}
          onIndexChange={setLightboxIndex}
        />
      )}
    </motion.div>
  )
}
