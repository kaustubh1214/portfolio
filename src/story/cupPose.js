/**
 * Geometry for the illustrated cup.
 *
 * Units: the rim centre is the origin, y points down the side of the cup.
 * `phi` is the camera pitch: PHI_REST looks at the cup from the front,
 * PI / 2 looks straight down into the coffee.
 */
export const RIM = 150
const BASE = 110
const HEIGHT = 388
const COFFEE_DEPTH = 22
export const COFFEE_R = 140
export const PHI_REST = (14.5 * Math.PI) / 180

const f = (n) => n.toFixed(2)

/** Outline of the cup wall: the hull of the rim and base ellipses. */
function wallPath(phi) {
  const sin = Math.sin(phi)
  const dist = (HEIGHT * Math.cos(phi)) / sin
  if (dist <= RIM - BASE + 0.5) return '' // base is hidden behind the rim

  const beta = Math.asin((RIM - BASE) / dist)
  const cb = Math.cos(beta)
  const sb = Math.sin(beta)
  const rimY = f(RIM * sb * sin)
  const baseY = f((dist + BASE * sb) * sin)

  return (
    `M${f(-RIM * cb)} ${rimY}L${f(-BASE * cb)} ${baseY}` +
    `A${BASE} ${f(BASE * sin)} 0 0 0 ${f(BASE * cb)} ${baseY}` +
    `L${f(RIM * cb)} ${rimY}A${RIM} ${f(RIM * sin)} 0 1 0 ${f(-RIM * cb)} ${rimY}Z`
  )
}

/** Collects the `data-p` parts of a rendered <CupScene>. */
export function cupParts(svg) {
  const parts = {}
  svg.querySelectorAll('[data-p]').forEach((el) => {
    parts[el.dataset.p] = el
  })
  return parts
}

/** The attributes that depend on camera pitch, shared by React and the scroll loop. */
export function cupShape(phi) {
  const sin = Math.sin(phi)
  const cos = Math.cos(phi)
  return {
    wall: wallPath(phi),
    art: `scale(1 ${f(cos)})`,
    lipY: f(7 * cos),
    rimRy: f(RIM * sin),
    innerRy: f(142 * sin),
    coffee: `translate(0 ${f(COFFEE_DEPTH * cos)}) scale(1 ${sin.toFixed(4)})`,
    shadowY: f(HEIGHT * cos + 6),
  }
}

export function poseCup(p, { x, y, scale, rotate = 0, phi, spin = 0, swirl = 0.9, steam = 0, sky = 0 }) {
  const shape = cupShape(phi)
  p.root.setAttribute(
    'transform',
    `translate(${f(x)} ${f(y)}) rotate(${f(rotate)}) scale(${scale.toFixed(4)})`
  )
  p.wall.setAttribute('d', shape.wall)
  p.clip.setAttribute('d', shape.wall)
  p.shade.setAttribute('d', shape.wall)
  p.shade.style.opacity = 1 - sky
  p.mono.style.opacity = 1 - sky
  p.sky.style.opacity = sky
  p.art.setAttribute('transform', shape.art)
  p.artClip.style.display = shape.wall ? '' : 'none' // nothing to paint when looking straight down
  p.lip.setAttribute('cy', shape.lipY)
  p.lip.setAttribute('ry', shape.rimRy)
  p.rim.setAttribute('ry', shape.rimRy)
  p.inner.setAttribute('ry', shape.innerRy)
  p.innerClip.setAttribute('ry', shape.innerRy)
  p.coffee.setAttribute('transform', shape.coffee)
  p.swirl.setAttribute('transform', `rotate(${f(spin)})`)
  p.swirl.style.opacity = swirl
  p.steam.style.opacity = steam
  p.steam.style.display = steam > 0 ? '' : 'none'
  p.shadow.setAttribute('cy', shape.shadowY)
  p.shadow.style.opacity = steam
}
