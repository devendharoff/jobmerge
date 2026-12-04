// ashby-crawler.js - Ashby ATS (jobs.ashbyhq.com) Human-Paced Auto-Applier
(function() {
  console.log('[JobMerge Extension] Ashby Crawler Loaded');

  const antiBot = window.JobMergeAntiBot;
  let isCrawling = false;
  let isPaused = false;
  let personalInfo = {};
  let hostUrl = 'http://localhost:3000';
  let userEmail = '';

  function shouldContinue() {
    return isCrawling && !isPaused;
  }

  function updateHud(state, log) {
    if (window.JobMergeHUD && typeof window.JobMergeHUD.updateState === 'function') {
      window.JobMergeHUD.updateState(state, { log });
    }
  }

  chrome.runtime.onMessage.addListener((message) => {
    if (message.action === 'STOP_CRAWLING' || message.action === 'STOP_BOT' || message.action === 'BOT_STOPPED') {
      isCrawling = false;
      isPaused = false;
      updateHud('cancelled', 'Ashby Auto-Applier stopped');
    } else if (message.action === 'PAUSE_CRAWLING') {
      isPaused = true;
      updateHud('paused', 'Ashby Auto-Applier paused');
    } else if (message.action === 'RESUME_CRAWLING') {
      isPaused = false;
      updateHud('filling_form', 'Ashby Auto-Applier resumed');
    }
  });

  chrome.storage.local.get(['isApplying', 'isPaused', 'backendUrl', 'userEmail', 'candidateInfo'], (data) => {
    if (data.backendUrl) hostUrl = data.backendUrl;
    if (data.userEmail) userEmail = data.userEmail;
    isPaused = !!data.isPaused;

    if (data.isApplying) {
      isCrawling = true;
      fetch(`${hostUrl}/api/user/profile`)
        .then(r => r.json())
        .then(profile => {
          personalInfo = { ...(data.candidateInfo || {}), ...(profile || {}) };
          if (profile?.email && !userEmail) userEmail = profile.email;
          autoFillAshbyForm();
        })
        .catch(() => {
          personalInfo = data.candidateInfo || { firstName: '', lastName: '', phone: '' };
          autoFillAshbyForm();
        });
    }
  });

  async function autoFillAshbyForm() {
    if (!shouldContinue()) return;

    await window.JobMergeObstructionGuard?.clearObstructions();
    const challenge = antiBot?.detectBotChallenge();
    if (challenge) {
      updateHud('needs_user_input', `${challenge}. Complete check and click Resume.`);
      return;
    }

    await antiBot.humanDelay(1400, 2600, shouldContinue);

    // Click "Apply for this job" tab/button if on job description view
    const applyTabBtn = Array.from(document.querySelectorAll('a, button')).find(el =>
      /apply for this job/i.test(el.textContent || '')
    );
    if (applyTabBtn) {
      await antiBot.humanScroll(applyTabBtn, shouldContinue);
      applyTabBtn.click();
      await antiBot.humanDelay(1500, 2700, shouldContinue);
    }

    updateHud('filling_form', 'Auto-filling Ashby application form...');

    const fullName = `${personalInfo.firstName || 'Applicant'} ${personalInfo.lastName || 'Candidate'}`.trim();
    const fields = document.querySelectorAll('input[type="text"], input[type="email"], input[type="tel"], input[type="url"], textarea');

    for (const el of fields) {
      if (!shouldContinue()) return;
      if (el.value?.trim()) continue;

      const labelEl = el.id ? document.querySelector(`label[for="${CSS.escape(el.id)}"]`) : el.closest('label');
      const hint = `${el.name || ''} ${el.id || ''} ${el.placeholder || ''} ${labelEl?.textContent || ''}`.toLowerCase();

      let val = '';
      if (hint.includes('first')) val = personalInfo.firstName || '';
      else if (hint.includes('last')) val = personalInfo.lastName || '';
      else if (hint.includes('name')) val = fullName;
      else if (hint.includes('email')) val = personalInfo.email || userEmail || '';
      else if (hint.includes('phone') || hint.includes('tel')) val = personalInfo.phone || '';
      else if (hint.includes('linkedin')) val = personalInfo.linkedinUrl || personalInfo.linkedIn || '';
      else if (hint.includes('website') || hint.includes('portfolio') || hint.includes('github')) val = personalInfo.websiteUrl || '';
      else if (hint.includes('location') || hint.includes('city')) val = personalInfo.city || '';

      if (val) {
        await antiBot.humanScroll(el, shouldContinue);
        await antiBot.humanType(el, val, shouldContinue);
      }
    }

    await antiBot.humanDelay(1200, 2200, shouldContinue);

    const submitBtn = Array.from(document.querySelectorAll('button[type="submit"], button')).find(b =>
      /submit application/i.test(b.textContent || '')
    );

    if (submitBtn && !submitBtn.disabled && shouldContinue()) {
      const title = document.querySelector('h1')?.textContent?.trim() || 'Role';
      const company = document.title.split('@')[1]?.trim() || window.location.pathname.split('/')[1] || 'Company';

      submitBtn.click();
      await antiBot.humanDelay(1600, 2800, shouldContinue);

      const appRecord = {
        id: `ashby-${Date.now()}`,
        jobId: `ashby-${Date.now()}`,
        title,
        company,
        location: personalInfo.city || 'Remote',
        platform: 'Ashby',
        appliedOn: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        status: 'Applied',
        resumeUsed: personalInfo.targetResumeName || 'Resume.pdf',
        jobLink: window.location.href || '#'
      };

      chrome.runtime.sendMessage({ action: 'JOB_APPLIED', title, company, platform: 'Ashby', record: appRecord });

      fetch(`${hostUrl}/api/auto-apply/sync`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          appliedCount: 1,
          log: `Applied on Ashby: "${title} | ${company}"`,
          jobTitle: title,
          company,
          platform: 'Ashby',
          userEmail
        })
      }).catch(() => {});

      updateHud('syncing', `Submitted Ashby application for ${title}`);
    }
  }
})();
