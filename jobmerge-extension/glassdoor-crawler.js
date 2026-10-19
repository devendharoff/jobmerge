// glassdoor-crawler.js - Glassdoor Auto-Applier Engine
(function() {
  console.log('[JobMerge Extension] Glassdoor Crawler Loaded');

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
      showNotification('Glassdoor Auto-Applier Stopped', 'info');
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
          startGlassdoorCrawler();
        })
        .catch(() => {
          personalInfo = { firstName: 'Applicant', lastName: 'Candidate', phone: '9876543210', experienceYears: '3' };
          startGlassdoorCrawler();
        });
    }
  });

  async function startGlassdoorCrawler() {
    showNotification('Starting Glassdoor Auto-Applier...', 'info');
    const jobCards = document.querySelectorAll('li[data-test="job-listing"], .JobCard_jobCard__vgkgB, div[id^="job-"]');
    
    for (let i = 0; i < jobCards.length && isCrawling && appliedCount < targetLimit; i++) {
      const card = jobCards[i];
      card.scrollIntoView({ behavior: 'smooth', block: 'center' });
      card.click();
      await delay(2000);

      const title = card.querySelector('[data-test="job-title"], .JobCard_jobTitle___daqi, a[id^="job-title-"]')?.textContent?.trim() || 'Software Engineer';
      const company = card.querySelector('[data-test="emp-name"], .EmployerProfile_compactEmployerName__LE242, span')?.textContent?.trim() || 'Company';

      const easyApplyBtn = document.querySelector('button[aria-label*="Easy Apply"], button.EasyApplyButton, button[data-easy-apply="true"]');
      if (!easyApplyBtn) {
        console.log(`[JobMerge Glassdoor] Skipping "${title} | ${company}" — external employer redirect.`);
        showNotification(`Skipping external job: ${title}`, 'info');
        await delay(1500);
        continue;
      }

      easyApplyBtn.click();
      await delay(1500);

      const submitted = await solveGlassdoorForm();
      if (submitted) {
        appliedCount++;
        chrome.storage.local.set({ appliedCount });
        chrome.runtime.sendMessage({ action: 'JOB_APPLIED', appliedCount, title, company });

        fetch(`${hostUrl}/api/auto-apply/sync`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            appliedCount,
            log: `✅ Applied on Glassdoor: "${title} | ${company}"`,
            jobTitle: title,
            company: company,
            platform: 'glassdoor',
            userEmail: userEmail
          })
        }).catch(() => {});

        showNotification(`Applied on Glassdoor! (${appliedCount}/${targetLimit})`, 'success');
        await delay(2000);
      }
    }
  }

  async function solveGlassdoorForm() {
    const modal = document.querySelector('.modal_content, .job-apply-modal');
    if (!modal) return false;

    const inputs = modal.querySelectorAll('input[type="text"], input[type="email"], input[type="tel"]');
    inputs.forEach(input => {
      const name = (input.name || input.id || input.placeholder || '').toLowerCase();
      if (name.includes('first')) input.value = personalInfo.firstName || 'Applicant';
      if (name.includes('last')) input.value = personalInfo.lastName || 'Candidate';
      if (name.includes('phone') || name.includes('tel')) input.value = personalInfo.phone || '9876543210';
      input.dispatchEvent(new Event('input', { bubbles: true }));
    });

    const submitBtn = modal.querySelector('button[type="submit"], button.apply-submit');
    if (submitBtn) {
      submitBtn.click();
      await delay(1500);
      return true;
    }
    return false;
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
    banner.textContent = `🚀 JobMerge Glassdoor: ${text}`;
  }

  function delay(ms) { return new Promise(r => setTimeout(r, ms)); }
})();
