import logoBhy from '../assets/logo_bhy_clean.png'
import logoUpn from '../assets/logo_upn_clean.png'
import './Education.css'

const EDUCATION = [
  {
    id: 'upn',
    degree: 'S1 Informatika',
    school: 'UPN "Veteran" Jawa Timur',
    location: 'Surabaya, Jawa Timur',
    period: 'Agustus 2024 – Sekarang',
    current: true,
    focus: ['Software Development', 'Artificial Intelligence', 'Cybersecurity', 'Mobile Development', 'Web Engineering'],
    logo: logoUpn,
    alt: 'Logo UPN Veteran Jawa Timur'
  },
  {
    id: 'sma',
    degree: 'SMA · Jurusan IPA',
    school: 'SMA Kemala Bhayangkari 1 Surabaya',
    location: 'Surabaya, Jawa Timur',
    period: '2021 – 2024',
    current: false,
    focus: ['Matematika', 'Fisika', 'Kimia', 'Biologi', 'Ilmu Pengetahuan Alam'],
    logo: logoBhy,
    alt: 'Logo SMA Kemala Bhayangkari 1 Surabaya'
  }
]

export default function Education() {
  return (
    <section id="education" className="section education">
      <div className="container">
        <div className="section-header reveal">
          <p className="eyebrow">Academic Background</p>
          <h2 className="section-title">Education</h2>
          <p className="section-subtitle">
            Fondasi akademis yang mendorong dedikasi saya dalam rekayasa perangkat lunak dan komputasi.
          </p>
        </div>

        <div className="education__grid reveal">
          {EDUCATION.map((edu) => (
            <div key={edu.id} className="education__card card">
              <div className="education__card-top">
                <div className="education__icon-wrap">
                  {edu.logo ? (
                    <img src={edu.logo} alt={edu.alt} className="education__logo" />
                  ) : (
                    <span className="education__emoji" role="img" aria-label="education">{edu.icon}</span>
                  )}
                </div>
                <div>
                  {edu.current && <span className="tag tag--flame" style={{ marginBottom: '8px', display: 'inline-flex' }}>Currently Enrolled</span>}
                  <p className="education__period tabular-nums">{edu.period}</p>
                </div>
              </div>

              <h3 className="education__degree">{edu.degree}</h3>
              <p className="education__school">{edu.school}</p>
              <p className="education__location">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" fill="currentColor"/>
                </svg>
                {edu.location}
              </p>

              <div className="education__divider" />

              <div className="education__focus-label">Focus Areas</div>
              <div className="education__focus-tags">
                {edu.focus.map((f) => (
                  <span key={f} className="tag tag--neutral">{f}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
