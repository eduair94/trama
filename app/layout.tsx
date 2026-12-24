import type { Metadata, Viewport } from 'next';
import { Faustina, Rambla } from 'next/font/google';
import { Footer, Header } from '@/components/chrome';
import { SITE } from '@/lib/site';
import './globals.css';

const rambla = Rambla({ subsets: ['latin'], weight: ['400', '700'], variable: '--font-rambla' });
const faustina = Faustina({ subsets: ['latin'], variable: '--font-faustina' });

/** Every page is made when it is asked for: the content changes all day, and the script policy needs a nonce per request. */
export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: 'Trama: salud mental en Uruguay', template: '%s | Trama' },
  description: SITE.description,
  openGraph: { siteName: SITE.name, locale: 'es_UY', type: 'website' },
  twitter: { card: 'summary_large_image' },
  alternates: { types: { 'application/rss+xml': '/feed.xml' } },
};
export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f1f4f4' },
    { media: '(prefers-color-scheme: dark)', color: '#15191d' },
  ],
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-UY" className={`${rambla.variable} ${faustina.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#contenido"
          className="absolute left-2 z-10 -translate-y-full bg-yellow px-4 py-3 font-sans font-bold text-night focus:top-2 focus:translate-y-0"
        >
          Saltar al contenido
        </a>
        <Header />
        <main id="contenido" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
