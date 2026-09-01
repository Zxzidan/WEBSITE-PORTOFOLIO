import './Skills.css'

const SKILL_GROUPS = [
  {
    category: 'Frontend',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 18.178l4.62-1.256.623-6.778H9.026L8.822 7.89h7.656l.23-2.55H6.29l.55 6.044h7.42l-.198 2.148-2.054.555-2.053-.555-.13-1.52H7.604l.255 2.907L12 18.178zM3 2h18l-1.623 18L12 22l-7.377-2L3 2z" fill="#fa5d00"/>
      </svg>
    ),
    skills: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'User Interface Design', 'Responsive Design']
  },
  {
    category: 'Backend & Systems',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M20 3H4v10c0 2.21 1.79 4 4 4h6c2.21 0 4-1.79 4-4v-3h2c1.11 0 2-.89 2-2V5c0-1.11-.89-2-2-2zm0 5h-2V5h2v3zM4 19h16v2H4z" fill="#fa5d00"/>
      </svg>
    ),
    skills: ['Node.js', 'C++', 'Qt Creator', 'REST APIs', 'SQL Databases', 'Full-Stack Architecture']
  },
  {
    category: 'Cloud & Tools',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z" fill="#fa5d00"/>
      </svg>
    ),
    skills: ['AWS Cloud', 'Generative AI', 'Git & GitHub', 'Cybersecurity', 'Mobile Development', 'Machine Learning']
  }
]

const CERTIFICATIONS = [
  { name: 'AWS Cloud Computing', issuer: 'Amazon Web Services', year: '2025' },
  { name: 'Generative AI Fundamentals', issuer: 'Amazon Web Services', year: '2025' },
  { name: 'Front-End Web Development', issuer: 'DBS Foundation × Dicoding', year: '2026' },
  { name: 'Back-End Web Development', issuer: 'DBS Foundation × Dicoding', year: '2026' },
]

export default function Skills() {
  return (
    <section id="skills" className="section skills">
      <div className="container">
        <div className="section-header reveal">
          <p className="eyebrow">Technical Expertise</p>
          <h2 className="section-title">Skills &amp; Technologies</h2>
          <p className="section-subtitle">
            A curated set of tools and technologies I use to build modern, secure, 
            and scalable digital solutions.
          </p>
        </div>

        {/* Skill groups */}
        <div className="grid-3 skills__groups reveal">
          {SKILL_GROUPS.map((group, i) => (
            <div key={i} className="skills__group card">
              <div className="skills__group-header">
                <div className="skills__group-icon">{group.icon}</div>
                <h3 className="skills__group-title">{group.category}</h3>
              </div>
              <ul className="skills__list">
                {group.skills.map((skill, j) => (
                  <li key={j} className="skills__item">
                    <span className="skills__dot" aria-hidden="true" />
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Certifications */}
        <div className="skills__certs reveal">
          <p className="eyebrow" style={{ textAlign: 'center', marginBottom: '24px' }}>
            Certifications
          </p>
          <div className="skills__certs-grid">
            {CERTIFICATIONS.map((cert, i) => (
              <div key={i} className="skills__cert-card">
                <div className="skills__cert-icon" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <path d="M12 1L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 1Z" fill="#fa5d00"/>
                  </svg>
                </div>
                <div>
                  <p className="skills__cert-name">{cert.name}</p>
                  <p className="skills__cert-issuer">{cert.issuer} · <span className="tabular-nums">{cert.year}</span></p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
