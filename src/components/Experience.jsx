import { EXPERIENCE, RESPONSIBILITIES } from '../data/content'
import { useCalmMode } from '../hooks/useCalmMode'
import { stagger, useReveal } from '../hooks/useReveal'
import { tunnelScene } from '../story/scenes'
import { useScrollScene } from '../story/useScrollScene'

const Experience = () => {
  const [ref, revealed] = useReveal()
  const calm = useCalmMode()
  const sceneRef = useScrollScene(tunnelScene, !calm)

  return (
    <section
      ref={sceneRef}
      className={calm ? '' : 'tone tone--ink'}
      data-tone="ink"
      data-index="4"
    >
      {!calm && (
        <>
          <div className="scene-bg" aria-hidden="true">
            <canvas />
          </div>
          <div className="tunnel" aria-hidden="true">
            <div className="pin">
              {RESPONSIBILITIES.map((item) => (
                <span key={item.title} className="tunnel__word">
                  {item.title}
                </span>
              ))}
            </div>
          </div>
        </>
      )}
      <div id="experience" className="section">
      <div
        ref={ref}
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
              <h3 className="exp__company">{EXPERIENCE.company}</h3>
              <p className="exp__role accent-italic">{EXPERIENCE.role}</p>
            </div>
            <span className="pill">{EXPERIENCE.period}</span>
          </div>

          <p className="exp__desc">{EXPERIENCE.desc}</p>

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
            {EXPERIENCE.stack.map((tech) => (
              <span key={tech} className="pill">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
      </div>
    </section>
  )
}

export default Experience
