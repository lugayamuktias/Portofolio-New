import { personal } from '@/data/content'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer
      className="py-8 px-6 text-center border-t"
      style={{ borderColor: 'var(--border-divider)' }}
    >
      <p
        className="text-xs tracking-wider"
        style={{ color: 'var(--navy-600)', fontFamily: 'var(--font-mono)' }}
      >
        Designed & Built by{' '}
        <span style={{ color: 'var(--navy-400)' }}>{personal.name}</span>
        {' · '}
        {year}
      </p>
    </footer>
  )
}
