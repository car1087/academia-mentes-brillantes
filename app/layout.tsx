import React from "react"
import type { Metadata } from 'next'
import { Nunito, Comic_Neue } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const nunito = Nunito({ subsets: ["latin"], variable: "--font-nunito" });
const comicNeue = Comic_Neue({ subsets: ["latin"], weight: ["300", "400", "700"], variable: "--font-comic" });

export const metadata: Metadata = {
  title: 'TecnoMentes | Academia de Programación para Niños',
  description: 'Transforma a tu hijo de consumidor de tecnología a creador de mundos. Academia de programación para niños desde 11 años. Aprende jugando con Scratch, HTML, CSS y JavaScript.',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${nunito.variable} ${comicNeue.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
