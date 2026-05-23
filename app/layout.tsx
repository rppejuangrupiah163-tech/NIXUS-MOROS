import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'NIXUS MOROS - Forum Premium',
  description: 'Forum Modern dengan Design Premium',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id">
      <body className="bg-dark text-white overflow-x-hidden">
        {children}
      </body>
    </html>
  )
}
