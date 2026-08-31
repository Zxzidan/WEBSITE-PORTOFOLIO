import { useEffect, useRef } from 'react'
import './SpaceBackground.css'

export default function SpaceBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationFrameId
    let width = (canvas.width = window.innerWidth)
    let height = (canvas.height = window.innerHeight)

    // Handle high DPI
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = width * dpr
    canvas.height = height * dpr
    ctx.scale(dpr, dpr)

    // Mouse tracking for subtle interactive gravitation
    let mouse = { x: -1000, y: -1000, active: false }
    const handleMouseMove = (e) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
      mouse.active = true
    }
    const handleMouseLeave = () => {
      mouse.active = false
      mouse.x = -1000
      mouse.y = -1000
    }
    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseleave', handleMouseLeave)

    // Permanent Deep Space star configuration
    const isDark = true
    const STAR_COUNT = Math.floor((width * height) / 4800)

    class Star {
      constructor() {
        this.reset(true)
      }

      reset(init = false) {
        this.x = Math.random() * width
        this.y = init ? Math.random() * height : -10
        this.baseSize = Math.random() * (isDark ? 1.8 : 1.2) + 0.3
        this.size = this.baseSize
        this.depth = Math.random() * 0.8 + 0.2 // 0.2 to 1.0
        this.speedY = (Math.random() * 0.15 + 0.05) * this.depth
        this.speedX = (Math.random() - 0.5) * 0.05 * this.depth
        this.alpha = Math.random() * 0.6 + 0.2
        this.twinkleSpeed = Math.random() * 0.02 + 0.005
        this.twinkleOffset = Math.random() * Math.PI * 2
        // Star color palette: warm starlight, orange harvest spark, cool cosmic white
        const colors = isDark
          ? ['255, 255, 255', '255, 235, 210', '250, 93, 0', '210, 230, 255', '255, 180, 120']
          : ['250, 93, 0', '230, 160, 100', '210, 190, 170', '180, 170, 160']
        this.color = colors[Math.floor(Math.random() * colors.length)]
      }

      update() {
        this.y += this.speedY
        this.x += this.speedX
        this.twinkleOffset += this.twinkleSpeed

        // Wrap edges
        if (this.y > height + 10) this.reset()
        if (this.x < -10) this.x = width + 10
        if (this.x > width + 10) this.x = -10

        // Gentle interactive mouse deflection
        if (mouse.active) {
          const dx = this.x - mouse.x
          const dy = this.y - mouse.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          const maxDist = 120
          if (dist < maxDist) {
            const force = (1 - dist / maxDist) * 1.5 * this.depth
            this.x += (dx / dist) * force
            this.y += (dy / dist) * force
          }
        }
      }

      draw() {
        const currentAlpha = Math.max(
          0.1,
          this.alpha + Math.sin(this.twinkleOffset) * (isDark ? 0.35 : 0.2)
        )
        ctx.fillStyle = `rgba(${this.color}, ${currentAlpha})`
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
        ctx.fill()

        // Subtle glow for larger stars in dark mode
        if (isDark && this.size > 1.4 && currentAlpha > 0.5) {
          ctx.fillStyle = `rgba(${this.color}, ${currentAlpha * 0.25})`
          ctx.beginPath()
          ctx.arc(this.x, this.y, this.size * 2.8, 0, Math.PI * 2)
          ctx.fill()
        }
      }
    }

    // Shooting Star / Comet implementation
    class ShootingStar {
      constructor() {
        this.active = false
        this.timer = 0
        this.delay = Math.floor(Math.random() * 240) + 180 // Every 3-7 seconds
      }

      spawn() {
        this.active = true
        this.x = Math.random() * (width * 0.8) + width * 0.1
        this.y = Math.random() * (height * 0.4)
        this.length = Math.random() * 100 + 70
        this.speed = Math.random() * 9 + 12
        this.angle = (Math.PI / 4) + (Math.random() - 0.5) * 0.2 // ~45 deg down-right
        this.life = 0
        this.maxLife = Math.floor(this.length / this.speed) + 20
        this.vx = Math.cos(this.angle) * this.speed
        this.vy = Math.sin(this.angle) * this.speed
      }

      update() {
        if (!isDark) return // Only in dark mode for high visual fidelity
        if (!this.active) {
          this.timer++
          if (this.timer >= this.delay) {
            this.timer = 0
            this.delay = Math.floor(Math.random() * 320) + 180
            this.spawn()
          }
          return
        }

        this.x += this.vx
        this.y += this.vy
        this.life++

        if (this.life > this.maxLife || this.x > width || this.y > height) {
          this.active = false
        }
      }

      draw() {
        if (!this.active || !isDark) return

        const tailX = this.x - Math.cos(this.angle) * this.length
        const tailY = this.y - Math.sin(this.angle) * this.length

        const grad = ctx.createLinearGradient(tailX, tailY, this.x, this.y)
        grad.addColorStop(0, 'rgba(255, 255, 255, 0)')
        grad.addColorStop(0.7, 'rgba(250, 93, 0, 0.4)')
        grad.addColorStop(1, 'rgba(255, 255, 255, 0.95)')

        ctx.strokeStyle = grad
        ctx.lineWidth = 1.6
        ctx.lineCap = 'round'
        ctx.beginPath()
        ctx.moveTo(tailX, tailY)
        ctx.lineTo(this.x, this.y)
        ctx.stroke()

        // Comet head flare
        ctx.fillStyle = '#ffffff'
        ctx.beginPath()
        ctx.arc(this.x, this.y, 2, 0, Math.PI * 2)
        ctx.fill()

        ctx.fillStyle = 'rgba(250, 93, 0, 0.5)'
        ctx.beginPath()
        ctx.arc(this.x, this.y, 5, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const stars = Array.from({ length: STAR_COUNT }, () => new Star())
    const shootingStar = new ShootingStar()

    const animate = () => {
      ctx.clearRect(0, 0, width, height)

      // Draw stars
      for (let i = 0; i < stars.length; i++) {
        stars[i].update()
        stars[i].draw()
      }

      // Draw comets/shooting stars
      shootingStar.update()
      shootingStar.draw()

      animationFrameId = requestAnimationFrame(animate)
    }

    animate()

    // Resize listener
    const handleResize = () => {
      width = canvas.width = window.innerWidth
      height = canvas.height = window.innerHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.scale(dpr, dpr)
    }
    window.addEventListener('resize', handleResize)

    return () => {
      cancelAnimationFrame(animationFrameId)
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [])

  return (
    <div className="space-bg space-bg--dark" aria-hidden="true">
      {/* Dynamic Cosmic Nebulae */}
      <div className="space-bg__nebula space-bg__nebula--1" />
      <div className="space-bg__nebula space-bg__nebula--2" />
      <div className="space-bg__nebula space-bg__nebula--3" />
      <canvas ref={canvasRef} className="space-bg__canvas" />
    </div>
  )
}
