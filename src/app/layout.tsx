import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Plant Planner - Your Intelligent Gardening Companion',
  description: 'Plan, track, and optimize your garden with Plant Planner. AI-powered recommendations, seasonal planning, and growth tracking for maximum yield and beauty.',
  keywords: 'gardening, plant planning, garden design, plant tracker, gardening app, smart gardening',
  authors: [{ name: 'Plant Planner Team' }],
  openGraph: {
    title: 'Plant Planner - Your Intelligent Gardening Companion',
    description: 'Plan, track, and optimize your garden with Plant Planner. AI-powered recommendations, seasonal planning, and growth tracking.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Plant Planner - Your Intelligent Gardening Companion',
    description: 'Plan, track, and optimize your garden with Plant Planner.',
  },
  viewport: 'width=device-width, initial-scale=1',
  robots: 'index, follow',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="flex flex-col min-h-screen">
          <Header />
          <main className="flex-grow">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  )
}