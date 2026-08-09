import { EDUCATION } from '../data/content'
import { stagger, useReveal } from '../hooks/useReveal'

const Education = () => {
  const [ref, revealed] = useReveal()

  return (
    <section id="education" className="section">
      <div
        ref={ref}
        data-index="5"
        className={`wrap reveal${revealed ? ' is-in' : ''}`}
      >
        <p className="eyebrow">
          <span className="eyebrow__dot" />
          06 — Education
        </p>
        <h2 className="h2">Foundations.</h2>

        <div>
          {EDUCATION.map((item, i) => (
            <div
              key={item.degree}
              className={`edu-row reveal${revealed ? ' is-in' : ''}`}
              style={stagger(i)}
            >
              <div className={`edu-row__period${item.current ? ' is-current' : ''}`}>
                {item.period}
              </div>
              <div className="edu-row__body">
                <h3 className="edu-row__degree">{item.degree}</h3>
                <p className="edu-row__inst">{item.institution}</p>
                <p className="edu-row__desc">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Education
