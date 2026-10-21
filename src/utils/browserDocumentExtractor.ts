/**
 * Browser-only document text extractor for PDF, DOCX, and TXT files.
 * Runs 100% locally in the browser window with zero backend servers.
 */

// Helper to safely load PDF.js in both browser and SSR contexts
async function getPdfJsLib(): Promise<any> {
  try {
    // Universal legacy build avoids DOMMatrix & canvas environment crashes in Node, Vite, and Next.js
    const pdfjs = await import('pdfjs-dist/legacy/build/pdf.mjs');
    if (typeof window !== 'undefined' && pdfjs?.GlobalWorkerOptions) {
      if (!pdfjs.GlobalWorkerOptions.workerSrc) {
        // Prefer local worker served from public directory
        pdfjs.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.js';
      }
    }
    return pdfjs;
  } catch (err) {
    console.warn('[PDF.js] Primary legacy import failed, trying generic build:', err);
    const pdfjs = await import('pdfjs-dist');
    if (typeof window !== 'undefined' && pdfjs?.GlobalWorkerOptions && !pdfjs.GlobalWorkerOptions.workerSrc) {
      pdfjs.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.js';
    }
    return pdfjs;
  }
}

/**
 * Unescapes special characters and octal escape sequences in PDF strings.
 */
function unescapePdfString(str: string): string {
  return str
    .replace(/\\([0-7]{1,3})/g, (_, oct) => String.fromCharCode(parseInt(oct, 8)))
    .replace(/\\n/g, '\n')
    .replace(/\\r/g, '\r')
    .replace(/\\t/g, '\t')
    .replace(/\\b/g, '\b')
    .replace(/\\f/g, '\f')
    .replace(/\\\(/g, '(')
    .replace(/\\\)/g, ')')
    .replace(/\\\\/g, '\\');
}

/**
 * Parses text out of PDF content streams (BT ... ET blocks).
 */
