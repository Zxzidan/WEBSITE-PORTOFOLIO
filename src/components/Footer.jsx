import './Footer.css'

export default function Footer() {
  const year = new Date().getFullYear()

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="footer" role="contentinfo">
      <div className="container footer__inner">
        <div className="footer__brand">
          <div className="footer__logo">
            <span className="footer__logo-mark">DA</span>
            <span className="footer__logo-name">Dandi Azaidane</span>
          </div>
          <p className="footer__tagline">
            Full-Stack Developer · Informatika @ UPN "Veteran" Jawa Timur
          </p>
        </div>

        <nav className="footer__nav" aria-label="Footer navigation">
          <a href="#about" className="footer__link">About</a>
          <a href="#skills" className="footer__link">Skills</a>
          <a href="#projects" className="footer__link">Projects</a>
          <a href="#experience" className="footer__link">Experience</a>
          <a href="#contact" className="footer__link">Contact</a>
        </nav>

        <button
          type="button"
          onClick={scrollToTop}
          className="footer__back-to-top"
          aria-label="Back to top of page"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 19V5M5 12l7-7 7 7"/>
          </svg>
          <span>Back to Top</span>
        </button>

        <p className="footer__copy">
          © <span className="tabular-nums">{year}</span> Dandi Azaidane. Built with React &amp; Vite.
          <br />
          <span className="footer__copy-subtle">Surabaya, Jawa Timur 🇮🇩</span>
        </p>
      </div>
    </footer>
  )
}
