import type { Metadata } from 'next'
import { Inter, Space_Grotesk, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-space',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
})

export const metadata: Metadata = {
  title: 'Navneet Krishna — Flutter & Full-Stack Developer',
  description:
    'Portfolio of Navneet Krishna — Flutter developer and full-stack engineer. Built Kerala Weekends (AI travel intelligence app) and Swift Signage (digital signage platform).',
  openGraph: {
    title: 'Navneet Krishna — Developer Portfolio',
    description: 'Flutter apps, full-stack platforms, and real products shipped to real users.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="antialiased">{children}</body>
    </html>
  )
}
