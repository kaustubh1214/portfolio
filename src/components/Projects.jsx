import { FEATURED_PROJECT, PROJECTS } from '../data/content'
import { stagger, useReveal } from '../hooks/useReveal'

const total = String(PROJECTS.length + 1).padStart(2, '0')

const ProjectRow = ({ project, style }) => {
  const content = (
    <>
      <div className="project-row__main">
        <span className="project-row__tag">{project.tags}</span>
        <div>
          <div className="project-row__title">{project.title}</div>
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

  return (
    <section id="projects" className="section">
      <div
        ref={ref}
        data-index="3"
        className={`wrap reveal${revealed ? ' is-in' : ''}`}
      >
        <p className="eyebrow">
          <span className="eyebrow__dot" />
          04 — Selected Work
        </p>
        <h2 className="h2">Projects.</h2>

        <article className={`featured reveal${revealed ? ' is-in' : ''}`}>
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
              style={{
                className: `project-row reveal${revealed ? ' is-in' : ''}`,
                style: stagger(i + 1),
              }}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
