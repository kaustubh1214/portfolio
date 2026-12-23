import { useState } from 'react'
import emailjs from '@emailjs/browser'
import { CONTACT, SOCIALS } from '../data/content'
import { useCalmMode } from '../hooks/useCalmMode'
import { useReveal } from '../hooks/useReveal'
import CupScene from '../story/CupScene'
import { refillScene } from '../story/scenes'
import { useScrollScene } from '../story/useScrollScene'

const EMPTY_FORM = { name: '', email: '', subject: '', message: '' }

const Contact = () => {
  const [ref, revealed] = useReveal()
  const calm = useCalmMode()
  const sceneRef = useScrollScene(refillScene, !calm)
  const [formData, setFormData] = useState(EMPTY_FORM)
  const [status, setStatus] = useState({ type: '', message: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setStatus({ type: '', message: '' })

    try {
      await emailjs.send(
        'service_3zvd22n',
        'template_kvcmsq6',
        {
          from_name: formData.name,
          to_name: 'Kaustubh Shinde',
          from_email: formData.email,
          to_email: CONTACT.email,
          message: formData.message,
          subject: formData.subject,
          time: new Date().toLocaleString(),
          // Redundant keys to stay compatible with different template naming conventions
          name: formData.name,
          email: formData.email,
          reply_to: formData.email,
          date: new Date().toLocaleString(),
        },
        'AolFTXouYJTfTkiQK'
      )

      setStatus({
        type: 'success',
        message: "Message sent. I'll get back to you soon.",
      })
      setFormData(EMPTY_FORM)
    } catch (error) {
      console.error('EmailJS Error:', error)
      setStatus({
        type: 'error',
        message: 'Sending failed — opening your mail app instead.',
      })
      setTimeout(() => {
        const mailto = `mailto:${CONTACT.email}?subject=${encodeURIComponent(
          formData.subject
        )}&body=${encodeURIComponent(
          `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
        )}`
        window.open(mailto, '_blank')
      }, 1500)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section
      ref={sceneRef}
      className={calm ? '' : 'finale'}
      data-tone="paper"
      data-index="6"
    >
      {!calm && (
        <div className="finale__stage" aria-hidden="true">
          <div className="pin">
            <CupScene ns="refill" />
            <div className="refill">
              <span>{'10110100101101001011010010110100'}</span>
              <span>{'01101001011100101101001011100101'}</span>
              <span>{'11010010110100111010010110100111'}</span>
            </div>
          </div>
        </div>
      )}
      <div id="contact" className="section">
      <div
        ref={ref}
        className={`wrap reveal${revealed ? ' is-in' : ''}`}
      >
        <p className="eyebrow">
          <span className="eyebrow__dot" />
          07 — Get in Touch
        </p>
        <h2 className="h2" style={{ maxWidth: '760px' }}>
          Let&apos;s build something worth shipping.
        </h2>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            gap: '20px',
          }}
        >
          <a href={`mailto:${CONTACT.email}`} className="contact__email">
            {CONTACT.email}
          </a>
          <span className="note">↖ usually replies same day</span>
        </div>

        <div className="contact__row">
          <span>{CONTACT.location}</span>
          <span aria-hidden="true">·</span>
          <a href={CONTACT.phoneHref} style={{ color: 'var(--ink-60)' }}>
            {CONTACT.phone}
          </a>
          <span aria-hidden="true">·</span>
          <a href="/resume.pdf" download style={{ color: 'var(--ink-60)' }}>
            Download résumé ↓
          </a>
        </div>

        <div className="contact__socials">
          {SOCIALS.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="contact__social"
            >
              {social.label}
            </a>
          ))}
        </div>

        <div className="contact__grid">
          <div>
            <h3 className="form__title">Or send a note directly.</h3>
            <p className="form__hint">
              Have a project in mind, a role to fill, or just want to say hello? Fill this in and it
              lands straight in my inbox.
            </p>
            <span className="note note--alt">↓ takes 30 seconds</span>
          </div>

          <form onSubmit={handleSubmit} noValidate={false}>
            {status.message && (
              <p className={`form__status${status.type === 'error' ? ' is-error' : ''}`}>
                {status.message}
              </p>
            )}

            <div className="field">
              <label htmlFor="name">Your name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="First and last name"
                autoComplete="name"
              />
            </div>

            <div className="field">
              <label htmlFor="email">Email address</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="name@company.com"
                autoComplete="email"
              />
            </div>

            <div className="field">
              <label htmlFor="subject">Subject</label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                placeholder="What's this about?"
              />
            </div>

            <div className="field">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={4}
                placeholder="A few lines about what you're building, the timeline, anything useful."
              />
            </div>

            <button type="submit" className="btn-ink" disabled={isSubmitting}>
              {isSubmitting ? 'Sending…' : 'Send message →'}
            </button>
          </form>
        </div>
      </div>
      </div>
    </section>
  )
}

export default Contact
