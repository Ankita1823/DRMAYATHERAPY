import React from "react"
import type { Metadata } from 'next'
import { Outfit, Inter } from 'next/font/google'

import './globals.css'
import Navigation from '@/components/navigation'
import Footer from '@/components/footer'

const outfit = Outfit({ 
  subsets: ['latin'],
  variable: '--font-heading'
})

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-sans'
})

export const metadata: Metadata = {
  title: 'Dr. Maya Reynolds, PsyD | Trauma-Informed Therapist Santa Monica',
  description: 'Trauma-informed psychotherapy in Santa Monica. Dr. Maya Reynolds specializes in PTSD treatment, anxiety disorders, and life transitions using evidence-based somatic therapy. Schedule your free consultation today.',
  keywords: 'psychotherapist Santa Monica, trauma therapy, PTSD treatment, anxiety counseling, somatic therapy, therapist near me, mental health counselor',
  authors: [{ name: 'Dr. Maya Reynolds, PsyD' }],
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 5,
  },
  openGraph: {
    title: 'Dr. Maya Reynolds, PsyD | Trauma-Informed Psychotherapy in Santa Monica',
    description: 'Specialized therapy for trauma, anxiety, and life transitions. Compassionate, evidence-based care in Santa Monica.',
    type: 'website',
    url: 'https://drmayareynolds.com',
  },
  robots: 'index, follow',
  generator: 'v0.app',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`}>
      <body className="font-sans antialiased flex flex-col min-h-screen">
        <Navigation />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
