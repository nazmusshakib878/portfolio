import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import './globals.css'
import './portfolio-refresh.css'
import './portfolio-composition.css'
import './project-showcase.css'
import './typography.css'
import './dark-theme.css'
import './work-showcase.css'
import './site-polish.css'
import './type-system.css'
import { portfolioData } from '@/data/portfolio'
import { CustomCursor } from '@/components/ui/custom-cursor'
import { SocialRail } from '@/components/layout/social-rail'
import { NazmusAiAssistant } from '@/components/ai/nazmus-ai-assistant'
import { NavigationTracker } from '@/components/providers/navigation-tracker'
import { DebugFlagsProvider } from '@/components/providers/debug-flags-provider'
import { MotionPreferences } from '@/components/providers/motion-preferences'
import { getSiteUrl } from '@/lib/site-url'

const body = localFont({ src: './fonts/manrope-latin.woff2', variable: '--font-manrope', weight: '200 800', display: 'swap', fallback: ['ui-sans-serif', 'system-ui', 'sans-serif'] })
const display = localFont({ src: './fonts/space-grotesk-latin.woff2', variable: '--font-space-grotesk', weight: '300 700', display: 'swap', fallback: ['ui-sans-serif', 'system-ui', 'sans-serif'] })
const mono = localFont({ src: './fonts/geist-mono-latin.woff2', variable: '--font-geist-mono', weight: '100 900', display: 'swap', fallback: ['ui-sans-serif', 'system-ui', 'sans-serif'] })
const accent = localFont({ src: './fonts/lora-italic-latin.woff2', variable: '--font-lora', style: 'italic', weight: '400 700', display: 'swap', fallback: ['Georgia', 'serif'] })
const siteUrl = getSiteUrl()

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#06070b',
}

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Md. Nazmus Shakib | Full Stack Developer (Laravel & Next.js)',
    template: '%s | Md. Nazmus Shakib',
  },
  description:
    'Portfolio of Md. Nazmus Shakib, a Full Stack Developer with a strong Laravel & MySQL backend foundation, building modern Next.js, React, and AI-integrated web applications.',
  alternates: { canonical: '/' },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.png', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-icon.png', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
  },
  openGraph: {
    type: 'website',
    url: siteUrl,
    title: 'Md. Nazmus Shakib | Full Stack Developer (Laravel & Next.js)',
    description: portfolioData.heroDescription,
    siteName: 'Md. Nazmus Shakib Portfolio',
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'Md. Nazmus Shakib — Full Stack Developer Portfolio',
        type: 'image/png',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Md. Nazmus Shakib | Full Stack Developer (Laravel & Next.js)',
    description: portfolioData.heroDescription,
    images: ['/opengraph-image'],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: portfolioData.name,
    jobTitle: portfolioData.primaryRole,
    description: portfolioData.heroDescription,
    email: `mailto:${portfolioData.email}`,
    telephone: portfolioData.phone,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Khulna',
      addressCountry: 'Bangladesh',
    },
    url: siteUrl,
    sameAs: portfolioData.socialLinks.map((link) => link.href),
    knowsAbout: [
      'Laravel',
      'PHP',
      'MySQL',
      'Next.js',
      'React',
      'TypeScript',
      'REST APIs',
      'AI Integration',
      'RESTful APIs',
      'AI API Integration',
      'Relational Database Design',
      'Database Normalization (1NF–3NF)',
      'Eloquent ORM',
      'Tailwind CSS',
      'Git & GitHub',
    ],
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: 'Northern University of Business and Technology Khulna',
    },
  }

  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${body.variable} ${display.variable} ${mono.variable} ${accent.variable}`}>
      <body>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:bg-white focus:px-4 focus:py-3 focus:text-black"
        >
          Skip to content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, '\\u003c') }}
        />
        <MotionPreferences>
          <DebugFlagsProvider />
          <CustomCursor />
          <NavigationTracker />
          <SocialRail />
          <NazmusAiAssistant />
          {children}
        </MotionPreferences>
      </body>
    </html>
  )
}



