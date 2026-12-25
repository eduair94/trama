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
async function withPdf<T>(bytes: ArrayBuffer, read: (pdf: Pdf, pages: number[]) => Promise<T>) {
  // Verbosity 0: errors only. Worn fonts fill the log of the job with warnings.
  const pdf = await getDocumentProxy(new Uint8Array(bytes), { verbosity: 0 });
  try {
    return await read(
      pdf,
      Array.from({ length: Math.min(pdf.numPages, MAX_PAGES) }, (_, index) => index + 1),
    );
  } finally {
    await pdf.loadingTask.destroy();
  }
}

const textOf = async (pdf: Pdf, pages: number[]) => (await extractText(pdf, { pages, mergePages: true })).text.trim();

/** Only the text, for who does not need to know what is in pictures. */
export const pdfText = (bytes: ArrayBuffer) => withPdf(bytes, textOf);

export interface PdfContent {
  text: string;
  /** Tables and scanned text, as PNG, from the first page to the last and from top to bottom. */
  pictures: Uint8Array[];
  /** How many pictures were too many or too big, or could not be taken out. */
  lost: number;
  /** Said when the document is longer than what is read. */
  cut: string;
}

interface Pictures {
  found: Uint8Array[];
  lost: number;
}

/** Adds to `pictures` those of one page. */
async function takePictures(pdf: Pdf, number: number, pictures: Pictures) {
  const { imageCoverage } = (await inspectPages(pdf, { pages: [number] })).pages[0]!;
  if (imageCoverage < PICTURE_SIZE) return;
  const { width, height } = (await pdf.getPage(number)).getViewport({ scale: 1 });
  const big = (await extractImages(pdf, number, { format: 'png' }))
    .filter(({ bounds }) => bounds.width * bounds.height >= PICTURE_SIZE * width * height)
    // A PDF counts from the bottom of the page.
    .sort((a, b) => b.bounds.y + b.bounds.height - (a.bounds.y + a.bounds.height));
  if (!big.length && imageCoverage > PAGE_WITH_PICTURES) pictures.lost++;
  for (const { data } of big) {
    if (pictures.found.length < MAX_PICTURES && data.length <= MAX_PICTURE_BYTES) pictures.found.push(data);
    else pictures.lost++;
  }
}

/** A scanned page takes up to 100 MB, given back only when the document closes, and the job may use 1 GB. */
const PAGES_AT_ONCE = 3;

async function readOne(bytes: ArrayBuffer): Promise<PdfContent> {
  const { text, count, total } = await withPdf(bytes.slice(0), async (pdf, pages) => ({
    text: await textOf(pdf, pages),
    count: pages.length,
    total: pdf.numPages,
  }));
  const pictures: Pictures = { found: [], lost: 0 };
  let first = 1;
  for (; first <= count && pictures.found.length < MAX_PICTURES; first += PAGES_AT_ONCE)
    await withPdf(bytes.slice(0), async (pdf) => {
      for (let number = first; number < first + PAGES_AT_ONCE && number <= count; number++) await takePictures(pdf, number, pictures);
    });
  // The pages nobody looked at, which may have pictures.
  pictures.lost += Math.max(0, count - first + 1);
  const cut = total > MAX_PAGES ? `[Documento largo: se leyeron ${MAX_PAGES} de ${total} páginas.]` : '';
  return { text, pictures: pictures.found, lost: pictures.lost, cut };
}

let queue: Promise<unknown> = Promise.resolve();
/** One document at a time, for the same reason, whoever asks. */
export function readPdf(bytes: ArrayBuffer) {
  const turn = queue.then(() => readOne(bytes));
  queue = turn.catch(() => undefined);
  return turn;
}
