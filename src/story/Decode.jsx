import { useEffect, useRef } from 'react'

const GLYPHS = '01<>/{}[]=+*#&%$'

/** Text that resolves out of random code characters when it scrolls into view. */
const Decode = ({ text }) => {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    let timer
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        seen.disconnect()
        let step = 0
        const steps = 16
        timer = setInterval(() => {
          step += 1
          const solved = Math.floor((step / steps) * text.length)
          el.textContent = [...text]
            .map((c, i) =>
              i < solved || c === ' ' ? c : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
            )
            .join('')
          if (step >= steps) {
            clearInterval(timer)
            el.textContent = text
          }
        }, 42)
      },
      { rootMargin: '0px 0px -14% 0px' }
    )
    seen.observe(el)
    return () => {
      seen.disconnect()
      clearInterval(timer)
      el.textContent = text
    }
  }, [text])

  return (
    <>
      <span className="sr-only">{text}</span>
      <span ref={ref} aria-hidden="true">
        {text}
      </span>
    </>
  )
}

export default Decode
