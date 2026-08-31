import './About.css'

const HIGHLIGHTS = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" fill="#fa5d00"/>
      </svg>
    ),
    label: 'Full-Stack Developer',
    desc: 'React, JavaScript, Node.js, and modern web frameworks'
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 3c1.93 0 3.5 1.57 3.5 3.5S13.93 13 12 13s-3.5-1.57-3.5-3.5S10.07 6 12 6zm7 13H5v-.23c0-.62.28-1.2.76-1.58C7.47 15.82 9.64 15 12 15s4.53.82 6.24 2.19c.48.38.76.97.76 1.58V19z" fill="#fa5d00"/>
      </svg>
    ),
    label: 'Researcher & Author',
    desc: 'Published academic papers in ML, NLP, and OS topics'
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M9 21c0 .55.45 1 1 1h4c.55 0 1-.45 1-1v-1H9v1zm3-19C8.14 2 5 5.14 5 9c0 2.38 1.19 4.47 3 5.74V17c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-2.26c1.81-1.27 3-3.36 3-5.74 0-3.86-3.14-7-7-7z" fill="#fa5d00"/>
      </svg>
    ),
    label: 'Continuous Learner',
    desc: 'AWS certified, always exploring cutting-edge tech'
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z" fill="#fa5d00"/>
      </svg>
    ),
    label: 'Security-Minded',
    desc: 'Building secure solutions with cybersecurity principles'
  }
]

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="container">
        <div className="about__grid">
          {/* Left: Text */}
          <div className="about__text reveal">
            <p className="eyebrow">About Me</p>
            <h2 className="section-title about__title">
              Crafting the Web,<br />One Line at a Time
            </h2>
            <p className="about__bio">
              Saya adalah mahasiswa Informatika di UPN "Veteran" Jawa Timur, Surabaya — dengan 
              semangat besar dalam pengembangan perangkat lunak, aplikasi mobile, kecerdasan buatan, 
              dan keamanan siber.
            </p>
            <p className="about__bio">
              Pengalaman saya mencakup pengembangan web full-stack bersama tim di DBS Foundation 
              Coding Camp, bekerja di Diskominfo Jawa Timur divisi E-Government, hingga menulis buku 
              akademik dan mempublikasikan penelitian ilmiah. Saya percaya bahwa teknologi terbaik 
              adalah yang memecahkan masalah nyata dengan elegan.
            </p>

            <div className="about__pills">
              {['Surabaya, Jawa Timur', 'Open to Opportunities', 'Aug 2024 — Present'].map(item => (
                <span key={item} className="tag tag--neutral">{item}</span>
              ))}
            </div>

            <div className="about__actions">
              <a href="#contact" className="btn-primary">
                Let's Connect
              </a>
              <a
                href="https://github.com/dandiplz"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
                </svg>
                GitHub
              </a>
            </div>
          </div>

          {/* Right: Highlights grid */}
          <div className="about__highlights reveal">
            {HIGHLIGHTS.map((item, i) => (
              <div key={i} className="about__highlight-card card">
                <div className="about__highlight-icon">{item.icon}</div>
                <div>
                  <h3 className="about__highlight-label">{item.label}</h3>
                  <p className="about__highlight-desc">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
