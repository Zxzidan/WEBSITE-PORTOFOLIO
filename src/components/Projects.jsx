import { useState } from 'react'
import './Projects.css'

const PROJECTS = [
  {
    id: 'resik',
    title: 'RESIK',
    subtitle: 'AI-Powered Plastic Waste Management App',
    period: 'Juli – Agustus 2026',
    category: 'mobile-ai',
    description:
      'An AI-powered mobile application that bridges household waste sorting with the circular economy. Features an integrated Computer Vision model that detects and classifies plastic types in real time, transforming waste disposal into a rewarding process where users can monetize sorted plastic waste directly from their smartphones.',
    tags: ['Mobile App', 'Computer Vision', 'AI/ML', 'UI/UX Design', 'Circular Economy'],
    type: 'Mobile Application',
    linkLabel: 'View Figma Design',
    linkHref: 'https://www.figma.com/design/E8l86pgKkoo42CDM8z9S6S/RESIK?node-id=0-1&p=f&t=gIaRy0LphJyt7l3J-0',
    linkType: 'figma',
    featured: true,
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" fill="#fa5d00"/>
      </svg>
    )
  },
  {
    id: 'cafepos',
    title: 'CafePOS',
    subtitle: 'Point of Sale Application',
    period: 'Mei – Juni 2026',
    category: 'desktop',
    description:
      'A full-featured POS application built with C++, Qt Framework, and MySQL for café daily operations. Includes user authentication, menu management, order processing, payment transactions, receipt generation, sales reporting, and real-time data visualization through interactive charts.',
    tags: ['C++', 'Qt Framework', 'MySQL', 'Desktop App', 'Data Visualization'],
    type: 'Desktop Application',
    linkLabel: 'View on GitHub',
    linkHref: 'https://github.com/Zxzidan/CAFE-POS',
    linkType: 'github',
    featured: false,
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M20 4H4c-1.11 0-2 .89-2 2v12c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V6c0-1.11-.89-2-2-2zm0 14H4v-6h16v6zm0-10H4V6h16v2z" fill="#fa5d00"/>
      </svg>
    )
  },
  {
    id: 'finova-ai',
    title: 'Finova AI',
    subtitle: 'Personal Finance Management Platform',
    period: 'April – Juni 2026',
    category: 'web',
    description:
      'A personal finance management web platform that helps users track income and expenses efficiently. Features a Saving Goals module for financial target setting with progress monitoring, user-centered design, and real-time data management. Built as the capstone project during the DBS Foundation Coding Camp.',
    tags: ['React', 'Node.js', 'Full-Stack', 'Fintech', 'REST API'],
    type: 'Web Application',
    linkLabel: 'Live Demo',
    linkHref: 'https://project-capstone-d2oy.vercel.app/',
    linkType: 'live',
    featured: false,
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M11.8 10.9c-2.27-.59-3-1.2-3-2.15 0-1.09 1.01-1.85 2.7-1.85 1.78 0 2.44.85 2.5 2.1h2.21c-.07-1.72-1.12-3.3-3.21-3.81V3h-3v2.16c-1.94.42-3.5 1.68-3.5 3.61 0 2.31 1.91 3.46 4.7 4.13 2.5.6 3 1.48 3 2.41 0 .69-.49 1.79-2.7 1.79-2.06 0-2.87-.92-2.98-2.1h-2.2c.12 2.19 1.76 3.42 3.68 3.83V21h3v-2.15c1.95-.37 3.5-1.5 3.5-3.55 0-2.84-2.43-3.81-4.7-4.4z" fill="#fa5d00"/>
      </svg>
    )
  },
  {
    id: 'lika',
    title: 'LIKA · Agro Wisata Marketplace',
    subtitle: 'MSME Digital Marketplace App',
    period: 'Februari – Juni 2026',
    category: 'mobile-ai',
    description:
      'A digital marketplace designed for Kusuma Agro Wisata MSMEs in Bumiaji Village, Batu City. Integrates a complete e-commerce ecosystem (digital product catalogs, online payments, inventory management, and reporting) to expand market reach nationwide. Enhanced with nutritional insights and gamification to support smart agritourism.',
    tags: ['UI/UX Design', 'E-Commerce', 'Figma', 'Mobile Design', 'Smart Tourism'],
    type: 'UI/UX Design',
    linkLabel: 'View Figma Design',
    linkHref: 'https://www.figma.com/design/JORSAqCUH1gvt9oE7vpZS0/Untitled?node-id=0-1&p=f&t=pTXDSYLJDOEIFWw6-0',
    linkType: 'figma',
    featured: false,
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96C5 16.1 6.1 17 7 17h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63H19c.75 0 1.41-.41 1.75-1.03l3.58-6.49A1 1 0 0023.45 4H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z" fill="#fa5d00"/>
      </svg>
    )
  },
  {
    id: 'kopi-kalcer',
    title: 'Kopi Kalcer Website',
    subtitle: 'Café Company Profile & Online Ordering',
    period: 'Maret – April 2026',
    category: 'web',
    description:
      'A digital platform for a café offering Indonesian coffee and food products. Showcases menu information, café profile, and an integrated online ordering feature for customers. Built to improve customer experience through a clean user interface and user-focused web design.',
    tags: ['Web Development', 'UI Design', 'Online Ordering', 'Company Profile'],
    type: 'Web Application',
    linkLabel: 'Live Demo',
    linkHref: 'https://kopi-kalcer.vercel.app/',
    linkType: 'live',
    featured: false,
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M20 3H4v10c0 2.21 1.79 4 4 4h6c2.21 0 4-1.79 4-4v-3h2c1.11 0 2-.89 2-2V5c0-1.11-.89-2-2-2zm0 5h-2V5h2v3zM4 19h16v2H4z" fill="#fa5d00"/>
      </svg>
    )
  }
]

