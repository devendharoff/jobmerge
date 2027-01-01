// ashby-crawler.js - Ashby ATS (jobs.ashbyhq.com) Human-Paced Auto-Applier
(function() {
  console.log('[JobMerge Extension] Ashby Crawler Loaded');

  const antiBot = window.JobMergeAntiBot;
  const formEngine = window.JobMergeFormEngine;
  let isCrawling = false;
  let isPaused = false;
  let ctx = null;

  function shouldContinue() {
    return isCrawling && !isPaused;
  }

  function updateHud(state, log, extra = {}) {
    if (window.JobMergeHUD && typeof window.JobMergeHUD.updateState === 'function') {
      window.JobMergeHUD.updateState(state, { log, ...extra });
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

  chrome.storage.local.get(['isApplying', 'isPaused'], async (data) => {
    isPaused = !!data.isPaused;
    if (!data.isApplying || !formEngine) return;

    isCrawling = true;
    ctx = await formEngine.loadCandidateContext();
    autoFillAshbyForm();
  });

  async function autoFillAshbyForm() {
    if (!shouldContinue() || !ctx) return;

    await window.JobMergeObstructionGuard?.clearObstructions();
    const challenge = antiBot?.detectBotChallenge?.();
    if (challenge) {
      updateHud('needs_user_input', `${challenge}. Complete check and click Resume.`);
      return;
    }

    await antiBot.humanDelay(1200, 2200, shouldContinue);

    const title = document.querySelector('h1')?.textContent?.trim() || 'Role';
    const company = document.title.split('@')[1]?.trim() || window.location.pathname.split('/')[1] || 'Company';
    const jobId = `ashby-${window.location.pathname.replace(/[^a-z0-9]+/gi, '-')}`;

    const exclusionReason = formEngine.isCompanyOrKeywordExcluded(
      title,
      company,
      ctx.excludedCompanies,
      ctx.excludedKeywords
    );
    if (exclusionReason) {
      chrome.runtime.sendMessage({ action: 'JOB_SKIPPED', title, company, reason: exclusionReason }).catch(() => {});
      updateHud('scanning', `Skipped: ${exclusionReason}`);
      return;
    }

    if (await formEngine.hasAlreadyApplied(jobId, title, company)) {
      chrome.runtime.sendMessage({ action: 'JOB_SKIPPED', title, company, reason: 'Already applied' }).catch(() => {});
      updateHud('scanning', `Already applied to ${title} at ${company}`);
      return;
    }

    // Click "Apply for this job" tab/button if on job description view
    const applyTabBtn = Array.from(document.querySelectorAll('a, button')).find(el =>
      /apply for this job/i.test(el.textContent || '')
    );
    if (applyTabBtn) {
      await antiBot.humanScroll(applyTabBtn, shouldContinue);
      applyTabBtn.click();
      await antiBot.humanDelay(1400, 2400, shouldContinue);
    }

    const jobDescription = document.querySelector('main, [class*="description"]')?.innerText?.slice(0, 4000) || '';
    updateHud('tailoring_resume', `Preparing resume for ${title}...`, { currentJob: { title, company } });

    await formEngine.attachResumeToInputs(document, {
      hostUrl: ctx.hostUrl,
      apiToken: ctx.apiToken,
      personalInfo: ctx.personalInfo,
      jobTitle: title,
      company,
      jobDescription
    });

    if (!shouldContinue()) return;
    updateHud('filling_form', `Auto-filling Ashby application form for ${title}...`, { currentJob: { title, company } });

    const fillResult = await formEngine.fillFormContainer(document, ctx.personalInfo, {
      hostUrl: ctx.hostUrl,
      apiToken: ctx.apiToken,
      shouldContinue,
      onSensitiveQuestion: async (question) => {
        isPaused = true;
        chrome.storage.local.set({ isPaused: true, currentState: 'needs_user_input' });
        updateHud('needs_user_input', `Manual answer required: "${question.slice(0, 60)}"`);
      }
    });

    if (!fillResult.completed || !shouldContinue()) return;

    await antiBot.humanDelay(1000, 2000, shouldContinue);

    const submitBtn = Array.from(document.querySelectorAll('button[type="submit"], button')).find(b =>
      /submit application/i.test(b.textContent || '')
    );

    if (submitBtn && !submitBtn.disabled && shouldContinue()) {
      updateHud('submitting', `Submitting Ashby application for ${title}...`, { currentJob: { title, company } });
      submitBtn.click();
      await antiBot.humanDelay(1500, 2500, shouldContinue);

      const appRecord = {
        id: `${jobId}-${Date.now()}`,
        jobId,
        title,
        company,
        location: ctx.personalInfo.city || 'Remote',
        platform: 'Ashby',
        appliedOn: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        status: 'Applied',
        resumeUsed: ctx.personalInfo.targetResumeName || 'Resume.pdf',
        jobLink: window.location.href || '#'
      };

      formEngine.recordAndSyncApplication(appRecord, ctx.hostUrl, ctx.apiToken, ctx.userEmail);
      updateHud('syncing', `Submitted Ashby application for ${title}`, { currentJob: { title, company } });
    }
  }
})();
