export const clamp = (n, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, n))
export const span = (n, from, to) => clamp((n - from) / (to - from))
export const lerp = (a, b, t) => a + (b - a) * t
export const zoom = (a, b, t) => a * Math.pow(b / a, t) // equal steps feel like equal zoom
export const smooth = (t) => t * t * (3 - 2 * t)
export const easeOut = (t) => 1 - Math.pow(1 - t, 3)

/** Repeatable pseudo-random 0…1, so scattered things keep their place. */
export const seeded = (n) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453
  return x - Math.floor(x)
}
