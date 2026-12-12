import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import peternakDesktop from '../assets/projects/peternak-milenial-desktop.png'
import peternakMobile from '../assets/projects/peternak-milenial-mobile.png'
import sipemmaDesktop from '../assets/projects/sipemma-desktop.png'
import sipemmaMobile from '../assets/projects/sipemma-mobile.png'
import olaraDesktop from '../assets/projects/olara-desktop.png'
import olaraMobile from '../assets/projects/olara-mobile.png'
import jagainDesktop from '../assets/projects/jagain-desktop.png'
import jagainMobile from '../assets/projects/jagain-mobile.png'
import './Projects.css'

const PROJECTS = [
  {
    id: 'peternak-milenial',
    number: '01',
    title: 'Peternak Milenial',
    subtitle: 'Ekosistem Digital Peternakan Provinsi Jawa Timur',
    category: 'Web & Mobile Platform',
    description:
      'Mengembangkan platform ekosistem digital peternakan yang mengintegrasikan peternak muda dengan Dinas Peternakan Provinsi Jawa Timur, jaringan dokter hewan Puskeswan, serta pasar konsumen dalam satu sistem terpadu. Platform ini dirancang untuk mempermudah akses informasi dan edukasi peternakan, mendukung konsultasi kesehatan ternak, serta memperluas pemasaran dan distribusi produk peternakan melalui layanan digital — mendorong konektivitas pemangku kepentingan, efisiensi layanan, dan transformasi digital sektor peternakan di Jawa Timur.',
    tags: [
      'Dinas Peternakan Jatim',
      'Jaringan Puskeswan',
      'Peta Sentra Ternak',
      'Konsultasi Kesmavet',
      'Marketplace Produk',
    ],
    liveUrl: 'https://peternak-milenial-alpha.vercel.app/',
    liveLabel: 'Kunjungi Website',
    desktopImage: peternakDesktop,
    mobileImage: peternakMobile,
  },
  {
    id: 'sipemma',
    number: '02',
    title: 'SIPEMMA',
    subtitle: 'Sistem POS & Manajemen Restoran Berbasis AI',
    category: 'Web App & AI Analytics',
    description:
      'Mengembangkan website aplikasi manajemen kasir yang dirancang untuk membantu pelaku usaha dalam mengelola transaksi penjualan, pencatatan keuangan, serta pemantauan operasional bisnis secara terintegrasi. Aplikasi ini menyediakan fitur pengelolaan produk, stok barang, transaksi, dan laporan keuangan untuk meningkatkan efisiensi serta akurasi pengelolaan bisnis. Dilengkapi fitur analisis berbasis Artificial Intelligence (AI) yang mengolah data transaksi menjadi insight bisnis, mulai dari identifikasi tren penjualan, analisis performa produk, hingga dukungan pengambilan keputusan berbasis data.',
    tags: [
      'POS & Kasir',
      'AI Business Assistant',
      'Manajemen Stok & Menu',
      'Laporan Keuangan',
      'Insight Penjualan',
    ],
    liveUrl: 'https://sipemma.vercel.app/',
    liveLabel: 'Kunjungi Website',
    desktopImage: sipemmaDesktop,
    mobileImage: sipemmaMobile,
  },
  {
    id: 'olara',
    number: '03',
    title: 'OLARA',
    subtitle: 'Platform AI Pengelolaan & Daur Ulang Sampah Plastik',
    category: 'AI & Circular Economy',
    description:
      'Mengembangkan website berbasis Artificial Intelligence (AI) yang dirancang untuk mendukung pengelolaan dan daur ulang sampah plastik secara digital. Platform ini dilengkapi fitur deteksi jenis sampah plastik melalui teknologi pengenalan gambar agar pengguna dapat mengidentifikasi dan mengelompokkan sampah berdasarkan kategorinya. Tersedia pula fitur marketplace untuk memfasilitasi transaksi jual beli sampah plastik serta sistem reward berupa poin yang diperoleh dari setiap transaksi dan dapat ditukarkan menjadi uang — mendorong kesadaran pengelolaan sampah, praktik daur ulang, dan ekosistem ekonomi sirkular berkelanjutan.',
    tags: [
      'AI Image Recognition',
      'Scan Sampah Plastik',
      'Marketplace B2B',
      'Reward & Tukar Poin',
      'Ekonomi Sirkular',
    ],
    liveUrl: 'https://olara-khaki.vercel.app/',
    liveLabel: 'Kunjungi Website',
    desktopImage: olaraDesktop,
    mobileImage: olaraMobile,
  },
  {
    id: 'jagain',
    number: '04',
    title: 'JAGAIN',
    subtitle: 'Platform Pemantauan & Transparansi Penanganan Karhutla Kalimantan',
    category: 'Geospatial & Civic Tech',
    description:
      'Mengembangkan platform digital pemantauan dan transparansi penanganan kebakaran hutan dan lahan (Karhutla) di Kalimantan berbasis peta geospasial. Platform ini mengintegrasikan data titik panas (hotspot) dengan pelaporan masyarakat yang dilengkapi mekanisme verifikasi untuk memastikan keakuratan informasi. Dilengkapi fitur pemantauan lokasi kejadian, pelacakan status laporan dan tindak lanjut oleh instansi terkait, serta audit trail untuk mencatat setiap aktivitas secara transparan dan akuntabel — meningkatkan koordinasi antarinstansi, mempercepat respons penanganan Karhutla, serta mendorong keterbukaan informasi dan partisipasi masyarakat.',
    tags: [
      'Peta Geospasial',
      'Data Hotspot Karhutla',
      'Pelaporan & Verifikasi',
      'Audit Trail Transparan',
      'Koordinasi OPD',
    ],
    liveUrl: 'https://jagain-dj2i.vercel.app/',
    liveLabel: 'Kunjungi Website',
    desktopImage: jagainDesktop,
    mobileImage: jagainMobile,
  },
]

