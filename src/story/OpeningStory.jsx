import { useLayoutEffect, useRef } from 'react'
import { useMotionValueEvent, useScroll, useSpring } from 'framer-motion'
import { HeroContent } from '../components/Hero'
import { AboutContent } from '../components/About'
import CupScene from './CupScene'
import { COFFEE_R, PHI_REST, RIM, cupParts, poseCup } from './cupPose'

const clamp = (n, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, n))
const span = (n, from, to) => clamp((n - from) / (to - from))
const lerp = (a, b, t) => a + (b - a) * t
const zoom = (a, b, t) => a * Math.pow(b / a, t) // equal steps feel like equal zoom
const smooth = (t) => t * t * (3 - 2 * t)
const easeOut = (t) => 1 - Math.pow(1 - t, 3)

// Where the paper cup sits inside /kaustubh.jpg, as fractions of the shown image width.
const PHOTO_CUP = { x: 0.4677, y: 0.9385, rim: 0.0525 }
const PHOTO_TILT = -1.2
// The point of the drawing the camera flies into, in cup units.
const HARBOUR_Y = 235 * Math.cos(PHI_REST)

const COFFEE = '#2a1810'

/** Position of `el` inside `stage`, ignoring transforms. */
function offsetWithin(el, stage) {
  let x = 0
  let y = 0
  for (let n = el; n && n !== stage; n = n.offsetParent) {
    x += n.offsetLeft
    y += n.offsetTop
  }
  return { x, y }
}

function measure(stage, hero, about, photo, img) {
  const W = stage.clientWidth
  const H = stage.clientHeight
  const stacked = W <= 860
  const slot = offsetWithin(photo, stage)
  const inner = offsetWithin(img, photo)
  const iw = img.offsetWidth
  // On phones the cup sits below the hero buttons.
  const actions = hero.querySelector('.hero__actions')
  const below = offsetWithin(actions, stage).y + actions.offsetHeight + 40
  // Extra scroll for screens where the About text is taller than the stage.
  const overflow = Math.max(0, about.offsetHeight - H)

  const dive = 1.7 * H
  const emerge = dive + 0.9 * H
  const hold = emerge + 0.7 * H + overflow
  const fly = hold + 2.1 * H
  const end = fly + 0.35 * H

  return {
    W, H, stacked, slot, overflow, dive, emerge, hold, fly, end,
    pivot: {
      x: photo.clientLeft + inner.x + PHOTO_CUP.x * iw,
      y: photo.clientTop + inner.y + PHOTO_CUP.y * iw,
    },
    photoCupScale: (PHOTO_CUP.rim * iw) / RIM,
    hero: stacked
      ? { x: W * 0.74, y: Math.min(Math.max(H * 0.8, below), H - 50), scale: Math.min(W / 620, 0.95), rotate: -9 }
      : { x: W * 0.745, y: H * 0.335, scale: (H * 0.6) / 440, rotate: -7 },
    coverScale: (Math.hypot(W, H) / 2 / (COFFEE_R * 0.8)) * 1.05,
    harbourScale: Math.max(W / 222, H / 214),
  }
}

/**
 * Hero → About → the drawing on the cup, as one pinned camera move.
 * Everything on screen is a pure function of scroll position, so it plays
 * the same forwards and backwards.
 */
