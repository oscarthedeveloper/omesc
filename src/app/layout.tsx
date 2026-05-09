import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Europeiska Solidaritetskåren — Gör skillnad i Europa',
  description: 'Frivilligarbete, praktik och jobb för unga i Europa. Enkel guide till ESC — för dig mellan 18 och 30 år.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="sv">
      <body>{children}</body>
    </html>
  )
}
