import { RESPONSIBILITIES } from '../data/content'
import { stagger, useReveal } from '../hooks/useReveal'

const STACK = ['React', 'Node.js', 'FastAPI', 'MongoDB', 'MySQL', 'PostgreSQL']

const Experience = () => {
  const [ref, revealed] = useReveal()

  return (
    <section id="experience" className="section">
      <div
        ref={ref}
        data-index="4"
        className={`wrap reveal${revealed ? ' is-in' : ''}`}
      >
        <p className="eyebrow">
          <span className="eyebrow__dot" />
          05 — Experience
        </p>
        <h2 className="h2">Where I&apos;ve built real things.</h2>

        <div className="exp">
          <div className="exp__head">
            <div>
              <h3 className="exp__company">Ikshvaku Solutions</h3>
              <p className="exp__role accent-italic">Full-Stack Developer</p>
            </div>
            <span className="pill">2+ Years · Professional Experience</span>
          </div>

          <p className="exp__desc">
            Working across full-stack development, APIs and databases — building and maintaining
            production-grade applications, with a focus on performance optimization and features real
            clients depend on.
          </p>

          <div className="exp__grid">
            {RESPONSIBILITIES.map((item, i) => (
              <div
                key={item.title}
                className={`reveal${revealed ? ' is-in' : ''}`}
                style={stagger(i)}
              >
                <p className="exp__item-title">{item.title}</p>
                <p className="exp__item-desc">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="tag-row">
            {STACK.map((tech) => (
              <span key={tech} className="pill">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Experience
