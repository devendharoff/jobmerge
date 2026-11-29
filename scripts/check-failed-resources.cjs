const puppeteer = require('puppeteer-core');
const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const TARGET_URL = process.env.TARGET_URL || 'https://www.jobmerge.in/';

async function checkFailedResources() {
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: true,
    args: ['--no-sandbox']
  });
  const page = await browser.newPage();
  const failedUrls = [];

  page.on('response', resp => {
    if (resp.status() >= 400) {
      failedUrls.push({ url: resp.url(), status: resp.status() });
    }
  });

  await page.goto(TARGET_URL, { waitUntil: 'networkidle2' });
  console.log('Failed URLs on homepage:', failedUrls);
  await browser.close();
}

checkFailedResources();
