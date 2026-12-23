import { FEATURED_PROJECT, PROJECTS } from '../data/content'
import { useCalmMode } from '../hooks/useCalmMode'
import { stagger, useReveal } from '../hooks/useReveal'
import Decode from '../story/Decode'
import { laptopScene } from '../story/scenes'
import { useScrollScene } from '../story/useScrollScene'

const total = String(PROJECTS.length + 1).padStart(2, '0')

const Laptop = () => (
  <div className="laptop-intro" aria-hidden="true">
    <div className="pin">
      <div className="laptop">
        <div className="laptop__body">
          <div className="laptop__base">
            <div className="laptop__keys" />
            <div className="laptop__pad" />
          </div>
          <div className="laptop__lid">
            <div className="laptop__back">K</div>
            <div className="laptop__screen">
              <p className="laptop__line" data-text="> open selected-work" />
              <p className="laptop__line" data-text={`> ${PROJECTS.length + 1} projects found`} />
              <p className="laptop__line" data-text="> loading nyaayvaad…" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
)

const ProjectRow = ({ project, style, calm }) => {
  const content = (
    <>
      <div className="project-row__main">
        <span className="project-row__tag">{project.tags}</span>
        <div>
          <div className="project-row__title">
            {calm ? project.title : <Decode text={project.title} />}
          </div>
          <div className="project-row__sub">
            {project.subtitle}
            {project.download ? ` · ${project.download}` : ''}
          </div>
        </div>
      </div>
      {project.url && <span className="project-row__cta">{project.cta ?? 'View →'}</span>}
    </>
  )

  if (!project.url) {
    return (
      <div className={style.className} style={style.style}>
        {content}
      </div>
    )
  }

  const isFile = project.url.startsWith('/')

  return (
    <a
      href={project.url}
      className={style.className}
      style={style.style}
      {...(isFile
        ? { download: true }
        : { target: '_blank', rel: 'noopener noreferrer' })}
    >
      {content}
    </a>
  )
}

const Projects = () => {
  const [ref, revealed] = useReveal()
  const calm = useCalmMode()
  const sceneRef = useScrollScene(laptopScene, !calm)

  return (
    <section
      ref={sceneRef}
      className={calm ? '' : 'tone tone--screen'}
      data-tone="screen"
      data-index="3"
    >
      {!calm && <Laptop />}
      <div id="projects" className="section">
      <div
        ref={ref}
        className={`wrap reveal${revealed ? ' is-in' : ''}`}
      >
        <p className="eyebrow">
          <span className="eyebrow__dot" />
          04 — Selected Work
        </p>
        <h2 className="h2">Projects.</h2>

        <article className={`featured reveal${revealed ? ' is-in' : ''}`}>
          {!calm && (
            <div className="featured__bar" aria-hidden="true">
              nyaayvaad.jsx
            </div>
          )}
          <div className="featured__count">01 / {total}</div>
          <span className="featured__badge">Featured build</span>

          <div className="featured__head">
            <h3 className="featured__title">{FEATURED_PROJECT.title}</h3>
            <span className="note note--alt">the one I&apos;m proudest of</span>
          </div>

          <p className="featured__sub accent-italic">{FEATURED_PROJECT.subtitle}</p>
          <p className="featured__desc">{FEATURED_PROJECT.description}</p>

          <ul className="featured__points">
            {FEATURED_PROJECT.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>

          <div className="featured__tags">
            {FEATURED_PROJECT.tech.map((tech) => (
              <span key={tech} className="pill">
                {tech}
              </span>
            ))}
          </div>

          {FEATURED_PROJECT.url && (
            <a
              href={FEATURED_PROJECT.url}
              className="link-underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              View Case Study →
            </a>
          )}
        </article>

        <div>
          {PROJECTS.map((project, i) => (
            <ProjectRow
              key={project.title}
              project={project}
              calm={calm}
              style={{
                className: `project-row reveal${revealed ? ' is-in' : ''}`,
                style: stagger(i + 1),
              }}
            />
          ))}
        </div>
      </div>
      </div>
    </section>
  )
}

export default Projects
