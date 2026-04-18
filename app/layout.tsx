import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Lugaya Mukti Arwasaputra',
  description: 'Code',
  icons: {
    icon: '/favicon.ico',
  },
  openGraph: {
    title: 'Lugaya Mukti Arwasaputra',
    description: 'Code',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
