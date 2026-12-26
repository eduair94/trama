import { extractImages, extractText, getDocumentProxy, inspectPages } from 'unpdf';

/** Enough for any answer or report; a register printed whole is a table to look things up in, not a text to read. */
const MAX_PAGES = 30;
/** Parts of the page. The coat of arms of a letterhead covers far less than the first; strips of a scan can be smaller. */
const PICTURE_SIZE = 0.04;
const PAGE_WITH_PICTURES = 0.2;
/** Past this, what is left of the document stays unread: it is a scan of many pages. */
const MAX_PICTURES = 12;
const MAX_PICTURE_BYTES = 3_500_000;

type Pdf = Awaited<ReturnType<typeof getDocumentProxy>>;

/** Opens a PDF for `read`, with the numbers of the pages that count, and closes it. */
async function withPdf<T>(bytes: ArrayBuffer, read: (pdf: Pdf, pages: number[]) => Promise<T>, most = MAX_PAGES) {
  // Verbosity 0: errors only. Worn fonts fill the log of the job with warnings.
  const pdf = await getDocumentProxy(new Uint8Array(bytes), { verbosity: 0 });
  try {
    return await read(
      pdf,
      Array.from({ length: Math.min(pdf.numPages, most) }, (_, index) => index + 1),
    );
  } finally {
    await pdf.loadingTask.destroy();
  }
}

/** Only the text, for who does not need to know what is in pictures. */
export const pdfText = (bytes: ArrayBuffer, most?: number) =>
  withPdf(bytes, async (pdf, pages) => (await extractText(pdf, { pages, mergePages: true })).text.trim(), most);

export interface PdfContent {
  /** The text of each page and its pictures (tables, scanned text), as PNG, from top to bottom. */
  pages: { text: string; pictures: Uint8Array[] }[];
  /** How much was left aside after the first picture that was too big or one too many: it may have pictures or not. */
  lost: number;
  /** Said when the document is longer than what is read. */
  cut: string;
}

/** The pictures of a page, and whether one could not be taken out. */
async function picturesOf(pdf: Pdf, number: number) {
  const { imageCoverage } = (await inspectPages(pdf, { pages: [number] })).pages[0]!;
  if (imageCoverage < PICTURE_SIZE) return { pictures: [], missing: false };
  const { width, height } = (await pdf.getPage(number)).getViewport({ scale: 1 });
  const pictures = (await extractImages(pdf, number, { format: 'png' }))
    .filter(({ bounds }) => bounds.width * bounds.height >= PICTURE_SIZE * width * height)
    // A PDF counts from the bottom of the page.
    .sort((a, b) => b.bounds.y + b.bounds.height - (a.bounds.y + a.bounds.height))
    .map(({ data }) => data);
  return { pictures, missing: !pictures.length && imageCoverage > PAGE_WITH_PICTURES };
}

/** A scanned page takes up to 100 MB, given back only when the document closes, and the job may use 1 GB. */
const PAGES_AT_ONCE = 3;

async function readOne(bytes: ArrayBuffer): Promise<PdfContent> {
  const { texts, total } = await withPdf(bytes.slice(0), async (pdf, pages) => ({
    texts: (await extractText(pdf, { pages, mergePages: false })).text,
    total: pdf.numPages,
  }));
  const pages: PdfContent['pages'] = texts.map((text) => ({ text: text.trim(), pictures: [] }));
  let taken = 0;
  let lost = 0;
  // It stops at the first picture it cannot give: it may hold the heading of the ones that follow.
  for (let first = 0; first < pages.length && !lost; first += PAGES_AT_ONCE)
    await withPdf(bytes.slice(0), async (pdf) => {
      for (let index = first; index < first + PAGES_AT_ONCE && index < pages.length && !lost; index++) {
        const { pictures, missing } = await picturesOf(pdf, index + 1);
        const fit = pictures.findIndex((picture, n) => taken + n >= MAX_PICTURES || picture.length > MAX_PICTURE_BYTES);
        pages[index]!.pictures = fit < 0 ? pictures : pictures.slice(0, fit);
        taken += pages[index]!.pictures.length;
        if (missing || fit >= 0) lost = Math.max(1, pictures.length - fit) + pages.length - index - 1;
      }
    });
  const cut = total > MAX_PAGES ? `[Documento largo: se leyeron ${MAX_PAGES} de ${total} páginas.]` : '';
  return { pages, lost, cut };
}

let queue: Promise<unknown> = Promise.resolve();
/** One document at a time, for the same reason, whoever asks. */
export function readPdf(bytes: ArrayBuffer) {
  const turn = queue.then(() => readOne(bytes));
  queue = turn.catch(() => undefined);
  return turn;
}
