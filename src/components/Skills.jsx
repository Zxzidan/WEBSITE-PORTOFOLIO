import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import './Skills.css'

// 1. Programming Languages
import phpIcon from '../assets/skills/php.svg'
import jsIcon from '../assets/skills/javascript.svg'
import pythonIcon from '../assets/skills/python.svg'
import javaIcon from '../assets/skills/java.svg'
import cIcon from '../assets/skills/c.svg'
import htmlIcon from '../assets/skills/html.svg'
import cssIcon from '../assets/skills/css.svg'

// 2. Frameworks & Frontend
import laravelIcon from '../assets/skills/laravel.svg'
import flutterIcon from '../assets/skills/flutter.svg'
import reactIcon from '../assets/skills/react.svg'
import nextjsIcon from '../assets/skills/nextjs.svg'
import tailwindIcon from '../assets/skills/tailwind.svg'
import viteIcon from '../assets/skills/vite.svg'

// 3. Database & Backend Services
import tableplusIcon from '../assets/skills/tableplus.png'
import sqliteIcon from '../assets/skills/sqlite.svg'
import supabaseIcon from '../assets/skills/supabase.svg'
import laragonIcon from '../assets/skills/laragon.svg'
import postgresqlIcon from '../assets/skills/postgresql.svg'

// 4. Development & Infrastructure
import vscodeIcon from '../assets/skills/vscode.svg'
import antigravityIcon from '../assets/skills/antigravity.svg'
import nodejsIcon from '../assets/skills/nodejs.svg'
import figmaIcon from '../assets/skills/figma.svg'
import androidStudioIcon from '../assets/skills/androidstudio.svg'
import githubIcon from '../assets/skills/github.svg'
import gitIcon from '../assets/skills/git.svg'
import dockerIcon from '../assets/skills/docker.svg'
import canvaIcon from '../assets/skills/canva.svg'
import googleSheetsIcon from '../assets/skills/google-sheets.svg'
import googleDocsIcon from '../assets/skills/google-docs.svg'
import googleSlidesIcon from '../assets/skills/google-slides.svg'

// Certificates
import certCodingCamp from '../assets/certificates/cert-coding-camp-dbs.jpg'
import certCyberSec from '../assets/certificates/cert-idn-cybersecurity.jpg'
import certPemira from '../assets/certificates/cert-pemira-himatifa.jpg'
import certUkmr from '../assets/certificates/cert-ukmr-baksos.jpg'
import certKuliahTamu from '../assets/certificates/cert-kuliah-tamu-ai.jpg'

const LEFT_SKILL_GROUPS = [
  {
    number: '1',
    category: 'Programming Languages',
    skills: [
      { name: 'PHP', icon: phpIcon },
      { name: 'JavaScript', icon: jsIcon },
      { name: 'Python', icon: pythonIcon },
      { name: 'Java', icon: javaIcon },
      { name: 'C', icon: cIcon },
      { name: 'HTML', icon: htmlIcon },
      { name: 'CSS', icon: cssIcon },
    ],
  },
  {
    number: '2',
    category: 'Frameworks & Frontend',
    skills: [
      { name: 'Laravel', icon: laravelIcon },
      { name: 'Flutter', icon: flutterIcon },
      { name: 'React', icon: reactIcon },
      { name: 'Next.js', icon: nextjsIcon, variant: 'ring' },
      { name: 'Tailwind', icon: tailwindIcon },
      { name: 'Vite', icon: viteIcon },
    ],
  },
  {
    number: '3',
    category: 'Database & Backend Services',
    skills: [
      { name: 'TablePlus', icon: tableplusIcon },
      { name: 'SQLite', icon: sqliteIcon },
      { name: 'Supabase', icon: supabaseIcon },
      { name: 'Laragon', icon: laragonIcon },
      { name: 'PostgreSQL', icon: postgresqlIcon },
    ],
  },
]

