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
          personalInfo = { firstName: '', lastName: '', phone: '', experienceYears: '2' };
          startGlassdoorCrawler();
        });
    }
  });

  async function startGlassdoorCrawler() {
    const guard = window.JobMergeObstructionGuard;
    guard?.startObserver();
    showNotification('Starting Glassdoor Auto-Applier...', 'info');
    const visitedGlassdoor = new Set();
    let emptyPasses = 0;

    while (isCrawling && appliedCount < targetLimit) {
      await guard?.clearObstructions();
      const jobCards = document.querySelectorAll('li[data-test="job-listing"], .JobCard_jobCard__vgkgB, div[id^="job-"]');
      let progressed = false;

      for (let i = 0; i < jobCards.length && isCrawling && appliedCount < targetLimit; i++) {
        try {
          const card = jobCards[i];
          const title = card.querySelector('[data-test="job-title"], .JobCard_jobTitle___daqi, a[id^="job-title-"]')?.textContent?.trim() || 'Software Engineer';
          const company = card.querySelector('[data-test="emp-name"], .EmployerProfile_compactEmployerName__LE242, span')?.textContent?.trim() || 'Company';
          const key = `${title}::${company}`;
          if (visitedGlassdoor.has(key)) continue;
          visitedGlassdoor.add(key);
          progressed = true;
          emptyPasses = 0;

          await guard?.clearObstructions();
          await (guard ? guard.safeClick(card, { shouldContinue: () => isCrawling }) : Promise.resolve(card.click()));
          await delay(2000);

          const easyApplyBtn = document.querySelector('button[aria-label*="Easy Apply"], button.EasyApplyButton, button[data-easy-apply="true"]');
          if (!easyApplyBtn) {
            console.log(`[JobMerge Glassdoor] Skipping "${title} | ${company}" — external employer redirect.`);
            showNotification(`Skipping external job: ${title}`, 'info');
            await delay(1500);
            continue;
          }

          await (guard ? guard.safeClick(easyApplyBtn, { shouldContinue: () => isCrawling }) : Promise.resolve(easyApplyBtn.click()));
          await delay(1500);

          const submitted = await solveGlassdoorForm();
          await guard?.clearObstructions();
          if (submitted) {
            appliedCount++;

            const appRecord = {
              id: `glassdoor-${Date.now()}`,
              jobId: `glassdoor-${Date.now()}`,
              title,
              company,
              location: 'Remote',
              platform: 'Glassdoor',
              appliedOn: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
              status: 'Applied',
              resumeUsed: personalInfo.targetResumeName || 'Resume.pdf',
              jobLink: window.location.href || '#'
            };

            chrome.storage.local.get(['appliedJobsHistory'], (res) => {
              const history = Array.isArray(res.appliedJobsHistory) ? res.appliedJobsHistory : [];
              if (!history.some(h => h.id === appRecord.id || (h.title === appRecord.title && h.company === appRecord.company))) {
                history.unshift(appRecord);
                chrome.storage.local.set({ appliedCount, appliedJobsHistory: history });
              } else {
                chrome.storage.local.set({ appliedCount });
              }
            });

            chrome.runtime.sendMessage({ action: 'JOB_APPLIED', appliedCount, title, company, record: appRecord });

            const syncPayload = {
              appliedCount,
              log: `✅ Applied on Glassdoor: "${title} | ${company}"`,
              jobTitle: title,
              company: company,
              platform: 'Glassdoor',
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

            showNotification(`Applied on Glassdoor! (${appliedCount}/${targetLimit})`, 'success');
            if (window.JobMergeAntiBot?.enforceBatchPacing) {
              await window.JobMergeAntiBot.enforceBatchPacing({
                appliedCount,
                batchSize: 5,
                cooldownSeconds: 240,
                minInterAppMs: 4500,
                maxInterAppMs: 9500,
                shouldContinue: () => isCrawling,
                onCooldownTick: (timeStr) => showNotification(`Rate Limit Guard: resting (${timeStr} remaining)`, 'info')
              });
            } else {
              await delay(2000);
            }
          }
        } catch (err) {
          guard?.notifyUser(`Obstacle on Glassdoor job (${err.message}) — skipping to continue (${appliedCount}/${targetLimit}).`, 'evaluating');
          await delay(1500);
        }
      }

      if (!isCrawling || appliedCount >= targetLimit) break;
      if (!progressed) {
        emptyPasses++;
        const nextBtn = document.querySelector('button[data-test="pagination-next"], button[aria-label="Next"]');
        if (nextBtn) {
          await guard?.safeClick(nextBtn, { shouldContinue: () => isCrawling });
          await delay(3000);
        } else {
          window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
          await delay(2500);
        }
        if (emptyPasses >= 3) {
          guard?.notifyUser(`Applied ${appliedCount}/${targetLimit}. No more Glassdoor jobs loaded — navigate/scroll for more results.`, 'needs_user_input');
          break;
        }
      }
    }
    guard?.stopObserver();
  }

  async function solveGlassdoorForm() {
    const modal = document.querySelector('.modal_content, .job-apply-modal');
    if (!modal) return false;

    const inputs = modal.querySelectorAll('input[type="text"], input[type="email"], input[type="tel"]');
    for (const input of inputs) {
      const name = (input.name || input.id || input.placeholder || '').toLowerCase();
      let val = '';
      if (name.includes('first')) val = personalInfo.firstName || 'Applicant';
      else if (name.includes('last')) val = personalInfo.lastName || 'Candidate';
      else if ((name.includes('phone') || name.includes('tel')) && personalInfo.phone) val = personalInfo.phone;

      if (val) {
        if (window.JobMergeAntiBot?.humanType) {
          await window.JobMergeAntiBot.humanType(input, val, () => isCrawling);
        } else {
          input.value = val;
          input.dispatchEvent(new Event('input', { bubbles: true }));
        }
      }
    }

    const submitBtn = modal.querySelector('button[type="submit"], button.apply-submit');
    if (submitBtn) {
      submitBtn.click();
      await delay(1500);
      return true;
    }
    return false;
  }

  function showNotification(text, type = 'info') {
    console.log(`[JobMerge Glassdoor] [${type.toUpperCase()}]: ${text}`);
    const existingBanner = document.getElementById('jobmerge-banner');
    if (existingBanner) existingBanner.remove();
    if (window.JobMergeHUD && typeof window.JobMergeHUD.updateState === 'function') {
      window.JobMergeHUD.updateState('processing', { log: text, applied: appliedCount, limit: targetLimit });
    }
  }

  async function delay(ms) {
    if (window.JobMergeAntiBot?.detectBotChallenge?.()) {
      isCrawling = false;
      showNotification('Bot check detected — paused for manual verification', 'warn');
      return;
    }
    if (window.JobMergeAntiBot?.humanDelay) {
      await window.JobMergeAntiBot.humanDelay(Math.round(ms * 0.8), Math.round(ms * 1.45), () => isCrawling);
      return;
    }
    return new Promise(r => setTimeout(r, ms));
  }
})();
