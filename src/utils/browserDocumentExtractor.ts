import * as pdfjsLib from 'pdfjs-dist';
import mammoth from 'mammoth';
// Configure PDF.js worker across Next.js and browser environments
if (typeof window !== 'undefined') {
  try {
    pdfjsLib.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjsLib.version || '4.0.379'}/build/pdf.worker.min.mjs`;
  } catch (e) {
    console.warn('[PDF.js] Could not set workerSrc:', e);
  }
}

/**
 * Extracts plain text from a PDF file completely within the browser.
 */
export async function extractTextFromPdf(arrayBuffer: ArrayBuffer): Promise<string> {
  const loadingTask = pdfjsLib.getDocument({
    data: new Uint8Array(arrayBuffer),
    useSystemFonts: true,
  });

  const pdf = await loadingTask.promise;
  let fullText = '';

  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const textContent = await page.getTextContent();
    let lastY: number | null = null;
    let pageText = '';

    for (const item of textContent.items as any[]) {
      if ('str' in item) {
        if (lastY !== null && Math.abs(item.transform[5] - lastY) > 4) {
          pageText += '\n';
        } else if (pageText.length > 0 && !pageText.endsWith('\n') && !pageText.endsWith(' ')) {
          pageText += ' ';
        }
        pageText += item.str;
        lastY = item.transform[5];
      }
    }

    fullText += pageText.trim() + '\n\n';
  }

  return fullText.trim();
}

/**
 * Extracts plain text from a DOCX file completely within the browser.
 */
export async function extractTextFromDocx(arrayBuffer: ArrayBuffer): Promise<string> {
  const result = await mammoth.extractRawText({ arrayBuffer });
  return (result.value || '').trim();
}

/**
 * Extract plain text from any supported file (PDF, DOCX, TXT) entirely in the browser window.
 */
export async function extractDocumentTextInBrowser(file: File): Promise<string> {
  const ext = file.name.split('.').pop()?.toLowerCase();
  const buffer = await file.arrayBuffer();

  if (ext === 'pdf') {
    return await extractTextFromPdf(buffer);
  }

  if (ext === 'docx') {
    return await extractTextFromDocx(buffer);
  }

  if (ext === 'txt') {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ''));
      reader.onerror = () => reject(new Error('Failed to read text file.'));
      reader.readAsText(file);
    });
  }

  // Fallback for .doc or other formats
  try {
    const docxResult = await extractTextFromDocx(buffer);
    if (docxResult && docxResult.length > 30) return docxResult;
  } catch {
    // Ignore and try text decoder
  }

  // Fallback ASCII / UTF-8 string sweep
  const decoder = new TextDecoder('utf-8', { fatal: false });
  const rawDecoded = decoder.decode(buffer);
  const printable = rawDecoded.replace(/[^\x20-\x7E\n\r\t]/g, ' ');
  if (printable.trim().length > 50) {
    return printable.trim();
  }

  throw new Error(`Unsupported file type (.${ext}). Please upload a PDF, DOCX, or TXT file.`);
}
