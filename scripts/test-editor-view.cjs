const puppeteer = require('puppeteer-core');
const fs = require('fs');
const path = require('path');

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const TARGET_URL = 'http://localhost:3005';
const SCREENSHOT_DIR = path.resolve('c:\\Users\\deven\\.gemini\\antigravity\\brain\\cf33b6d2-0230-4d1f-9ab8-e569b0db5e5e\\scratch');

async function testEditorView() {
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: true,
    defaultViewport: { width: 1440, height: 900 },
    args: ['--no-sandbox']
  });

  const page = await browser.newPage();
  try {
    await page.goto(TARGET_URL, { waitUntil: 'networkidle2' });
    
    // Open modal and enter guest mode
    await page.evaluate(() => {
      document.getElementById('hero-create-resume-btn')?.click();
    });
    await new Promise(r => setTimeout(r, 800));

    await page.evaluate(() => {
      const buttons = Array.from(document.querySelectorAll('button'));
      const guestBtn = buttons.find(b => b.innerText && b.innerText.includes('Try Resume Builder as Guest'));
      guestBtn?.click();
    });
    await new Promise(r => setTimeout(r, 1500));

    // Click "Edit" on the resume card
    console.log('Clicking Edit button on resume card...');
    await page.evaluate(() => {
      const buttons = Array.from(document.querySelectorAll('button'));
      const editBtn = buttons.find(b => b.innerText && b.innerText.trim() === 'Edit');
      editBtn?.click();
    });
    await new Promise(r => setTimeout(r, 2000));

    // Capture screenshot of the full Editor view
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, '10_resume_full_editor_view.png'), fullPage: false });

    // Verify Editor buttons & controls
    const editorControls = await page.evaluate(() => {
      const allButtons = Array.from(document.querySelectorAll('button, a'));
      const texts = allButtons.map(b => (b.innerText || b.getAttribute('title') || '').trim()).filter(Boolean);
      return {
        controlsCount: texts.length,
        hasExportPDF: texts.some(t => t.toLowerCase().includes('pdf')),
        hasExportDocx: texts.some(t => t.toLowerCase().includes('docx')),
        hasScore: document.body.innerText.includes('ATS') || document.body.innerText.includes('Score'),
        sampleControls: texts.filter(t => t.length < 25).slice(0, 30)
      };
    });
    console.log('Editor Controls State:', editorControls);

  } finally {
    await browser.close();
  }
}

testEditorView();
