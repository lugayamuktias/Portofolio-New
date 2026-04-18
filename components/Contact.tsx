'use client'

import { useEffect, useRef } from 'react'
import { personal, socials } from '@/data/content'
import { Mail, MapPin } from 'lucide-react'

export default function Contact() {
  const ref = useRef<HTMLElement>(null)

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
    <section id="contact" ref={ref} className="py-28 max-w-6xl mx-auto px-6">
      <div className="section-reveal flex items-center gap-4 mb-12">
        <span className="text-xs tracking-widest uppercase whitespace-nowrap" style={{ color: 'var(--accent)', fontFamily: 'var(--font-mono)' }}>
          05. Contact
        </span>
        <div className="flex-1 h-px" style={{ background: 'var(--section-line)' }} />
      </div>

      <div className="max-w-xl">
        <h2 className="font-display section-reveal mb-4" style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', color: 'var(--text-primary)' }}>
          Let&apos;s work together
        </h2>

        <p className="section-reveal text-base leading-relaxed mb-10" style={{ color: 'var(--text-secondary)', transitionDelay: '0.1s' }}>
          I&apos;m currently open to new side project opportunities. Whether you have a project in mind,
          a question, or just want to say hello. My inbox is always open.
        </p>

        <div className="section-reveal space-y-4 mb-10" style={{ transitionDelay: '0.15s' }}>
          {[
            { href: `mailto:${personal.email}`, icon: <Mail size={16} />, label: 'Email', value: personal.email },
            { href: undefined, icon: <MapPin size={16} />, label: 'Location', value: personal.location },
          ].map(({ href, icon, label, value }) => {
            const inner = (
              <>
                <div className="w-10 h-10 flex items-center justify-center border" style={{ borderColor: 'var(--border-subtle)', color: 'var(--navy-400)' }}>
                  {icon}
                </div>
                <div>
                  <p className="text-xs tracking-widest uppercase mb-0.5" style={{ color: 'var(--navy-400)', fontFamily: 'var(--font-mono)' }}>
                    {label}
                  </p>
                  <p className="text-sm animated-underline" style={{ color: 'var(--navy-200)' }}>{value}</p>
                </div>
              </>
            )
            return href ? (
              <a key={label} href={href} className="flex items-center gap-4 group">{inner}</a>
            ) : (
              <div key={label} className="flex items-center gap-4">{inner}</div>
            )
          })}
        </div>

        <div className="section-reveal" style={{ transitionDelay: '0.2s' }}>
          <a
            href={`mailto:${personal.email}`}
            className="inline-flex items-center gap-2 px-8 py-4 text-sm font-medium tracking-wider border"
            style={{ color: 'var(--accent)', borderColor: 'var(--accent)', fontFamily: 'var(--font-mono)' }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLElement
              el.style.background = 'var(--exp-tab-active-bg)'
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLElement
              el.style.background = 'transparent'
            }}
          >
            <Mail size={14} />
            Say Hello
          </a>
        </div>
      </div>

      <div
        className="section-reveal mt-16 pt-8 border-t flex flex-wrap gap-6"
        style={{ borderColor: 'var(--border-divider)', transitionDelay: '0.25s' }}
      >
        {socials.map((s) => (
          <a
            key={s.label}
            href={s.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm"
            style={{ color: 'var(--navy-400)', fontFamily: 'var(--font-mono)' }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = 'var(--text-secondary)')}
            onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = 'var(--navy-400)')}
          >
            <span>{s.label}</span>
            <span className="text-xs" style={{ color: 'var(--navy-600)' }}>{s.handle}</span>
          </a>
        ))}
      </div>
    </section>
  )
}
