'use client'

import { useEffect, useRef, useState } from 'react'
import { experiences } from '@/data/content'

export default function Experience() {
  const ref = useRef<HTMLElement>(null)
  const [active, setActive] = useState(0)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.1 }
    )
    const els = ref.current?.querySelectorAll('.section-reveal')
    els?.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="experience" ref={ref} className="py-28 max-w-6xl mx-auto px-6">
      <div className="section-reveal flex items-center gap-4 mb-12">
        <span className="text-xs tracking-widest uppercase whitespace-nowrap" style={{ color: 'var(--accent)', fontFamily: 'var(--font-mono)' }}>
          04. Experience
        </span>
        <div className="flex-1 h-px" style={{ background: 'var(--section-line)' }} />
      </div>

      <h2
        className="font-display section-reveal mb-10"
        style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', color: 'var(--text-primary)' }}
      >
        Where I&apos;ve worked
      </h2>

      <div className="section-reveal grid md:grid-cols-[200px_1fr] gap-0" style={{ transitionDelay: '0.1s' }}>
        {/* Tab list */}
        <div
          className="flex md:flex-col overflow-x-auto md:overflow-visible border-b md:border-b-0 md:border-l mb-6 md:mb-0"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          {experiences.map((exp, i) => (
            <button
              key={exp.company}
              onClick={() => setActive(i)}
              className="relative text-left px-4 py-3 text-sm whitespace-nowrap md:whitespace-normal"
              style={{
                color: active === i ? 'var(--accent)' : 'var(--text-secondary)',
                background: active === i ? 'var(--exp-tab-active-bg)' : 'transparent',
                fontFamily: 'var(--font-mono)',
                borderBottom: `2px solid ${active === i ? 'var(--accent)' : 'transparent'}`,
              }}
            >
              <span
                className="hidden md:block absolute left-0 top-0 bottom-0 w-0.5"
                style={{ background: active === i ? 'var(--accent)' : 'transparent' }}
              />
              {exp.company}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="md:pl-10">
          {experiences.map((exp, i) => (
            <div key={exp.company} className={active === i ? 'block' : 'hidden'}>
              <h3 className="font-display text-xl mb-1" style={{ color: 'var(--text-primary)' }}>
                {exp.role}{' '}
                <span style={{ color: 'var(--accent)' }}>@ {exp.company}</span>
              </h3>
              <p className="text-xs mb-5 tracking-widest" style={{ color: 'var(--navy-400)', fontFamily: 'var(--font-mono)' }}>
                {exp.period}
              </p>
              <p className="text-sm leading-relaxed mb-6" style={{ color: 'var(--text-secondary)' }}>
                {exp.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {exp.tags.map((tag) => (
                  <span key={tag} className="tag-chip">{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