export default function Projects() {
  const trackRef = useRef(null)
  const stepWidthRef = useRef(1000)
  const activeIndexRef = useRef(0)
  const scrollRafRef = useRef(0)
  const dragRafRef = useRef(0)
  const dragState = useRef({ active: false, startX: 0, scrollLeft: 0, moved: false, targetScroll: 0 })

  const [activeIndex, setActiveIndex] = useState(0)
  const [lightbox, setLightbox] = useState(null) // { project, viewIndex }

  const measureStepWidth = () => {
    const track = trackRef.current
    if (!track) return
    const firstSlide = track.querySelector('.projects__showcase')
    if (!firstSlide) return
    stepWidthRef.current = firstSlide.offsetWidth + 24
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
    const wrapped = (index + PROJECTS.length) % PROJECTS.length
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
      const clamped = Math.max(0, Math.min(PROJECTS.length - 1, idx))
      if (clamped !== activeIndexRef.current) {
        activeIndexRef.current = clamped
        setActiveIndex(clamped)
      }
    })
  }

  const handleMouseDown = (e) => {
    if (e.target.closest('a')) return
    const track = trackRef.current
    if (!track) return
    dragState.current = {
      active: true,
      startX: e.clientX,
      scrollLeft: track.scrollLeft,
      moved: false,
      targetScroll: track.scrollLeft,
    }
    track.classList.add('projects__track--dragging')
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
      track.classList.remove('projects__track--dragging')
      if (dragState.current.moved && stepWidthRef.current > 0) {
        const nearest = Math.round(track.scrollLeft / stepWidthRef.current)
        const clamped = Math.max(0, Math.min(PROJECTS.length - 1, nearest))
        track.scrollTo({ left: clamped * stepWidthRef.current, behavior: 'smooth' })
      }
    }
  }

  const handleOpenLightbox = (project, viewIndex) => {
    if (dragState.current.moved) {
      dragState.current.moved = false
      return
    }
    setLightbox({ project, viewIndex })
  }

  useEffect(() => {
    if (!lightbox) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const views = [
      lightbox.project.desktopImage && {
        src: lightbox.project.desktopImage,
        label: `${lightbox.project.title} — Tampilan Desktop`,
      },
      lightbox.project.mobileImage && {
        src: lightbox.project.mobileImage,
        label: `${lightbox.project.title} — Tampilan Mobile`,
      },
    ].filter(Boolean)

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setLightbox(null)
      if (views.length > 1 && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) {
        setLightbox((prev) =>
          prev ? { ...prev, viewIndex: (prev.viewIndex + 1) % views.length } : null
        )
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [lightbox])

  const lightboxViews = lightbox
    ? [
        lightbox.project.desktopImage && {
          src: lightbox.project.desktopImage,
          label: `${lightbox.project.title} — Tampilan Desktop`,
        },
        lightbox.project.mobileImage && {
          src: lightbox.project.mobileImage,
          label: `${lightbox.project.title} — Tampilan Mobile`,
        },
      ].filter(Boolean)
    : []

  const activeView = lightbox ? lightboxViews[lightbox.viewIndex] : null

  return (
    <section id="projects" className="section projects">
      <div className="container">
        <div className="section-header reveal">
          <p className="eyebrow">Selected Work</p>
          <h2 className="section-title">Projects</h2>
          <p className="section-subtitle">
            Karya dan sistem digital pilihan yang dirancang untuk menjawab permasalahan nyata
            melalui arsitektur web modern dan antarmuka yang intuitif.
          </p>
        </div>

        {/* Horizontal Slider Top Bar */}
        <div className="projects__toolbar reveal">
          <div className="projects__counter">
            <span className="projects__counter-current tabular-nums">
              {String(activeIndex + 1).padStart(2, '0')}
            </span>
            <span className="projects__counter-sep">/</span>
            <span className="projects__counter-total tabular-nums">
              {String(PROJECTS.length).padStart(2, '0')}
            </span>
            <span className="projects__toolbar-hint">
              Geser ke samping untuk melihat proyek lainnya
            </span>
          </div>

          <div className="projects__controls">
            <button
              type="button"
              className="projects__nav-btn"
              aria-label="Proyek sebelumnya"
              onClick={() => scrollToIndex(activeIndex - 1)}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button
              type="button"
              className="projects__nav-btn"
              aria-label="Proyek berikutnya"
              onClick={() => scrollToIndex(activeIndex + 1)}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>

        {/* Horizontal Scrollable Track */}
        <div
          ref={trackRef}
          className="projects__track reveal"
          onScroll={handleTrackScroll}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={stopDragging}
          onMouseLeave={stopDragging}
        >
          {PROJECTS.map((project) => (
            <article key={project.id} className="projects__showcase card">
              {/* Visual: Transparent Desktop + Overlapping Mobile Device Mockups */}
              <div className="projects__stage">
                <div className="projects__devices">
                  {project.desktopImage && (
                    <button
                      type="button"
                      className="projects__device projects__device--desktop"
                      onClick={() => handleOpenLightbox(project, 0)}
                      aria-label={`Perbesar tampilan desktop ${project.title}`}
                    >
                      <img
                        src={project.desktopImage}
                        alt={`${project.title} Desktop Dashboard`}
                        className="projects__device-img"
                        loading="lazy"
                        draggable="false"
                      />
                    </button>
                  )}

                  {project.mobileImage && (
                    <button
                      type="button"
                      className="projects__device projects__device--mobile"
                      onClick={() =>
                        handleOpenLightbox(project, project.desktopImage ? 1 : 0)
                      }
                      aria-label={`Perbesar tampilan mobile ${project.title}`}
                    >
                      <img
                        src={project.mobileImage}
                        alt={`${project.title} Mobile App View`}
                        className="projects__device-img"
                        loading="lazy"
                        draggable="false"
                      />
                    </button>
                  )}
                </div>
                <span className="projects__stage-hint">Klik perangkat untuk melihat ukuran penuh</span>
              </div>

              {/* Project Details */}
              <div className="projects__body">
                <div className="projects__meta">
                  <span className="projects__num tabular-nums">{project.number}</span>
                  <span className="projects__category">{project.category}</span>
                </div>

                <h3 className="projects__title">{project.title}</h3>
                <p className="projects__subtitle">{project.subtitle}</p>
                <p className="projects__desc">{project.description}</p>

                <div className="projects__tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="projects__tag">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="projects__actions">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary projects__cta"
                      id={`project-link-${project.id}`}
                    >
                      <span>{project.liveLabel || 'Kunjungi Website'}</span>
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                        <polyline points="15 3 21 3 21 9" />
                        <line x1="10" y1="14" x2="21" y2="3" />
                      </svg>
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Pagination Dots */}
        <div className="projects__dots reveal" role="tablist" aria-label="Navigasi proyek">
          {PROJECTS.map((project, i) => (
            <button
              key={project.id}
              type="button"
              role="tab"
              aria-selected={activeIndex === i}
              aria-label={`Proyek ${project.number}: ${project.title}`}
              className={`projects__dot${activeIndex === i ? ' projects__dot--active' : ''}`}
              onClick={() => scrollToIndex(i)}
            />
          ))}
        </div>
      </div>

      {/* Fullscreen Device Mockup Lightbox */}
      {activeView &&
        createPortal(
          <div
            className="projects-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={activeView.label}
            onClick={() => setLightbox(null)}
          >
            <button
              type="button"
              className="projects-lightbox__close"
              aria-label="Tutup preview proyek"
              onClick={(e) => {
                e.stopPropagation()
                setLightbox(null)
              }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
              </svg>
              <span>Tutup</span>
            </button>

            {lightboxViews.length > 1 && (
              <button
                type="button"
                className="projects-lightbox__arrow projects-lightbox__arrow--prev"
                aria-label="Tampilan sebelumnya"
                onClick={(e) => {
                  e.stopPropagation()
                  setLightbox((prev) =>
                    prev
                      ? {
                          ...prev,
                          viewIndex:
                            (prev.viewIndex - 1 + lightboxViews.length) % lightboxViews.length,
                        }
                      : null
                  )
                }}
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            )}

            <div className="projects-lightbox__content" onClick={(e) => e.stopPropagation()}>
              <img
                src={activeView.src}
                alt={activeView.label}
                className="projects-lightbox__img"
              />
              <p className="projects-lightbox__caption">{activeView.label}</p>
            </div>

            {lightboxViews.length > 1 && (
              <button
                type="button"
                className="projects-lightbox__arrow projects-lightbox__arrow--next"
                aria-label="Tampilan berikutnya"
                onClick={(e) => {
                  e.stopPropagation()
                  setLightbox((prev) =>
                    prev ? { ...prev, viewIndex: (prev.viewIndex + 1) % lightboxViews.length } : null
                  )
                }}
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            )}
          </div>,
          document.body
        )}
    </section>
  )
}
