import './Experience.css'

const EXPERIENCES = [
  {
    id: 'diskominfo',
    role: 'Staff E-Government Division',
    company: 'Dinas Komunikasi dan Informatika Provinsi Jawa Timur',
    location: 'Surabaya, Jawa Timur',
    period: 'Agustus 2026 – Sekarang',
    type: 'Full-Time',
    current: true,
    description:
      'Bekerja di divisi E-Government, berkontribusi dalam pengembangan dan pengelolaan sistem informasi pemerintahan Provinsi Jawa Timur untuk mendukung transformasi digital layanan publik.',
    highlights: [
      'Pengembangan sistem e-government berbasis web',
      'Pengelolaan infrastruktur sistem informasi pemerintah',
      'Digitalisasi layanan publik Jawa Timur'
    ]
  },
  {
    id: 'dbs-coding-camp',
    role: 'Full-Stack Web Developer',
    company: 'DBS Foundation Coding Camp',
    location: 'Remote / Indonesia',
    period: 'Februari – Juni 2026',
    type: 'Bootcamp',
    current: false,
    description:
      'Menyelesaikan program intensif Full-Stack Web Developer selama 5 bulan yang didukung DBS Foundation. Mempelajari pengembangan front-end dan back-end secara mendalam, termasuk mengerjakan proyek capstone Finova AI bersama tim multidisiplin.',
    highlights: [
      'Menyelesaikan jalur Full-Stack Web Developer secara intensif',
      'Mengembangkan proyek capstone Finova AI (Fintech)',
      'Kolaborasi tim multidisiplin lintas latar belakang',
      'Sertifikasi Front-End & Back-End Development'
    ]
  },
  {
    id: 'book-author',
    role: 'Academic Book Author',
    company: 'UPN "Veteran" Jawa Timur',
    location: 'Surabaya, Jawa Timur',
    period: '2025',
    type: 'Publication',
    current: false,
    description:
      'Menulis buku akademik berjudul "Introduction to Operating Systems" yang membahas konsep dasar sistem operasi, manajemen proses, manajemen memori, dan sistem berkas. Diterbitkan sebagai referensi akademik di lingkungan universitas.',
    highlights: [
      'Buku: "Introduction to Operating Systems"',
      'Materi: OS concepts, process management, memory management, file systems',
      'Target: Mahasiswa Informatika semester awal'
    ]
  }
]

export default function Experience() {
  return (
    <section id="experience" className="section experience">
      <div className="container">
        <div className="section-header reveal">
          <p className="eyebrow">Career Journey</p>
          <h2 className="section-title">Experience</h2>
          <p className="section-subtitle">
            Dari bootcamp coding intensif hingga transformasi digital pemerintahan: setiap langkah 
            mengasah keahlian dan cara pandang rekayasa saya.
          </p>
        </div>

        <div className="experience__timeline">
          {EXPERIENCES.map((exp, i) => (
            <div key={exp.id} className="experience__item reveal">
              {/* Timeline line + dot */}
              <div className="experience__timeline-track" aria-hidden="true">
                <div className={`experience__dot${exp.current ? ' experience__dot--current' : ''}`} />
                {i < EXPERIENCES.length - 1 && <div className="experience__line" />}
              </div>

              {/* Content */}
              <div className="experience__content card">
                <div className="experience__header">
                  <div className="experience__header-left">
                    <div className="experience__meta">
                      <span className={`tag ${exp.current ? 'tag--flame' : 'tag--neutral'}`}>
                        {exp.current ? (
                          <>
                            <span className="pulse-dot" style={{ width: '6px', height: '6px', marginRight: '6px' }} />
                            Active Role
                          </>
                        ) : exp.type}
                      </span>
                      <span className="experience__period tabular-nums">{exp.period}</span>
                    </div>
                    <h3 className="experience__role">{exp.role}</h3>
                    <p className="experience__company">{exp.company}</p>
                    <p className="experience__location">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" fill="currentColor"/>
                      </svg>
                      {exp.location}
                    </p>
                  </div>
                </div>

                <p className="experience__desc">{exp.description}</p>

                <ul className="experience__highlights">
                  {exp.highlights.map((h, j) => (
                    <li key={j} className="experience__highlight">
                      <span className="experience__highlight-dot" aria-hidden="true" />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
