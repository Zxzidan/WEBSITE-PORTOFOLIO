import './Footer.css'

export default function Footer() {
  const year = new Date().getFullYear()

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

        <p className="footer__copy">
          © {year} Dandi Azaidane. Built with React &amp; Vite.
          <br />
          <span className="footer__copy-subtle">Surabaya, Jawa Timur 🇮🇩</span>
        </p>
      </div>
    </footer>
  )
}