const RIGHT_SKILL_GROUP = {
  number: '4',
  category: 'Development & Infrastructure',
  skills: [
    { name: 'Visual Studio Code', icon: vscodeIcon },
    { name: 'Antigravity', icon: antigravityIcon },
    { name: 'NodeJS', icon: nodejsIcon },
    { name: 'Figma', icon: figmaIcon },
    { name: 'Android Studio', icon: androidStudioIcon },
    { name: 'GitHub', icon: githubIcon, variant: 'invert' },
    { name: 'Git', icon: gitIcon },
    { name: 'Docker', icon: dockerIcon },
    { name: 'Canva', icon: canvaIcon },
    { name: 'Google SpreadSheet', icon: googleSheetsIcon },
    { name: 'Google Docs', icon: googleDocsIcon },
    { name: 'Google Slide', icon: googleSlidesIcon },
  ],
}

const CERTIFICATES = [
  {
    title: 'Coding Camp 2026 — Full-Stack Web Developer',
    issuer: 'DBS Foundation × Dicoding',
    date: 'Juli 2026',
    image: certCodingCamp,
  },
  {
    title: 'Cyber Security Penetration Testing Bootcamp',
    issuer: 'ID-Networkers (IDN.ID)',
    date: 'Bootcamp 1 Bulan',
    image: certCyberSec,
  },
  {
    title: 'Anggota Divisi Acara — PEMIRA Informatika 2026',
    issuer: 'HIMATIFA UPN "Veteran" Jawa Timur',
    date: 'Desember 2025',
    image: certPemira,
  },
  {
    title: 'Ketua Divisi Dana Usaha — Bakti Sosial UKMR',
    issuer: 'UKM Renang UPN "Veteran" Jawa Timur',
    date: 'Juni 2026',
    image: certUkmr,
  },
  {
    title: 'Kecerdasan Buatan Berbasis Algoritma Evolusi',
    issuer: 'Prodi Informatika UPN "Veteran" Jawa Timur',
    date: 'Oktober 2024',
    image: certKuliahTamu,
  },
]

