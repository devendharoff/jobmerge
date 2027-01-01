// greenhouse-crawler.js - Greenhouse.io ATS Auto-Applier Engine
(function() {
  console.log('[JobMerge Extension] Greenhouse Crawler Loaded');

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
      updateHud('cancelled', 'Greenhouse Auto-Applier stopped');
    } else if (message.action === 'PAUSE_CRAWLING') {
      isPaused = true;
      updateHud('paused', 'Greenhouse Auto-Applier paused');
    } else if (message.action === 'RESUME_CRAWLING') {
      isPaused = false;
      updateHud('filling_form', 'Greenhouse Auto-Applier resumed');
    }
  });

  chrome.storage.local.get(['isApplying', 'isPaused'], async (data) => {
    isPaused = !!data.isPaused;
    if (!data.isApplying || !formEngine) return;

    isCrawling = true;
    ctx = await formEngine.loadCandidateContext();
    autoFillGreenhouseForm();
  });

  async function autoFillGreenhouseForm() {
    if (!shouldContinue() || !ctx) return;

    await window.JobMergeObstructionGuard?.clearObstructions();
    const challenge = antiBot?.detectBotChallenge?.();
    if (challenge) {
      updateHud('needs_user_input', `${challenge}. Complete check and click Resume.`);
      return;
    }

    const title = document.querySelector('.app-title, h1.app-title, h1')?.textContent?.trim() || 'Software Engineer';
    const company =
      document.querySelector('.company-name')?.textContent?.trim() ||
      document.querySelector('.logo img[alt]')?.getAttribute('alt') ||
      'Company';
    const jobId = `greenhouse-${window.location.pathname.replace(/[^a-z0-9]+/gi, '-')}`;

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

    const jobDescription = document.querySelector('#content, .job-description, main')?.innerText?.slice(0, 4000) || '';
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
    updateHud('filling_form', `Auto-filling Greenhouse form for ${title}...`, { currentJob: { title, company } });
    if (antiBot?.humanDelay) await antiBot.humanDelay(900, 1800, shouldContinue);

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

    if (antiBot?.humanDelay) await antiBot.humanDelay(900, 1600, shouldContinue);
    const submitBtn = document.querySelector('input#submit_app, button#submit_app, button[type="submit"]');
    if (!submitBtn || submitBtn.disabled) {
      updateHud('needs_user_input', 'Submit button unavailable — please review form.');
      return;
    }

    updateHud('submitting', `Submitting Greenhouse application for ${title}...`, { currentJob: { title, company } });
    submitBtn.click();

    const appRecord = {
      id: `${jobId}-${Date.now()}`,
      jobId,
      title,
      company,
      location: ctx.personalInfo.city || 'Remote',
      platform: 'Greenhouse',
      appliedOn: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      status: 'Applied',
      resumeUsed: ctx.personalInfo.targetResumeName || 'Resume.pdf',
      jobLink: window.location.href || '#'
    };

    formEngine.recordAndSyncApplication(appRecord, ctx.hostUrl, ctx.apiToken, ctx.userEmail);
    updateHud('syncing', `Submitted Greenhouse application for ${title}`, { currentJob: { title, company } });
  }
})();
