import { useReveal } from '../hooks/useReveal'

const STATS = [
  { num: '2+', label: 'Years of experience' },
  { num: '5', label: 'Products shipped' },
  { num: '6', label: 'Core technologies' },
]

const About = () => {
  const [ref, revealed] = useReveal()

  return (
    <section id="about" className="section">
      <div
        ref={ref}
        data-index="1"
        className={`wrap reveal${revealed ? ' is-in' : ''}`}
      >
        <p className="eyebrow">
          <span className="eyebrow__dot" />
          02 — About
        </p>

        <div className="about__grid">
          <div>
            <figure className="photo-card">
              <span className="photo-card__tape photo-card__tape--top" aria-hidden="true" />
              <span className="photo-card__tape photo-card__tape--bottom" aria-hidden="true" />
              <img
                className="photo-card__img"
                src="/kaustubh.jpg"
                alt="Kaustubh Shinde"
                loading="lazy"
              />
            </figure>
            <div className="photo-caption">
              <p>Kaustubh Shinde — Mumbai</p>
              <span className="note note--alt">that&apos;s me ↑</span>
            </div>
          </div>

          <div className="about__body">
            <h2 className="h2">Crafting products with intent.</h2>
            <p>
              I&apos;m an MCA graduate from S.P.I.T. College, Mumbai, with a deep interest in
              building products that solve real-world problems.
            </p>
            <p>
              With 2+ years of professional experience at Ikshvaku Solutions, I&apos;ve worked across
              full-stack development, APIs, databases and performance optimization — shipping
              features real users depend on.
            </p>
            <p>
              My toolkit spans the MERN stack, FastAPI and Node.js, and I&apos;m increasingly drawn
              to AI integration — building intelligent systems that make a genuine difference.
            </p>

            <div className="stats">
              {STATS.map((stat) => (
                <div key={stat.label}>
                  <div className="stat__num">{stat.num}</div>
                  <div className="stat__label">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
