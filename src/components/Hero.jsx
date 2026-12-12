import { useEffect, useRef } from 'react'
import profilePhoto from '../assets/FOTO_nobg.png'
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
            
            <div className="hero__stat-divider" />
            <div className="hero__stat">
              <span className="hero__stat-num tabular-nums">16+</span>
              <span className="hero__stat-label">Projects Built</span>
            </div>
            <div className="hero__stat-divider" />
            <div className="hero__stat">
              <span className="hero__stat-num tabular-nums">4+</span>
              <span className="hero__stat-label">Research Papers</span>
            </div>
          </div>
        </div>

        {/* Right: Clean half-body transparent profile photo */}
        <div className="hero__visuals" aria-label="Profile photo">
          <div className="hero__photo-stage">
            <img
              src={profilePhoto}
              alt="Dandi Azaidane · Full-Stack Developer"
              className="hero__photo"
              loading="eager"
            />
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
