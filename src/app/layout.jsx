import './globals.css';
import { siteOrigin } from '../lib/site-url.mjs';

export const viewport = { viewportFit: 'cover', width: 'device-width', initialScale: 1, themeColor: '#126b52' };

export const metadata = {
  ...(siteOrigin ? { metadataBase: new URL(siteOrigin), alternates: { canonical: '/' } } : {}),
  robots: { index: Boolean(siteOrigin), follow: Boolean(siteOrigin) },
  icons: { icon: '/assets/abgss-logo.png', apple: '/assets/abgss-logo.png' },
  openGraph: { title: 'नेकी की दीवार | ABGSS', description: 'कपड़े और जरूरी सामान बाँटें, उम्मीद बढ़ाएँ।', locale: 'hi_IN', type: 'website', ...(siteOrigin ? { url: siteOrigin, images: [{ url: '/assets/real-distribution.jpeg', alt: 'ABGSS community distribution' }] } : {}) },
  title: 'नेकी की दीवार | Akhil Bhartiya Gramodyog Seva Sansthan',
  description: 'नेकी की दीवार — Akhil Bhartiya Gramodyog Seva Sansthan (ABGSS), Bahraich की सामुदायिक पहल। कपड़े और आवश्यक वस्तुओं के लिए सहयोग करें।',
};

export default function RootLayout({ children }) {
  return (
    <html lang="hi">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Hind:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&family=Noto+Sans+Devanagari:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body><a className="skip-link" href="#main-content">मुख्य सामग्री पर जाएँ</a>{children}</body>
    </html>
  );
}
