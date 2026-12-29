import type { Metadata } from 'next'
import { Inter, Syne, Cairo } from 'next/font/google'
import { Providers } from '@/components/providers/Providers'
import './globals.css'

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
})

const syne = Syne({
  variable: '--font-syne',
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '500', '600', '700', '800'],
})

const cairo = Cairo({
  variable: '--font-cairo',
  subsets: ['arabic', 'latin'],
  display: 'swap',
  weight: ['300', '400', '500', '600', '700', '800'],
})

export const metadata: Metadata = {
  title: 'Nourhan Mohamed — Flutter Developer',
  description:
    'Flutter Developer with 1.5+ years of experience building cross-platform mobile apps. Clean architecture, Firebase, Bloc/Cubit, REST APIs.',
  keywords: [
    'Flutter Developer',
    'Dart',
    'Mobile App Development',
    'Firebase',
    'Bloc',
    'Clean Architecture',
    'Egypt',
    'Cross-platform',
  ],
  authors: [{ name: 'Nourhan Mohamed Ramadan' }],
  creator: 'Nourhan Mohamed Ramadan',
  metadataBase: new URL('https://nourhan-portfolio-sage.vercel.app'),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://nourhan-portfolio-sage.vercel.app',
    title: 'Nourhan Mohamed — Flutter Developer',
    description:
      'Flutter Developer with 1.5+ years of experience building beautiful cross-platform apps.',
    siteName: 'Nourhan Mohamed Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nourhan Mohamed — Flutter Developer',
    description: 'Flutter Developer building beautiful cross-platform apps.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${syne.variable} ${cairo.variable}`}
    >
      <body className="min-h-screen antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
