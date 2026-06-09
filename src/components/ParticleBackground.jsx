import React, { useRef, useEffect } from 'react'

const ParticleBackground = () => {
  const canvasRef = useRef(null)
  const animationRef = useRef(null)
  const particlesRef = useRef([])
  const mouseRef = useRef({ x: -1000, y: -1000 })

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let width = window.innerWidth
    let height = window.innerHeight

    const resizeCanvas = () => {
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width
      canvas.height = height
    }

    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)

    const handleMouseMove = (e) => {
      mouseRef.current = { x: e.clientX, y: e.clientY }
    }
    window.addEventListener('mousemove', handleMouseMove)

    const PARTICLE_COUNT = 80
    const CONNECTION_DISTANCE = 150
    const MOUSE_RADIUS = 200

    const colors = [
      { r: 138, g: 43, b: 226 },   // Neon Purple
      { r: 192, g: 132, b: 252 },   // Lavender
      { r: 75, g: 0, b: 130 },      // Dark Purple
      { r: 167, g: 88, b: 239 },    // Mid Purple
    ]

    class Particle {
      constructor() {
        this.x = Math.random() * width
        this.y = Math.random() * height
        this.size = Math.random() * 2 + 1
        this.baseSize = this.size
        this.vx = (Math.random() - 0.5) * 0.6
        this.vy = (Math.random() - 0.5) * 0.6
        this.opacity = Math.random() * 0.5 + 0.2
        this.baseOpacity = this.opacity
        this.color = colors[Math.floor(Math.random() * colors.length)]
        this.pulseSpeed = Math.random() * 0.02 + 0.005
        this.pulseOffset = Math.random() * Math.PI * 2
      }

      update(time) {
        this.x += this.vx
        this.y += this.vy

        // Wrap around edges
        if (this.x < -10) this.x = width + 10
        if (this.x > width + 10) this.x = -10
        if (this.y < -10) this.y = height + 10
        if (this.y > height + 10) this.y = -10

        // Pulse effect
        const pulse = Math.sin(time * this.pulseSpeed + this.pulseOffset)
        this.size = this.baseSize + pulse * 0.5
        this.opacity = this.baseOpacity + pulse * 0.1

        // Mouse interaction - gentle repulsion
        const dx = this.x - mouseRef.current.x
        const dy = this.y - mouseRef.current.y
        const dist = Math.sqrt(dx * dx + dy * dy)
        if (dist < MOUSE_RADIUS) {
          const force = (MOUSE_RADIUS - dist) / MOUSE_RADIUS * 0.5
          this.x += (dx / dist) * force
          this.y += (dy / dist) * force
          this.opacity = Math.min(this.baseOpacity + 0.3, 0.8)
          this.size = this.baseSize + 1
        }
      }

      draw(ctx) {
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${this.color.r}, ${this.color.g}, ${this.color.b}, ${this.opacity})`
        ctx.fill()

        // Subtle glow
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.size * 2, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${this.color.r}, ${this.color.g}, ${this.color.b}, ${this.opacity * 0.15})`
        ctx.fill()
      }
    }

    // Initialize particles
    particlesRef.current = []
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      particlesRef.current.push(new Particle())
    }

    const drawConnections = (particles) => {
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)

          if (dist < CONNECTION_DISTANCE) {
            const opacity = (1 - dist / CONNECTION_DISTANCE) * 0.15
            ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.strokeStyle = `rgba(138, 43, 226, ${opacity})`
            ctx.lineWidth = 0.5
            ctx.stroke()
          }
        }
      }
    }

    let startTime = Date.now()

    const animate = () => {
      const time = (Date.now() - startTime) / 1000

      ctx.clearRect(0, 0, width, height)

      const particles = particlesRef.current
      particles.forEach(p => {
        p.update(time)
        p.draw(ctx)
      })

      drawConnections(particles)

      animationRef.current = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener('resize', resizeCanvas)
      window.removeEventListener('mousemove', handleMouseMove)
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="particle-background"
      aria-hidden="true"
    />
  )
}

export default ParticleBackground
