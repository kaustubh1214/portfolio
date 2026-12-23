import { EDUCATION } from '../data/content'
import { useCalmMode } from '../hooks/useCalmMode'
import { stagger, useReveal } from '../hooks/useReveal'
import { historyScene } from '../story/scenes'
import { useScrollScene } from '../story/useScrollScene'

const Education = () => {
  const [ref, revealed] = useReveal()
  const calm = useCalmMode()
  const sceneRef = useScrollScene(historyScene, !calm)

  return (
    <section
      ref={sceneRef}
      id="education"
      className={`section${calm ? '' : ' tone tone--plum'}`}
      data-tone="plum"
    >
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

        <div className="edu-list">
          {EDUCATION.map((item, i) => (
            <div
              key={item.degree}
              className={`edu-row reveal${revealed ? ' is-in' : ''}`}
              style={stagger(i)}
            >
              <div className={`edu-row__period${item.current ? ' is-current' : ''}`}>
                {!calm && (
                  <span className="edu-row__tag" aria-hidden="true">
                    {i === 0 ? 'HEAD → v4' : `v${EDUCATION.length - i}`}
                  </span>
                )}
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
