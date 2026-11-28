import type { Metadata } from 'next';
import { AD_ACCOUNTS } from '@/lib/adsense';
import { SiteBeacon } from "@/components/SiteBeacon";
import { Noto_Serif_Devanagari, Inter } from 'next/font/google';
import './globals.css';
import './copa2026.css';
import { LangProvider } from '@/lib/lang';
import { SiteHeader, SiteFooter } from '@/components/Site';
import { EcoBand } from '@/components/EcoBand';
import { Copa2026 } from '@/components/Copa2026';
import { jsonLdHtml } from '@/lib/json-ld';

// Devanagari-first typography: Hindi is the native language of the site.
const deva = Noto_Serif_Devanagari({
  subsets: ['devanagari', 'latin'],
  weight: ['400', '500', '700', '900'],
  variable: '--font-serif',
  display: 'swap'
});
const inter = Inter({ subsets: ['latin'], variable: '--font-deva', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL('https://profity.in'),
  title: {
    default: 'Profity.in — पैसे की समझ, आपकी भाषा में',
    template: '%s · Profity.in'
  },
  description:
    'निवेश, बचत, टैक्स, बीमा और डिजिटल पैसे पर ईमानदार लेख — हिन्दी और अंग्रेज़ी में, मुफ़्त। Honest personal-finance guides for India, in Hindi and English.',
  alternates: { canonical: '/' },
  // Own brand favicon — overrides the leftover Sedo parking favicon that a
  // browser may still show for a freshly-migrated domain.
  // apple-icon.png, opengraph-image.png and twitter-image.png sit in app/ (file conventions).
  icons: { icon: '/icon.svg?v=2', shortcut: '/icon.svg?v=2' },
  twitter: { card: 'summary_large_image' },
  robots: { index: true, follow: true },
  openGraph: {
    siteName: 'Profity.in',
    type: 'website',
    locale: 'hi_IN'
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="hi" className={`${deva.variable} ${inter.variable}`}>
      <head>
        {/* Google AdSense (owner, 7 Nov 2026): one google-adsense-account meta tag per authorised account and ONE
            loader, the primary account — src/lib/adsense.ts. */}
        {AD_ACCOUNTS.map((account) => (
          <meta key={account} name="google-adsense-account" content={account} />
        ))}
        {/* One AdSense code snippet per account, the primary first (owner, 27 Nov 2026: "check box nya bergeser ke cuplikan
            adsense … bikinin cuplikanya manual"), so every account can verify the site by the code-snippet method. */}
        {AD_ACCOUNTS.map((account) => (
          <script
            key={`ads-${account}`}
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${account}`}
            crossOrigin="anonymous"
          />
        ))}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: jsonLdHtml({
              '@context': 'https://schema.org',
              '@graph': [
                { '@type': 'Organization', '@id': 'https://profity.in#org', name: 'Profity.in', url: 'https://profity.in', logo: 'https://profity.in/icon.svg' },
                { '@type': 'WebSite', '@id': 'https://profity.in#site', name: 'Profity.in', url: 'https://profity.in', publisher: { '@id': 'https://profity.in#org' }, inLanguage: ['hi','en'] },
              ],
            }),
          }}
        />
      </head>
      <body className="font-serif">
        <SiteBeacon />
        <LangProvider>
          <Copa2026 />
          <SiteHeader />
          <main className="min-h-[60vh]">{children}</main>
          <EcoBand />
        <SiteFooter />
        </LangProvider>
      </body>
    </html>
  );
}
