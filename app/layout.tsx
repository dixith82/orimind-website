import type { Metadata, Viewport } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import { SmoothScroll } from '@/components/smooth-scroll'
import { Navigation } from '@/components/navigation'
import { PageTransition } from '@/components/page-transition'
import { CustomCursor } from '@/components/custom-cursor'
import Script from 'next/script'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-sans',
})

const jetbrainsMono = JetBrains_Mono({ 
  subsets: ["latin"],
  variable: '--font-mono',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://orimind.ai'),
  title: {
    default: 'OriMind | Research & Innovation in Artificial Intelligence',
    template: '%s | OriMind',
  },
  description: 'OriMind is a research and innovation company building infinall.ai, the next-generation AI platform for intelligent agents and automation.',
  keywords: ['AI', 'artificial intelligence', 'machine learning', 'research', 'innovation', 'infinall.ai', 'OriMind', 'AI agents', 'automation'],
  authors: [{ name: 'OriMind Team' }],
  creator: 'OriMind',
  publisher: 'OriMind',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: 'OriMind | Research & Innovation in Artificial Intelligence',
    description: 'Building the next generation AI platform — infinall.ai',
    url: 'https://orimind.ai',
    siteName: 'OriMind',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'OriMind - AI Research & Innovation',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'OriMind | AI Research & Innovation',
    description: 'Building the next generation AI platform — infinall.ai',
    images: ['/twitter-image.jpg'],
    creator: '@orimind',
    site: '@orimind',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/icon-dark-32x32.png', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-icon.png' },
    ],
  },
  manifest: '/site.webmanifest',
}

export const viewport: Viewport = {
  themeColor: '#000000',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        {/* Google Analytics */}
        <Script
          strategy="afterInteractive"
          src={`https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX`}
        />
        <Script
          id="google-analytics"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-XXXXXXXXXX');
            `,
          }}
        />
        
        {/* Microsoft Clarity */}
        <Script
          id="microsoft-clarity"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function(c,l,a,r,i,t,y){
                c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
              })(window, document, "clarity", "script", "xxxxxxxxxx");
            `,
          }}
        />
      </head>
      <body className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased bg-white text-gray-900 overflow-x-hidden`}>
        <SmoothScroll>
          <CustomCursor />
          <Navigation />
          <PageTransition>
            {children}
          </PageTransition>
        </SmoothScroll>
      </body>
    </html>
  )
}