import type { Metadata } from 'next'
import { JetBrains_Mono, Space_Grotesk } from 'next/font/google'
import './globals.css'

const spaceGrotesk = Space_Grotesk({ subsets: ['latin'] })
const jetbrainsMono = JetBrains_Mono({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'ARHAM | Full Stack Brutalist',
  description:
    'Professional Full Stack Developer specializing in high-performance NeoBrutalist web experiences. Let\'s build the future with raw aesthetics.',
  keywords:
    'Arham, Full Stack Developer, NeoBrutalist, Portfolio, Web Development, UI/UX, Javascript, React',
  authors: [{ name: 'Arham' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://arham-portfolio-v2.vercel.app/',
    title: 'ARHAM | Full Stack Brutalist',
    description:
      'Professional Full Stack Developer specializing in high-performance NeoBrutalist web experiences.',
    images: [
      {
        url: 'https://arham-portfolio-v2.vercel.app/images/phisgaurd.png',
        width: 1200,
        height: 630,
        alt: 'Arham Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ARHAM | Full Stack Brutalist',
    description:
      'Professional Full Stack Developer specializing in high-performance NeoBrutalist web experiences.',
    images: ['https://arham-portfolio-v2.vercel.app/images/phisgaurd.png'],
  },
}

export const viewport = {
  themeColor: '#121212',
  width: 'device-width',
  initialScale: 1,
  userScalable: true,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function (w, d, s, l, i) {
              w[l] = w[l] || []; w[l].push({
                'gtm.start':
                  new Date().getTime(), event: 'gtm.js'
              }); var f = d.getElementsByTagName(s)[0],
                j = d.createElement(s), dl = l != 'dataLayer' ? '&l=' + l : ''; j.async = true; j.src =
                  'https://www.googletagmanager.com/gtm.js?id=' + i + dl; f.parentNode.insertBefore(j, f);
            })(window, document, 'script', 'dataLayer', 'GTM-TLNG322R');`,
          }}
        />
        <link rel="canonical" href="https://arham-portfolio-v2.vercel.app/" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Person',
              name: 'Arham',
              url: 'https://arham-portfolio-v2.vercel.app/',
              jobTitle: 'Full Stack Developer',
              image: 'https://arham-portfolio-v2.vercel.app/images/logo.png',
              knowsAbout: [
                'React',
                'Python',
                'Java',
                'Node.js',
                'Django',
                'Three.js',
                'UI/UX Design',
                'NeoBrutalist Design',
              ],
              sameAs: [
                'https://github.com/Arham43-ops',
                'https://leetcode.com/u/arham43-ops/',
              ],
              description:
                'Professional Full Stack Developer specializing in high-performance NeoBrutalist web experiences. Let\'s build the future with raw aesthetics.',
            }),
          }}
        />
        <link href="https://cdn.jsdelivr.net/npm/remixicon@3.5.0/fonts/remixicon.css" rel="stylesheet" />
        <link rel="icon" href="/images/title_icon.png" />
      </head>
      <body
        className={`${spaceGrotesk.className} text-neo-black antialiased selection:bg-neo-black selection:text-neo-yellow`}
      >
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-TLNG322R"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>
        {children}
      </body>
    </html>
  )
}
