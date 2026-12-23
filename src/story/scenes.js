import { PHI_REST, COFFEE_R, cupParts, poseCup } from './cupPose'
import { clamp, easeOut, lerp, seeded, smooth, span, zoom } from './math'
import { fitCanvas } from './useScrollScene'

const TAU = Math.PI * 2

const glow = (ctx, x, y, r, rgb, alpha = 1) => {
  ctx.fillStyle = `rgba(${rgb},${0.18 * alpha})`
  ctx.beginPath()
  ctx.arc(x, y, r * 3.2, 0, TAU)
  ctx.fill()
  ctx.fillStyle = `rgba(${rgb},${alpha})`
  ctx.beginPath()
  ctx.arc(x, y, r, 0, TAU)
  ctx.fill()
}

const setOn = (el, value) => {
  const next = value.toFixed(3)
  if (el.dataset.on === next) return
  el.dataset.on = next
  el.style.setProperty('--on', next)
}

/* --------------------------------------------------------------------------
   Skills — under the harbour, the list is a neural network. Every skill's
   underline is a wire; signals run along it and jump to the next group.
   -------------------------------------------------------------------------- */
export function networkScene(root) {
  const canvas = root.querySelector('canvas')
  const groups = [...root.querySelectorAll('.skills__group')]
  let ctx
  let rows = []
  let edges = []
  const bits = Array.from({ length: 54 }, (_, i) => ({
    x: seeded(i),
    y: seeded(i + 100),
    depth: 0.25 + seeded(i + 200) * 0.75,
    char: seeded(i + 300) > 0.5 ? '1' : '0',
  }))

  return {
    measure({ W, H, top }) {
      ctx = fitCanvas(canvas, W, H)
      const byGroup = groups.map((group) =>
        [...group.querySelectorAll('.skill-row')].map((el) => {
          const r = el.getBoundingClientRect()
          return { el, x0: r.left, x1: r.right, y: r.bottom + window.scrollY - top, on: 0 }
        })
      )
      rows = byGroup.flat()
      edges = []
      byGroup.forEach((from, g) => {
        const to = byGroup[g + 1]
        const sideBySide = to && to[0].x0 > from[0].x1
        from.forEach((a, i) => {
          if (!sideBySide) edges.push({ a })
          else for (let k = 0; k < 3; k++) edges.push({ a, b: to[(i * 2 + k * 3) % to.length] })
        })
      })
    },

    draw(local, { H }) {
      rows.forEach((row) => {
        row.on = smooth(span(local + H * 0.98 - row.y, 0, H * 0.26))
        setOn(row.el, row.on)
      })
    },

    frame(t, local, { W, H, height }) {
      const top = clamp(local, 0, height - H) // where the sticky canvas sits in the section
      ctx.clearRect(0, 0, W, H)

      // Bits rising through the water, nearer ones faster
      ctx.textAlign = 'center'
      bits.forEach((bit) => {
        const travel = bit.y * H * 1.2 - (t * 14 + top * 0.35) * bit.depth
        const y = ((travel % (H * 1.2)) + H * 1.2) % (H * 1.2) - H * 0.1
        ctx.font = `${Math.round(10 + bit.depth * 12)}px Inter, sans-serif`
        ctx.fillStyle = `rgba(150,220,205,${0.05 + bit.depth * 0.13})`
        ctx.fillText(bit.char, bit.x * W + Math.sin(t * 0.6 + bit.x * 9) * 8, y)
      })

      ctx.lineWidth = 1
      edges.forEach(({ a, b }, i) => {
        const ay = a.y - top
        if (ay < -80 || ay > H + 80) return
        const by = b ? b.y - top : ay
        const on = b ? Math.min(a.on, b.on) : a.on
        const mid = b ? (a.x1 + b.x0) / 2 : 0
        if (b && on > 0.02) {
          ctx.strokeStyle = `rgba(150,220,205,${0.3 * on})`
          ctx.beginPath()
          ctx.moveTo(a.x1, ay)
          ctx.bezierCurveTo(mid, ay, mid, by, b.x0, by)
          ctx.stroke()
        }
        if (i % 3 || on < 0.5) return
        // A signal: along the wire, then across the gap
        const run = (t * (0.16 + seeded(i) * 0.14) + seeded(i + 50)) % 1
        const wire = b ? 0.72 : 1
        if (run < wire) {
          glow(ctx, lerp(a.x0, a.x1, run / wire), ay, 1.9, '242,170,130', on)
        } else {
          const u = (run - wire) / (1 - wire)
          const v = 1 - u
          const x = v * v * v * a.x1 + 3 * v * u * mid + u * u * u * b.x0
          const y = ay * (v * v * v + 3 * v * v * u) + by * (3 * v * u * u + u * u * u)
          glow(ctx, x, y, 2.3, '242,170,130', on)
        }
      })
    },
  }
}

