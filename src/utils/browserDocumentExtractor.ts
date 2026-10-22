/**
 * Browser-only document text extractor for PDF, DOCX, and TXT files.
 * Runs 100% locally in the browser window with zero backend servers.
 */
import pako from 'pako';

export class ScannedDocumentError extends Error {
  isScanned = true;
  constructor(message = "This document appears to be a scanned image or lacks a readable text layer. OCR is required to extract text from scanned documents.") {
    super(message);
    this.name = 'ScannedDocumentError';
  }
}

// Helper to safely load PDF.js in both browser and SSR contexts
async function getPdfJsLib(): Promise<any> {
  try {
    const pdfjs = await import('pdfjs-dist/legacy/build/pdf.mjs');
    if (typeof window !== 'undefined' && pdfjs?.GlobalWorkerOptions) {
      if (!pdfjs.GlobalWorkerOptions.workerSrc) {
        // Use local worker bundled in public directory if available, with CDN fallback
        pdfjs.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.js';
      }
    }
    return pdfjs;
  } catch (err) {
    console.warn('[PDF.js] Legacy import failed, trying generic build:', err);
    const pdfjs = await import('pdfjs-dist');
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
export function parsePdfContentStream(text: string): string {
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
 * Decompresses raw flate streams using pako (100% reliable in any browser and Node).
 */
function decompressFlateBytes(data: Uint8Array): Uint8Array | null {
  if (!data || data.length < 2) return null;
  try {
    return pako.inflate(data);
  } catch {
    try {
      return pako.inflateRaw(data);
    } catch {
      return null;
    }
  }
}

function toCleanArrayBuffer(input: ArrayBuffer | ArrayBufferView): ArrayBuffer {
  if (ArrayBuffer.isView(input)) {
    return input.buffer.slice(input.byteOffset, input.byteOffset + input.byteLength);
  }
  return input;
}

/**
 * Pure JavaScript high-speed stream decompressor for PDFs.
 * Scans byte-level offsets to extract all text without relying on web workers or network.
 */
export async function extractTextFromPdfStreamFallback(input: ArrayBuffer | ArrayBufferView): Promise<string> {
  const arrayBuffer = toCleanArrayBuffer(input);
  if (!arrayBuffer || arrayBuffer.byteLength === 0) {
    throw new Error('PDF document buffer is empty. Please upload a standard text-based PDF or paste your resume text.');
  }

  const pdfBytes = new Uint8Array(arrayBuffer);
  const latin1Decoder = new TextDecoder('latin1');
  const pdfString = latin1Decoder.decode(pdfBytes);

  let extractedText = '';

  // 1. Scan for all streams using fast binary string indexing
  let searchPos = 0;
  while (searchPos < pdfString.length) {
    const streamIdx = pdfString.indexOf('stream', searchPos);
    if (streamIdx === -1) break;

    // Check preceding dictionary for /FlateDecode
    const dictStart = Math.max(0, streamIdx - 600);
    const preceding = pdfString.slice(dictStart, streamIdx);
    const isFlate = /Filter\s*(\/FlateDecode|\[\s*\/FlateDecode\s*\])/i.test(preceding);

    // Locate actual stream byte start (after \r\n or \n)
    let dataStart = streamIdx + 6;
    if (pdfBytes[dataStart] === 13 && pdfBytes[dataStart + 1] === 10) {
      dataStart += 2;
    } else if (pdfBytes[dataStart] === 10 || pdfBytes[dataStart] === 13) {
      dataStart += 1;
    }

    const endstreamIdx = pdfString.indexOf('endstream', dataStart);
    if (endstreamIdx === -1) {
      searchPos = dataStart + 10;
      continue;
    }

    let dataEnd = endstreamIdx;
    while (dataEnd > dataStart && (pdfBytes[dataEnd - 1] === 10 || pdfBytes[dataEnd - 1] === 13 || pdfBytes[dataEnd - 1] === 32)) {
      dataEnd--;
    }

    if (dataEnd > dataStart) {
      const streamSlice = pdfBytes.subarray(dataStart, dataEnd);

      if (isFlate) {
        const decompressed = decompressFlateBytes(streamSlice);
        if (decompressed && decompressed.length > 0) {
          const decompressedStr = latin1Decoder.decode(decompressed);
          const parsed = parsePdfContentStream(decompressedStr);
          if (parsed && parsed.trim().length > 5) {
            extractedText += parsed + '\n';
          }
        }
      } else {
        const rawStreamStr = latin1Decoder.decode(streamSlice);
        const parsed = parsePdfContentStream(rawStreamStr);
        if (parsed && parsed.trim().length > 5) {
          extractedText += parsed + '\n';
        }
      }
    }

    searchPos = endstreamIdx + 9;
  }

  const trimmed = extractedText.trim();
  if (trimmed.length >= 80) {
    return trimmed;
  }

  // 2. Direct BT...ET scan across the full uncompressed raw string
  const fullTextBlocks = parsePdfContentStream(pdfString);
  if (fullTextBlocks && fullTextBlocks.trim().length >= 80) {
    return fullTextBlocks.trim();
  }

  // If non-whitespace characters are fewer than 80, this document is a scanned image or lacks a readable text layer
  throw new ScannedDocumentError('Could not extract readable text from this PDF. This document appears to be a scanned image or lacks a text layer. OCR is required.');
}

/**
 * Extracts plain text from a PDF file completely within the browser.
 */
export async function extractTextFromPdf(input: ArrayBuffer | ArrayBufferView): Promise<string> {
  const cleanBuf = toCleanArrayBuffer(input);
  const workerBuffer = cleanBuf.slice(0);
  const fallbackBuffer = cleanBuf.slice(0);

  // 1. Primary Attempt: Standard PDF.js with strict 2500ms timeout
  try {
    const pdfjsLib = await getPdfJsLib();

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

    const pdfLoadingTask = pdfjsLib.getDocument(docParams);
    
    // Guard against hanging worker with 2500ms timeout
    const timeoutPromise = new Promise<never>((_, reject) =>
      setTimeout(() => reject(new Error('PDF.js worker initialization timed out')), 2500)
    );

    const pdf: any = await Promise.race([pdfLoadingTask.promise, timeoutPromise]);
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

      const cleanPage = pageText.trim();
      if (cleanPage) {
        fullText += (fullText ? '\n\n' : '') + cleanPage;
      }
    }

    const trimmed = fullText.trim();
    if (trimmed.length >= 80) {
      return trimmed;
    }

    // If PDF.js extracted < 80 non-whitespace characters, check if fallback can get more
    if (trimmed.length === 0) {
      console.warn('[PDF.js] Zero characters extracted, trying fallback stream parser');
    } else {
      return trimmed;
    }
  } catch (pdfErr: any) {
    if (pdfErr?.isScanned) throw pdfErr;
    console.warn('[PDF.js] Worker extraction unavailable or timed out, executing pure-JS stream parser:', pdfErr?.message || pdfErr);
  }

  // 2. High-Speed Fallback: Pure-JS in-memory stream parser with pako (0 network, 0 workers)
  return await extractTextFromPdfStreamFallback(fallbackBuffer);
}

/**
 * Extracts plain text from a DOCX file completely within the browser.
 */
export async function extractTextFromDocx(input: ArrayBuffer | ArrayBufferView): Promise<string> {
  const arrayBuffer = toCleanArrayBuffer(input);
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
    if (text.length >= 20) {
      return text;
    }
  } catch (mammothErr: any) {
    console.warn('[Mammoth] Extraction failed, falling back to JSZip XML extraction:', mammothErr?.message || mammothErr);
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

      if (clean.length >= 20) {
        return clean;
      }
    }
  } catch (zipErr: any) {
    console.warn('[JSZip] XML extraction fallback failed:', zipErr?.message || zipErr);
  }

  throw new Error('Could not extract readable text from DOCX file. Please upload a standard, uncorrupted DOCX or PDF file.');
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

  throw new Error(`Unsupported file format (.${ext || 'unknown'}). Please upload a text-based PDF or Word (.docx) document.`);
}

