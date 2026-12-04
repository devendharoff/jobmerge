// workatastartup-crawler.js - Y Combinator (Work at a Startup) Human-Paced Auto-Applier
(function() {
  console.log('[JobMerge Extension] Work at a Startup (YC) Crawler Loaded');

  const antiBot = window.JobMergeAntiBot;
  let isCrawling = false;
  let isPaused = false;
  let appliedCount = 0;
  let targetLimit = 15;
  let personalInfo = {};
  let hostUrl = 'http://localhost:3000';
  let userEmail = '';
  let visitedKeys = new Set();

  function shouldContinue() {
    return isCrawling && !isPaused;
  }

  function setYCState(state, meta = {}) {
    chrome.storage.local.set({
      currentState: state,
      currentJob: meta.currentJob || null,
      appliedCount
    });

    if (window.JobMergeHUD && typeof window.JobMergeHUD.updateState === 'function') {
      window.JobMergeHUD.updateState(state, {
        ...meta,
        applied: appliedCount,
        limit: targetLimit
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
      setYCState('cancelled', { log: 'Work at a Startup Auto-Applier stopped' });
    } else if (message.action === 'PAUSE_CRAWLING') {
      isPaused = true;
      setYCState('paused', { log: 'Work at a Startup Auto-Applier paused' });
    } else if (message.action === 'RESUME_CRAWLING') {
      isPaused = false;
      setYCState('scanning', { log: 'Work at a Startup Auto-Applier resumed' });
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
            startYCCrawler();
          })
          .catch(() => {
            personalInfo = data.candidateInfo || { firstName: '', lastName: '', experienceYears: '2' };
            startYCCrawler();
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

  async function startYCCrawler() {
    const guard = window.JobMergeObstructionGuard;
    guard?.startObserver({
      onHardBlocker: async () => {
        isPaused = true;
        chrome.storage.local.set({ isPaused: true, currentState: 'needs_user_input' });
        await waitIfPaused();
      }
    });

    setYCState('scanning', { log: 'Scanning YC Work at a Startup listings...' });
    await antiBot.humanDelay(2000, 3600, shouldContinue);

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

      const jobRows = Array.from(document.querySelectorAll('.jobs-list .job-listing, div[data-job-id], .company-jobs .job'));
      let processedAnyOnPass = false;

      for (let i = 0; i < jobRows.length && isCrawling && appliedCount < targetLimit; i++) {
        if (!(await waitIfPaused())) break;

        try {
          const challenge = antiBot.detectBotChallenge();
          if (challenge) {
            isPaused = true;
            chrome.storage.local.set({ isPaused: true, currentState: 'needs_user_input' });
            setYCState('needs_user_input', { log: `${challenge}. Solve and click Resume.` });
            await waitIfPaused();
          }

          const row = jobRows[i];
          const title = row.querySelector('a[href*="/jobs/"], .job-name, h3, h4')?.textContent?.trim() || 'Startup Role';
          const company = row.closest('.company-card')?.querySelector('.company-name, h2')?.textContent?.trim() || 'YC Startup';
          const key = `${title}::${company}`;
          if (visitedKeys.has(key)) continue;
          visitedKeys.add(key);
          processedAnyOnPass = true;
          emptyScrollAttempts = 0;

          await guard?.clearObstructions();
          await antiBot.humanScroll(row, shouldContinue);

          const applyBtn = Array.from(row.querySelectorAll('button, a')).find(el =>
            /^apply$/i.test((el.textContent || '').trim()) || /apply now/i.test(el.textContent || '')
          );
          if (!applyBtn) continue;

          setYCState('evaluating', { currentJob: { title, company }, log: `Applying to ${title} at ${company} (${appliedCount}/${targetLimit})` });
          await antiBot.humanDelay(900, 1800, shouldContinue);
          await (guard ? guard.safeClick(applyBtn, { shouldContinue }) : Promise.resolve(applyBtn.click()));
          await antiBot.humanDelay(1600, 3000, shouldContinue);

          const modal = document.querySelector('[role="dialog"], .modal, form');
          if (modal) {
            const noteBox = modal.querySelector('textarea');
            if (noteBox && !noteBox.value?.trim()) {
              const pitch = `Hi ${company} team — excited to apply for ${title}. I bring ${personalInfo.experienceYears || '3'}+ years of hands-on engineering experience and thrive in fast-paced startup teams.`;
              await antiBot.humanType(noteBox, pitch, shouldContinue);
            }

            await antiBot.humanDelay(1000, 2000, shouldContinue);
            const submitBtn = modal.querySelector('button[type="submit"], input[type="submit"]');
            if (submitBtn && !submitBtn.disabled) {
              submitBtn.click();
              await antiBot.humanDelay(1600, 2600, shouldContinue);
              await guard?.clearObstructions();

              appliedCount++;
              const appRecord = {
                id: `yc-${Date.now()}`,
                jobId: `yc-${Date.now()}`,
                title,
                company,
                location: personalInfo.city || 'Remote',
                platform: 'Work at a Startup',
                appliedOn: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
                status: 'Applied',
                resumeUsed: personalInfo.targetResumeName || 'Resume.pdf',
                jobLink: window.location.href || '#'
              };

              chrome.runtime.sendMessage({ action: 'JOB_APPLIED', appliedCount, title, company, platform: 'Work at a Startup', record: appRecord });

              fetch(`${hostUrl}/api/auto-apply/sync`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  appliedCount,
                  log: `Applied on YC Work at a Startup: "${title} | ${company}"`,
                  jobTitle: title,
                  company,
                  platform: 'Work at a Startup',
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
                  setYCState('cooldown', {
                    log: `Rate Limit Guard: resting between batches (${timeStr} remaining)`,
                    cooldownRemaining: timeStr
                  });
                }
              });
            }
          }
        } catch (err) {
          guard?.notifyUser(`Obstacle on YC listing (${err.message}) — skipping to continue (${appliedCount}/${targetLimit}).`, 'evaluating');
          await antiBot.humanDelay(1200, 2200, shouldContinue);
        }
      }

      if (!isCrawling || appliedCount >= targetLimit) break;

      if (!processedAnyOnPass) {
        emptyScrollAttempts++;
        window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
        await antiBot.humanDelay(2500, 4200, shouldContinue);
        if (emptyScrollAttempts >= 3) {
          isPaused = true;
          chrome.storage.local.set({ isPaused: true, currentState: 'needs_user_input' });
          guard?.notifyUser(
            `Applied ${appliedCount}/${targetLimit}. No more YC jobs loaded — adjust filters or scroll and click Resume.`,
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
      setYCState('completed', { log: `Completed ${appliedCount}/${targetLimit} YC Work at a Startup applications.` });
    }
  }
})();
