// naukri-crawler.js - Naukri.com Auto-Applier Engine
(function() {
  console.log('[JobMerge Extension] Naukri Crawler Loaded');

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
      showNotification('Naukri Auto-Applier Stopped', 'info');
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
          startNaukriCrawler();
        })
        .catch(() => {
          personalInfo = { firstName: 'Applicant', lastName: 'Candidate', phone: '9876543210', experienceYears: '3' };
          startNaukriCrawler();
        });
    }
  });

  async function startNaukriCrawler() {
    showNotification('Starting Naukri Auto-Applier...', 'info');
    const applyButtons = document.querySelectorAll('button.apply-button, button#apply-button, .apply-on-company-button, .apply-btn');
    
    for (let i = 0; i < applyButtons.length && isCrawling && appliedCount < targetLimit; i++) {
      const btn = applyButtons[i];
      if (btn && btn.textContent.toLowerCase().includes('apply')) {
        const card = btn.closest('.srp-jobtuple-wrapper, .cust-job-tuple, article') || btn.parentElement;
        const title = card?.querySelector('.title, a[class*="title"]')?.textContent?.trim() || 'Software Engineer';
        const company = card?.querySelector('.comp-name, a[class*="comp-name"]')?.textContent?.trim() || 'Company';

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
            log: `✅ Applied on Naukri: "${title} | ${company}"`,
            jobTitle: title,
            company: company,
            platform: 'naukri',
            userEmail: userEmail
          })
        }).catch(() => {});

        showNotification(`Applied on Naukri! (${appliedCount}/${targetLimit})`, 'success');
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
    banner.textContent = `🚀 JobMerge Naukri: ${text}`;
  }

  function delay(ms) { return new Promise(r => setTimeout(r, ms)); }
})();