const OpeningStory = () => {
  const wrapRef = useRef(null)
  const stageRef = useRef(null)
  const cupRef = useRef(null)
  const heroRef = useRef(null)
  const aboutRef = useRef(null)
  const photoRef = useRef(null)
  const drawRef = useRef(null)

  const { scrollY } = useScroll()
  const y = useSpring(scrollY, { stiffness: 220, damping: 36, mass: 0.5, restDelta: 0.5 })
  useMotionValueEvent(y, 'change', (v) => drawRef.current?.(v))

  useLayoutEffect(() => {
    const wrap = wrapRef.current
    const stage = stageRef.current
    const cup = cupRef.current
    const hero = heroRef.current
    const about = aboutRef.current
    const photo = photoRef.current
    const img = photo.querySelector('img')
    const root = document.documentElement
    const parts = cupParts(cup)
    let m

    const setPhoto = (px, py, scale, rotate, scrolled) => {
      const tx = px - m.slot.x
      const ty = py - m.slot.y + scrolled
      photo.style.transform =
        `translate(${tx.toFixed(2)}px,${ty.toFixed(2)}px) rotate(${rotate.toFixed(2)}deg) ` +
        `scale(${scale.toFixed(4)}) translate(${-m.pivot.x}px,${-m.pivot.y}px)`
    }

    const draw = (raw) => {
      const at = clamp(raw, 0, m.end)
      const { W, H } = m
      const dive = span(at, 0, m.dive)
      const emerge = span(at, m.dive, m.emerge)
      const fly = span(at, m.hold, m.fly)
      const scrolled = clamp(at - m.emerge - 0.35 * H, 0, m.overflow)

      // --- Hero words part, making room for the cup
      const out = span(dive, 0.05, 0.5)
      hero.style.setProperty('--out', smooth(out).toFixed(4))
      hero.style.opacity = 1 - span(dive, 0.2, 0.5)
      hero.style.pointerEvents = out > 0.4 ? 'none' : ''

      // --- About words
      const words = span(emerge, 0.45, 1) * (1 - span(fly, 0, 0.14))
      about.style.setProperty('--words', words.toFixed(4))
      about.style.setProperty('--rise', (1 - easeOut(span(emerge, 0.4, 1))).toFixed(4))
      about.style.transform = `translateY(${-scrolled}px)`

      // --- Photo: spins up out of the coffee, then becomes the camera target
      const rest = { x: m.slot.x + m.pivot.x, y: m.slot.y + m.pivot.y - scrolled }
      const flying = fly > 0.1
      const e = smooth(span(fly, 0.06, 0.96))
      const s = zoom(m.photoCupScale, m.harbourScale, e)
      const sky = span(s / m.harbourScale, 0.34, 0.8)

      if (fly > 0) {
        // Track the drawing on the cup, easing it to the centre of the screen.
        const w = smooth(clamp(e * 1.7))
        const fx = lerp(rest.x, W / 2, w)
        const fy = lerp(rest.y + HARBOUR_Y * m.photoCupScale, H / 2, w)
        const rimY = fy - HARBOUR_Y * s
        photo.style.opacity = 1
        photo.style.visibility = sky >= 1 ? 'hidden' : 'visible'
        setPhoto(fx, rimY, s / m.photoCupScale, lerp(PHOTO_TILT, 0, clamp(e * 3)), scrolled)

        if (flying) {
          poseCup(parts, { x: fx, y: rimY, scale: s, phi: PHI_REST, sky, swirl: 0.9 })
          cup.style.opacity = span(s * RIM * 2, 170, 330)
        }
      } else {
        const arrive = m.stacked ? 1 : easeOut(span(emerge, 0, 0.95))
        photo.style.visibility = emerge > 0 ? 'visible' : 'hidden'
        photo.style.opacity = m.stacked ? words : span(emerge, 0, 0.18)
        setPhoto(
          lerp(W / 2, rest.x, arrive),
          lerp(H / 2, rest.y, arrive),
          lerp(0.02, 1, arrive),
          lerp(-300, PHOTO_TILT, arrive),
          scrolled
        )
      }

      // --- Cup: tips towards the viewer until the coffee fills the screen
      if (!flying) {
        const tip = smooth(span(dive, 0.04, 0.78))
        poseCup(parts, {
          x: lerp(m.hero.x, W / 2, tip),
          y: lerp(m.hero.y, H / 2, tip),
          scale: zoom(m.hero.scale, m.coverScale, Math.pow(dive, 1.7)) * (1 + emerge * 1.4),
          rotate: m.hero.rotate * (1 - tip),
          phi: lerp(PHI_REST, Math.PI / 2, tip),
          spin: -(dive * dive * 260 + emerge * 200 + span(at, m.emerge, m.hold) * 40),
          swirl: lerp(0.9, 0.13, smooth(emerge)) * (1 - span(fly, 0, 0.09)),
          steam: 1 - span(dive, 0.02, 0.3),
        })
        cup.style.opacity = 1
      }
      cup.style.zIndex = flying ? 3 : 1
      // Palms, boats and steam only move while the camera is still.
      cup.classList.toggle('is-moving', dive > 0.03 && sky < 1)
      stage.style.backgroundColor = dive >= 1 ? COFFEE : 'transparent'

      // --- Menu and side rail follow the scene's colours
      let scene = 'coffee'
      if (raw > m.end + 8) scene = 'paper'
      else if (dive < 0.72) scene = 'hero'
      else if (sky > 0.6) scene = 'harbour'
      if (root.dataset.scene !== scene) root.dataset.scene = scene
    }
    drawRef.current = draw

    const layout = () => {
      m = measure(stage, hero, about, photo, img)
      wrap.style.height = `${m.end + m.H}px`
      wrap.style.setProperty('--about-top', `${m.dive + 0.35 * m.H}px`)
      wrap.style.setProperty('--about-anchor', `${m.emerge + 0.2 * m.H}px`)
      draw(y.get())
    }

    layout()
    const observer = new ResizeObserver(layout)
    observer.observe(stage)
    observer.observe(about)
    return () => {
      observer.disconnect()
      drawRef.current = null
      delete root.dataset.scene
    }
  }, [y])

  // Tabbing back into the hero from further down should bring it into view.
  const showHero = () => {
    if (window.scrollY > window.innerHeight * 0.4) window.scrollTo({ top: 0 })
  }

  return (
    <>
      <div ref={wrapRef} className="story">
        <span id="hero" className="story__mark story__mark--hero" data-index="0" />
        <span className="story__mark story__mark--about" data-index="1" />
        <span id="about" className="story__anchor" />

        <div ref={stageRef} className="story__stage">
          <CupScene ref={cupRef} />
          <section ref={heroRef} className="hero hero--story" aria-label="Introduction" onFocus={showHero}>
            <HeroContent />
          </section>
          <section ref={aboutRef} className="about-scene" aria-label="About">
            <AboutContent photoRef={photoRef} />
          </section>
        </div>
      </div>

      <div className="shore" aria-hidden="true">
        <svg viewBox="0 0 1440 150" preserveAspectRatio="none">
          <path className="shore__wet" d="M0 0H1440V96Q1260 150 1040 112T640 118T250 110T0 132Z" />
          <path className="shore__foam" d="M0 0H1440V78Q1260 132 1040 94T640 100T250 92T0 114Z" />
          <path className="shore__water" d="M0 0H1440V68Q1260 122 1040 84T640 90T250 82T0 104Z" />
        </svg>
      </div>
    </>
  )
}

export default OpeningStory
