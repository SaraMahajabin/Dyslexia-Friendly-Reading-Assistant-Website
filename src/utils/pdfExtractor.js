import * as pdfjsLib from 'pdfjs-dist';

pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.min.mjs',
  import.meta.url
).toString();

/**
 * Extracts readable text from an uploaded PDF file using pdfjs-dist.
 * Limits extraction to the first 15 pages to keep browser rendering responsive.
 */
export async function extractTextFromPdf(file) {
  const arrayBuffer = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
  const maxPages = Math.min(pdf.numPages, 15);
  const pages = [];

  for (let i = 1; i <= maxPages; i++) {
    const page = await pdf.getPage(i);
    const content = await page.getTextContent();
    const strings = content.items.map((item) => item.str).filter(Boolean);
    pages.push(strings.join(' ').replace(/\s+/g, ' ').trim());
  }

  return {
    text: pages.filter(Boolean).join('\n\n'),
    totalPages: pdf.numPages,
    extractedPages: maxPages,
  };
}
