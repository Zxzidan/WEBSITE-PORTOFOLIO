import { useState } from 'react'
import './Contact.css'

const RECIPIENT_EMAIL = 'dandiazaidanekerja22@gmail.com'

const SOCIAL_LINKS = [
  {
    id: 'github',
    label: 'GitHub',
    handle: 'Zxzidan',
    href: 'https://github.com/Zxzidan',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
      </svg>
    )
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'dandi-azaidane',
    href: 'https://www.linkedin.com/in/dandi-azaidane',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    )
  },
  {
    id: 'instagram',
    label: 'Instagram',
    handle: '@dandz22',
    href: 'https://www.instagram.com/dandz22?igsi=ZXJnaW53endiYXhk&utm_source=qr',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
      </svg>
    )
  },
  {
    id: 'tiktok',
    label: 'TikTok',
    handle: '@dandaz22',
    href: 'https://www.tiktok.com/@dandaz22?_r=1&_t=ZS-99N3swDGm5E',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 3 15.68 6.34 6.34 0 0 0 9.34 22a6.34 6.34 0 0 0 6.33-6.32V8.92a8.28 8.28 0 0 0 4.84 1.57V7.07c-.32-.01-.63-.14-.92-.38z"/>
      </svg>
    )
  },
  {
    id: 'email',
    label: 'Email',
    handle: 'dandiazaidanekerja22@gmail.com',
    href: `mailto:${RECIPIENT_EMAIL}`,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
        <polyline points="22,6 12,13 2,6"/>
      </svg>
    )
  }
]

