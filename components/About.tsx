'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { personal, skills } from '@/data/content'

export default function About() {
  const ref = useRef<HTMLElement>(null)
  const [imgError, setImgError] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.1 }
    )
    const els = ref.current?.querySelectorAll('.section-reveal')
    els?.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const initials = personal.name.split(' ').map((n) => n[0]).join('').slice(0, 2)

  return (
    <section id="about" ref={ref} className="py-28 max-w-6xl mx-auto px-6">
      <div className="section-reveal flex items-center gap-4 mb-12">
        <span className="text-xs tracking-widest uppercase" style={{ color: 'var(--accent)', fontFamily: 'var(--font-mono)' }}>
          01. About
        </span>
        <div className="flex-1 h-px" style={{ background: 'var(--section-line)' }} />
      </div>
          <h2
            className="font-display section-reveal mb-5"
            style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', color: 'var(--text-primary)' }}
          >
            Hello There!
          </h2>
      {/* Top block: photo + bio side by side on md+, stacked on mobile */}
      <div className="grid md:grid-cols-[auto_1fr] gap-10 md:gap-14 items-start mb-14">

        {/* Profile photo — shows on all screen sizes */}
        <div className="section-reveal flex justify-center md:justify-start" style={{ transitionDelay: '0.05s' }}>
          <div className="relative flex-shrink-0">
            
            {/* Offset frame */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                border: '1px solid var(--hero-photo-border)',
                transform: 'translate(8px, 8px)',
                zIndex: 0,
              }}
            />
            {/* Corner dots */}
            <div className="absolute w-1.5 h-1.5 pointer-events-none" style={{ top: -3, left: -3, background: 'var(--accent)', zIndex: 2 }} />
            <div className="absolute w-1.5 h-1.5 pointer-events-none" style={{ bottom: -3, right: -3, background: 'var(--accent)', zIndex: 2 }} />

            {/* Photo frame */}
            <div
              className="relative overflow-hidden"
              style={{
                width: 'clamp(140px, 25vw, 200px)',
                aspectRatio: '3/4',
                border: '1px solid var(--hero-photo-frame)',
                zIndex: 1,
              }}
            >
              {!imgError ? (
                <Image
                  src="/assets/profile2.webp"
                  alt={personal.name}
                  fill
                  style={{ objectFit: 'cover', objectPosition: 'top center' }}
                  onError={() => setImgError(true)}
                />
              ) : (
                <div
                  className="w-full h-full flex flex-col items-center justify-center gap-2"
                  style={{ background: 'var(--placeholder-bg)' }}
                >
                  <span className="font-display text-3xl" style={{ color: 'var(--navy-400)' }}>
                    {initials}
                  </span>
                  <p
                    className="text-xs text-center px-3 leading-relaxed"
                    style={{ color: 'var(--placeholder-text)', fontFamily: 'var(--font-mono)' }}
                  >
                    public/assets/<br />profile.webp
                  </p>
                </div>
              )}
              <div className="absolute inset-0 pointer-events-none" style={{ background: 'var(--hero-photo-overlay)' }} />
            </div>
          </div>
        </div>

        {/* Bio text */}
        <div>


          <div
            className="section-reveal space-y-4 text-base leading-relaxed"
            style={{ color: 'var(--text-secondary)', transitionDelay: '0.1s' }}
          >
            <p>{personal.bio}</p>
            <p>
              When I&apos;m not coding, you can find me exploring{' '}
              <span style={{ color: 'var(--navy-200)' }}>open source projects</span>,
              writing about development, or enjoying Bandung&apos;s coffee scene.
            </p>
          </div>

          <div className="section-reveal mt-6 flex flex-col gap-2" style={{ transitionDelay: '0.2s' }}>
            {[
              { label: 'Location', value: personal.location },
              { label: 'Email', value: personal.email },
            ].map(({ label, value }) => (
              <div key={label} className="flex items-center gap-3 text-sm">
                <span
                  className="w-20 text-xs tracking-widest uppercase"
                  style={{ color: 'var(--navy-400)', fontFamily: 'var(--font-mono)' }}
                >
                  {label}
                </span>
                <span style={{ color: 'var(--navy-100)' }}>{value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Skills block — full width below */}
      <div className="section-reveal" style={{ transitionDelay: '0.25s' }}>
        <div
          className="p-8 border"
          style={{ borderColor: 'var(--border-subtle)', background: 'var(--bg-card)' }}
        >
          <p className="text-xs tracking-widest uppercase mb-6" style={{ color: 'var(--navy-400)', fontFamily: 'var(--font-mono)' }}>
            Skills & Tools
          </p>
          <div className="grid sm:grid-cols-3 gap-8">
            {skills.map((group) => (
              <div key={group.category}>
                <p className="text-xs mb-3 tracking-wider" style={{ color: 'var(--accent)', fontFamily: 'var(--font-mono)' }}>
                  {group.category}
                </p>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span key={item} className="tag-chip">{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div
          className="mt-4 p-4 border-l-2 text-sm"
          style={{ borderColor: 'var(--accent)', color: 'var(--text-secondary)', background: 'var(--bg-card)' }}
        >
          <span className="block text-xs tracking-widest uppercase mb-1" style={{ color: 'var(--accent)', fontFamily: 'var(--font-mono)' }}>
            Currently Learning
          </span>
          {personal.currentlyLearning}
        </div>
      </div>
    </section>
  )
}