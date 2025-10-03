import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Brainlow - Modern Websites & Brand Experiences',
  description: 'Beautifully crafted websites for forward-thinking brands. Custom UI, React/Next.js development, and performance optimization.',
  keywords: 'web design, web development, React, Next.js, UI/UX, branding',
  authors: [{ name: 'NateshKannaR' }],
  viewport: 'width=device-width, initial-scale=1',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}