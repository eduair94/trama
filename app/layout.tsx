import type { Metadata, Viewport } from 'next';
import { Atkinson_Hyperlegible_Next, Rambla } from 'next/font/google';
import { cookies, headers } from 'next/headers';
import { Footer, Header } from '@/components/chrome';
import { Family } from '@/components/family';
import { Navigating } from '@/components/navigating';
import { NotOnHelp } from '@/components/not-on-help';
import { Measurement } from '@/components/measurement';
import { ReadingRuler } from '@/components/reading';
import { Revealing } from '@/components/revealing';
import { Wave } from '@/components/wave';
import { MeasurementQuestion } from '@/components/measurement-question';
import { ANSWER_COOKIE, companies, hasAgreed, hasAnswered, measurementTools, refusesSharing } from '@/lib/measurement';
import { siteCard } from '@/lib/metadata';
import { PAGES } from '@/lib/pages';
import { changesIn, READING_COOKIE, readingFrom, readingMarks } from '@/lib/reading';
import { SITE } from '@/lib/site';
import './globals.css';

const rambla = Rambla({ subsets: ['latin'], weight: ['400', '700'], variable: '--font-rambla' });
const atkinson = Atkinson_Hyperlegible_Next({ subsets: ['latin'], variable: '--font-atkinson' });

/** Every page is made when it is asked for: the content changes all day, and the script policy needs a nonce per request. */
export const dynamic = 'force-dynamic';

/** What every page shares. The rest comes from each page through `lib/metadata.ts`. */
export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  ...siteCard(),
  title: { default: PAGES['/'].title, template: `%s | ${SITE.name}` },
  // Named here, both: with one of them Next no longer adds app/icon.svg by itself. It does add app/favicon.ico, the same
  // mark for whoever asks for that address without reading the page, as search engines do.
  icons: { icon: { url: '/icon.svg', type: 'image/svg+xml', sizes: 'any' }, apple: '/icons/apple.png' },
};
export const viewport: Viewport = {
  // The keyboard takes room from the page instead of covering what is at its bottom, as the button of a `Picker`.
  interactiveWidget: 'resizes-content',
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#19223a' },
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
  const kept = await cookies();
  const answer = kept.get(ANSWER_COOKIE)?.value;
  const reading = readingFrom(kept.get(READING_COOKIE)?.value);
  const asked = await headers();
  // How somebody reads can say that they see little or find it hard: whoever keeps it is neither measured nor asked.
  const reads = changesIn(reading).length > 0;
  const ask = companies(tools) && !reads && !hasAnswered(answer) && !refusesSharing(asked);
  return (
    // The mark is for Next: a new page starts at its top at once, and only an #anchor inside a page moves smoothly.
    <html lang="es-UY" data-scroll-behavior="smooth" className={`${rambla.variable} ${atkinson.variable}`} {...readingMarks(reading)}>
      {/* The mark is for Clarity: it records shapes and movement, never the words. */}
      <body data-clarity-mask="true" className="flex min-h-dvh flex-col">
        <AsWritten mark="email_off" />
        {/* Above the edge and not at it: on a screen with a fractional scale a line of it showed. */}
        <a
          href="#contenido"
          className="absolute -top-2 left-2 z-30 -translate-y-full rounded-control bg-yellow px-4 py-3 font-bold text-night focus:top-2 focus:translate-y-0"
        >
          Saltar al contenido
        </a>
        <Header />
        {ask && <MeasurementQuestion tools={tools} />}
        <main id="contenido" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        <Footer>
          <NotOnHelp>
            <Family />
          </NotOnHelp>
        </Footer>
        <Navigating />
        <Wave />
        <Revealing />
        <ReadingRuler />
        <AsWritten mark="/email_off" />
        {!reads && hasAgreed(answer, asked) && <Measurement {...tools} />}
      </body>
    </html>
  );
}