function parsePdfContentStream(text: string): string {
  const lines: string[] = [];
  const btEtRegex = /BT[\s\S]*?ET/g;
  const blocks = text.match(btEtRegex) || [text];

  for (const block of blocks) {
    let blockText = '';

    // Match TJ array: [(Hello) 10 (World)] TJ
    const tjArrayRegex = /\[(.*?)\]\s*TJ/gi;
    let match: RegExpExecArray | null;
    while ((match = tjArrayRegex.exec(block)) !== null) {
      const inner = match[1];
      const strRegex = /\(((?:[^()\\]|\\.)*)\)/g;
      let strMatch: RegExpExecArray | null;
      let linePart = '';
      while ((strMatch = strRegex.exec(inner)) !== null) {
        linePart += unescapePdfString(strMatch[1]);
      }
      if (linePart) blockText += linePart + ' ';
    }

    // Match single string: (Hello) Tj or ' or "
    const tjSingleRegex = /\(((?:[^()\\]|\\.)*)\)\s*(?:Tj|'|")/gi;
    while ((match = tjSingleRegex.exec(block)) !== null) {
      blockText += unescapePdfString(match[1]) + ' ';
    }

    // Match hex string: <48656C6C6F> Tj
    const hexRegex = /<([0-9a-fA-F]+)>\s*(?:Tj|'|")/gi;
    while ((match = hexRegex.exec(block)) !== null) {
      const hex = match[1];
      let decoded = '';
      for (let i = 0; i < hex.length; i += 2) {
        decoded += String.fromCharCode(parseInt(hex.substr(i, 2), 16));
      }
      if (decoded) blockText += decoded + ' ';
    }

    if (blockText.trim()) {
      lines.push(blockText.trim());
    }
  }

  return lines.join('\n');
}

/**
 * Decompresses raw flate streams using browser native DecompressionStream.
 */
async function decompressFlate(data: Uint8Array): Promise<Uint8Array | null> {
  if (typeof DecompressionStream === 'undefined' || data.length < 2) return null;

  for (const format of ['deflate', 'deflate-raw'] as const) {
    try {
      const ds = new DecompressionStream(format);
      const writer = ds.writable.getWriter();
      const reader = ds.readable.getReader();

      let errorOccurred = false;
      const writePromise = (async () => {
        try {
          await writer.write(data);
          await writer.close();
        } catch {
          errorOccurred = true;
        }
      })();

      const chunks: Uint8Array[] = [];
      let totalLength = 0;

      while (true) {
        try {
          const { value, done } = await reader.read();
          if (done) break;
          if (value) {
            chunks.push(value);
            totalLength += value.length;
          }
        } catch {
          errorOccurred = true;
          break;
        }
      }

      await writePromise;

      if (!errorOccurred && totalLength > 0) {
        const result = new Uint8Array(totalLength);
        let offset = 0;
        for (const chunk of chunks) {
          result.set(chunk, offset);
          offset += chunk.length;
        }
        return result;
      }
    } catch {
      // Continue to next format or return null
    }
  }
  return null;
}

/**
 * Fallback PDF text extractor directly from binary stream data.
 */
async function extractTextFromPdfStreamFallback(arrayBuffer: ArrayBuffer): Promise<string> {
  if (!arrayBuffer || arrayBuffer.byteLength === 0) {
    throw new Error('PDF document buffer is empty or could not be read. Please upload a standard text-based PDF or paste your resume text directly.');
  }
  const bytes = new Uint8Array(arrayBuffer);
  const latin1Decoder = new TextDecoder('latin1');
  const rawString = latin1Decoder.decode(bytes);

  let extracted = '';

  // 1. Direct BT...ET scan across the full file
  const fullTextBlocks = parsePdfContentStream(rawString);
  if (fullTextBlocks && fullTextBlocks.trim().length > 10) {
    extracted += fullTextBlocks + '\n\n';
  }

  // 2. Scan streams with object dictionaries
  const streamRegex = /(?:(<<[\s\S]*?>>)\s*)?stream\r?\n([\s\S]*?)\r?\nendstream/g;
  let streamMatch: RegExpExecArray | null;
  while ((streamMatch = streamRegex.exec(rawString)) !== null) {
    const dict = streamMatch[1] || '';
    const streamContent = streamMatch[2];

    const isFlate = /Filter\s*(\/FlateDecode|\[\s*\/FlateDecode\s*\])/i.test(dict);

    if (isFlate) {
      const streamBytes = new Uint8Array(streamContent.length);
      for (let i = 0; i < streamContent.length; i++) {
        streamBytes[i] = streamContent.charCodeAt(i);
      }

      const decompressed = await decompressFlate(streamBytes);
      if (decompressed) {
        const decompressedStr = latin1Decoder.decode(decompressed);
        const streamText = parsePdfContentStream(decompressedStr);
        if (streamText && streamText.trim().length > 5) {
          extracted += streamText + '\n';
        }
      }
    } else {
      // Uncompressed stream
      const streamText = parsePdfContentStream(streamContent);
      if (streamText && streamText.trim().length > 5) {
        extracted += streamText + '\n';
      }
    }
  }

  if (extracted.trim().length > 15) {
    return extracted.trim();
  }

  // 3. Last-resort printable ASCII string sweep
  const utf8Decoder = new TextDecoder('utf-8', { fatal: false });
  const rawDecoded = utf8Decoder.decode(bytes);
  const printableMatches = rawDecoded.match(/[\x20-\x7E\t\n\r]{4,}/g);
  if (printableMatches && printableMatches.length > 5) {
    const sweep = printableMatches
      .filter(s => !s.startsWith('/Font') && !s.startsWith('/Type') && !s.includes('endobj'))
      .join(' ')
      .replace(/\s{2,}/g, ' ')
      .trim();
    if (sweep.length > 20) {
      return sweep;
    }
  }

  throw new Error('Could not parse text from this PDF. If this is an image-only or scanned document, please paste your resume text directly.');
}

/**
 * Extracts plain text from a PDF file completely within the browser.
 */
export async function extractTextFromPdf(arrayBuffer: ArrayBuffer): Promise<string> {
  // Always create isolated clones so the worker cannot detach the original or fallback buffer
  const workerBuffer = arrayBuffer.slice(0);
  const fakeWorkerBuffer = arrayBuffer.slice(0);
  const fallbackBuffer = arrayBuffer.slice(0);

  // 1. Primary Attempt: Standard PDF.js worker
  try {
    const pdfjsLib = await getPdfJsLib();

    // Ensure workerSrc points to local same-origin worker
    if (typeof window !== 'undefined' && pdfjsLib.GlobalWorkerOptions) {
      if (!pdfjsLib.GlobalWorkerOptions.workerSrc) {
        pdfjsLib.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.js';
      }
    }

    const docParams: any = {
      data: new Uint8Array(workerBuffer),
      useSystemFonts: true,
      isEvalSupported: false,
    };

    if (typeof window !== 'undefined') {
      docParams.cMapUrl = '/cmaps/';
      docParams.cMapPacked = true;
      docParams.standardFontDataUrl = '/standard_fonts/';
    }

    const loadingTask = pdfjsLib.getDocument(docParams);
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

    const trimmed = fullText.trim();
    if (trimmed.length > 20) {
      return trimmed;
    }
  } catch (pdfErr) {
    console.warn('[PDF.js] Worker extraction failed, attempting in-thread fake worker extraction:', pdfErr);
  }

  // 2. Secondary Attempt: Fake-Worker / In-thread execution (zero network worker dependencies)
  try {
    const pdfjsLib = await getPdfJsLib();
    const docParams: any = {
      data: new Uint8Array(fakeWorkerBuffer),
      useSystemFonts: true,
      isEvalSupported: false,
      disableWorker: true,
    };

    const loadingTask = pdfjsLib.getDocument(docParams);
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

    const trimmed = fullText.trim();
    if (trimmed.length > 20) {
      return trimmed;
    }
  } catch (fakeWorkerErr) {
    console.warn('[PDF.js] In-thread fake worker extraction failed, falling back to binary stream scan:', fakeWorkerErr);
  }

  // 3. Tertiary Fallback: Binary content stream parser
  return await extractTextFromPdfStreamFallback(fallbackBuffer);
}

/**
 * Extracts plain text from a DOCX file completely within the browser.
 */
export async function extractTextFromDocx(arrayBuffer: ArrayBuffer): Promise<string> {
  // 1. Try mammoth with both arrayBuffer and buffer options for maximum compatibility
  try {
    const mammoth = (await import('mammoth')).default || (await import('mammoth'));
    const options: any = { arrayBuffer };
    if (typeof Buffer !== 'undefined') {
      options.buffer = Buffer.from(arrayBuffer);
    } else {
      options.buffer = arrayBuffer;
    }

    const result = await mammoth.extractRawText(options);
    const text = (result?.value || '').trim();
    if (text.length > 20) {
      return text;
    }
  } catch (mammothErr) {
    console.warn('[Mammoth] Extraction failed, falling back to JSZip XML extraction:', mammothErr);
  }

  // 2. Fallback: Parse DOCX (PKZip) using JSZip and extract word/document.xml
  try {
    const JSZip = (await import('jszip')).default || (await import('jszip'));
    const zip = await JSZip.loadAsync(arrayBuffer);
    const docFile = zip.file('word/document.xml');
    if (docFile) {
      const xml = await docFile.async('text');
      const clean = xml
        .replace(/<w:p[^>]*>/g, '\n')
        .replace(/<w:tab[^>]*\/>/g, '\t')
        .replace(/<w:br[^>]*\/>/g, '\n')
        .replace(/<[^>]+>/g, '')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&amp;/g, '&')
        .replace(/&quot;/g, '"')
        .replace(/&apos;/g, "'")
        .replace(/\n{3,}/g, '\n\n')
        .trim();

      if (clean.length > 20) {
        return clean;
      }
    }
  } catch (zipErr) {
    console.warn('[JSZip] XML extraction fallback failed:', zipErr);
  }

  // 3. Fallback: plain text decoder sweep
  const decoder = new TextDecoder('utf-8', { fatal: false });
  const rawDecoded = decoder.decode(arrayBuffer);
  const printable = rawDecoded.replace(/[^\x20-\x7E\n\r\t]/g, ' ').replace(/\s{2,}/g, ' ');
  if (printable.trim().length > 30) {
    return printable.trim();
  }

  throw new Error('Could not extract readable text from DOCX file. Please upload a standard DOCX or PDF file.');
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
  const printable = rawDecoded.replace(/[^\x20-\x7E\n\r\t]/g, ' ').replace(/\s{2,}/g, ' ');
  if (printable.trim().length > 50) {
    return printable.trim();
  }

  throw new Error(`Unsupported file type (.${ext}). Please upload a PDF, DOCX, or TXT file.`);
}
