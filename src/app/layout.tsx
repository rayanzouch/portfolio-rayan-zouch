import type { Metadata } from 'next'
import './globals.css'

const title = 'Rayan Zouch | Cloud & Infrastructure Engineer'
const description = 'Paris-based engineer with experience in production networks at Amazon and threat intelligence at PwC. Explore my AWS and Python projects.'

export const metadata: Metadata = {
  title,
  description,
  authors: [{ name: 'Rayan Zouch' }],
  icons: { icon: '/rz.svg' },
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
