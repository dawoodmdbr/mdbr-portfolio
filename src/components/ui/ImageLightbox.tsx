import { useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface Props {
  images: string[]
  index: number
  alt: string
  onClose: () => void
  onIndexChange: (i: number) => void
}

export default function ImageLightbox({ images, index, alt, onClose, onIndexChange }: Props) {
  const prev = useCallback(() => {
    onIndexChange((index - 1 + images.length) % images.length)
  }, [index, images.length, onIndexChange])

  const next = useCallback(() => {
    onIndexChange((index + 1) % images.length)
  }, [index, images.length, onIndexChange])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose, prev, next])

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="fixed inset-0 z-[200] flex items-center justify-center p-6 sm:p-10"
        style={{ background: 'rgba(4,4,4,0.92)', backdropFilter: 'blur(6px)' }}
        onClick={e => { if (e.target === e.currentTarget) onClose() }}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-5 right-5 w-10 h-10 rounded-full flex items-center justify-center
                     transition-colors duration-200 hover:bg-white/10"
          style={{ border: '1px solid var(--border)', color: 'var(--white)' }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        {/* Counter */}
        {images.length > 1 && (
          <span
            className="absolute top-6 left-1/2 -translate-x-1/2 font-mono text-xs tracking-widest px-3 py-1.5 rounded-full"
            style={{ background: 'rgba(20,20,20,0.85)', border: '1px solid var(--border)', color: 'var(--muted)' }}
          >
            {index + 1} / {images.length}
          </span>
        )}

        {/* Prev arrow */}
        {images.length > 1 && (
          <button
            onClick={e => { e.stopPropagation(); prev() }}
            aria-label="Previous image"
            className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full
                       flex items-center justify-center transition-colors duration-200 hover:bg-white/10"
            style={{ border: '1px solid var(--border)', color: 'var(--white)', background: 'rgba(20,20,20,0.7)' }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>
        )}

        {/* Next arrow */}
        {images.length > 1 && (
          <button
            onClick={e => { e.stopPropagation(); next() }}
            aria-label="Next image"
            className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full
                       flex items-center justify-center transition-colors duration-200 hover:bg-white/10"
            style={{ border: '1px solid var(--border)', color: 'var(--white)', background: 'rgba(20,20,20,0.7)' }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        )}

        {/* Image */}
        <AnimatePresence mode="wait">
          <motion.img
            key={index}
            src={images[index]}
            alt={alt}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="max-w-full max-h-full object-contain rounded-lg"
            onClick={e => e.stopPropagation()}
          />
        </AnimatePresence>
      </motion.div>
    </AnimatePresence>
  )
}
