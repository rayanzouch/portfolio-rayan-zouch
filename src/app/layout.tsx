import type { Metadata } from 'next'
import './globals.css'

const title = 'Rayan Zouch | Cloud & Infrastructure Engineer'
const description = 'I’m Rayan, a cloud and infrastructure engineer in Paris. Here’s what I worked on at Amazon and PwC, what I build in Python and what I play.'

export const metadata: Metadata = {
  title,
  description,
  authors: [{ name: 'Rayan Zouch' }],
  icons: { icon: '/cat.svg' },
  openGraph: { title, description, type: 'website', locale: 'en_US', alternateLocale: 'fr_FR' },
  twitter: { card: 'summary', title, description },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" href="/fonts/Geist.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body>{children}</body>
    </html>
  )
}
