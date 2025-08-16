// app/layout.tsx (RootLayout)
import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'BK Consultant - Your Gateway to International Education',
  description:
    "Expert guidance for students pursuing higher education in the USA and Europe. From university selection to visa applications, we're here to make your dreams a reality.",
  keywords:
    'student consulting, international education, USA study abroad, Europe study abroad, university guidance, visa application, student visa',
  authors: [{ name: 'BK Consultant' }],
  creator: 'BK Consultant',
  publisher: 'BK Consultant',
  robots: 'index, follow',
  openGraph: {
    title: 'BK Consultant - Your Gateway to International Education',
    description:
      "Expert guidance for students pursuing higher education in the USA and Europe. From university selection to visa applications, we're here to make your dreams a reality.",
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BK Consultant - Your Gateway to International Education',
    description:
      "Expert guidance for students pursuing higher education in the USA and Europe. From university selection to visa applications, we're here to make your dreams a reality.",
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
    <html lang="en">
      <head>
        {/* Google Fonts via CSS (compatible with output: 'export') */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;700&family=Mulish:wght@400;500;600&family=Poppins:wght@400;500;600&display=swap"
          rel="stylesheet"
        />

        {/* Performance optimizations */}
        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
        <meta name="format-detection" content="telephone=no" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />

        {/* PWA / Icons */}
        <link rel="manifest" href="/manifest.json" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      </head>
      <body
        // Use Poppins as primary, with Mulish/Montserrat fallbacks.
        style={{
          fontFamily:
            "Poppins, Mulish, Montserrat, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Fira Sans', 'Droid Sans', 'Helvetica Neue', Arial, sans-serif",
        }}
      >
        {children}
      </body>
    </html>
  );
}
