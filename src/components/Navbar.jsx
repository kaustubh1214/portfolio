import { useEffect, useState } from 'react'
import { NAV_LINKS } from '../data/content'
import { useScrolled } from '../hooks/useReveal'

const Navbar = () => {
  const solid = useScrolled(40)
  const [open, setOpen] = useState(false)

  // Lock body scroll while the mobile drawer is open.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  // Close the drawer if the viewport grows past the mobile breakpoint.
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 860) setOpen(false)
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <>
      <nav className={`nav${solid || open ? ' is-solid' : ''}${open ? ' is-open' : ''}`}>
        <a href="#hero" className="nav__brand" onClick={() => setOpen(false)}>
          Kaustubh Shinde
        </a>

        <div className="nav__links">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="nav__link">
              {link.label}
            </a>
          ))}
          <a href="#contact" className="pill pill--nav">
            Say Hello
          </a>
        </div>

        <button
          type="button"
          className={`nav__burger${open ? ' is-open' : ''}`}
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-drawer"
        >
          <span />
          <span />
          <span />
        </button>
      </nav>

      <div id="mobile-drawer" className={`drawer${open ? ' is-open' : ''}`}>
        {NAV_LINKS.map((link, i) => (
          <a
            key={link.href}
            href={link.href}
            className="drawer__link"
            onClick={() => setOpen(false)}
          >
            <span className="drawer__num">{String(i + 2).padStart(2, '0')}</span>
            {link.label}
          </a>
        ))}
        <a href="#contact" className="drawer__link" onClick={() => setOpen(false)}>
          <span className="drawer__num">07</span>
          Contact
        </a>

        <div className="drawer__foot">
          <a href="#contact" className="pill pill--md" onClick={() => setOpen(false)}>
            Say Hello
          </a>
          <a href="/resume.pdf" download className="link-underline">
            Resume ↓
          </a>
        </div>
      </div>
    </>
  )
}

export default Navbar
