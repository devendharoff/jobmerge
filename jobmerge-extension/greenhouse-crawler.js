// greenhouse-crawler.js - Greenhouse.io ATS Auto-Applier Engine
(function() {
  console.log('[JobMerge Extension] Greenhouse Crawler Loaded');

  let personalInfo = {};
  let hostUrl = 'http://localhost:3000';

  let userEmail = '';

  chrome.storage.local.get(['isApplying', 'backendUrl', 'userEmail'], (data) => {
    if (data.backendUrl) hostUrl = data.backendUrl;
    if (data.userEmail) userEmail = data.userEmail;

    if (data.isApplying) {
      fetch(`${hostUrl}/api/user/profile`)
        .then(r => r.json())
        .then(profile => {
          personalInfo = profile;
          if (profile.email && !userEmail) userEmail = profile.email;
          autoFillGreenhouseForm();
        })
        .catch(() => {
          personalInfo = { firstName: '', lastName: '', phone: '' };
          autoFillGreenhouseForm();
        });
    }
  });

  async function autoFillGreenhouseForm() {
    await window.JobMergeObstructionGuard?.clearObstructions();
    if (window.JobMergeAntiBot?.detectBotChallenge?.()) {
      showNotification('Bot check detected — paused for manual verification', 'warn');
      return;
    }
    showNotification('Auto-filling Greenhouse application form...', 'info');
    if (window.JobMergeAntiBot?.humanDelay) await window.JobMergeAntiBot.humanDelay(1100, 2200);

    const firstInput = document.querySelector('input#first_name');
    if (firstInput) await fillInput(firstInput, personalInfo.firstName || 'Applicant');

    const lastInput = document.querySelector('input#last_name');
    if (lastInput) await fillInput(lastInput, personalInfo.lastName || 'Candidate');

    const emailInput = document.querySelector('input#email');
    if (emailInput) await fillInput(emailInput, personalInfo.email || userEmail || 'candidate@example.com');

    const phoneInput = document.querySelector('input#phone');
    if (phoneInput && personalInfo.phone) await fillInput(phoneInput, personalInfo.phone);

    if (window.JobMergeAntiBot?.humanDelay) await window.JobMergeAntiBot.humanDelay(1000, 2000);

    const submitBtn = document.querySelector('input#submit_app, button#submit_app');
    if (submitBtn) {
      showNotification('Submitting Greenhouse Application...', 'success');
      const title = document.querySelector('.app-title, h1.app-title, h1')?.textContent?.trim() || 'Software Engineer';
      const company = document.querySelector('.company-name, .logo img[alt]')?.getAttribute('alt') || document.querySelector('.company-name')?.textContent?.trim() || 'Company';

      submitBtn.click();

      const appRecord = {
        id: `greenhouse-${Date.now()}`,
        jobId: `greenhouse-${Date.now()}`,
        title,
        company,
        location: 'Remote',
        platform: 'Greenhouse',
        appliedOn: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        status: 'Applied',
        resumeUsed: personalInfo.targetResumeName || 'Resume.pdf',
        jobLink: window.location.href || '#'
      };

      chrome.storage.local.get(['appliedJobsHistory'], (res) => {
        const history = Array.isArray(res.appliedJobsHistory) ? res.appliedJobsHistory : [];
        if (!history.some(h => h.id === appRecord.id || (h.title === appRecord.title && h.company === appRecord.company))) {
          history.unshift(appRecord);
          chrome.storage.local.set({ appliedJobsHistory: history });
        }
      });

      chrome.runtime.sendMessage({ action: 'JOB_APPLIED', title, company, record: appRecord });

      const syncPayload = {
        appliedCount: 1,
        log: `✅ Applied on Greenhouse: "${title} | ${company}"`,
        jobTitle: title,
        company: company,
        platform: 'Greenhouse',
        userEmail: userEmail
      };

      fetch(`${hostUrl}/api/auto-apply/sync`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(syncPayload)
      }).catch(() => {
        if (!/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?(\/|$)/i.test(hostUrl)) return;
        const fallback = hostUrl.includes('3000') ? 'http://localhost:3001' : 'http://localhost:3000';
        fetch(`${fallback}/api/auto-apply/sync`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(syncPayload)
        }).catch(() => {});
      });
    }
  }

  async function fillInput(el, val) {
    if (window.JobMergeAntiBot?.humanType) {
      await window.JobMergeAntiBot.humanType(el, val);
      return;
    }
    el.value = val;
    el.dispatchEvent(new Event('input', { bubbles: true }));
    el.dispatchEvent(new Event('change', { bubbles: true }));
  }

  function showNotification(text, type = 'info') {
    console.log(`[JobMerge Greenhouse] [${type.toUpperCase()}]: ${text}`);
    const existingBanner = document.getElementById('jobmerge-banner');
    if (existingBanner) existingBanner.remove();
    if (window.JobMergeHUD && typeof window.JobMergeHUD.updateState === 'function') {
      window.JobMergeHUD.updateState('processing', { log: text });
    }
  }
})();
