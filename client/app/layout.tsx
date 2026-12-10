import type { Metadata } from 'next'
import { Playfair_Display, Cormorant_Garamond, Montserrat } from 'next/font/google'
import './globals.css'
import { PanierProvider } from '@/contexts/PanierContext'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
})

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  variable: '--font-cormorant',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
})

const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-montserrat',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
})

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://safiyaboutique-o8gc.onrender.com'),
  title: {
    default: 'SAFIYA BOUTIQUE | Pagnes et mode en Côte d’Ivoire',
    template: '%s | SAFIYA BOUTIQUE',
  },
  description: 'Découvrez les pagnes et articles de mode de SAFIYA BOUTIQUE, boutique en ligne en Côte d’Ivoire. Consultez le catalogue et commandez en ligne.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'fr_CI',
    url: '/',
    siteName: 'SAFIYA BOUTIQUE',
    title: 'SAFIYA BOUTIQUE | Pagnes et mode en Côte d’Ivoire',
    description: 'Découvrez les pagnes et articles de mode de SAFIYA BOUTIQUE, boutique en ligne en Côte d’Ivoire.',
    images: [{ url: '/logo/LOGO.png', alt: 'Logo SAFIYA BOUTIQUE' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SAFIYA BOUTIQUE | Pagnes et mode en Côte d’Ivoire',
    description: 'Découvrez les pagnes et articles de mode de SAFIYA BOUTIQUE, boutique en ligne en Côte d’Ivoire.',
    images: ['/logo/LOGO.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: '/logo/icon.ico',
    apple: '/logo/icon.ico',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr" className={`${playfair.variable} ${cormorant.variable} ${montserrat.variable}`}>
      <head>
        {/* Favicon alternatif */}
        <link rel="icon" href="/logo/icon.ico" type="image/x-icon" />
      </head>
      <body className="antialiased">
        <PanierProvider>{children}</PanierProvider>
      </body>
    </html>
  )
}