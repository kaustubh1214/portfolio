import { STATS } from '../data/content'
import { useReveal } from '../hooks/useReveal'

export const AboutContent = ({ photoRef }) => (
  <>
    <p className="eyebrow">
      <span className="eyebrow__dot" />
      02 — About
    </p>

    <div className="about__grid">
      <div>
        <figure ref={photoRef} className="photo-card">
          <span className="photo-card__tape photo-card__tape--top" aria-hidden="true" />
          <span className="photo-card__tape photo-card__tape--bottom" aria-hidden="true" />
          <img
            className="photo-card__img"
            src="/kaustubh.jpg"
            alt="Kaustubh Shinde"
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
          I&apos;m a software developer with an MCA from Sardar Patel Institute of Technology,
          Mumbai. I build full-stack web apps, AI tools and automations that businesses use.
        </p>
        <p>
          At Binary Stitch I also work directly with clients: gathering requirements, shaping the
          technical solution, pitching it and seeing it through to delivery.
        </p>
        <p>
          My everyday toolkit is React, Node.js, FastAPI and Python, with OpenAI and Hugging Face
          APIs. Right now I&apos;m going deeper into AI/ML and intelligent automation.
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
  </>
)

/** Calm version, used when the scroll story is off. */
const About = () => {
  const [ref, revealed] = useReveal()

  return (
    <section id="about" className="section">
      <div
        ref={ref}
        data-index="1"
        className={`wrap reveal${revealed ? ' is-in' : ''}`}
      >
        <AboutContent />
      </div>
    </section>
  )
}

export default About