const FILTER_CATEGORIES = [
  { id: 'all', label: 'All Projects' },
  { id: 'web', label: 'Web Applications' },
  { id: 'mobile-ai', label: 'Mobile & AI' },
  { id: 'desktop', label: 'Desktop & Systems' },
]

const LINK_ICONS = {
  github: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
    </svg>
  ),
  figma: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M5 5.5A3.5 3.5 0 018.5 2H12v7H8.5A3.5 3.5 0 015 5.5zM12 2h3.5a3.5 3.5 0 110 7H12V2zm0 8.5h3.5a3.5 3.5 0 110 7H12v-7zm-7 3.5A3.5 3.5 0 018.5 10.5H12v7H8.5A3.5 3.5 0 015 14zm3.5 5.5a3.5 3.5 0 100 7 3.5 3.5 0 000-7z"/>
    </svg>
  ),
  live: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3"/>
    </svg>
  )
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('all')

  const filteredProjects = activeFilter === 'all'
    ? PROJECTS
    : PROJECTS.filter(p => p.category === activeFilter)

  const featured = filteredProjects.find(p => p.featured)
  const rest = filteredProjects.filter(p => !p.featured)

  return (
    <section id="projects" className="section projects">
      <div className="container">
        <div className="section-header reveal">
          <p className="eyebrow">My Work</p>
          <h2 className="section-title">Projects</h2>
          <p className="section-subtitle">
            5 proyek nyata: dari aplikasi mobile bertenaga AI hingga sistem POS desktop 
            dan web platform keuangan. Setiap proyek merepresentasikan tantangan dan pertumbuhan.
          </p>
        </div>

        {/* ── Category Filter Tabs ─────────────────────────── */}
        <div className="projects__filter reveal" role="tablist" aria-label="Filter projects by category">
          {FILTER_CATEGORIES.map(cat => (
            <button
              key={cat.id}
              role="tab"
              aria-selected={activeFilter === cat.id}
              className={`projects__filter-btn${activeFilter === cat.id ? ' projects__filter-btn--active' : ''}`}
              onClick={() => setActiveFilter(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* ── Featured Project (RESIK) ──────────────────────── */}
        {featured && (
          <div className="projects__featured card reveal">
            <div className="projects__featured-content">
              <div className="projects__featured-meta">
                <span className="tag tag--flame">⭐ Featured Project</span>
                <span className="projects__year tabular-nums">{featured.period}</span>
              </div>
              <div className="projects__featured-icon">{featured.icon}</div>
              <h3 className="projects__featured-title">{featured.title}</h3>
              <p className="projects__type">{featured.subtitle}</p>
              <p className="projects__featured-desc">{featured.description}</p>
              <div className="projects__tags">
                {featured.tags.map(tag => (
                  <span key={tag} className="tag tag--neutral">{tag}</span>
                ))}
              </div>
              <a
                href={featured.linkHref}
                target="_blank"
                rel="noopener noreferrer"
                className="projects__link"
                id={`project-link-${featured.id}`}
              >
                {LINK_ICONS[featured.linkType]}
                {featured.linkLabel}
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
            </div>

            {/* Featured visual: decorative mockup */}
            <div className="projects__featured-visual" aria-hidden="true">
              <div className="projects__resik-mockup">
                <div className="projects__resik-phone">
                  <div className="projects__resik-notch" />
                  <div className="projects__resik-screen">
                    {/* Simulated app UI */}
                    <div className="projects__resik-header">
                      <div className="projects__resik-logo">♻️ RESIK</div>
                    </div>
                    <div className="projects__resik-camera">
                      <div className="projects__resik-scan-ring" />
                      <div className="projects__resik-scan-corners">
                        <span /><span /><span /><span />
                      </div>
                      <div className="projects__resik-label">
                        <span className="projects__resik-tag">PET Plastic</span>
                        <span className="projects__resik-conf tabular-nums">97.3% confidence</span>
                      </div>
                    </div>
                    <div className="projects__resik-stats">
                      <div className="projects__resik-stat">
                        <span>🥤</span>
                        <span className="tabular-nums">12 items</span>
                      </div>
                      <div className="projects__resik-stat">
                        <span>💰</span>
                        <span className="tabular-nums">Rp 24.500</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── Project Cards Grid ────────────────────────────── */}
        <div className="projects__grid-4 reveal">
          {rest.map((project) => (
            <article key={project.id} className="projects__card card">
              <div className="projects__card-header">
                <div className="projects__card-icon">{project.icon}</div>
                <div className="projects__card-meta">
                  <span className="tag tag--neutral">{project.type}</span>
                  <span className="projects__year tabular-nums">{project.period}</span>
                </div>
              </div>
              <h3 className="projects__card-title">{project.title}</h3>
              <p className="projects__card-subtitle">{project.subtitle}</p>
              <p className="projects__card-desc">{project.description}</p>
              <div className="projects__tags" style={{ marginBottom: '16px' }}>
                {project.tags.slice(0, 3).map(tag => (
                  <span key={tag} className="tag tag--neutral">{tag}</span>
                ))}
                {project.tags.length > 3 && (
                  <span className="tag tag--neutral">+{project.tags.length - 3}</span>
                )}
              </div>
              <a
                href={project.linkHref}
                target="_blank"
                rel="noopener noreferrer"
                className="projects__link"
                id={`project-link-${project.id}`}
              >
                {LINK_ICONS[project.linkType]}
                {project.linkLabel}
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
