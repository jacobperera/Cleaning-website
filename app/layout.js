import { Inter } from 'next/font/google';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { Analytics } from '@vercel/analytics/react';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'Sparkle & Shine Cleaning - Professional Cleaning Services Sydney',
  description: 'Professional cleaning services in Sydney. Office cleaning, end of lease cleaning, steam cleaning, and regular home cleaning. Insured, police-checked cleaners with bond-back guarantee.',
  keywords: 'cleaning services, office cleaning, end of lease cleaning, steam cleaning, Sydney cleaners, professional cleaners',
  authors: [{ name: 'Sparkle & Shine Cleaning' }],
  creator: 'Sparkle & Shine Cleaning',
  publisher: 'Sparkle & Shine Cleaning',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'),
  openGraph: {
    title: 'Sparkle & Shine Cleaning - Professional Cleaning Services Sydney',
    description: 'Professional cleaning services in Sydney. Office cleaning, end of lease cleaning, steam cleaning, and regular home cleaning. Insured, police-checked cleaners.',
    url: '/',
    siteName: 'Sparkle & Shine Cleaning',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Sparkle & Shine Cleaning Services',
      },
    ],
    locale: 'en_AU',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sparkle & Shine Cleaning - Professional Cleaning Services Sydney',
    description: 'Professional cleaning services in Sydney. Office cleaning, end of lease cleaning, steam cleaning, and regular home cleaning.',
    images: ['/og-image.jpg'],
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
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="canonical" href={process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              "name": "Sparkle & Shine Cleaning",
              "image": [
                `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/logo.jpg`
              ],
              "@id": process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000',
              "url": process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000',
              "telephone": "+61212345678",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "123 Cleaning Street",
                "addressLocality": "Sydney",
                "postalCode": "2000",
                "addressCountry": "AU"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": -33.8688,
                "longitude": 151.2093
              },
              "openingHoursSpecification": {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": [
                  "Monday",
                  "Tuesday", 
                  "Wednesday",
                  "Thursday",
                  "Friday"
                ],
                "opens": "07:00",
                "closes": "19:00"
              },
              "sameAs": [
                "https://www.facebook.com/sparkleshinesydney",
                "https://www.instagram.com/sparkleshinesydney"
              ],
              "priceRange": "$35-$299",
              "description": "Professional cleaning services in Sydney including office cleaning, end of lease cleaning, steam cleaning, and regular home cleaning with bond-back guarantee."
            }),
          }}
        />
      </head>
      <body className={inter.className}>
        {children}
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  );
}