// lever-crawler.js - Lever.co ATS Auto-Applier Engine
(function() {
  console.log('[JobMerge Extension] Lever Crawler Loaded');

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
          autoFillLeverForm();
        })
        .catch(() => {
          personalInfo = { firstName: 'Applicant', lastName: 'Candidate', phone: '9876543210' };
          autoFillLeverForm();
        });
    }
  });

  async function autoFillLeverForm() {
    showNotification('Auto-filling Lever application form...', 'info');

    const nameInput = document.querySelector('input[name="name"]');
    if (nameInput) fillInput(nameInput, `${personalInfo.firstName || 'Applicant'} ${personalInfo.lastName || 'Candidate'}`);

    const emailInput = document.querySelector('input[name="email"]');
    if (emailInput) fillInput(emailInput, personalInfo.email || userEmail || 'candidate@example.com');

    const phoneInput = document.querySelector('input[name="phone"]');
    if (phoneInput) fillInput(phoneInput, personalInfo.phone || '9876543210');

    const orgInput = document.querySelector('input[name="org"]');
    if (orgInput) fillInput(orgInput, personalInfo.company || 'Tech Solutions');

    const linkedinInput = document.querySelector('input[name="urls[LinkedIn]"]');
    if (linkedinInput) fillInput(linkedinInput, personalInfo.linkedIn || 'https://linkedin.com/in/candidate');

    const submitBtn = document.querySelector('button#btn-submit, button[type="submit"]');
    if (submitBtn) {
      showNotification('Submitting Lever Application...', 'success');
      const title = document.querySelector('.posting-headline h2, h2.posting-headline, h2')?.textContent?.trim() || 'Software Engineer';
      const company = document.querySelector('.main-header-logo img[alt]')?.getAttribute('alt') || 'Company';

      submitBtn.click();
      chrome.runtime.sendMessage({ action: 'JOB_APPLIED', title, company });

      fetch(`${hostUrl}/api/auto-apply/sync`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          appliedCount: 1,
          log: `✅ Applied on Lever: "${title} | ${company}"`,
          jobTitle: title,
          company: company,
          platform: 'lever',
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
    banner.textContent = `🚀 JobMerge Lever ATS: ${text}`;
  }
})();
