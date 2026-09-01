import { useEffect, useRef } from 'react'
import profilePhoto from '../assets/FOTO.jpeg'
import './Hero.css'

export default function Hero() {
  const heroRef = useRef(null)

  useEffect(() => {
    const el = heroRef.current
    if (!el) return
    const timer = setTimeout(() => el.classList.add('hero--visible'), 100)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section id="hero" className="hero" ref={heroRef} aria-label="Introduction">
      {/* Gradient wash background */}
      <div className="hero__gradient" aria-hidden="true">
        <div className="hero__gradient-orb hero__gradient-orb--1" />
        <div className="hero__gradient-orb hero__gradient-orb--2" />
        <div className="hero__gradient-orb hero__gradient-orb--3" />
      </div>

      <div className="container hero__inner">
        {/* Left: Text content */}
        <div className="hero__content">
          <div className="hero__eyebrow">
            <span className="tag tag--flame">
              <span className="pulse-dot" style={{ width: '6px', height: '6px', marginRight: '6px' }} />
              Available for Work
            </span>
          </div>

          <h1 className="hero__headline">
            <span className="hero__headline-name">
              Dandi <em className="hero__headline-serif">Azaidane</em>
            </span>
            <span className="hero__headline-role">
              Full-Stack Developer &amp; Informatics Student
            </span>
          </h1>

          <p className="hero__subtitle">
            Mahasiswa Informatika di UPN "Veteran" Jawa Timur dan Full-Stack Developer yang berfokus pada pengembangan aplikasi web modern, kecerdasan buatan (AI), serta solusi digital yang aman dan intuitif.
          </p>

          <div className="hero__actions">
            <a href="#projects" className="btn-primary" id="hero-cta-primary">
              View My Work
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
            <a href="#contact" className="btn-ghost" id="hero-cta-secondary">
              Get in Touch
            </a>
          </div>

          {/* Stats row */}
          <div className="hero__stats">
            <div className="hero__stat">
              <span className="hero__stat-num tabular-nums">2+</span>
              <span className="hero__stat-label">Years Learning</span>
            </div>
            <div className="hero__stat-divider" />
            <div className="hero__stat">
              <span className="hero__stat-num tabular-nums">5+</span>
              <span className="hero__stat-label">Projects Built</span>
            </div>
            <div className="hero__stat-divider" />
            <div className="hero__stat">
              <span className="hero__stat-num tabular-nums">4+</span>
              <span className="hero__stat-label">Research Papers</span>
            </div>
          </div>
        </div>

        {/* Right: Profile photo + floating info cards */}
        <div className="hero__visuals" aria-label="Profile photo and info">
          {/* Decorative ring */}
          <div className="hero__photo-ring" aria-hidden="true" />

          {/* Profile photo card */}
          <div className="hero__photo-card">
            <img
              src={profilePhoto}
              alt="Dandi Azaidane · Full-Stack Developer"
              className="hero__photo"
              loading="eager"
            />
            {/* Gradient overlay at bottom */}
            <div className="hero__photo-overlay" aria-hidden="true" />
            {/* Name card inside photo */}
            <div className="hero__photo-namecard">
              <span className="hero__photo-name">Dandi Azaidane</span>
              <span className="hero__photo-role">Full-Stack Developer</span>
            </div>
          </div>

          {/* Floating badge: Location */}
          <div className="hero__badge hero__badge--1">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" fill="#fa5d00"/>
            </svg>
            <span>Surabaya, Indonesia</span>
          </div>

          {/* Floating badge: University */}
          <div className="hero__badge hero__badge--2">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82zM12 3L1 9l11 6 9-4.91V17h2V9L12 3z" fill="#fa5d00"/>
            </svg>
            <span>UPN Veteran Jatim</span>
          </div>

          {/* Floating badge: AWS Certified */}
          <div className="hero__badge hero__badge--3">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" fill="#fa5d00"/>
            </svg>
            <span>AWS Certified</span>
          </div>

          {/* Floating badge: Open to Work */}
          <div className="hero__badge hero__badge--4">
            <span className="pulse-dot" aria-hidden="true" style={{ width: '8px', height: '8px' }} />
            <span>Open to Work</span>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="hero__scroll" aria-hidden="true">
        <span className="hero__scroll-line" />
        <span className="hero__scroll-text">scroll</span>
      </div>
    </section>
  )
}
