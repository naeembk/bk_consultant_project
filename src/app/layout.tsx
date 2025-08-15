import type { Metadata, Viewport } from 'next';
import { Montserrat, Mulish, Poppins } from 'next/font/google';
import './globals.css';

// Optimized font loading with display swap
const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  display: 'swap',
  variable: '--font-montserrat',
});

const mulish = Mulish({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  display: 'swap',
  variable: '--font-mulish',
});

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  display: 'swap',
  variable: '--font-poppins',
});

export const metadata: Metadata = {
  title: 'BK Consultant - Your Gateway to International Education',
  description: 'Expert guidance for students pursuing higher education in the USA and Europe. From university selection to visa applications, we\'re here to make your dreams a reality.',
  keywords: 'student consulting, international education, USA study abroad, Europe study abroad, university guidance, visa application, student visa',
  authors: [{ name: 'BK Consultant' }],
  creator: 'BK Consultant',
  publisher: 'BK Consultant',
  robots: 'index, follow',
  openGraph: {
    title: 'BK Consultant - Your Gateway to International Education',
    description: 'Expert guidance for students pursuing higher education in the USA and Europe. From university selection to visa applications, we\'re here to make your dreams a reality.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BK Consultant - Your Gateway to International Education',
    description: 'Expert guidance for students pursuing higher education in the USA and Europe. From university selection to visa applications, we\'re here to make your dreams a reality.',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0ea5e9',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${montserrat.variable} ${mulish.variable} ${poppins.variable}`}>
      <head>
        {/* Preload critical resources */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />

        {/* Performance optimizations */}
        <meta name="format-detection" content="telephone=no" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />

        {/* PWA manifest */}
        <link rel="manifest" href="/manifest.json" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      </head>
      <body className={`${montserrat.variable} ${mulish.variable} ${poppins.variable}`}>
        {children}
      </body>
    </html>
  );
}
