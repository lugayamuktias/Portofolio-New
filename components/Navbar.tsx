'use client'

import { useState, useEffect } from 'react'
import { Sun, Moon } from 'lucide-react'
import { personal } from '@/data/content'

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#projects', label: 'Projects' },
  { href: '#research', label: 'Research' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [isDark, setIsDark] = useState(true)

  // Init theme from localStorage or system preference
  useEffect(() => {
    const saved = localStorage.getItem('theme')
    if (saved) {
      const dark = saved === 'dark'
      setIsDark(dark)
      document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light')
    } else {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
      setIsDark(prefersDark)
      document.documentElement.setAttribute('data-theme', prefersDark ? 'dark' : 'light')
    }
  }, [])

  // Scroll listener
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const toggleTheme = () => {
    const next = !isDark
    setIsDark(next)
    const theme = next ? 'dark' : 'light'
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('theme', theme)
  }

  const initials = personal.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? 'var(--nav-bg)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: scrolled ? '1px solid var(--nav-border)' : 'none',
      }}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#hero"
          className="font-display text-lg tracking-wider"
          style={{ color: 'var(--accent)' }}
        >
          Ugai
          <span style={{ color: 'var(--text-secondary)' }}>.</span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link, i) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="animated-underline text-sm tracking-wide"
                style={{ color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}
              >
                <span style={{ color: 'var(--accent)', fontSize: '0.7rem' }}>0{i + 1}. </span>
                {link.label}
              </a>
            </li>
          ))}
          {personal.availableForWork && (
            <li>
              <span
                className="text-xs px-3 py-1 rounded-sm border"
                style={{
                  color: 'var(--available-color)',
                  borderColor: 'var(--available-border)',
                  background: 'var(--available-bg)',
                  fontFamily: 'var(--font-mono)',
                }}
              >
                ● Available
              </span>
            </li>
          )}

          {/* Theme toggle */}
          <li>
            <button
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="w-8 h-8 flex items-center justify-center border rounded-sm transition-all duration-200"
              style={{
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-secondary)',
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget
                el.style.borderColor = 'var(--accent)'
                el.style.color = 'var(--accent)'
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget
                el.style.borderColor = 'var(--border-subtle)'
                el.style.color = 'var(--text-secondary)'
              }}
            >
              {isDark ? <Sun size={14} /> : <Moon size={14} />}
            </button>
          </li>
        </ul>

        {/* Mobile: theme toggle + hamburger */}
        <div className="md:hidden flex items-center gap-3">
          <button
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="w-8 h-8 flex items-center justify-center border rounded-sm"
            style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}
          >
            {isDark ? <Sun size={14} /> : <Moon size={14} />}
          </button>

          <button
            className="flex flex-col gap-1.5 p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span
              className="block w-6 h-px"
              style={{
                background: 'var(--navy-200)',
                transition: 'transform 0.3s',
                transform: menuOpen ? 'translateY(5px) rotate(45deg)' : '',
              }}
            />
            <span
              className="block h-px"
              style={{
                background: 'var(--navy-200)',
                width: menuOpen ? '24px' : '16px',
                opacity: menuOpen ? 0 : 1,
                transition: 'opacity 0.3s, width 0.3s',
              }}
            />
            <span
              className="block w-6 h-px"
              style={{
                background: 'var(--navy-200)',
                transition: 'transform 0.3s',
                transform: menuOpen ? 'translateY(-5px) rotate(-45deg)' : '',
              }}
            />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className="md:hidden overflow-hidden"
        style={{
          maxHeight: menuOpen ? '300px' : '0',
          background: 'var(--mobile-menu-bg)',
          borderTop: menuOpen ? '1px solid var(--nav-border)' : 'none',
          transition: 'max-height 0.3s ease',
        }}
      >
        <ul className="flex flex-col px-6 py-4 gap-4">
          {navLinks.map((link, i) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm"
                style={{ color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}
                onClick={() => setMenuOpen(false)}
              >
                <span style={{ color: 'var(--accent)', fontSize: '0.7rem' }}>0{i + 1}. </span>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}