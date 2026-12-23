/**
 * The drawing printed on the cup. Drawn in cup units so the camera can fly
 * from the whole cup into this scene without swapping artwork.
 * Final framing: x -112…112, y 172…298 (wide) or x -50…50, y 127…343 (phone).
 */
const LEAVES = [-172, -150, -122, -90, -58, -30, -8]

const Palm = ({ x, y, h, lean = 0, size = 1 }) => {
  const top = y - h
  return (
    <g>
      <path
        d={`M${x - 1.3} ${y}Q${x - 0.6 + lean * 0.3} ${y - h * 0.5} ${x + lean - 0.6} ${top}h1.4Q${x + 1 + lean * 0.3} ${y - h * 0.5} ${x + 1.5} ${y}Z`}
        fill="#6b4630"
      />
      <g transform={`translate(${x + lean} ${top}) scale(${size})`}>
        <g className="sway">
          {LEAVES.map((a, i) => (
            <path
              key={a}
              transform={`rotate(${a})`}
              d="M0 0Q8 -5.5 17 1.5Q8 -1.2 0 0Z"
              fill={i % 2 ? '#1f5a45' : '#2f7a58'}
            />
          ))}
          <circle r="1.3" fill="#b5482e" />
        </g>
      </g>
    </g>
  )
}

const ARCHES = [-41, -24, 24, 41]
const arch = (cx, half, spring, base) =>
  `M${cx - half} ${base}V${spring}A${half} ${half} 0 0 1 ${cx + half} ${spring}V${base}Z`

const Arcade = ({ id }) => (
  <g id={id}>
    {/* wings */}
    <rect x="-51" y="218" width="102" height="28" fill="#f0c6a4" />
    <rect x="-53" y="215.5" width="106" height="3.4" fill="#b5482e" />
    {ARCHES.map((cx) => (
      <g key={cx}>
        <path d={arch(cx, 6.6, 230, 246)} fill="#fbe9d2" />
        <path d={arch(cx, 5.2, 230.4, 246)} fill="#1d5f5e" />
        <path d={`M${cx - 5.2} 238h10.4`} stroke="#fbe9d2" strokeWidth=".7" />
      </g>
    ))}
    {[-51, -32.5, -15.5, 15.5, 32.5, 51].map((x) => (
      <rect key={x} x={x - 1} y="218.9" width="2" height="27" fill="#dc9f7c" />
    ))}
    {/* gatehouse */}
    <rect x="-14" y="205" width="28" height="41" fill="#f6d5b4" />
    <rect x="-16" y="202.6" width="32" height="3.2" fill="#b5482e" />
    <path d="M-10 202.6A10 9 0 0 1 10 202.6Z" fill="#c9603f" />
    <path d="M0 193.8V187" stroke="#18171c" strokeWidth=".5" />
    <path d="M0 187l6 1.8-6 1.8Z" fill="#b5482e" />
    <path d={arch(0, 10, 222, 246)} fill="#fbe9d2" />
    <path d={arch(-0.05, 8.4, 222.4, 246)} fill="#8a3a24" />
    <path d="M0 214v32" stroke="#4d1e12" strokeWidth=".5" />
    {[-6.4, 1.6].map((x) => (
      <g key={x} fill="none" stroke="#6b2a19" strokeWidth=".45">
        <rect x={x} y="224" width="4.8" height="8" />
        <rect x={x} y="234.5" width="4.8" height="8" />
      </g>
    ))}
    <circle cx="-1.2" cy="234" r=".55" fill="#f3c26b" />
    <circle cx="1.2" cy="234" r=".55" fill="#f3c26b" />
  </g>
)

const Boat = ({ x, y, size = 1, sail }) => (
  <g transform={`translate(${x} ${y}) scale(${size})`}>
    <g className="bob">
      <path d="M0 -17V0" stroke="#4d2c1c" strokeWidth=".7" />
      <path d="M.8 -16.5Q10 -9 9.5 -2H.8Z" fill={sail} />
      <path d="M-.8 -13.5Q-7 -7 -7 -2H-.8Z" fill="#fff6e6" />
      <path d="M-11 0H12.5Q9.5 5 5 5H-5Q-9.5 5 -11 0Z" fill="#7a3220" />
    </g>
    <path d="M-9 6.6H10M-5 8.6H6" stroke="#bfe3d6" strokeWidth=".6" strokeLinecap="round" opacity=".6" />
  </g>
)

