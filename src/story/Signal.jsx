import { useEffect, useRef } from 'react'
import { clamp, seeded } from './math'
import { fitCanvas, gentleLoop } from './useScrollScene'

const WIDTH = 28
const STEP = 17
const TRAIL = 16

/**
 * A packet of data falling down the left edge, from under the harbour to the
 * cup at the end. Also keeps the menu colours matched to the section behind it.
 */
const Signal = () => {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const root = document.documentElement
    const sections = [...document.querySelectorAll('[data-tone]')]
    const first = sections[0]
    const last = sections.at(-1)

    return gentleLoop((time) => {
      const H = window.innerHeight
      const start = first.getBoundingClientRect().top
      const end = last.getBoundingClientRect().top
      const visible = clamp((H * 0.5 - start) / (H * 0.3)) * clamp((end + H * 0.05) / (H * 0.3))
      canvas.style.opacity = visible

      if (start <= 44) {
        const under = sections.findLast((s) => s.getBoundingClientRect().top <= 44)
        let tone = under.dataset.tone
        // The last section opens inside the coffee before it turns back to paper
        if (tone === 'paper' && under.getBoundingClientRect().top > -H * 0.42) tone = 'coffee'
        if (root.dataset.scene !== tone) root.dataset.scene = tone
      }
      if (!visible) return

      const ctx = fitCanvas(canvas, WIDTH, H)
      const progress = clamp((H * 0.5 - start) / (end - start))
      const head = H * (0.14 + 0.78 * progress)
      const beat = Math.floor(time / 130)
      ctx.clearRect(0, 0, WIDTH, H)
      ctx.textAlign = 'center'
      ctx.font = '600 11px Inter, sans-serif'
      for (let i = 1; i <= TRAIL; i++) {
        ctx.fillStyle = `rgba(248,236,219,${(0.7 * Math.pow(1 - i / (TRAIL + 1), 1.4)).toFixed(3)})`
        ctx.fillText(seeded(i + Math.floor((beat + i * 3) / 7)) > 0.5 ? '1' : '0', WIDTH / 2, head - i * STEP)
      }
      const pulse = 4 + Math.sin(time / 260)
      ctx.fillStyle = 'rgba(242,162,124,.25)'
      ctx.beginPath()
      ctx.arc(WIDTH / 2, head, pulse * 2.2, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillStyle = '#f2a27c'
      ctx.beginPath()
      ctx.arc(WIDTH / 2, head, pulse, 0, Math.PI * 2)
      ctx.fill()
    })
  }, [])

  return <canvas ref={ref} className="signal" aria-hidden="true" />
}

export default Signal
