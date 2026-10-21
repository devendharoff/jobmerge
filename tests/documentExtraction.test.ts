import fs from 'fs';
import path from 'path';
import { extractTextFromDocx, extractTextFromPdf } from '../src/utils/browserDocumentExtractor';

console.log('========================================================================');
console.log(' TESTING BROWSER-COMPATIBLE PDF & DOCX TEXT EXTRACTION ');
console.log('========================================================================');

async function testDocxExtraction() {
  console.log('1. Testing DOCX Extraction from actual resume template...');
  const docxPath = path.resolve('public/resume_templates_all/classic_formal.docx');
  const buffer = fs.readFileSync(docxPath);
  const text = await extractTextFromDocx(buffer.buffer);
  
  if (!text || text.length < 50) {
    throw new Error(`DOCX text extraction failed! Returned ${text?.length || 0} characters.`);
  }

  if (!text.includes('Mary Leannon') && !text.includes('Education')) {
    throw new Error('DOCX text missing expected key strings from document.');
  }

  console.log(`   ✓ DOCX extraction succeeded! Extracted ${text.length} characters.`);
}

async function testPdfExtraction() {
  console.log('2. Testing PDF Extraction with text streams...');
  const samplePdf = `%PDF-1.4
1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj
2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj
3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >> endobj
4 0 obj << /Length 56 >> stream
BT
/F1 12 Tf
72 712 Td
(Jane Doe - Senior Full Stack Engineer) Tj
ET
endstream
endobj
5 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj
xref
0 6
0000000000 65535 f 
0000000009 00000 n 
0000000058 00000 n 
0000000115 00000 n 
0000000244 00000 n 
0000000350 00000 n 
trailer << /Size 6 /Root 1 0 R >>
startxref
423
%%EOF`;

  const buffer = Buffer.from(samplePdf);
  const text = await extractTextFromPdf(buffer.buffer);

  if (!text || !text.includes('Jane Doe')) {
    throw new Error(`PDF text extraction failed! Extracted: "${text}"`);
  }

  console.log(`   ✓ PDF extraction succeeded! Extracted: "${text.trim()}"`);
}

async function main() {
  try {
    await testDocxExtraction();
    await testPdfExtraction();
    console.log('========================================================================');
    console.log(' ALL EXTRACTION TESTS PASSED! (100% SUCCESS) 🚀');
    console.log('========================================================================');
  } catch (err: any) {
    console.error('Extraction Test Failed:', err);
    process.exit(1);
  }
}

main();