/* --------------------------------------------------------------------------
   Projects — a closed laptop lies flat. The camera drops, the lid opens, the
   screen grows until you are inside it, and the projects load.
   -------------------------------------------------------------------------- */
const LAPTOP_PIN = 1.7 // screens of scrolling

export function laptopScene(root) {
  const pin = root.querySelector('.pin')
  const laptop = root.querySelector('.laptop')
  const body = root.querySelector('.laptop__body')
  const lid = root.querySelector('.laptop__lid')
  const lines = [...root.querySelectorAll('.laptop__line')]
  const rows = [...root.querySelectorAll('.project-row')]
  let size
  let rowTops = []

  return {
    measure({ W, H, top }) {
      const h = Math.max(H * 1.04, W * 0.65)
      const w = h * 1.6
      size = { w, h, start: (W > 860 ? Math.min(W * 0.46, 760) : W * 0.8) / w }
      laptop.style.setProperty('--lw', `${w}px`)
      laptop.style.setProperty('--lh', `${h}px`)
      rowTops = rows.map((row) => {
        let y = 0
        for (let n = row; n; n = n.offsetParent) y += n.offsetTop
        return y - top
      })
    },

    draw(local, { W, H }) {
      const p = clamp(local / (LAPTOP_PIN * H))
      const drop = smooth(span(p, 0.04, 0.56))
      const scale = zoom(size.start, 1, smooth(span(p, 0.26, 0.96)))
      const hinge = lerp(H * 0.36, H / 2 + (size.h * scale) / 2, smooth(span(p, 0.08, 0.7)))

      laptop.style.transform = `translate(${(W / 2).toFixed(1)}px,${hinge.toFixed(1)}px) scale(${scale.toFixed(4)})`
      body.style.transform = `rotateX(${lerp(-64, 0, drop).toFixed(2)}deg)`
      lid.style.transform = `rotateX(${lerp(-88.6, 0, smooth(span(p, 0.1, 0.54))).toFixed(2)}deg)`
      pin.style.setProperty('--lit', smooth(span(p, 0.3, 0.9)).toFixed(3))

      // The screen types itself out
      const typed = span(p, 0.4, 0.86) * lines.length
      lines.forEach((line, i) => {
        const text = line.dataset.text
        const next = text.slice(0, Math.round(text.length * clamp(typed - i)))
        if (line.textContent !== next) line.textContent = next
      })

      rows.forEach((row, i) => setOn(row, easeOut(span(local + H * 1.02 - rowTops[i], 0, H * 0.3))))
    },
  }
}

/* --------------------------------------------------------------------------
   Experience — flying through a tunnel of code. What I do rushes past, then
   the tunnel slows down behind the details.
   -------------------------------------------------------------------------- */
const TUNNEL_PIN = 2.3
const TOKENS = ['{ }', '</>', '=>', '0', '1', 'async', 'def', '[ ]', 'SELECT', '&&', 'import', '( )', 'git', '01', 'AI', '#', 'POST', 'return']

