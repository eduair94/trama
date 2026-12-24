import type { Metadata, Viewport } from 'next';
import { Faustina, Rambla } from 'next/font/google';
import { cookies, headers } from 'next/headers';
import { Footer, Header } from '@/components/chrome';
import { Family } from '@/components/family';
import { NotOnHelp } from '@/components/not-on-help';
import { Measurement } from '@/components/measurement';
import { MeasurementQuestion } from '@/components/measurement-question';
import { ANSWER_COOKIE, companies, hasAgreed, measurementTools, refusesSharing } from '@/lib/measurement';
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

/**
 * Cloudflare replaces mail addresses with a code that only its own script can read, and the content policy
 * rightly blocks that script. Between these marks it leaves the page as written.
 */
const AsWritten = ({ mark }: { mark: 'email_off' | '/email_off' }) => (
  <span hidden dangerouslySetInnerHTML={{ __html: `<!--${mark}-->` }} />
);

export default async function Layout({ children }: { children: React.ReactNode }) {
  const tools = measurementTools();
  const answer = (await cookies()).get(ANSWER_COOKIE)?.value;
  const asked = await headers();
  const ask = companies(tools) && !answer && !refusesSharing(asked);
  return (
    <html lang="es-UY" className={`${rambla.variable} ${faustina.variable}`}>
      {/* The mark is for Clarity: it records shapes and movement, never the words. */}
      <body data-clarity-mask="true" className="flex min-h-dvh flex-col">
        <AsWritten mark="email_off" />
        <a
          href="#contenido"
          className="absolute left-2 z-10 -translate-y-full bg-yellow px-4 py-3 font-sans font-bold text-night focus:top-2 focus:translate-y-0"
        >
          Saltar al contenido
        </a>
        <Header />
        {ask && <MeasurementQuestion tools={tools} />}
        <main id="contenido" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        <NotOnHelp>
          <Family />
        </NotOnHelp>
        <Footer />
        <AsWritten mark="/email_off" />
        {hasAgreed(answer, asked) && <Measurement {...tools} />}
      </body>
    </html>
  );
}
