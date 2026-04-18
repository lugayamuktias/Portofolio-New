'use client'

import { useEffect, useRef } from 'react'
import { papers } from '@/data/content'
import { Download, ExternalLink, BookOpen } from 'lucide-react'

export default function Research() {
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

  if (!papers || papers.length === 0) return null

  return (
    <section id="research" ref={ref} className="py-28 max-w-6xl mx-auto px-6">
      {/* Section label */}
      <div className="section-reveal flex items-center gap-4 mb-12">
        <span className="text-xs tracking-widest uppercase whitespace-nowrap" style={{ color: 'var(--accent)', fontFamily: 'var(--font-mono)' }}>
          03. Research
        </span>
        <div className="flex-1 h-px" style={{ background: 'var(--section-line)' }} />
      </div>

      <div className="section-reveal mb-10" style={{ transitionDelay: '0.05s' }}>
        <h2 className="font-display mb-2" style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', color: 'var(--text-primary)' }}>
          Publications
        </h2>
        <p className="text-sm" style={{ color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>
          Research papers & academic work
        </p>
      </div>

      <div className="space-y-5">
        {papers.map((paper, i) => (
          <article
            key={paper.id}
            className="section-reveal group border p-6 md:p-8"
            style={{
              borderColor: 'var(--border-subtle)',
              background: 'var(--bg-card)',
              transitionDelay: `${0.1 + i * 0.08}s`,
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget
              el.style.borderColor = 'var(--border-hover)'
              el.style.background = 'var(--bg-card-hover)'
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget
              el.style.borderColor = 'var(--border-subtle)'
              el.style.background = 'var(--bg-card)'
            }}
          >
            <div className="flex flex-col md:flex-row md:items-start gap-6">

              {/* Icon */}
              <div
                className="hidden md:flex items-center justify-center flex-shrink-0 w-12 h-12 border"
                style={{ borderColor: 'var(--border-subtle)', color: 'var(--navy-400)' }}
              >
                <BookOpen size={18} />
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                {/* Top row: year + featured badge */}
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span
                    className="text-xs tracking-widest"
                    style={{ color: 'var(--navy-400)', fontFamily: 'var(--font-mono)' }}
                  >
                    {paper.year}
                  </span>
                  {paper.featured && (
                    <span
                      className="text-xs px-2 py-0.5"
                      style={{
                        color: 'var(--accent)',
                        border: '1px solid var(--border-hover)',
                        background: 'var(--exp-tab-active-bg)',
                        fontFamily: 'var(--font-mono)',
                      }}
                    >
                      featured
                    </span>
                  )}
                </div>

                {/* Title */}
                <h3
                  className="font-display text-lg md:text-xl mb-1 leading-snug"
                  style={{ color: 'var(--text-primary)', letterSpacing: '-0.01em' }}
                >
                  {paper.title}
                </h3>

                {/* Authors + venue */}
                <p className="text-sm mb-1" style={{ color: 'var(--accent)', fontFamily: 'var(--font-mono)' }}>
                  {paper.authors}
                </p>
                <p className="text-xs mb-4 italic" style={{ color: 'var(--navy-400)' }}>
                  {paper.venue}
                </p>

                {/* Abstract */}
                <p className="text-sm leading-relaxed mb-5" style={{ color: 'var(--text-secondary)' }}>
                  {paper.abstract}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {paper.tags.map((tag) => (
                    <span key={tag} className="tag-chip">{tag}</span>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex flex-wrap gap-3">
                  {paper.pdfUrl && (
                    <a
                      href={paper.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium tracking-wider border"
                      style={{
                        color: 'var(--accent)',
                        borderColor: 'var(--accent)',
                        fontFamily: 'var(--font-mono)',
                      }}
                      onMouseEnter={(e) => {
                        (e.currentTarget as HTMLElement).style.background = 'var(--exp-tab-active-bg)'
                      }}
                      onMouseLeave={(e) => {
                        (e.currentTarget as HTMLElement).style.background = 'transparent'
                      }}
                    >
                      <Download size={12} />
                      Download PDF
                    </a>
                  )}
                  {paper.externalUrl && (
                    <a
                      href={paper.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium tracking-wider border"
                      style={{
                        color: 'var(--text-secondary)',
                        borderColor: 'var(--border-subtle)',
                        fontFamily: 'var(--font-mono)',
                      }}
                      onMouseEnter={(e) => {
                        const el = e.currentTarget as HTMLElement
                        el.style.color = 'var(--text-primary)'
                        el.style.borderColor = 'var(--border-hover)'
                      }}
                      onMouseLeave={(e) => {
                        const el = e.currentTarget as HTMLElement
                        el.style.color = 'var(--text-secondary)'
                        el.style.borderColor = 'var(--border-subtle)'
                      }}
                    >
                      <ExternalLink size={12} />
                      View Paper
                    </a>
                  )}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