export function tunnelScene(root) {
  const canvas = root.querySelector('canvas')
  const words = [...root.querySelectorAll('.tunnel__word')]
  const tokens = Array.from({ length: 110 }, (_, i) => ({
    text: TOKENS[i % TOKENS.length],
    angle: seeded(i) * TAU,
    radius: 0.55 + seeded(i + 40) * 0.75,
    z: seeded(i + 80),
    warm: seeded(i + 120) > 0.72,
  }))
  let ctx

  return {
    measure({ W, H }) {
      ctx = fitCanvas(canvas, W, H)
    },

    draw(local, { H }) {
      const p = local / (TUNNEL_PIN * H)
      words.forEach((word, i) => {
        // Each word is born far away, passes the reader, and is gone
        const q = span(p, (i - 0.25) / words.length, (i + 1.15) / words.length)
        const visible = q > 0 && q < 1
        word.style.visibility = visible ? 'visible' : 'hidden'
        if (!visible) return
        word.style.opacity = (span(q, 0.05, 0.32) * (1 - span(q, 0.74, 0.96))).toFixed(3)
        word.style.transform = `translate(-50%,-50%) scale(${zoom(0.12, 5, Math.pow(q, 1.25)).toFixed(4)})`
      })
    },

    frame(t, local, { W, H }) {
      ctx.clearRect(0, 0, W, H)
      const reading = span(local, TUNNEL_PIN * H, (TUNNEL_PIN + 0.7) * H)
      const alpha = lerp(0.85, 0.2, reading)
      const travel = t * 0.035 + local / (H * 2.4)
      const spin = local / (H * 5)
      const reach = Math.max(W, H * 0.9) * 0.085
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      tokens.forEach((token) => {
        const z = (((token.z + travel) % 1) + 1) % 1
        const near = 1 / (1.04 - z)
        const a = token.angle + spin
        const x = W / 2 + Math.cos(a) * token.radius * reach * near
        const y = H / 2 + Math.sin(a) * token.radius * reach * near * 0.8
        if (x < -60 || x > W + 60 || y < -40 || y > H + 40) return
        ctx.font = `500 ${Math.round(clamp(5 + near * 3.2, 7, 46))}px Inter, sans-serif`
        ctx.fillStyle = `rgba(${token.warm ? '234,138,92' : '245,239,230'},${(alpha * span(z, 0, 0.35) * 0.6).toFixed(3)})`
        ctx.fillText(token.text, x, y)
      })
    },
  }
}

/* --------------------------------------------------------------------------
   Education — a git history. The branch line draws itself from commit to
   commit while each entry settles back from too-close to normal size.
   -------------------------------------------------------------------------- */
export function historyScene(root) {
  const list = root.querySelector('.edu-list')
  const rows = [...root.querySelectorAll('.edu-row')]
  let start = 0
  let length = 1
  let dots = []

  return {
    measure({ top }) {
      const rect = list.getBoundingClientRect()
      start = rect.top + window.scrollY - top
      length = rect.height
      dots = rows.map((row) => row.offsetTop)
    },
    draw(local, { H }) {
      const reached = local + H * 0.72 - start
      list.style.setProperty('--drawn', clamp(reached / length).toFixed(4))
      rows.forEach((row, i) => setOn(row, easeOut(span(reached - dots[i], -H * 0.12, H * 0.16))))
    },
  }
}

/* --------------------------------------------------------------------------
   Contact — the camera pulls back out of the coffee: all of it was inside the
   hero's cup, which is now being refilled with data.
   -------------------------------------------------------------------------- */
const PULL_BACK = 1.3

export function refillScene(root) {
  const cup = root.querySelector('.cup-scene')
  const refill = root.querySelector('.refill')
  const form = root.querySelector('.contact__grid')
  const parts = cupParts(cup)
  let room = Infinity // space above the form on the last pinned screen

  return {
    measure({ H }) {
      let y = 0
      for (let n = form; n && n !== root; n = n.offsetParent) y += n.offsetTop
      room = y - (root.querySelector('.finale__stage').offsetHeight - H)
    },

    draw(local, { W, H }) {
      const p = clamp(local / (PULL_BACK * H))
      const out = smooth(span(p, 0.12, 1))
      const upright = smooth(span(p, 0.25, 1))
      const wide = W > 860
      const rim = Math.min(H * 0.4, room * 0.42)
      const end = wide
        ? {
            x: W * (W > 1180 ? 0.8 : 0.86),
            y: rim,
            // 410 = rim to base; the cup must stand clear of the text and the form
            scale: Math.max(0.5, Math.min((H * 0.5) / 440, (room - 28 - rim) / 410, W / (W > 1180 ? 1500 : 1700))),
            rotate: 7,
          }
        : { x: W * 0.5, y: H * 0.2, scale: (H * 0.27) / 440, rotate: 5 }
      const cover = (Math.hypot(W, H) / 2 / (COFFEE_R * 0.8)) * 1.05
      const x = lerp(W / 2, end.x, upright)
      const y = lerp(H / 2, end.y, upright)

      poseCup(parts, {
        x,
        y,
        scale: zoom(cover, end.scale, out),
        rotate: end.rotate * upright,
        phi: lerp(Math.PI / 2, PHI_REST, upright),
        spin: p * 320,
        swirl: 0.9 * span(p, 0, 0.2),
        steam: span(p, 0.92, 1),
      })
      cup.classList.toggle('is-moving', p < 1)
      refill.style.left = `${x.toFixed(1)}px`
      refill.style.height = `${Math.max(0, y).toFixed(1)}px`
      refill.style.opacity = span(p, 0.72, 0.95)
    },
  }
}
