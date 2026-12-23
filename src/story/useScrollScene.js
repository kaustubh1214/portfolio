import { useLayoutEffect, useRef } from 'react'
import { useMotionValueEvent, useScroll, useSpring } from 'framer-motion'

const SPRING = { stiffness: 220, damping: 36, mass: 0.5, restDelta: 0.5 }

/** Lightly smoothed page scroll. Long jumps snap, so no scene is shown out of place. */
export function useSmoothScroll(onChange) {
  const { scrollY } = useScroll()
  const y = useSpring(scrollY, SPRING)
  useMotionValueEvent(scrollY, 'change', (v) => {
    if (Math.abs(v - y.get()) > window.innerHeight * 1.5) y.jump(v)
  })
  useMotionValueEvent(y, 'change', onChange)
  return y
}

/**
 * Runs a scroll scene on an element. `setup(root)` returns any of:
 *   measure(box)       after layout changes; box = { W, H, top, height }
 *   draw(local, box)   on scroll; local = smoothed scroll past the element's top
 *   frame(t, local, box)  every frame while on screen; local = exact scroll
 * `setup` must be a stable function. Nothing runs while the element is far away.
 */
export function useScrollScene(setup, enabled) {
  const ref = useRef(null)
  const drawRef = useRef(null)
  const y = useSmoothScroll((v) => drawRef.current?.(v))

  useLayoutEffect(() => {
    const root = ref.current
    if (!enabled || !root) return

    const scene = setup(root)
    let box
    let stop = null

    const draw = (v, force) => {
      const local = v - box.top
      if (!force && (local < -box.H * 1.3 || local > box.height + box.H * 0.3)) return
      scene.draw?.(local, box)
    }
    const layout = () => {
      const rect = root.getBoundingClientRect()
      box = {
        W: root.clientWidth,
        H: root.querySelector('.pin')?.clientHeight || window.innerHeight,
        top: rect.top + window.scrollY,
        height: rect.height,
      }
      scene.measure?.(box)
      draw(y.get(), true)
    }

    layout()
    drawRef.current = draw
    const resize = new ResizeObserver(layout)
    resize.observe(document.querySelector('.page'))

    const seen = new IntersectionObserver(([entry]) => {
      stop?.()
      stop =
        entry.isIntersecting && scene.frame
          ? gentleLoop((t) => scene.frame(t / 1000, window.scrollY - box.top, box))
          : null
    })
    seen.observe(root)

    return () => {
      drawRef.current = null
      resize.disconnect()
      seen.disconnect()
      stop?.()
    }
  }, [setup, enabled, y])

  return ref
}

/**
 * requestAnimationFrame loop that idles at about 30fps and only runs at full
 * rate while the page is moving. Returns a stop function.
 */
export function gentleLoop(onFrame) {
  let raf = 0
  let last = 0
  let lastScroll = -1
  const tick = (t) => {
    raf = requestAnimationFrame(tick)
    if (window.scrollY === lastScroll && t - last < 30) return
    last = t
    lastScroll = window.scrollY
    onFrame(t)
  }
  raf = requestAnimationFrame(tick)
  return () => cancelAnimationFrame(raf)
}

/** Sizes a canvas to the viewport and returns a context in CSS pixels. */
export function fitCanvas(canvas, W, H) {
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
  const w = Math.round(W * dpr)
  const h = Math.round(H * dpr)
  if (canvas.width !== w || canvas.height !== h) {
    canvas.width = w
    canvas.height = h
  }
  const ctx = canvas.getContext('2d')
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  return ctx
}
