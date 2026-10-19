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
          personalInfo = { firstName: 'Applicant', lastName: 'Candidate', phone: '9876543210' };
          autoFillGreenhouseForm();
        });
    }
  });

  async function autoFillGreenhouseForm() {
    showNotification('Auto-filling Greenhouse application form...', 'info');

    const firstInput = document.querySelector('input#first_name');
    if (firstInput) fillInput(firstInput, personalInfo.firstName || 'Applicant');

    const lastInput = document.querySelector('input#last_name');
    if (lastInput) fillInput(lastInput, personalInfo.lastName || 'Candidate');

    const emailInput = document.querySelector('input#email');
    if (emailInput) fillInput(emailInput, personalInfo.email || userEmail || 'candidate@example.com');

    const phoneInput = document.querySelector('input#phone');
    if (phoneInput) fillInput(phoneInput, personalInfo.phone || '9876543210');

    const submitBtn = document.querySelector('input#submit_app, button#submit_app');
    if (submitBtn) {
      showNotification('Submitting Greenhouse Application...', 'success');
      const title = document.querySelector('.app-title, h1.app-title, h1')?.textContent?.trim() || 'Software Engineer';
      const company = document.querySelector('.company-name, .logo img[alt]')?.getAttribute('alt') || document.querySelector('.company-name')?.textContent?.trim() || 'Company';

      submitBtn.click();
      chrome.runtime.sendMessage({ action: 'JOB_APPLIED', title, company });

      fetch(`${hostUrl}/api/auto-apply/sync`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          appliedCount: 1,
          log: `✅ Applied on Greenhouse: "${title} | ${company}"`,
          jobTitle: title,
          company: company,
          platform: 'greenhouse',
          userEmail: userEmail
        })
      }).catch(() => {});
    }
  }

  function fillInput(el, val) {
    el.value = val;
    el.dispatchEvent(new Event('input', { bubbles: true }));
    el.dispatchEvent(new Event('change', { bubbles: true }));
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
    banner.textContent = `🚀 JobMerge Greenhouse ATS: ${text}`;
  }
})();
