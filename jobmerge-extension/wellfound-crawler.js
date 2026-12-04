// wellfound-crawler.js - Wellfound (AngelList Talent) Human-Paced Auto-Applier
(function() {
  console.log('[JobMerge Extension] Wellfound Crawler Loaded');

  const antiBot = window.JobMergeAntiBot;
  let isCrawling = false;
  let isPaused = false;
  let appliedCount = 0;
  let failedCount = 0;
  let skippedCount = 0;
  let targetLimit = 15;
  let personalInfo = {};
  let hostUrl = 'http://localhost:3000';
  let userEmail = '';
  let visitedJobKeys = new Set();

  function shouldContinue() {
    return isCrawling && !isPaused;
  }

  function setWellfoundState(state, meta = {}) {
    chrome.storage.local.set({
      currentState: state,
      currentJob: meta.currentJob || null,
      appliedCount,
      failedCount,
      skippedCount
    });

    if (window.JobMergeHUD && typeof window.JobMergeHUD.updateState === 'function') {
      window.JobMergeHUD.updateState(state, {
        ...meta,
        applied: appliedCount,
        limit: targetLimit,
        failed: failedCount,
        skipped: skippedCount
      });
    }

    chrome.runtime.sendMessage({
      action: 'STATE_TRANSITION',
      state,
      currentJob: meta.currentJob || null,
      log: meta.log || ''
    }).catch(() => {});
  }

  chrome.runtime.onMessage.addListener((message) => {
    if (message.action === 'STOP_CRAWLING' || message.action === 'STOP_BOT' || message.action === 'BOT_STOPPED') {
      isCrawling = false;
      isPaused = false;
      chrome.storage.local.set({ isApplying: false, isPaused: false });
      setWellfoundState('cancelled', { log: 'Wellfound Auto-Applier stopped by user' });
    } else if (message.action === 'PAUSE_CRAWLING') {
      isPaused = true;
      setWellfoundState('paused', { log: 'Wellfound Auto-Applier paused' });
    } else if (message.action === 'RESUME_CRAWLING') {
      isPaused = false;
      setWellfoundState('scanning', { log: 'Wellfound Auto-Applier resumed' });
    }
  });

  chrome.storage.local.get(
    ['isApplying', 'isPaused', 'appLimit', 'appliedCount', 'backendUrl', 'userEmail', 'candidateInfo'],
    (data) => {
      if (data.backendUrl) hostUrl = data.backendUrl;
      if (data.appLimit) targetLimit = data.appLimit;
      if (data.userEmail) userEmail = data.userEmail;
      if (typeof data.appliedCount === 'number') appliedCount = data.appliedCount;
      isPaused = !!data.isPaused;

      if (data.isApplying) {
        isCrawling = true;
        fetch(`${hostUrl}/api/user/profile`)
          .then(r => r.json())
          .then(profile => {
            personalInfo = { ...(data.candidateInfo || {}), ...(profile || {}) };
            if (profile?.email && !userEmail) userEmail = profile.email;
            startWellfoundCrawler();
          })
          .catch(() => {
            personalInfo = data.candidateInfo || { firstName: '', lastName: '', phone: '', experienceYears: '2' };
            startWellfoundCrawler();
          });
      }
    }
  );

  async function waitIfPaused() {
    while (isCrawling && isPaused) {
      await new Promise(r => setTimeout(r, 500));
    }
    return isCrawling;
  }

  async function checkChallengeAndPauseIfNeeded() {
    if (!antiBot) return false;
    const challenge = antiBot.detectBotChallenge();
    if (challenge) {
      isPaused = true;
      chrome.storage.local.set({ isPaused: true, currentState: 'needs_user_input' });
      setWellfoundState('needs_user_input', {
        log: `${challenge}. Please complete verification in the tab and click Resume.`
      });
      await waitIfPaused();
      return true;
    }
    return false;
  }

  async function startWellfoundCrawler() {
    const guard = window.JobMergeObstructionGuard;
    guard?.startObserver({
      onHardBlocker: async () => {
        isPaused = true;
        chrome.storage.local.set({ isPaused: true, currentState: 'needs_user_input' });
        await waitIfPaused();
      }
    });

    setWellfoundState('scanning', { log: 'Scanning Wellfound startup listings...' });
    await antiBot.humanDelay(2000, 3800, shouldContinue);

    const cardSelectors = [
      '[data-test="StartupResult"]',
      'div[class*="styles_component__"] a[href*="/jobs/"]',
      'div[data-test="JobListing"]'
    ];

    let emptyScrollAttempts = 0;

    while (isCrawling && appliedCount < targetLimit) {
      if (!(await waitIfPaused())) break;
      await guard?.clearObstructions({
        onHardBlocker: async () => {
          isPaused = true;
          chrome.storage.local.set({ isPaused: true, currentState: 'needs_user_input' });
          await waitIfPaused();
        }
      });
      await checkChallengeAndPauseIfNeeded();

      const jobCards = Array.from(document.querySelectorAll(cardSelectors.join(', ')));
      let processedAnyOnPass = false;

      for (let i = 0; i < jobCards.length && isCrawling && appliedCount < targetLimit; i++) {
        if (!(await waitIfPaused())) break;

        try {
          const card = jobCards[i];
          const titleEl = card.querySelector('a[href*="/jobs/"], [data-test="job-title"], h2, h3');
          const companyEl = card.querySelector('[data-test="startup-name"], h4, a[href*="/company/"]');
          const title = titleEl?.textContent?.trim() || 'Startup Role';
          const company = companyEl?.textContent?.trim() || 'Startup';
          const jobKey = `${title}::${company}`;

          if (visitedJobKeys.has(jobKey)) continue;
          visitedJobKeys.add(jobKey);
          processedAnyOnPass = true;
          emptyScrollAttempts = 0;

          await guard?.clearObstructions();
          await antiBot.humanScroll(card, shouldContinue);

          setWellfoundState('evaluating', {
            currentJob: { title, company },
            log: `Reviewing ${title} at ${company} (${appliedCount}/${targetLimit})`
          });

          const applyBtn =
            card.querySelector('button[data-test="apply-button"], button[aria-label*="Apply"], button') ||
            document.querySelector('button[data-test="apply-button"], button[aria-label*="Apply now"]');

          if (!applyBtn || !/apply/i.test(applyBtn.textContent || '')) {
            skippedCount++;
            await antiBot.humanDelay(1200, 2400, shouldContinue);
            continue;
          }

          await antiBot.humanDelay(900, 1900, shouldContinue);
          await (guard ? guard.safeClick(applyBtn, { shouldContinue }) : Promise.resolve(applyBtn.click()));
          await antiBot.humanDelay(1800, 3400, shouldContinue);

          if (await checkChallengeAndPauseIfNeeded()) continue;

          setWellfoundState('filling_form', {
            currentJob: { title, company },
            log: `Filling Wellfound application for ${title}`
          });

          const submitted = await fillAndSubmitWellfoundModal(title, company);
          await guard?.clearObstructions();

          if (submitted) {
            appliedCount++;
            const appRecord = {
              id: `wellfound-${Date.now()}`,
              jobId: `wellfound-${Date.now()}`,
              title,
              company,
              location: personalInfo.city || 'Remote',
              platform: 'Wellfound',
              appliedOn: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
              status: 'Applied',
              resumeUsed: personalInfo.targetResumeName || 'Resume.pdf',
              jobLink: window.location.href || '#'
            };

            chrome.runtime.sendMessage({ action: 'JOB_APPLIED', appliedCount, title, company, platform: 'Wellfound', record: appRecord });

            fetch(`${hostUrl}/api/auto-apply/sync`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                appliedCount,
                log: `Applied on Wellfound: "${title} | ${company}"`,
                jobTitle: title,
                company,
                platform: 'Wellfound',
                userEmail
              })
            }).catch(() => {});

            await antiBot.enforceBatchPacing({
              appliedCount,
              batchSize: 5,
              cooldownSeconds: 240,
              minInterAppMs: 5000,
              maxInterAppMs: 11000,
              shouldContinue,
              onCooldownTick: (timeStr) => {
                setWellfoundState('cooldown', {
                  log: `Rate Limit Guard: resting between batches (${timeStr} remaining)`,
                  cooldownRemaining: timeStr
                });
              }
            });
          } else {
            failedCount++;
            guard?.notifyUser(`Could not submit "${title}" at ${company} — skipping to continue target (${appliedCount}/${targetLimit}).`, 'evaluating');
            await antiBot.humanDelay(1800, 3200, shouldContinue);
          }
        } catch (err) {
          failedCount++;
          guard?.notifyUser(`Obstacle on Wellfound card (${err.message}) — continuing (${appliedCount}/${targetLimit}).`, 'evaluating');
          await antiBot.humanDelay(1500, 2600, shouldContinue);
        }
      }

      if (!isCrawling || appliedCount >= targetLimit) break;

      if (!processedAnyOnPass) {
        emptyScrollAttempts++;
        window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
        const nextBtn = document.querySelector('button[aria-label*="Next" i], a[rel="next"], button[data-test="load-more"]');
        if (nextBtn) await guard?.safeClick(nextBtn, { shouldContinue });
        await antiBot.humanDelay(2500, 4200, shouldContinue);

        if (emptyScrollAttempts >= 3) {
          isPaused = true;
          chrome.storage.local.set({ isPaused: true, currentState: 'needs_user_input' });
          guard?.notifyUser(
            `Applied ${appliedCount}/${targetLimit}. No more jobs loaded — load/navigate to more Wellfound listings and click Resume.`,
            'needs_user_input'
          );
          emptyScrollAttempts = 0;
          await waitIfPaused();
        }
      }
    }

    guard?.stopObserver();
    if (isCrawling && appliedCount >= targetLimit) {
      isCrawling = false;
      chrome.storage.local.set({ isApplying: false });
      setWellfoundState('completed', { log: `Completed ${appliedCount}/${targetLimit} Wellfound applications.` });
    }
  }

  async function fillAndSubmitWellfoundModal(title, company) {
    const modal = document.querySelector('[role="dialog"], div[data-test="ApplicationModal"], form');
    if (!modal) return false;

    const textareas = modal.querySelectorAll('textarea');
    for (const ta of textareas) {
      if (!ta.value?.trim()) {
        const note = `Hi ${company} team, I am excited to apply for the ${title} role. I have ${personalInfo.experienceYears || '3'}+ years of relevant experience and would love to contribute.`;
        await antiBot.humanType(ta, note, shouldContinue);
      }
    }

    const inputs = modal.querySelectorAll('input[type="text"], input[type="email"], input[type="tel"], input[type="url"]');
    for (const input of inputs) {
      if (input.value?.trim()) continue;
      const hint = (input.name || input.id || input.placeholder || '').toLowerCase();
      let val = '';
      if (hint.includes('first')) val = personalInfo.firstName || '';
      else if (hint.includes('last')) val = personalInfo.lastName || '';
      else if (hint.includes('phone') || hint.includes('tel')) val = personalInfo.phone || '';
      else if (hint.includes('linkedin')) val = personalInfo.linkedinUrl || '';
      else if (hint.includes('website') || hint.includes('portfolio')) val = personalInfo.websiteUrl || '';
      if (val) {
        await antiBot.humanType(input, val, shouldContinue);
      }
    }

    await antiBot.humanDelay(1100, 2200, shouldContinue);

    const submitBtn = modal.querySelector('button[type="submit"], button[data-test="submit-application"]');
    if (submitBtn && !submitBtn.disabled) {
      submitBtn.click();
      await antiBot.humanDelay(1600, 2800, shouldContinue);
      return true;
    }
    return false;
  }
})();
