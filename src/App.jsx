import { useEffect } from 'react'
import Navbar from './components/Navbar'
import SpaceBackground from './components/SpaceBackground'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Education from './components/Education'
import Contact from './components/Contact'
import Footer from './components/Footer'
import './App.css'

function App() {
  // Ensure dark mode attribute is always present
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', 'dark')
  }, [])

  // Scroll reveal: observe all .reveal elements
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    )

    const els = document.querySelectorAll('.reveal')
    els.forEach(el => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  // Card cursor spotlight tracking (skip while dragging carousels to keep 60fps)
  useEffect(() => {
    let rafId = 0
    const handleMouseMove = (e) => {
      if (e.buttons !== 0) return
      const card = e.target.closest('.card')
      if (!card || card.classList.contains('projects__showcase')) return
      if (rafId) return
      const clientX = e.clientX
      const clientY = e.clientY
      rafId = requestAnimationFrame(() => {
        rafId = 0
        const rect = card.getBoundingClientRect()
        card.style.setProperty('--mouse-x', `${clientX - rect.left}px`)
        card.style.setProperty('--mouse-y', `${clientY - rect.top}px`)
      })
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      window.removeEventListener('mousemove', handleMouseMove)
    }
  }, [])

  return (
    <>
      <a href="#hero" className="skip-link">Skip to main content</a>
      {/* Permanent Cosmic Space Starfield & Comets */}
      <SpaceBackground theme="dark" />
      <Navbar />
      <main id="main-content" style={{ position: 'relative', zIndex: 1 }}>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App