// Fixed scatter so the water looks hand-placed but renders the same every time.
const RIPPLES = Array.from({ length: 46 }, (_, i) => {
  const y = 254 + ((i * 37) % 88)
  const x = -118 + ((i * 71) % 236)
  return { x, y, w: 3 + ((i * 13) % 9) + (y - 254) * 0.06 }
})

const Harbour = ({ ns }) => (
  <g>
    <defs>
      <linearGradient id={`${ns}-water`} gradientUnits="userSpaceOnUse" x1="0" y1="249" x2="0" y2="298">
        <stop offset="0" stopColor="#4aa79b" />
        <stop offset="1" stopColor="#1f6f6d" />
      </linearGradient>
    </defs>

    <circle cx="33" cy="193" r="10" fill="#f2a27c" />
    <path d="M-92 190Q-78 184 -66 188Q-50 184 -40 190Q-66 193 -92 190Z" fill="#f0a693" opacity=".8" />
    <path d="M14 180Q28 175 40 179Q52 176 60 181Q36 183.5 14 180Z" fill="#f0a693" opacity=".65" />
    <path
      d="M-30 184q2.5 -2.5 4 0q1.5 -2.5 4 0M-20 178q2 -2 3.2 0q1.2 -2 3.2 0"
      fill="none"
      stroke="#18171c"
      strokeWidth=".6"
      strokeLinecap="round"
    />

    {/* far shore */}
    <path d="M-160 226Q-120 214 -88 226T-30 240V249H-160Z" fill="#8fc1a4" />
    <path d="M22 249Q44 214 74 207T160 196V249Z" fill="#4f9470" />
    <path d="M48 249Q72 226 100 224T160 214V249Z" fill="#2f7a58" />

    {/* house on the hill */}
    <g>
      <rect x="72" y="190" width="30" height="19" fill="#fffaf0" />
      <path d="M69 190L87 181L105 190Z" fill="#b5482e" />
      <rect x="83.5" y="173" width="7" height="12" fill="#fffaf0" />
      <path d="M82 173L87 166L92 173Z" fill="#b5482e" />
      {[75.5, 82, 88.5, 95].map((x) => (
        <rect key={x} x={x} y="195" width="3.5" height="6.5" rx="1.7" fill="#2b6a72" />
      ))}
    </g>

    <Palm x={-78} y={247} h={48} lean={5} size={1.15} />
    <Palm x={-64} y={247} h={33} lean={-4} size={0.9} />
    <Palm x={63} y={247} h={36} lean={4} size={0.95} />
    <Palm x={-97} y={247} h={30} lean={-3} size={0.85} />

    <Arcade id={`${ns}-arcade`} />

    {/* water, with a curved edge that follows the base of the cup */}
    <path d="M-160 249H160V326Q0 382 -160 326Z" fill={`url(#${ns}-water)`} />
    <use href={`#${ns}-arcade`} transform="translate(0 440) scale(1 -.76)" opacity=".2" />
    <g className="ripples" stroke="#c9ebdf" strokeWidth=".7" strokeLinecap="round" opacity=".55">
      {RIPPLES.map(({ x, y, w }) => (
        <path key={`${x}:${y}`} d={`M${x} ${y}h${w.toFixed(1)}`} />
      ))}
    </g>

    {/* quay */}
    <rect x="-160" y="245.5" width="320" height="5" fill="#d98e6b" />
    <path d="M-160 245.5H160" stroke="#fbe9d2" strokeWidth="1" />
    <path d="M-160 248.3H160" stroke="#a85a3c" strokeWidth="1.4" strokeDasharray="3 2.2" opacity=".6" />

    <Boat x={-70} y={272} size={1.15} sail="#f3c26b" />
    <Boat x={27} y={284} size={0.95} sail="#e58a5f" />
  </g>
)

export default Harbour
