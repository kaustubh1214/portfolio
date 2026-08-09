import { useEffect, useRef, useState } from 'react'

/**
 * Reveals an element once it scrolls into view.
 * Returns [ref, isRevealed] — pair with the `.reveal` / `.is-in` classes.
 */
export function useReveal(options) {
  const ref = useRef(null)
  const [revealed, setRevealed] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (typeof IntersectionObserver === 'undefined') {
      setRevealed(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setRevealed(true)
            observer.disconnect()
          }
        })
      },
      // threshold 0 keeps tall sections reliable — any sliver entering reveals
      { threshold: 0, rootMargin: '0px 0px -8% 0px', ...options }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [options])

  return [ref, revealed]
}

/** Inline animation-delay for staggered children inside a revealed block. */
export function stagger(index) {
  return { animationDelay: `${index * 70}ms` }
}

/** Tracks which `[data-index]` section is currently in view. */
export function useActiveSection() {
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const sections = document.querySelectorAll('[data-index]')
    if (!sections.length || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          const idx = Number(entry.target.getAttribute('data-index'))
          if (!Number.isNaN(idx)) setActiveIndex(idx)
        })
      },
      { threshold: 0.15, rootMargin: '-12% 0px -40% 0px' }
    )

    sections.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return activeIndex
}

/** True while the window is scrolled past `offset` pixels. */
export function useScrolled(offset = 40) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    let raf = null
    const onScroll = () => {
      if (raf) return
      raf = requestAnimationFrame(() => {
        setScrolled(window.scrollY > offset)
        raf = null
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [offset])

  return scrolled
}
