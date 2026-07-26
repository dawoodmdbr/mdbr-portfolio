import { useRef, useState, useLayoutEffect } from 'react'
import { motion } from 'framer-motion'
import type { PanInfo } from 'framer-motion'
import { stagger, fadeUp, viewport } from '../../animations/variants'
import { projects } from '../../data/projects'
import ProjectCard from '../ui/ProjectCard'
import { useCarousel } from '../../hooks/useCarousel'
import type { Project } from '../../types'

function chunk<T>(arr: T[], size: number): T[][] {
  const out: T[][] = []
  for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size))
  return out
}

export default function ProjectsSection() {
  const { cardsPerSlide, slide, slideCount, next, prev, goTo } = useCarousel(projects.length)
  const slides: Project[][] = chunk(projects, cardsPerSlide)
  const trackRef = useRef<HTMLDivElement>(null)
  const [trackWidth, setTrackWidth] = useState(0)

  useLayoutEffect(() => {
    const measure = () => {
      if (trackRef.current) setTrackWidth(trackRef.current.offsetWidth)
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [])

  const isMobile = cardsPerSlide === 1

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    const threshold = trackWidth * 0.2
    if (info.offset.x < -threshold || info.velocity.x < -500) {
      next()
    } else if (info.offset.x > threshold || info.velocity.x > 500) {
      prev()
    }
  }

  return (
    <section id="projects" className="snap-section projects-snap py-24">
      <div className="w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-16">

        {/* Header */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          className="flex flex-col gap-2 mb-10"
        >
          <motion.span variants={fadeUp} className="eyebrow">Projects</motion.span>
          <motion.h2 variants={fadeUp} className="heading">Things I've built.</motion.h2>
          <motion.p
            variants={fadeUp}
            className="text-base max-w-md"
            style={{ color: 'var(--muted)' }}
          >
            <span className="hidden lg:inline">Hover the image to preview links.</span>
            <span className="lg:hidden">Swipe to browse, tap the image for links.</span>
          </motion.p>
        </motion.div>

        {/* Carousel */}
        <div className="relative flex items-center gap-3">
          {/* Prev arrow — desktop */}
          <button
            onClick={prev}
            aria-label="Previous projects"
            className="hidden lg:flex flex-shrink-0 w-10 h-10 rounded-full items-center justify-center
                       transition-colors duration-200 hover:bg-white/5"
            style={{ border: '1px solid var(--border)', color: 'var(--white)' }}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>

          <div className="overflow-hidden flex-1" ref={trackRef}>
            <motion.div
              className="flex"
              drag={isMobile ? 'x' : false}
              dragElastic={0.15}
              dragMomentum={false}
              dragConstraints={{ left: -trackWidth * 1.15, right: trackWidth * 1.15 }}
              onDragEnd={handleDragEnd}
              animate={{ x: -slide * trackWidth }}
              transition={{ type: 'spring', stiffness: 300, damping: 32 }}
            >
              {slides.map((group, si) => (
                <div
                  key={si}
                  className="flex-shrink-0 grid grid-cols-1 lg:grid-cols-2 gap-4"
                  style={{ width: trackWidth || '100%' }}
                >
                  {group.map((project, pi) => (
                    <ProjectCard key={project.id} project={project} index={si * cardsPerSlide + pi} />
                  ))}
                </div>
              ))}
            </motion.div>
          </div>

          {/* Next arrow — desktop */}
          <button
            onClick={next}
            aria-label="Next projects"
            className="hidden lg:flex flex-shrink-0 w-10 h-10 rounded-full items-center justify-center
                       transition-colors duration-200 hover:bg-white/5"
            style={{ border: '1px solid var(--border)', color: 'var(--white)' }}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>

        {/* Mobile prev/next + dot indicators */}
        <div className="flex items-center justify-center gap-4 mt-6">
          <button
            onClick={prev}
            aria-label="Previous projects"
            className="lg:hidden w-9 h-9 rounded-full flex items-center justify-center
                       transition-colors duration-200 hover:bg-white/5"
            style={{ border: '1px solid var(--border)', color: 'var(--white)' }}
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>

          <div className="flex items-center gap-1.5">
            {Array.from({ length: slideCount }).map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                aria-label={`Go to slide ${i + 1}`}
                className="rounded-full transition-all duration-300"
                style={{
                  width: slide === i ? '18px' : '6px',
                  height: '6px',
                  background: slide === i ? 'var(--white)' : 'var(--subtle)',
                }}
              />
            ))}
          </div>

          <button
            onClick={next}
            aria-label="Next projects"
            className="lg:hidden w-9 h-9 rounded-full flex items-center justify-center
                       transition-colors duration-200 hover:bg-white/5"
            style={{ border: '1px solid var(--border)', color: 'var(--white)' }}
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>

      </div>
    </section>
  )
}
