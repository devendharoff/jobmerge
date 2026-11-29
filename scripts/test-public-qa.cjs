const puppeteer = require('puppeteer-core');
const fs = require('fs');
const path = require('path');

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const TARGET_URL = process.env.TARGET_URL || 'https://www.jobmerge.in/';
const SCREENSHOT_DIR = path.resolve('c:\\Users\\deven\\.gemini\\antigravity\\brain\\cf33b6d2-0230-4d1f-9ab8-e569b0db5e5e\\scratch');

if (!fs.existsSync(SCREENSHOT_DIR)) {
  fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
}

async function runQaAudit() {
  console.log('=== STARTING CHROME QA AUDIT OF JOBMERGE ===');
  console.log(`Target: ${TARGET_URL}`);
  console.log(`Chrome: ${CHROME_PATH}`);

  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: true, // we can run headless or new headless
    defaultViewport: { width: 1440, height: 900 },
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage']
  });

  const page = await browser.newPage();
  
  // Track console errors
  const consoleErrors = [];
  page.on('console', msg => {
    if (msg.type() === 'error') {
      consoleErrors.push(msg.text());
    }
  });

  page.on('pageerror', err => {
    consoleErrors.push(`[PAGE ERROR] ${err.toString()}`);
  });

  try {
    // 1. Load Homepage
    console.log('\n--- 1. Testing Homepage & Hero Section ---');
    await page.goto(TARGET_URL, { waitUntil: 'networkidle2', timeout: 30000 });
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, '01_homepage.png'), fullPage: false });

    const pageTitle = await page.title();
    console.log(`Page Title: "${pageTitle}"`);

    // Check Hero Headline
    const heroHeadline = await page.evaluate(() => {
      const h1 = document.querySelector('h1');
      return h1 ? h1.innerText.replace(/\s+/g, ' ').trim() : null;
    });
    console.log(`Hero H1: "${heroHeadline}"`);
    const hasCorrectHeadline = heroHeadline && heroHeadline.includes('Build smarter, apply faster, get hired');
    console.log(`Headline check passed: ${hasCorrectHeadline}`);

    // Check absence of old search inputs
    const searchInputsCount = await page.evaluate(() => {
      const inputs = Array.from(document.querySelectorAll('input'));
      return inputs.filter(inp => {
        const ph = (inp.placeholder || '').toLowerCase();
        return ph.includes('job title') || ph.includes('location');
      }).length;
    });
    console.log(`Old search inputs count (expected 0): ${searchInputsCount}`);

    // Check Auto-Apply Sources
    const autoApplyHeading = await page.evaluate(() => {
      const headings = Array.from(document.querySelectorAll('h2, h3, p, span, div'));
      const found = headings.find(el => el.innerText && el.innerText.includes('Auto-Apply Sources'));
      return found ? found.innerText.trim() : null;
    });
    console.log(`Auto-Apply Section Heading found: "${autoApplyHeading}"`);

    // 2. Test Resume Navigation & Showcase
    console.log('\n--- 2. Testing Resume Showcase & Filter Chips ---');
    const resumeNavBtn = await page.evaluate(() => {
      const links = Array.from(document.querySelectorAll('nav a, header a, nav button, header button'));
      const resumeLink = links.find(l => l.innerText && l.innerText.trim() === 'Resume');
      if (resumeLink) {
        resumeLink.click();
        return true;
      }
      return false;
    });
    console.log(`Clicked Resume Nav: ${resumeNavBtn}`);
    await new Promise(r => setTimeout(r, 1000));
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, '02_resume_showcase.png'), fullPage: false });

    // Check Resume Showcase Categories
    const categories = await page.evaluate(() => {
      const showcase = document.getElementById('resume-templates-showcase');
      if (!showcase) return null;
      const buttons = Array.from(showcase.querySelectorAll('button'));
      return buttons.map(b => b.innerText.trim()).filter(Boolean);
    });
    console.log(`Resume Category Buttons:`, categories);

    // Click on a category (e.g. "Creative & Design" or "Tech & Engineering")
    const filteredCardsCount = await page.evaluate(() => {
      const showcase = document.getElementById('resume-templates-showcase');
      if (!showcase) return 0;
      const techBtn = Array.from(showcase.querySelectorAll('button')).find(b => b.innerText.includes('Tech & Engineering'));
      if (techBtn) techBtn.click();
      return 1;
    });
    await new Promise(r => setTimeout(r, 800));

    // Test clicking "Create Your First Resume" / CTA button on a template card
    console.log('\n--- 3. Testing Resume Template Card CTA & Auth Modal ---');
    const ctaClicked = await page.evaluate(() => {
      const showcase = document.getElementById('resume-templates-showcase');
      if (!showcase) return false;
      const cta = showcase.querySelector('button.bg-primary, button[class*="bg-primary"], a[href="#"]');
      const allButtons = Array.from(showcase.querySelectorAll('button, a'));
      const templateCta = allButtons.find(b => b.innerText && (b.innerText.includes('Use Template') || b.innerText.includes('Create Your')));
      if (templateCta) {
        templateCta.click();
        return templateCta.innerText.trim();
      }
      return false;
    });
    console.log(`Clicked Template CTA: "${ctaClicked}"`);
    await new Promise(r => setTimeout(r, 1000));
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, '03_auth_modal_triggered.png'), fullPage: false });

    // Check if Auth modal opened and has guest option
    const authModalState = await page.evaluate(() => {
      const modal = document.querySelector('[role="dialog"], .fixed.inset-0, [class*="fixed inset-0"]');
      if (!modal) return null;
      const guestBtn = Array.from(modal.querySelectorAll('button, a')).find(b => b.innerText && b.innerText.toLowerCase().includes('guest'));
      return {
        title: modal.querySelector('h2, h3')?.innerText || 'No title',
        guestOptionText: guestBtn ? guestBtn.innerText.trim() : null
      };
    });
    console.log('Auth Modal State:', authModalState);

    // Close auth modal or click backdrop
    await page.evaluate(() => {
      const closeBtn = document.querySelector('[role="dialog"] button, .fixed.inset-0 button');
      // Look for X button
      const allBtns = Array.from(document.querySelectorAll('button'));
      const xBtn = allBtns.find(b => b.innerText === '✕' || b.innerText === '×' || b.getAttribute('aria-label') === 'Close');
      if (xBtn) xBtn.click();
      else {
        // hit Escape key
        window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
      }
    });
    await page.keyboard.press('Escape');
    await new Promise(r => setTimeout(r, 500));

    // 4. Test Portfolios Catalog & Preview Modal
    console.log('\n--- 4. Testing Portfolios Catalog & Preview Modal ---');
    // Navigate to /portfolios or click Portfolios in Nav
    await page.evaluate(() => {
      const links = Array.from(document.querySelectorAll('nav a, header a, nav button, header button'));
      const portLink = links.find(l => l.innerText && l.innerText.includes('Portfolio'));
      if (portLink) portLink.click();
    });
    await new Promise(r => setTimeout(r, 2000));
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, '04_portfolios_catalog.png'), fullPage: false });

    // Check category pills on Portfolios page
    const portfolioCategories = await page.evaluate(() => {
      const buttons = Array.from(document.querySelectorAll('button'));
      return buttons.map(b => b.innerText.trim()).filter(t => t.includes('(') && t.includes(')'));
    });
    console.log('Portfolio Categories:', portfolioCategories.slice(0, 8));

    // Click "Preview" on the first portfolio card
    console.log('\n--- 5. Testing Portfolio Preview Modal & Decoupled Tabs ---');
    const previewBtnClicked = await page.evaluate(() => {
      const buttons = Array.from(document.querySelectorAll('button'));
      const previewBtn = buttons.find(b => b.innerText && b.innerText.trim() === 'Preview');
      if (previewBtn) {
        previewBtn.click();
        return true;
      }
      return false;
    });
    console.log(`Clicked Portfolio Preview Button: ${previewBtnClicked}`);
    
    // Wait 3 seconds and capture state
    await new Promise(r => setTimeout(r, 3000));
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, '05_portfolio_preview_modal.png'), fullPage: false });

    // Check preview modal tabs: "Interactive Preview", "View Code", "AI Prompt"
    const previewModalTabs = await page.evaluate(() => {
      const buttons = Array.from(document.querySelectorAll('button'));
      const tabTexts = ['Interactive Preview', 'View Code', 'AI Prompt'];
      const foundTabs = buttons.filter(b => tabTexts.some(t => b.innerText && b.innerText.includes(t)));
      return foundTabs.map(b => b.innerText.trim());
    });
    console.log('Preview Modal Tabs Found:', previewModalTabs);

    // Test clicking "View Code" tab
    const codeTabClicked = await page.evaluate(() => {
      const buttons = Array.from(document.querySelectorAll('button'));
      const codeTab = buttons.find(b => b.innerText && b.innerText.includes('View Code'));
      if (codeTab) {
        codeTab.click();
        return true;
      }
      return false;
    });
    console.log(`Clicked "View Code" Tab: ${codeTabClicked}`);
    await new Promise(r => setTimeout(r, 1000));
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, '06_portfolio_code_tab.png'), fullPage: false });

    const codeSnippetVisible = await page.evaluate(() => {
      const pre = document.querySelector('pre, code');
      return pre ? pre.innerText.substring(0, 100) : null;
    });
    console.log(`Code tab snippet visible: ${codeSnippetVisible ? 'YES' : 'NO'}`);

    // Close preview modal via Escape
    await page.keyboard.press('Escape');
    await new Promise(r => setTimeout(r, 1000));

    // 6. Test Sign In Page Rendering
    console.log('\n--- 6. Testing Sign In Route & Blank Screen Prevention ---');
    await page.evaluate(() => {
      const links = Array.from(document.querySelectorAll('a, button'));
      const signIn = links.find(l => l.innerText && l.innerText.trim() === 'Sign in');
      if (signIn) signIn.click();
    });
    await new Promise(r => setTimeout(r, 3000));
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, '07_signin_page.png'), fullPage: false });

    const signInPageState = await page.evaluate(() => {
      const bodyText = document.body.innerText;
      const hasClerk = !!document.querySelector('.cl-rootBox, .cl-signIn-root, [class*="cl-"]');
      const hasBackBtn = bodyText.includes('Back to JobMerge');
      const hasLoading = bodyText.includes('Loading secure sign-in') || !!document.querySelector('.animate-spin');
      return { hasClerk, hasBackBtn, hasLoading, previewText: bodyText.substring(0, 150) };
    });
    console.log('Sign In Page State:', signInPageState);

    console.log('\n=== QA AUDIT COMPLETED SUCCESSFULLY ===');
    console.log(`Screenshots saved to: ${SCREENSHOT_DIR}`);
    if (consoleErrors.length > 0) {
      console.log(`Observed Console Errors (${consoleErrors.length}):`, consoleErrors.slice(0, 5));
    } else {
      console.log('No severe console errors observed!');
    }

  } catch (err) {
    console.error('Audit execution error:', err);
  } finally {
    await browser.close();
  }
}

runQaAudit();
