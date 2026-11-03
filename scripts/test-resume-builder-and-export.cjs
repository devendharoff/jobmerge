const puppeteer = require('puppeteer-core');
const fs = require('fs');
const path = require('path');

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const TARGET_URL = 'http://localhost:3005';
const SCREENSHOT_DIR = path.resolve('c:\\Users\\deven\\.gemini\\antigravity\\brain\\cf33b6d2-0230-4d1f-9ab8-e569b0db5e5e\\scratch');

async function testResumeBuilderFlow() {
  console.log('=== TESTING RESUME BUILDER & EXPORT FLOW IN CHROME ===');
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: true,
    defaultViewport: { width: 1440, height: 900 },
    args: ['--no-sandbox']
  });

  const page = await browser.newPage();
  const networkErrors = [];

  page.on('response', resp => {
    if (resp.status() >= 400) {
      networkErrors.push({ url: resp.url(), status: resp.status() });
    }
  });

  try {
    // 1. Load Homepage
    console.log('1. Loading Homepage...');
    await page.goto(TARGET_URL, { waitUntil: 'networkidle2' });
    console.log(`Network 4xx/5xx errors on initial load: ${networkErrors.length}`);
    if (networkErrors.length > 0) {
      console.log('Errors:', networkErrors);
    }

    // 2. Click "Create Your ATS-Friendly Job-Ready Resume"
    console.log('2. Clicking "Create Your ATS-Friendly Job-Ready Resume" in hero...');
    await page.evaluate(() => {
      const heroBtn = document.getElementById('hero-create-resume-btn');
      if (heroBtn) heroBtn.click();
    });
    await new Promise(r => setTimeout(r, 1000));

    // 3. Click "Try Resume Builder as Guest (Instant Access)"
    console.log('3. Clicking "Try Resume Builder as Guest (Instant Access)" in modal...');
    const guestBtnClicked = await page.evaluate(() => {
      const buttons = Array.from(document.querySelectorAll('button'));
      const guestBtn = buttons.find(b => b.innerText && b.innerText.includes('Try Resume Builder as Guest'));
      if (guestBtn) {
        guestBtn.click();
        return true;
      }
      return false;
    });
    console.log(`Guest button clicked: ${guestBtnClicked}`);
    await new Promise(r => setTimeout(r, 2000));

    // Take screenshot of Resume Studio
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, '08_resume_studio_guest_view.png'), fullPage: false });

    // 4. Verify Resume Studio elements
    console.log('4. Verifying Resume Studio & Editor components...');
    const studioState = await page.evaluate(() => {
      const bodyText = document.body.innerText;
      const hasEditor = bodyText.includes('Resume') || bodyText.includes('Template');
      const buttons = Array.from(document.querySelectorAll('button')).map(b => b.innerText.trim()).filter(Boolean);
      return {
        hasEditor,
        buttonsSnippet: buttons.slice(0, 20)
      };
    });
    console.log('Studio state:', studioState);

    // Look for DOCX / PDF export buttons or template picker
    console.log('5. Checking Export & Template controls...');
    const exportControls = await page.evaluate(() => {
      const allButtons = Array.from(document.querySelectorAll('button, a'));
      const docxBtn = allButtons.find(b => (b.innerText || '').toLowerCase().includes('docx') || (b.title || '').toLowerCase().includes('docx'));
      const pdfBtn = allButtons.find(b => (b.innerText || '').toLowerCase().includes('pdf') || (b.title || '').toLowerCase().includes('pdf'));
      const templateBtn = allButtons.find(b => (b.innerText || '').toLowerCase().includes('template'));
      return {
        hasDocxExport: !!docxBtn,
        docxText: docxBtn ? (docxBtn.innerText || docxBtn.title) : null,
        hasPdfExport: !!pdfBtn,
        pdfText: pdfBtn ? (pdfBtn.innerText || pdfBtn.title) : null,
        hasTemplatePicker: !!templateBtn,
        templateText: templateBtn ? templateBtn.innerText : null
      };
    });
    console.log('Export & Template Controls:', exportControls);

    await page.screenshot({ path: path.join(SCREENSHOT_DIR, '09_resume_export_controls.png'), fullPage: false });
    console.log('=== TEST COMPLETED SUCCESSFULLY ===');
  } catch (err) {
    console.error('Test error:', err);
  } finally {
    await browser.close();
  }
}

testResumeBuilderFlow();
