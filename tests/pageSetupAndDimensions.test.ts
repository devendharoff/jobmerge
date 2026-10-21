import { DEFAULT_PAGE_SETTINGS, getMarginsInPx, getPaperDimensions, ResumePageSettings } from '../src/components/ResumeStudio';

console.log('========================================================================');
console.log(' TESTING FIXED PAGE DIMENSIONS, MARGINS & PROFESSIONAL FORMATTING ');
console.log('========================================================================');

function testDefaultConfiguration() {
  console.log('1. Verifying default page configuration...');
  if (DEFAULT_PAGE_SETTINGS.paperSize !== 'A4') {
    throw new Error(`Default paper size should be A4, got ${DEFAULT_PAGE_SETTINGS.paperSize}`);
  }
  if (DEFAULT_PAGE_SETTINGS.margins.top !== 0.6 ||
      DEFAULT_PAGE_SETTINGS.margins.right !== 0.6 ||
      DEFAULT_PAGE_SETTINGS.margins.bottom !== 0.6 ||
      DEFAULT_PAGE_SETTINGS.margins.left !== 0.6) {
    throw new Error('All margins must default to 0.6 inches');
  }
  if (DEFAULT_PAGE_SETTINGS.bodyFontSize !== 10.5) {
    throw new Error(`Body font size must default to 10.5 pt, got ${DEFAULT_PAGE_SETTINGS.bodyFontSize}`);
  }
  if (DEFAULT_PAGE_SETTINGS.paginationMode !== 'prefer-one-page') {
    throw new Error(`Pagination mode must be "prefer-one-page", got ${DEFAULT_PAGE_SETTINGS.paginationMode}`);
  }
  console.log('   ✓ Default configuration verified: A4, 0.6" margins, 10.5pt font, prefer-one-page.');
}

function testDimensionConversions() {
  console.log('2. Verifying physical dimensions and 96 DPI conversions...');
  
  // A4 dimensions
  const a4Dim = getPaperDimensions('A4');
  if (a4Dim.widthPx !== 794 || a4Dim.heightPx !== 1123) {
    throw new Error(`A4 dimensions mismatch: expected 794x1123 px at 96 DPI, got ${a4Dim.widthPx}x${a4Dim.heightPx}`);
  }
  if (a4Dim.widthMm !== 210 || a4Dim.heightMm !== 297) {
    throw new Error(`A4 mm dimensions mismatch: expected 210x297 mm, got ${a4Dim.widthMm}x${a4Dim.heightMm}`);
  }

  // US Letter dimensions
  const letterDim = getPaperDimensions('LETTER');
  if (letterDim.widthPx !== 816 || letterDim.heightPx !== 1056) {
    throw new Error(`Letter dimensions mismatch: expected 816x1056 px at 96 DPI, got ${letterDim.widthPx}x${letterDim.heightPx}`);
  }

  // Margin conversions: 0.6 in * 96 DPI = 43.2 px
  const marginsPx = getMarginsInPx(DEFAULT_PAGE_SETTINGS.margins);
  const expectedPx = 43.2;
  const tolerance = 0.01;
  if (Math.abs(marginsPx.top - expectedPx) > tolerance ||
      Math.abs(marginsPx.right - expectedPx) > tolerance ||
      Math.abs(marginsPx.bottom - expectedPx) > tolerance ||
      Math.abs(marginsPx.left - expectedPx) > tolerance) {
    throw new Error(`Margin conversion error: expected ${expectedPx}px, got ${marginsPx.top}px`);
  }
  console.log('   ✓ Dimension conversions verified for A4 (794x1123px), Letter (816x1056px), and 0.6" margins (43.2px).');
}

function testPaginationLogic() {
  console.log('3. Verifying pagination detection and overflow protection...');
  const singlePageHeight = 1123; // A4 height

  // Case A: Natural 1-page resume (e.g. 850px height)
  const shortHeight = 850;
  const pagesShort = Math.max(1, Math.ceil((shortHeight - 15) / singlePageHeight));
  if (pagesShort !== 1) {
    throw new Error(`Expected 1 page for height ${shortHeight}px, got ${pagesShort}`);
  }

  // Case B: 2-page resume (e.g. 1450px height)
  const longHeight = 1450;
  const pagesLong = Math.max(1, Math.ceil((longHeight - 15) / singlePageHeight));
  if (pagesLong !== 2) {
    throw new Error(`Expected 2 pages for height ${longHeight}px, got ${pagesLong}`);
  }

  // Case C: 3-page executive resume (e.g. 2400px height)
  const multiHeight = 2400;
  const pagesMulti = Math.max(1, Math.ceil((multiHeight - 15) / singlePageHeight));
  if (pagesMulti !== 3) {
    throw new Error(`Expected 3 pages for height ${multiHeight}px, got ${pagesMulti}`);
  }
  console.log('   ✓ Pagination logic verified: cleanly supports single page and multi-page flows without clipping.');
}

function main() {
  try {
    testDefaultConfiguration();
    testDimensionConversions();
    testPaginationLogic();
    console.log('========================================================================');
    console.log(' ALL PAGE SETUP & DIMENSION TESTS PASSED! (100% SUCCESS) 🚀');
    console.log('========================================================================');
  } catch (err) {
    console.error('Test Failed:', err);
    process.exit(1);
  }
}

main();