function SkillCard({ group, isWide = false }) {
  return (
    <div className={`skills__group card${isWide ? ' skills__group--tall' : ''}`}>
      <div className="skills__group-header">
        <span className="skills__group-num tabular-nums" aria-hidden="true">
          {group.number}
        </span>
        <h3 className="skills__group-title">{group.category}</h3>
        <span className="skills__group-count tabular-nums">
          {group.skills.length}
        </span>
      </div>

      <div
        className={`skills__logo-grid${isWide ? ' skills__logo-grid--infra' : ''}`}
        style={!isWide ? { '--cols': group.skills.length } : undefined}
      >
        {group.skills.map((skill) => (
          <div key={skill.name} className="skills__logo-item">
            <div
              className={`skills__logo-box${
                skill.variant ? ` skills__logo-box--${skill.variant}` : ''
              }`}
            >
              <img
                src={skill.icon}
                alt={skill.name}
                className="skills__logo-img"
                loading="lazy"
              />
            </div>
            <span className="skills__logo-label">{skill.name}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Skills() {
  const trackRef = useRef(null)
  const stepWidthRef = useRef(380)
  const activeIndexRef = useRef(0)
  const scrollRafRef = useRef(0)
  const dragRafRef = useRef(0)
  const dragState = useRef({ active: false, startX: 0, scrollLeft: 0, moved: false, targetScroll: 0 })

  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState(null)

  const measureStepWidth = () => {
    const track = trackRef.current
    if (!track) return
    const firstCard = track.querySelector('.skills__cert-slide')
    if (!firstCard) return
    stepWidthRef.current = firstCard.offsetWidth + 20
  }

  useEffect(() => {
    measureStepWidth()
    window.addEventListener('resize', measureStepWidth, { passive: true })
    return () => {
      window.removeEventListener('resize', measureStepWidth)
      if (scrollRafRef.current) cancelAnimationFrame(scrollRafRef.current)
      if (dragRafRef.current) cancelAnimationFrame(dragRafRef.current)
    }
  }, [])

  const scrollToIndex = (index) => {
    const track = trackRef.current
    if (!track) return
    measureStepWidth()
    const wrapped = (index + CERTIFICATES.length) % CERTIFICATES.length
    track.scrollTo({ left: wrapped * stepWidthRef.current, behavior: 'smooth' })
    activeIndexRef.current = wrapped
    setActiveIndex(wrapped)
  }

  const handleTrackScroll = () => {
    if (scrollRafRef.current) return
    scrollRafRef.current = requestAnimationFrame(() => {
      scrollRafRef.current = 0
      const track = trackRef.current
      if (!track || stepWidthRef.current <= 0) return
      const idx = Math.round(track.scrollLeft / stepWidthRef.current)
      const clamped = Math.max(0, Math.min(CERTIFICATES.length - 1, idx))
      if (clamped !== activeIndexRef.current) {
        activeIndexRef.current = clamped
        setActiveIndex(clamped)
      }
    })
  }

  // Auto-slide sideways smoothly when not hovered/dragging/open in lightbox
  useEffect(() => {
    if (isPaused || lightboxIndex !== null) return
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const timer = setInterval(() => {
      const track = trackRef.current
      if (!track || dragState.current.active) return
      const maxScroll = track.scrollWidth - track.clientWidth
      if (track.scrollLeft >= maxScroll - 12) {
        track.scrollTo({ left: 0, behavior: 'smooth' })
      } else {
        track.scrollBy({ left: stepWidthRef.current, behavior: 'smooth' })
      }
    }, 4500)

    return () => clearInterval(timer)
  }, [isPaused, lightboxIndex])

  // Keyboard controls & scroll lock for lightbox
  useEffect(() => {
    if (lightboxIndex === null) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxIndex(null)
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev + 1) % CERTIFICATES.length)
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) => (prev - 1 + CERTIFICATES.length) % CERTIFICATES.length)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [lightboxIndex])

  // rAF-batched mouse drag-to-scroll on desktop
  const handleMouseDown = (e) => {
    const track = trackRef.current
    if (!track) return
    dragState.current = {
      active: true,
      startX: e.clientX,
      scrollLeft: track.scrollLeft,
      moved: false,
      targetScroll: track.scrollLeft,
    }
    track.classList.add('skills__certs-track--dragging')
  }

  const handleMouseMove = (e) => {
    if (!dragState.current.active) return
    const walk = e.clientX - dragState.current.startX
    if (Math.abs(walk) > 6) {
      dragState.current.moved = true
      e.preventDefault()
      dragState.current.targetScroll = dragState.current.scrollLeft - walk * 1.15
      if (!dragRafRef.current) {
        dragRafRef.current = requestAnimationFrame(() => {
          dragRafRef.current = 0
          if (trackRef.current) {
            trackRef.current.scrollLeft = dragState.current.targetScroll
          }
        })
      }
    }
  }

  const stopDragging = () => {
    if (!dragState.current.active) return
    const track = trackRef.current
    dragState.current.active = false
    if (dragRafRef.current) {
      cancelAnimationFrame(dragRafRef.current)
      dragRafRef.current = 0
    }
    if (track) {
      track.classList.remove('skills__certs-track--dragging')
      if (dragState.current.moved && stepWidthRef.current > 0) {
        const nearest = Math.round(track.scrollLeft / stepWidthRef.current)
        const clamped = Math.max(0, Math.min(CERTIFICATES.length - 1, nearest))
        track.scrollTo({ left: clamped * stepWidthRef.current, behavior: 'smooth' })
      }
    }
  }

  const handleCardClick = (index) => {
    if (dragState.current.moved) {
      dragState.current.moved = false
      return
    }
    setLightboxIndex(index)
  }

  const activeCert = lightboxIndex !== null ? CERTIFICATES[lightboxIndex] : null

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

        {/* 4-Category Bento Logo Showcase */}
        <div className="skills__bento reveal">
          <div className="skills__bento-left">
            {LEFT_SKILL_GROUPS.map((group) => (
              <SkillCard key={group.number} group={group} />
            ))}
          </div>
          <div className="skills__bento-right">
            <SkillCard group={RIGHT_SKILL_GROUP} isWide />
          </div>
        </div>

        {/* Horizontal Sliding Certificates Carousel */}
        <div
          className="skills__certs reveal"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => {
            setIsPaused(false)
            stopDragging()
          }}
        >
          <div className="skills__certs-header">
            <div className="skills__certs-heading">
              <p className="eyebrow" style={{ marginBottom: '4px' }}>
                Certifications &amp; Achievements
              </p>
              <p className="skills__certs-hint">
                Geser ke samping atau klik sertifikat untuk memperbesar
              </p>
            </div>

            <div className="skills__certs-controls">
              <button
                type="button"
                className="skills__certs-nav"
                aria-label="Previous certificate"
                onClick={() => scrollToIndex(activeIndex - 1)}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <button
                type="button"
                className="skills__certs-nav"
                aria-label="Next certificate"
                onClick={() => scrollToIndex(activeIndex + 1)}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
          </div>

          <div
            ref={trackRef}
            className="skills__certs-track"
            onScroll={handleTrackScroll}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={stopDragging}
          >
            {CERTIFICATES.map((cert, i) => (
              <article key={cert.title} className="skills__cert-slide">
                <button
                  type="button"
                  className="skills__cert-frame"
                  onClick={() => handleCardClick(i)}
                  aria-label={`Lihat sertifikat ${cert.title}`}
                >
                  <img
                    src={cert.image}
                    alt={cert.title}
                    className="skills__cert-image"
                    loading="lazy"
                    draggable="false"
                  />
                  <span className="skills__cert-zoom" aria-hidden="true">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                      <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    Lihat Penuh
                  </span>
                </button>
                <div className="skills__cert-meta">
                  <h4 className="skills__cert-name">{cert.title}</h4>
                  <p className="skills__cert-issuer">
                    {cert.issuer} · <span className="tabular-nums">{cert.date}</span>
                  </p>
                </div>
              </article>
            ))}
          </div>

          {/* Pagination Dots */}
          <div className="skills__certs-dots" role="tablist" aria-label="Certificate slides">
            {CERTIFICATES.map((cert, i) => (
              <button
                key={cert.title}
                type="button"
                role="tab"
                aria-selected={activeIndex === i}
                aria-label={`Slide ${i + 1}: ${cert.title}`}
                className={`skills__certs-dot${activeIndex === i ? ' skills__certs-dot--active' : ''}`}
                onClick={() => scrollToIndex(i)}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Fullscreen Certificate Lightbox rendered in document.body above Navbar */}
      {activeCert &&
        createPortal(
          <div
            className="cert-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={activeCert.title}
            onClick={() => setLightboxIndex(null)}
          >
            <button
              type="button"
              className="cert-lightbox__close"
              aria-label="Tutup preview sertifikat"
              onClick={(e) => {
                e.stopPropagation()
                setLightboxIndex(null)
              }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
              </svg>
              <span>Tutup</span>
            </button>

            <button
              type="button"
              className="cert-lightbox__arrow cert-lightbox__arrow--prev"
              aria-label="Sertifikat sebelumnya"
              onClick={(e) => {
                e.stopPropagation()
                setLightboxIndex((lightboxIndex - 1 + CERTIFICATES.length) % CERTIFICATES.length)
              }}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>

            <div className="cert-lightbox__content" onClick={(e) => e.stopPropagation()}>
              <img
                src={activeCert.image}
                alt={activeCert.title}
                className="cert-lightbox__img"
              />
              <div className="cert-lightbox__caption">
                <p className="cert-lightbox__title">{activeCert.title}</p>
                <p className="cert-lightbox__sub">
                  {activeCert.issuer} · {activeCert.date} ({lightboxIndex + 1}/{CERTIFICATES.length})
                </p>
              </div>
            </div>

            <button
              type="button"
              className="cert-lightbox__arrow cert-lightbox__arrow--next"
              aria-label="Sertifikat berikutnya"
              onClick={(e) => {
                e.stopPropagation()
                setLightboxIndex((lightboxIndex + 1) % CERTIFICATES.length)
              }}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>,
          document.body
        )}
    </section>
  )
}
