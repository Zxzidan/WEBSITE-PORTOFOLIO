import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import activityAward from '../assets/activities/activity-award.jpg'
import activityPitching from '../assets/activities/activity-pitching.jpg'
import activityTeamHackathon from '../assets/activities/activity-team-hackathon.jpg'
import activityUpnTeam from '../assets/activities/activity-upn-team.jpg'
import './About.css'

const ACTIVITIES = [
  {
    id: 'award',
    image: activityAward,
    title: 'Environmental Digital Innovation Award',
    subtitle: 'KOMDIGI × Garuda Spark explorAItion · Joss Green',
    tag: 'Hackathon Award',
    orientation: 'tall',
    column: 'left',
    objectPosition: 'center 22%',
  },
  {
    id: 'team',
    image: activityTeamHackathon,
    title: 'Tim explorAItion Mini Hackathon',
    subtitle: 'Kolaborasi inovasi digital berbasis AI dalam 48 jam',
    tag: 'Teamwork',
    orientation: 'wide',
    column: 'left',
    objectPosition: 'center 25%',
  },
  {
    id: 'pitching',
    image: activityPitching,
    title: 'Pitching & Demo Produk',
    subtitle: 'Garuda Spark × UK Indonesia Tech Hub',
    tag: 'Presentation',
    orientation: 'wide',
    column: 'right',
    objectPosition: '64% 24%',
  },
  {
    id: 'organization',
    image: activityUpnTeam,
    title: 'Kegiatan Organisasi & Kepanitiaan',
    subtitle: 'UPN "Veteran" Jawa Timur',
    tag: 'Campus Activity',
    orientation: 'tall',
    column: 'right',
    objectPosition: 'center 46%',
  },
]

export default function About() {
  const [lightboxIndex, setLightboxIndex] = useState(null)

  useEffect(() => {
    if (lightboxIndex === null) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxIndex(null)
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev + 1) % ACTIVITIES.length)
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) => (prev - 1 + ACTIVITIES.length) % ACTIVITIES.length)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [lightboxIndex])

  const leftPhotos = ACTIVITIES.map((item, idx) => ({ ...item, idx })).filter((item) => item.column === 'left')
  const rightPhotos = ACTIVITIES.map((item, idx) => ({ ...item, idx })).filter((item) => item.column === 'right')
  const activePhoto = lightboxIndex !== null ? ACTIVITIES[lightboxIndex] : null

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
              Saya adalah mahasiswa Informatika di UPN "Veteran" Jawa Timur, Surabaya, dengan
              semangat besar dalam pengembangan perangkat lunak, aplikasi mobile, kecerdasan buatan,
              dan keamanan siber.
            </p>
            <p className="about__bio">
              Pengalaman saya mencakup pengembangan web full-stack bersama tim di DBS Foundation
              Coding Camp, bekerja di Diskominfo Jawa Timur divisi E-Government, hingga menulis buku
              akademik dan mempublikasikan penelitian ilmiah. Saya percaya bahwa teknologi terbaik
              adalah yang memecahkan masalah nyata dengan elegan.
            </p>

            <div className="about__actions">
              <a href="#contact" className="btn-primary">
                Let's Connect
              </a>
              <a
                href="https://github.com/Zxzidan"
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

          {/* Right: Interlocking Activity Photo Gallery */}
          <div className="about__gallery reveal" aria-label="Dokumentasi kegiatan">
            <div className="about__gallery-col">
              {leftPhotos.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`about__photo-card about__photo-card--${item.orientation}`}
                  onClick={() => setLightboxIndex(item.idx)}
                  aria-label={`Lihat foto ${item.title}`}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="about__photo-img"
                    style={{ objectPosition: item.objectPosition }}
                    loading="lazy"
                  />
                  <div className="about__photo-shade" aria-hidden="true" />
                  <span className="about__photo-tag">{item.tag}</span>
                  <div className="about__photo-caption">
                    <span className="about__photo-title">{item.title}</span>
                    <span className="about__photo-sub">{item.subtitle}</span>
                  </div>
                </button>
              ))}
            </div>

            <div className="about__gallery-col">
              {rightPhotos.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`about__photo-card about__photo-card--${item.orientation}`}
                  onClick={() => setLightboxIndex(item.idx)}
                  aria-label={`Lihat foto ${item.title}`}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="about__photo-img"
                    style={{ objectPosition: item.objectPosition }}
                    loading="lazy"
                  />
                  <div className="about__photo-shade" aria-hidden="true" />
                  <span className="about__photo-tag">{item.tag}</span>
                  <div className="about__photo-caption">
                    <span className="about__photo-title">{item.title}</span>
                    <span className="about__photo-sub">{item.subtitle}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Photo Lightbox */}
      {activePhoto &&
        createPortal(
          <div
            className="about-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.title}
            onClick={() => setLightboxIndex(null)}
          >
            <button
              type="button"
              className="about-lightbox__close"
              aria-label="Tutup preview foto"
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
              className="about-lightbox__arrow about-lightbox__arrow--prev"
              aria-label="Foto sebelumnya"
              onClick={(e) => {
                e.stopPropagation()
                setLightboxIndex((lightboxIndex - 1 + ACTIVITIES.length) % ACTIVITIES.length)
              }}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>

            <div className="about-lightbox__content" onClick={(e) => e.stopPropagation()}>
              <img
                src={activePhoto.image}
                alt={activePhoto.title}
                className="about-lightbox__img"
              />
              <div className="about-lightbox__caption">
                <p className="about-lightbox__title">{activePhoto.title}</p>
                <p className="about-lightbox__sub">
                  {activePhoto.subtitle} ({lightboxIndex + 1}/{ACTIVITIES.length})
                </p>
              </div>
            </div>

            <button
              type="button"
              className="about-lightbox__arrow about-lightbox__arrow--next"
              aria-label="Foto berikutnya"
              onClick={(e) => {
                e.stopPropagation()
                setLightboxIndex((lightboxIndex + 1) % ACTIVITIES.length)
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