const FORM_INIT = { name: '', email: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(FORM_INIT)
  const [status, setStatus] = useState('idle') // idle | submitting | success | error
  const [errorMessage, setErrorMessage] = useState('')
  const [copied, setCopied] = useState(false)

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
    if (status === 'error') setStatus('idle')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus('error')
      setErrorMessage('Harap lengkapi semua kolom formulir.')
      return
    }

    setStatus('submitting')
    setErrorMessage('')

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${RECIPIENT_EMAIL}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: form.message,
          _subject: `Pesan Portofolio Baru dari ${form.name} (${form.email})`,
          _template: 'table',
          _captcha: 'false'
        })
      })

      const data = await response.json()

      if (response.ok && data.success !== 'false') {
        setStatus('success')
        setForm(FORM_INIT)
        setTimeout(() => setStatus('idle'), 7000)
      } else {
        throw new Error(data.message || 'Gagal mengirim pesan melalui server.')
      }
    } catch (err) {
      console.error('Submission error:', err)
      setStatus('error')
      setErrorMessage('Pengiriman otomatis terkendala jaringan/adblocker. Anda dapat mengirimkan pesan secara langsung melalui tombol email di bawah.')
    }
  }

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(RECIPIENT_EMAIL)
    setCopied(true)
    setTimeout(() => setCopied(false), 3000)
  }

  return (
    <section id="contact" className="section contact">
      {/* Toast notification */}
      {copied && (
        <div className="toast" role="status" aria-live="polite">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 6L9 17l-5-5"/>
          </svg>
          <span>Email disalin ke clipboard! ({RECIPIENT_EMAIL})</span>
        </div>
      )}

      <div className="container">
        <div className="section-header reveal">
          <p className="eyebrow">Let's Talk</p>
          <h2 className="section-title">Get in Touch</h2>
          <p className="section-subtitle">
            Tertarik untuk berkolaborasi atau sekadar ingin terhubung? Kirimkan pesan langsung melalui formulir di bawah ini atau hubungi saya melalui media sosial.
          </p>
        </div>

        <div className="contact__grid">
          {/* Info side */}
          <div className="contact__info reveal">
            <div className="contact__info-card card">
              <h3 className="contact__info-title">Dandi Azaidane</h3>
              <p className="contact__info-role">Full-Stack Developer &amp; Informatics Student</p>
              <p className="contact__info-location">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" fill="#fa5d00"/>
                </svg>
                Surabaya, Jawa Timur, Indonesia
              </p>

              <hr className="divider" style={{ margin: '20px 0' }} />

              <div className="contact__social">
                <p className="contact__social-label">Find me on</p>
                <div className="contact__social-links">
                  {SOCIAL_LINKS.map(link => (
                    <div key={link.id} className="contact__social-row">
                      <a
                        href={link.href}
                        target={link.id !== 'email' ? '_blank' : undefined}
                        rel="noopener noreferrer"
                        className="contact__social-btn"
                        aria-label={`${link.label}: ${link.handle}`}
                        id={`contact-social-${link.id}`}
                      >
                        {link.icon}
                        <div className="contact__social-text">
                          <span className="contact__social-name">{link.label}</span>
                          <span className="contact__social-handle">{link.handle}</span>
                        </div>
                      </a>
                      {link.id === 'email' && (
                        <button
                          type="button"
                          onClick={handleCopyEmail}
                          className="contact__copy-btn"
                          title="Salin alamat email"
                          aria-label="Salin alamat email"
                        >
                          {copied ? (
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M20 6L9 17l-5-5"/>
                            </svg>
                          ) : (
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
                              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
                            </svg>
                          )}
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="contact__availability">
                <span className="pulse-dot" style={{ width: '8px', height: '8px' }} aria-hidden="true" />
                <span>Available for new opportunities</span>
              </div>
            </div>
          </div>

          {/* Form side */}
          <div className="contact__form-wrap reveal">
            <form
              className="contact__form card"
              onSubmit={handleSubmit}
              noValidate
              aria-label="Contact form"
            >
              <h3 className="contact__form-title">Send a Message</h3>
              <p className="contact__form-desc">
                Pesan yang Anda kirim akan langsung diteruskan ke kotak masuk email saya.
              </p>

              {status === 'success' && (
                <div className="contact__status-msg contact__status-msg--success" role="alert">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 6L9 17l-5-5"/>
                  </svg>
                  <span>Pesan Anda berhasil dikirim langsung ke email saya! Terima kasih telah menghubungi.</span>
                </div>
              )}

              {status === 'error' && (
                <div className="contact__status-msg contact__status-msg--error" role="alert">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10"/>
                    <line x1="12" y1="8" x2="12" y2="12"/>
                    <line x1="12" y1="16" x2="12.01" y2="16"/>
                  </svg>
                  <div>
                    <p>{errorMessage}</p>
                    <a
                      href={`mailto:${RECIPIENT_EMAIL}?subject=Pesan Portofolio dari ${encodeURIComponent(form.name || 'Pengunjung')}&body=${encodeURIComponent(form.message || '')}`}
                      className="contact__status-link"
                    >
                      Buka di Aplikasi Email
                    </a>
                  </div>
                </div>
              )}

              <div className="contact__field">
                <label htmlFor="contact-name" className="contact__label">Name</label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  className="contact__input"
                  placeholder="Nama lengkap Anda"
                  value={form.name}
                  onChange={handleChange}
                  required
                  autoComplete="name"
                />
              </div>

              <div className="contact__field">
                <label htmlFor="contact-email" className="contact__label">Email</label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  className="contact__input"
                  placeholder="alamat@email.com"
                  value={form.email}
                  onChange={handleChange}
                  required
                  autoComplete="email"
                />
              </div>

              <div className="contact__field">
                <label htmlFor="contact-message" className="contact__label">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  className="contact__input contact__textarea"
                  placeholder="Tuliskan pesan, penawaran proyek, atau sapaan Anda di sini..."
                  value={form.message}
                  onChange={handleChange}
                  required
                  rows={5}
                />
              </div>

              <button
                id="contact-submit"
                type="submit"
                className="btn-primary contact__submit"
                disabled={status === 'submitting'}
              >
                {status === 'submitting' ? (
                  <>
                    <span className="contact__spinner" aria-hidden="true" />
                    Mengirim ke Email...
                  </>
                ) : status === 'success' ? (
                  <>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
                    </svg>
                    Terkirim!
                  </>
                ) : (
                  <>
                    Send Message
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d="M22 2L11 13M22 2L15 22l-4-9-9-4 20-7z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
