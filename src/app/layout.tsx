import './globals.css';
import type { Metadata } from 'next';
import Script from 'next/script';

export const metadata: Metadata = {
  title: 'AI Pet Personality Analyzer - Discover Your Pet\'s Hidden Personality',
  description: 'Upload a photo of your cat or dog and discover their hilarious AI-generated personality. Perfect for sharing on TikTok, Instagram, and Discord!',
  keywords: ['pet personality test', 'AI pet personality', 'funny pet analyzer', 'cat personality generator', 'dog personality AI'],
  authors: [{ name: 'Pet Personality Team' }],
  creator: 'Pet Personality Analyzer',
  publisher: 'Pet Personality Analyzer',
  openGraph: {
    title: 'AI Pet Personality Analyzer',
    description: 'Discover your pet\'s hilarious hidden personality! Upload a photo and get a funny AI-generated analysis.',
    type: 'website',
    url: 'https://petpersonality.fun',
    images: [
      {
        url: 'https://petpersonality.fun/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'AI Pet Personality Analyzer'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Pet Personality Analyzer',
    description: 'Discover your pet\'s hilarious hidden personality!',
    images: ['https://petpersonality.fun/og-image.jpg']
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1
    }
  },
  icons: {
    icon: '/favicon.png',
    shortcut: '/favicon.png',
    apple: '/favicon.png'
  }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-54LE720102"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-54LE720102');
          `}
        </Script>
      </head>
      <body className="min-h-screen bg-white text-gray-900">
        {children}
      </body>
    </html>
  );
}
