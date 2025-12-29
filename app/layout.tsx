import type { Metadata } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import './globals.css'
import { Navigation } from '@/components/Navigation'
import { Footer } from '@/components/Footer'
import { ErrorBoundary } from '@/components/ErrorBoundary'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
})

const spaceGrotesk = Space_Grotesk({ 
  subsets: ['latin'],
  variable: '--font-space-grotesk',
})

export const metadata: Metadata = {
  title: 'Xentora - Engineering Digital Excellence',
  description: 'Global IT consulting, software engineering, and cloud solutions for modern businesses.',
  keywords: 'IT consulting, software development, cloud solutions, digital transformation, enterprise software',
  authors: [{ name: 'Xentora' }],
  viewport: 'width=device-width, initial-scale=1',
  robots: 'index, follow',
  openGraph: {
    title: 'Xentora - Engineering Digital Excellence',
    description: 'Global IT consulting, software engineering, and cloud solutions for modern businesses.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Xentora - Engineering Digital Excellence',
    description: 'Global IT consulting, software engineering, and cloud solutions for modern businesses.',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${spaceGrotesk.variable} font-sans bg-dark-bg text-dark-text antialiased`}>
        <ErrorBoundary>
          <Navigation />
          <main className="min-h-screen">
            {children}
          </main>
          <Footer />
        </ErrorBoundary>
      </body>
    </html>
  )
}