import CupScene from '../story/CupScene'

export const HeroContent = () => (
  <>
    <div className="hero__watermark" aria-hidden="true">
      K
    </div>

    <span className="hero__corner hero__corner--tl" aria-hidden="true" />
    <span className="hero__corner hero__corner--tr" aria-hidden="true" />
    <span className="hero__corner hero__corner--bl" aria-hidden="true" />
    <span className="hero__corner hero__corner--br" aria-hidden="true" />

    <div className="hero__stamp" aria-hidden="true">
      <div className="hero__stamp-inner">
        Open
        <br />
        to work
        <br />
        2026
      </div>
    </div>

    <div className="wrap">
      <div className="hero__inner">
        <p className="hero__kicker hero-up" style={{ animationDelay: '.05s' }}>
          <span className="hero__dot" />
          Full-Stack Developer &amp; AI Builder — Mumbai, India
        </p>

        <h1 className="hero__title hero-up" style={{ animationDelay: '.12s' }}>
          <span className="hero__line hero__line--first">Kaustubh</span>{' '}
          <span className="hero__line hero__line--last">
            <span className="hero__name-accent">
              Shinde
              <span className="hero__circle" aria-hidden="true" />
            </span>
          </span>
        </h1>

        <p className="hero__desc hero-up" style={{ animationDelay: '.2s' }}>
          MCA graduate from S.P.I.T. College, Mumbai, with 2+ years of professional experience
          building production-ready applications. I craft solutions with the MERN stack, FastAPI,
          and a growing focus on AI integration.
        </p>

        <div className="hero__actions hero-up" style={{ animationDelay: '.28s' }}>
          <a href="#projects" className="link-underline">
            View Selected Work ↓
          </a>
          <a href="#contact" className="pill pill--md">
            Get in Touch
          </a>
          <a href="/resume.pdf" download className="link-underline">
            Resume ↓
          </a>
          <span className="note">↖ start here</span>
        </div>

        <div className="hero__meta hero-up" style={{ animationDelay: '.36s' }}>
          <span>Vasai, Mumbai, India</span>
          <span aria-hidden="true">·</span>
          <span>MCA @ S.P.I.T. College</span>
          <span aria-hidden="true">·</span>
          <span>Open to opportunities</span>
        </div>
      </div>
    </div>
  </>
)

/** Calm version, used when the scroll story is off. */
const Hero = () => (
  <section id="hero" data-index="0" className="hero">
    <CupScene className="cup-scene--still" viewBox="-190 -160 380 620" />
    <HeroContent />
  </section>
)

export default Hero
