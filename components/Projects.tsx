'use client'

import { useEffect, useRef, useCallback, useState } from 'react'
import Image from 'next/image'
import useEmblaCarousel from 'embla-carousel-react'
import { projects } from '@/data/content'
import { ExternalLink, Github, ChevronLeft, ChevronRight, ImageOff } from 'lucide-react'

function ProjectCard({ project }: { project: typeof projects[0] }) {
  const [imgError, setImgError] = useState(false)

  return (
    <div
      className="h-full border flex flex-col group overflow-hidden"
      style={{ borderColor: 'var(--border-subtle)', background: 'var(--bg-card)' }}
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
      {/* Thumbnail */}
      <div
        className="relative w-full overflow-hidden"
        style={{ aspectRatio: '16/9', background: 'var(--navy-900)' }}
      >
        {project.image && !imgError ? (
          <>
            <Image
              src={project.image}
              alt={project.title}
              fill
              style={{ objectFit: 'cover', objectPosition: 'top left' }}
              onError={() => setImgError(true)}
            />
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100" style={{ background: 'var(--hero-photo-overlay)', transition: 'opacity 0.3s' }} />
          </>
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-2" style={{ background: 'var(--placeholder-bg)' }}>
            <ImageOff size={20} style={{ color: 'var(--navy-600)' }} />
            <p className="text-xs text-center px-6" style={{ color: 'var(--placeholder-text)', fontFamily: 'var(--font-mono)' }}>
              {project.image ? `Add screenshot to\npublic${project.image}` : 'No image set'}
            </p>
          </div>
        )}

        {/* Badges */}
        <div className="absolute top-3 left-3 flex items-center gap-2 z-10">
          <span
            className="text-xs px-2 py-0.5"
            style={{
              background: 'var(--img-overlay)',
              color: 'var(--navy-300)',
              fontFamily: 'var(--font-mono)',
              backdropFilter: 'blur(4px)',
              border: '1px solid var(--img-overlay-border)',
            }}
          >
            {project.year}
          </span>
          {project.featured && (
            <span
              className="text-xs px-2 py-0.5"
              style={{
                color: 'var(--accent)',
                background: 'var(--img-overlay)',
                border: '1px solid var(--border-hover)',
                fontFamily: 'var(--font-mono)',
                backdropFilter: 'blur(4px)',
              }}
            >
              featured
            </span>
          )}
        </div>

        {/* Links */}
        {/* <div className="absolute top-3 right-3 flex gap-2 z-10">
          {project.repo && (
            <a
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="w-7 h-7 flex items-center justify-center"
              style={{
                background: 'var(--img-overlay)',
                color: 'var(--navy-300)',
                border: '1px solid var(--img-overlay-border)',
                backdropFilter: 'blur(4px)',
              }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = 'var(--text-secondary)')}
              onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = 'var(--navy-300)')}
              onClick={(e) => e.stopPropagation()}
            >
              <Github size={13} />
            </a>
          )}
          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="w-7 h-7 flex items-center justify-center"
              style={{
                background: 'var(--img-overlay)',
                color: 'var(--navy-300)',
                border: '1px solid var(--img-overlay-border)',
                backdropFilter: 'blur(4px)',
              }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = 'var(--accent)')}
              onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = 'var(--navy-300)')}
              onClick={(e) => e.stopPropagation()}
            >
              <ExternalLink size={13} />
            </a>
          )}
        </div> */}
      </div>

      {/* Card body */}
      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-display text-lg mb-2" style={{ color: 'var(--text-primary)', letterSpacing: '-0.01em' }}>
          {project.title}
        </h3>
        <p className="text-sm leading-relaxed flex-1 mb-4" style={{ color: 'var(--text-secondary)' }}>
          {project.description}
        </p>
        <div className="flex flex-wrap gap-1.5 pt-3 border-t" style={{ borderColor: 'var(--border-divider)' }}>
          {project.tags.map((tag) => (
            <span key={tag} className="tag-chip">{tag}</span>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null)
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: 'start',
    loop: false,
    dragFree: true,
    containScroll: 'trimSnaps',
  })

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi])
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.1 }
    )
    const els = sectionRef.current?.querySelectorAll('.section-reveal')
    els?.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="projects" ref={sectionRef} className="py-28">
      <div className="max-w-6xl mx-auto px-6">
        <div className="section-reveal flex items-center gap-4 mb-12">
          <span className="text-xs tracking-widest uppercase whitespace-nowrap" style={{ color: 'var(--accent)', fontFamily: 'var(--font-mono)' }}>
            02. Projects
          </span>
          <div className="flex-1 h-px" style={{ background: 'var(--section-line)' }} />
        </div>

        <div className="section-reveal flex items-end justify-between mb-10" style={{ transitionDelay: '0.05s' }}>
          <div>
            <h2 className="font-display mb-2" style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', color: 'var(--text-primary)' }}>
              Things I&apos;ve built
            </h2>
            <p className="text-sm" style={{ color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>
              Swipe or drag to explore →
            </p>
          </div>

          <div className="hidden md:flex gap-2">
            {[{ fn: scrollPrev, icon: <ChevronLeft size={18} />, label: 'Previous' },
              { fn: scrollNext, icon: <ChevronRight size={18} />, label: 'Next' }].map(({ fn, icon, label }) => (
              <button
                key={label}
                onClick={fn}
                className="w-10 h-10 flex items-center justify-center border"
                style={{ borderColor: 'var(--border-subtle)', color: 'var(--navy-200)' }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget
                  el.style.borderColor = 'var(--border-hover)'
                  el.style.color = 'var(--accent)'
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget
                  el.style.borderColor = 'var(--border-subtle)'
                  el.style.color = 'var(--navy-200)'
                }}
                aria-label={label}
              >
                {icon}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="section-reveal pl-6 md:pl-[max(24px,calc((100vw-1152px)/2+24px))]" style={{ transitionDelay: '0.15s' }}>
        <div className="embla" ref={emblaRef}>
          <div className="embla__container gap-4">
            {projects.map((project) => (
              <div key={project.id} className="embla__slide">
                <ProjectCard project={project} />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 mt-4 flex md:hidden items-center justify-center gap-2">
        {projects.map((_, i) => (
          <div key={i} className="w-1 h-1 rounded-full" style={{ background: i === 0 ? 'var(--accent)' : 'var(--navy-700)' }} />
        ))}
      </div>
    </section>
  )
}
