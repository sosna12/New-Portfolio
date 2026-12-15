import { useEffect, useRef, useState } from 'react'

export default function InteractiveBackground() {
  const canvasRef = useRef(null)
  const mouseRef = useRef({ x: 0, y: 0 })
  const [dimensions, setDimensions] = useState({ w: 0, h: 0 })
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReducedMotion(media.matches)
    const handler = () => setReducedMotion(media.matches)
    media.addEventListener('change', handler)
    return () => media.removeEventListener('change', handler)
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let particles = []
    let animationId
    let mouseX = 0
    let mouseY = 0

    const resize = () => {
      const { innerWidth: w, innerHeight: h } = window
      setDimensions({ w, h })
      canvas.width = w
      canvas.height = h
    }

    const onMouseMove = (e) => {
      mouseRef.current.x = e.clientX
      mouseRef.current.y = e.clientY
    }

    window.addEventListener('resize', resize)
    window.addEventListener('mousemove', onMouseMove)
    resize()

    class Particle {
      constructor() {
        this.reset()
      }

      reset() {
        this.x = Math.random() * canvas.width
        this.y = Math.random() * canvas.height
        this.vx = (Math.random() - 0.5) * 0.3
        this.vy = (Math.random() - 0.5) * 0.3
        this.size = Math.random() * 3 + 2
        this.baseSize = this.size
        this.alpha = Math.random() * 0.5 + 0.4
        this.baseAlpha = this.alpha
        this.baseX = this.x
        this.baseY = this.y
      }

      update() {
        if (!reducedMotion) {
          const dx = mouseX - this.x
          const dy = mouseY - this.y
          const dist = Math.sqrt(dx * dx + dy * dy)

          if (dist < 150) {
            const forceDirectionX = dx / dist
            const forceDirectionY = dy / dist
            const force = (150 - dist) / 150
            this.vx -= forceDirectionX * force * 0.05
            this.vy -= forceDirectionY * force * 0.05
          }

          this.x += this.vx
          this.y += this.vy
          this.vx *= 0.96
          this.vy *= 0.96

          if (this.x < 0 || this.x > canvas.width) this.vx *= -1
          if (this.y < 0 || this.y > canvas.height) this.vy *= -1

          const dxBase = this.baseX - this.x
          const dyBase = this.baseY - this.y
          const distBase = Math.sqrt(dxBase * dxBase + dyBase * dyBase)
          if (distBase > 300) {
            this.x += dxBase * 0.003
            this.y += dyBase * 0.003
          }

          const pulse = Math.sin(Date.now() * 0.002 + this.x) * 0.3 + 0.7
          this.size = this.baseSize * pulse
          this.alpha = this.baseAlpha * pulse
        } else {
          this.size = this.baseSize
          this.alpha = this.baseAlpha
        }
      }

      draw() {
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(64, 224, 208, ${this.alpha})`
        ctx.fill()

        if (this.size > this.baseSize * 1.1) {
          ctx.beginPath()
          ctx.arc(this.x, this.y, this.size * 2.5, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(64, 224, 208, ${this.alpha * 0.15})`
          ctx.fill()
        }
      }
    }

    const initParticles = () => {
      particles = []
      const count = canvas.width < 768 ? 80 : 200
      for (let i = 0; i < count; i++) particles.push(new Particle())
    }

    initParticles()

    const drawLines = () => {
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 130) {
            ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.strokeStyle = `rgba(64, 224, 208, ${0.15 - dist / 900})`
            ctx.lineWidth = 0.6
            ctx.stroke()
          }
        }
      }
    }

    const animate = () => {
      if (!reducedMotion) {
        mouseX += (mouseRef.current.x - mouseX) * 0.1
        mouseY += (mouseRef.current.y - mouseY) * 0.1
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height)

      particles.forEach((p) => {
        p.update()
        p.draw()
      })
      drawLines()

      animationId = requestAnimationFrame(animate)
    }
    animate()

    return () => {
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMouseMove)
      cancelAnimationFrame(animationId)
    }
  }, [reducedMotion])

  if (dimensions.w === 0) return null
  return (
    <canvas
      ref={canvasRef}
      className="interactive-bg"
      aria-hidden="true"
      style={{ pointerEvents: 'none' }}
    />
  )
}
