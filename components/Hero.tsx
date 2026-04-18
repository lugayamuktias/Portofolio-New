'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { personal, socials } from '@/data/content'
import { ArrowDown, Download } from 'lucide-react'

function ProfilePhoto({ name, imgError, setImgError, size }: {
  name: string
  imgError: boolean
  setImgError: (v: boolean) => void
  size: string
}) {
  return (
    <div className="relative">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ border: '1px solid var(--hero-photo-border)', transform: 'translate(8px, 8px)', zIndex: 0 }}
      />
      <div className="absolute w-2 h-2 pointer-events-none" style={{ top: -4, left: -4, background: 'var(--accent)', zIndex: 2 }} />
      <div className="absolute w-2 h-2 pointer-events-none" style={{ bottom: -4, right: -4, background: 'var(--accent)', zIndex: 2 }} />
      <div
        className="relative overflow-hidden"
        style={{ width: size, aspectRatio: '3/4', zIndex: 1, border: '1px solid var(--hero-photo-frame)' }}
      >
        {!imgError ? (
          <Image
            src="/assets/profile.webp"
            alt={name}
            fill
            style={{ objectFit: 'cover', objectPosition: 'top center' }}
            priority
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-3" style={{ background: 'var(--placeholder-bg)' }}>
            <div className="w-16 h-16 rounded-full flex items-center justify-center" style={{ border: '1px dashed var(--border-subtle)' }}>
              <span className="text-2xl font-display" style={{ color: 'var(--navy-400)' }}>
                {name.split(' ').map((n) => n[0]).join('').slice(0, 2)}
              </span>
            </div>
            <p className="text-xs text-center px-4" style={{ color: 'var(--placeholder-text)', fontFamily: 'var(--font-mono)' }}>
              Add your photo to<br />
              <span style={{ color: 'var(--accent)' }}>public/assets/profile.webp</span>
            </p>
          </div>
        )}
        <div className="absolute inset-0 pointer-events-none" style={{ background: 'var(--hero-photo-overlay)', mixBlendMode: 'multiply' }} />
      </div>
    </div>
  )
}

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [imgError, setImgError] = useState(false)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animFrame: number
    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const particles: { x: number; y: number; vx: number; vy: number; size: number; alpha: number }[] = []
    for (let i = 0; i < 60; i++) {
      particles.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        size: Math.random() * 1.5 + 0.5,
        alpha: Math.random() * 0.4 + 0.1,
      })
    }

    const getParticleColor = () => {
      const isDark = document.documentElement.getAttribute('data-theme') !== 'light'
      return isDark ? '79, 195, 247' : '2, 119, 189'
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      const rgb = getParticleColor()

      particles.forEach((p) => {
        p.x += p.vx
        p.y += p.vy
        if (p.x < 0) p.x = canvas.width
        if (p.x > canvas.width) p.x = 0
        if (p.y < 0) p.y = canvas.height
        if (p.y > canvas.height) p.y = 0
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${rgb}, ${p.alpha})`
        ctx.fill()
      })

      particles.forEach((a, i) => {
        particles.slice(i + 1).forEach((b) => {
          const dist = Math.hypot(a.x - b.x, a.y - b.y)
          if (dist < 120) {
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.strokeStyle = `rgba(${rgb}, ${0.06 * (1 - dist / 120)})`
            ctx.lineWidth = 0.5
            ctx.stroke()
          }
        })
      })

      animFrame = requestAnimationFrame(draw)
    }
    draw()

    return () => {
      cancelAnimationFrame(animFrame)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden dot-grid"
    >
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" style={{ opacity: 0.6 }} />

      {/* Geometric accent */}
      <div
        className="absolute bottom-0 left-0 w-48 h-48 pointer-events-none"
        style={{ border: '1px solid var(--border-subtle)', transform: 'translate(-30%, 30%) rotate(45deg)' }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-32 w-full">
        <div className="md:grid md:grid-cols-[1fr_auto] gap-12 lg:gap-20 items-center">

          {/* Left — text */}
          <div>
            <p className="mb-4 text-sm tracking-widest uppercase" style={{ color: 'var(--accent)', fontFamily: 'var(--font-mono)' }}>
              Hi, my name is
            </p>

            <h1
              className="font-display mb-3 leading-none"
              style={{ fontSize: 'clamp(2.8rem, 8vw, 6rem)', color: 'var(--text-primary)', letterSpacing: '-0.02em' }}
            >
              {personal.name}
              <span style={{ color: 'var(--accent)' }}>.</span>
            </h1>

            <h2
              className="font-display mb-6 leading-none"
              style={{ fontSize: 'clamp(2rem, 5vw, 4rem)', color: 'var(--navy-400)', letterSpacing: '-0.02em' }}
            >
              {personal.role}
            </h2>

            {/* Profile photo — mobile only, between role and buttons */}
            <div className="md:hidden flex justify-center mb-8">
              <ProfilePhoto name={personal.name} imgError={imgError} setImgError={setImgError} size="clamp(140px, 50vw, 240px)" />
            </div>

            <p className="mb-10 max-w-lg leading-relaxed text-base md:text-lg" style={{ color: 'var(--text-secondary)' }}>
              {personal.tagline}{' '}
              <span style={{ color: 'var(--navy-200)' }}>Based in {personal.location}.</span>
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3 items-center">
              <a
                href="#projects"
                className="px-6 py-3 text-sm font-medium tracking-wide border"
                style={{ color: 'var(--accent)', borderColor: 'var(--accent)', fontFamily: 'var(--font-mono)' }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = 'var(--exp-tab-active-bg)' }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = 'transparent' }}
              >
                See my work
              </a>

              {personal.resumeUrl && (
                <a
                  href={personal.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium tracking-wide border"
                  style={{ color: 'var(--text-secondary)', borderColor: 'var(--border-subtle)', fontFamily: 'var(--font-mono)' }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLElement
                    el.style.color = 'var(--text-primary)'
                    el.style.borderColor = 'var(--navy-400)'
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLElement
                    el.style.color = 'var(--text-secondary)'
                    el.style.borderColor = 'var(--border-subtle)'
                  }}
                >
                  <Download size={13} />
                  Resume
                </a>
              )}

              <a
                href={`mailto:${personal.email}`}
                className="px-6 py-3 text-sm font-medium tracking-wide"
                style={{ color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = 'var(--text-primary)' }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = 'var(--text-secondary)' }}
              >
                Get in touch →
              </a>
            </div>

            {/* Socials */}
            <div className="flex gap-5 mt-10">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs tracking-widest uppercase animated-underline"
                  style={{ color: 'var(--navy-400)', fontFamily: 'var(--font-mono)' }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = 'var(--text-secondary)' }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = 'var(--navy-400)' }}
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          {/* Right — Profile photo desktop only */}
          <div className="hidden md:flex justify-center">
            <ProfilePhoto name={personal.name} imgError={imgError} setImgError={setImgError} size="clamp(220px, 22vw, 320px)" />
          </div>

        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2" style={{ color: 'var(--navy-600)' }}>
        <span className="text-xs tracking-widest" style={{ fontFamily: 'var(--font-mono)' }}>scroll</span>
        <ArrowDown size={14} className="animate-bounce" />
      </div>
    </section>
  )
}