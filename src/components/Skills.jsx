import { SKILL_CATEGORIES } from '../data/content'
import { useCalmMode } from '../hooks/useCalmMode'
import { stagger, useReveal } from '../hooks/useReveal'
import { networkScene } from '../story/scenes'
import { useScrollScene } from '../story/useScrollScene'

const marqueeText = SKILL_CATEGORIES.flatMap((c) => c.skills).join('   /   ')
const toolCount = SKILL_CATEGORIES.reduce((n, c) => n + c.skills.length, 0)

const Skills = () => {
  const [ref, revealed] = useReveal()
  const calm = useCalmMode()
  const sceneRef = useScrollScene(networkScene, !calm)

  return (
    <section
      ref={sceneRef}
      id="skills"
      className={`section${calm ? '' : ' tone tone--deep'}`}
      data-tone="deep"
    >
      {!calm && (
        <div className="scene-bg" aria-hidden="true">
          <canvas />
        </div>
      )}
      <div
        ref={ref}
        data-index="2"
        className={`wrap reveal${revealed ? ' is-in' : ''}`}
      >
        <p className="eyebrow">
          <span className="eyebrow__dot" />
          03 — Capabilities
        </p>
        <h2 className="h2">Tools of the trade.</h2>
        <span className="pill pill--dashed" style={{ marginBottom: '28px' }}>
          {toolCount} tools · always learning
        </span>

        <div className="skills__grid">
          {SKILL_CATEGORIES.map((cat, i) => (
            <div
              key={cat.name}
              className={`skills__group reveal${revealed ? ' is-in' : ''}`}
              style={stagger(i)}
            >
              <h3 className="skills__heading">{cat.name}</h3>
              {cat.skills.map((skill) => (
                <div key={skill} className="skill-row">
                  {skill}
                </div>
              ))}
            </div>
          ))}
        </div>

        <div className="marquee" aria-hidden="true">
          <div className="marquee__track">
            <span>{marqueeText}</span>
            <span>{marqueeText}</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills
