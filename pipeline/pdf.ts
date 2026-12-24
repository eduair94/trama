import { extractText, getDocumentProxy, inspectPages } from 'unpdf';

/** Enough for any answer or report; a register printed whole is a table to look things up in, not a text to read. */
const MAX_PAGES = 30;
/** Of the page. The coat of arms of a letterhead covers far less. */
const TABLE_SIZE = 0.2;

/**
 * The text of a PDF. What could not be read of it, pages in pictures or past the limit, is said at the start: the
 * end gets cut further on, and a table nobody saw must not pass for one that says nothing.
 */
export async function pdfText(bytes: ArrayBuffer) {
  // Verbosity 0: errors only. Worn fonts fill the log of the job with warnings.
  const pdf = await getDocumentProxy(new Uint8Array(bytes), { verbosity: 0 });
  try {
    const pages = Array.from({ length: Math.min(pdf.numPages, MAX_PAGES) }, (_, index) => index + 1);
    const { text } = await extractText(pdf, { pages, mergePages: true });
    const seen = await inspectPages(pdf, { pages });
    const pictures = seen.pages.filter((page) => page.imageCoverage > TABLE_SIZE).length;
    return [
      ...(pictures ? [`[Páginas con tablas o texto en imagen, que no se pudieron leer: ${pictures}.]`] : []),
      ...(pdf.numPages > MAX_PAGES ? [`[Documento largo: se leyeron ${MAX_PAGES} de ${pdf.numPages} páginas.]`] : []),
      text.trim(),
    ].join('\n');
  } finally {
    await pdf.loadingTask.destroy();
  }
}
