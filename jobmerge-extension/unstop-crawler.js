// unstop-crawler.js - Unstop Auto-Applier Engine
(function() {
  console.log('[JobMerge Extension] Unstop Crawler Loaded');

  let isCrawling = false;
  let appliedCount = 0;
  let targetLimit = 15;
  let personalInfo = {};
  let hostUrl = 'http://localhost:3000';

  let userEmail = '';

  chrome.runtime.onMessage.addListener((message) => {
    if (message.action === 'STOP_CRAWLING' || message.action === 'STOP_BOT') {
      isCrawling = false;
      chrome.storage.local.set({ isApplying: false });
      showNotification('Unstop Auto-Applier Stopped', 'info');
    }
  });

  chrome.storage.local.get(['isApplying', 'appLimit', 'appliedCount', 'backendUrl', 'userEmail'], (data) => {
    if (data.backendUrl) hostUrl = data.backendUrl;
    if (data.appLimit) targetLimit = data.appLimit;
    if (data.userEmail) userEmail = data.userEmail;
    if (typeof data.appliedCount === 'number') appliedCount = data.appliedCount;

    if (data.isApplying) {
      isCrawling = true;
      fetch(`${hostUrl}/api/user/profile`)
        .then(r => r.json())
        .then(profile => {
          personalInfo = profile;
          if (profile.email && !userEmail) userEmail = profile.email;
          startUnstopCrawler();
        })
        .catch(() => {
          personalInfo = { firstName: 'Applicant', lastName: 'Candidate', phone: '9876543210' };
          startUnstopCrawler();
        });
    }
  });

  async function startUnstopCrawler() {
    showNotification('Starting Unstop Auto-Applier...', 'info');
    const registerBtns = document.querySelectorAll('button.register-btn, button.apply_btn, button[aria-label*="Register"], button[aria-label*="Apply"]');

    for (let i = 0; i < registerBtns.length && isCrawling && appliedCount < targetLimit; i++) {
      const btn = registerBtns[i];
      if (btn) {
        const card = btn.closest('.single_opportunity, .opportunity_card, article') || btn.parentElement;
        const title = card?.querySelector('.opportunity_title, h3, h2')?.textContent?.trim() || 'Software Engineer';
        const company = card?.querySelector('.organisation, .company_name, span')?.textContent?.trim() || 'Company';

        btn.click();
        await delay(1500);

        appliedCount++;
        chrome.storage.local.set({ appliedCount });
        chrome.runtime.sendMessage({ action: 'JOB_APPLIED', appliedCount, title, company });

        fetch(`${hostUrl}/api/auto-apply/sync`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            appliedCount,
            log: `✅ Applied on Unstop: "${title} | ${company}"`,
            jobTitle: title,
            company: company,
            platform: 'unstop',
            userEmail: userEmail
          })
        }).catch(() => {});

        showNotification(`Applied on Unstop! (${appliedCount}/${targetLimit})`, 'success');
        await delay(2000);
      }
    }
  }

  function showNotification(text, type = 'info') {
    let banner = document.getElementById('jobmerge-banner');
    if (!banner) {
      banner = document.createElement('div');
      banner.id = 'jobmerge-banner';
      banner.style.position = 'fixed';
      banner.style.top = '20px';
      banner.style.right = '20px';
      banner.style.zIndex = '999999';
      banner.style.padding = '12px 20px';
      banner.style.borderRadius = '14px';
      banner.style.fontFamily = 'system-ui, sans-serif';
      banner.style.fontSize = '13px';
      banner.style.fontWeight = 'bold';
      banner.style.background = type === 'success' ? '#ecfdf5' : '#eff6ff';
      banner.style.color = type === 'success' ? '#047857' : '#1d4ed8';
      banner.style.border = '1px solid ' + (type === 'success' ? '#a7f3d0' : '#bfdbfe');
      document.body.appendChild(banner);
    }
    banner.textContent = `🚀 JobMerge Unstop: ${text}`;
  }

  function delay(ms) { return new Promise(r => setTimeout(r, ms)); }
})();
