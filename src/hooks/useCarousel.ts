import { useState, useEffect, useCallback } from 'react'

/**
 * Tracks how many cards should be visible per slide based on viewport width,
 * and exposes slide index state with wrap-around (infinite loop) navigation.
 */
export function useCarousel(totalItems: number, desktopBreakpoint = 1024) {
  const [cardsPerSlide, setCardsPerSlide] = useState(() =>
    typeof window !== 'undefined' && window.innerWidth >= desktopBreakpoint ? 2 : 1
  )
  const [slide, setSlide] = useState(0)

  useEffect(() => {
    const onResize = () => {
      setCardsPerSlide(window.innerWidth >= desktopBreakpoint ? 2 : 1)
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [desktopBreakpoint])

  const slideCount = Math.max(1, Math.ceil(totalItems / cardsPerSlide))

  // Clamp slide index whenever slideCount changes (e.g. breakpoint change)
  useEffect(() => {
    setSlide(s => (s >= slideCount ? 0 : s))
  }, [slideCount])

  const next = useCallback(() => {
    setSlide(s => (s + 1) % slideCount)
  }, [slideCount])

  const prev = useCallback(() => {
    setSlide(s => (s - 1 + slideCount) % slideCount)
  }, [slideCount])

  const goTo = useCallback((i: number) => {
    setSlide(((i % slideCount) + slideCount) % slideCount)
  }, [slideCount])

  return { cardsPerSlide, slide, slideCount, next, prev, goTo }
}
