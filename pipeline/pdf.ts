import { extractImages, extractText, getDocumentProxy, inspectPages } from 'unpdf';

/** Enough for any answer or report; a register printed whole is a table to look things up in, not a text to read. */
const MAX_PAGES = 30;
/** Parts of the page. The coat of arms of a letterhead covers far less than the first; strips of a scan can be smaller. */
const PICTURE_SIZE = 0.04;
const PAGE_WITH_PICTURES = 0.2;
/** What one question to the model can carry. */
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

export const readPdf = (bytes: ArrayBuffer) =>
  withPdf(bytes, async (pdf, pages): Promise<PdfContent> => {
    const text = await textOf(pdf, pages);
    const { pages: seen } = await inspectPages(pdf, { pages });
    const pictures: Uint8Array[] = [];
    let lost = 0;
    for (const [index, { imageCoverage }] of seen.entries()) {
      if (imageCoverage < PICTURE_SIZE) continue;
      const { width, height } = (await pdf.getPage(index + 1)).getViewport({ scale: 1 });
      const found = (await extractImages(pdf, index + 1, { format: 'png' }))
        .filter(({ bounds }) => bounds.width * bounds.height >= PICTURE_SIZE * width * height)
        // A PDF counts from the bottom of the page.
        .sort((a, b) => b.bounds.y + b.bounds.height - (a.bounds.y + a.bounds.height));
      if (!found.length && imageCoverage > PAGE_WITH_PICTURES) lost++;
      for (const { data } of found) {
        if (pictures.length < MAX_PICTURES && data.length <= MAX_PICTURE_BYTES) pictures.push(data);
        else lost++;
      }
    }
    const cut = pdf.numPages > MAX_PAGES ? `[Documento largo: se leyeron ${MAX_PAGES} de ${pdf.numPages} páginas.]` : '';
    return { text, pictures, lost, cut };
  });
