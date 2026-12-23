import Harbour from './Harbour'
import { COFFEE_R, PHI_REST, RIM, cupShape } from './cupPose'

/**
 * Crema arms drawn as logarithmic spirals. A log spiral looks the same at every
 * zoom level, so spinning it while zooming reads as falling in forever.
 */
const spiral = (offset, width) => {
  const point = (theta, shift) => {
    const r = Math.min(0.5 * Math.exp(0.35 * theta), COFFEE_R)
    const a = theta + shift
    return `${(r * Math.cos(a)).toFixed(2)} ${(r * Math.sin(a)).toFixed(2)}`
  }
  const steps = Array.from({ length: 361 }, (_, i) => (i / 360) * 16.1)
  const outer = steps.map((t) => point(t, offset))
  const inner = steps.map((t) => point(t, offset + width * Math.sin((t / 16.1) * Math.PI * 0.9 + 0.2)))
  return `M${outer.join('L')}L${inner.reverse().join('L')}Z`
}
const ARMS = [
  { d: spiral(0, 0.75), fill: '#c98f5a' },
  { d: spiral(2.1, 0.5), fill: '#a66a3a' },
  { d: spiral(4.2, 0.62), fill: '#dcae7c' },
]

const rest = cupShape(PHI_REST)

/** Full-stage drawing surface; `poseCup` moves the camera by editing `data-p` parts. */
const CupScene = ({ ref, className = '', ns = 'cup', ...props }) => (
  <svg ref={ref} className={`cup-scene ${className}`} aria-hidden="true" {...props}>
    <defs>
      <clipPath id={`${ns}-wall`}>
        <path data-p="clip" d={rest.wall} />
      </clipPath>
      <clipPath id={`${ns}-inner`}>
        <ellipse data-p="innerClip" rx="142" ry={rest.innerRy} />
      </clipPath>
      <linearGradient id={`${ns}-shade`} gradientUnits="userSpaceOnUse" x1={-RIM} y1="0" x2={RIM} y2="0">
        <stop offset="0" stopColor="#5a3a26" stopOpacity=".2" />
        <stop offset=".28" stopColor="#5a3a26" stopOpacity="0" />
        <stop offset=".6" stopColor="#5a3a26" stopOpacity=".02" />
        <stop offset="1" stopColor="#5a3a26" stopOpacity=".3" />
      </linearGradient>
      <radialGradient id={`${ns}-coffee`} gradientUnits="userSpaceOnUse" cx="0" cy="0" r={COFFEE_R + 2}>
        <stop offset=".84" stopColor="#2a1810" />
        <stop offset=".95" stopColor="#6e4224" />
        <stop offset="1" stopColor="#c08a55" />
      </radialGradient>
      <radialGradient id={`${ns}-shadow`}>
        <stop offset="0" stopColor="#18171c" stopOpacity=".26" />
        <stop offset="1" stopColor="#18171c" stopOpacity="0" />
      </radialGradient>
    </defs>

    <g data-p="root">
      <ellipse data-p="shadow" cx="26" cy={rest.shadowY} rx="170" ry="34" fill={`url(#${ns}-shadow)`} />
      <path data-p="wall" d={rest.wall} fill="#fffdf8" stroke="#18171c" strokeOpacity=".55" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
      <g data-p="artClip" clipPath={`url(#${ns}-wall)`}>
        <g data-p="art" transform={rest.art}>
          <rect data-p="sky" x="-170" y="0" width="340" height="420" fill="#fbe6cb" style={{ opacity: 0 }} />
          <g data-p="mono">
            <g fill="none" stroke="#18171c" strokeOpacity=".7">
              <circle cy="96" r="25" strokeWidth="1.2" />
              <circle cy="96" r="29" strokeWidth=".8" strokeDasharray="1.5 3.2" />
            </g>
            <text y="107" textAnchor="middle" className="cup-mono">
              K
            </text>
          </g>
          <Harbour ns={ns} />
        </g>
      </g>
      <path data-p="shade" d={rest.wall} fill={`url(#${ns}-shade)`} />

      <ellipse data-p="lip" rx={RIM} cy={rest.lipY} ry={rest.rimRy} fill="#e9dcc8" stroke="#18171c" strokeOpacity=".4" strokeWidth="1" />
      <ellipse data-p="rim" rx={RIM} ry={rest.rimRy} fill="#fffdf8" stroke="#18171c" strokeOpacity=".55" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
      <ellipse data-p="inner" rx="142" ry={rest.innerRy} fill="#e4d0b4" />
      <g clipPath={`url(#${ns}-inner)`}>
        <g data-p="coffee" transform={rest.coffee}>
          <circle r={COFFEE_R + 2} fill={`url(#${ns}-coffee)`} />
          <g data-p="swirl" style={{ opacity: 0.9 }}>
            {ARMS.map((arm) => (
              <path key={arm.fill} d={arm.d} fill={arm.fill} />
            ))}
          </g>
        </g>
      </g>

      <g data-p="steam" fill="none" stroke="#b5482e" strokeOpacity=".4" strokeWidth="2.5" strokeLinecap="round">
        {[-46, 2, 48].map((x, i) => (
          <path
            key={x}
            className="steam"
            style={{ animationDelay: `${i * -1.3}s` }}
            d={`M${x} -16c-16 -22 16 -38 0 -62s14 -34 2 -54`}
          />
        ))}
      </g>
    </g>
  </svg>
)

export default CupScene
