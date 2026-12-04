// ziprecruiter-crawler.js

let isCrawling = false;
let jobIndex = 0;
let appliedCount = 0;
let targetLimit = 15;
let currentLimit = 30;
let personalInfo = {};
let apiToken = '';
let hostUrl = 'http://localhost:3000';

function isLocalHostUrl(url) {
  return /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?(\/|$)/i.test(url || '');
}

// Listen for stop command
chrome.runtime.onMessage.addListener((message) => {
  if (message.action === 'STOP_CRAWLING') {
    isCrawling = false;
    showNotification('JobMerge Auto-Applier Stopped', 'info');
  }
});

let userEmail = '';

// Load saved configuration dynamically
chrome.storage.local.get(['isApplying', 'appLimit', 'appliedCount', 'searchKeyword', 'apiToken', 'backendUrl', 'userEmail'], (data) => {
  if (data.apiToken) apiToken = data.apiToken;
  if (data.backendUrl) hostUrl = data.backendUrl;
  if (data.userEmail) userEmail = data.userEmail;
  if (typeof data.appliedCount === 'number') appliedCount = data.appliedCount;

  if (data.isApplying) {
    isCrawling = true;
    currentLimit = data.appLimit || 30;
    targetLimit = currentLimit;
    
    // Fetch profile data from Web Server using Auth Header
    fetch(`${hostUrl}/api/user/profile`, {
      headers: apiToken ? { 'Authorization': `Bearer ${apiToken}` } : {}
    })
      .then(r => r.json())
      .then(profileData => {
        if (profileData.email && !userEmail) userEmail = profileData.email;
        personalInfo = {
          firstName: profileData.firstName || "Applicant",
          lastName: profileData.lastName || "Candidate",
          phone: profileData.phone || "",
          city: profileData.city || "San Francisco, CA",
          experienceYears: profileData.experienceYears || "3",
          desiredSalary: profileData.desiredSalary || "120000"
        };
        startCrawler();
      })
      .catch(() => {
        personalInfo = {
          firstName: "Applicant",
          lastName: "Candidate",
          phone: "",
          city: "San Francisco, CA"
        };
        startCrawler();
      });
  }
});

function showNotification(text, type = 'info') {
  console.log(`[JobMerge ZipRecruiter] [${type.toUpperCase()}] (${appliedCount}/${targetLimit}): ${text}`);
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
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function startCrawler() {
  const guard = window.JobMergeObstructionGuard;
  guard?.startObserver();
  showNotification('Starting ZipRecruiter crawler...', 'info');
  await delay(2000);
  
  while (isCrawling) {
    try {
      await guard?.clearObstructions();
      const jobCards = document.querySelectorAll('.job_content, .job_result, .job_card');
      if (jobCards.length === 0) {
        showNotification('No ZipRecruiter job listings found.', 'warn');
        await delay(5000);
        continue;
      }

      if (jobIndex >= jobCards.length) {
        showNotification('Reached the end of ZipRecruiter page.', 'info');
        const nextBtn = document.querySelector('a.next_page, a[aria-label="Next Page"]');
        if (nextBtn) {
          await (guard ? guard.safeClick(nextBtn, { shouldContinue: () => isCrawling }) : Promise.resolve(nextBtn.click()));
          jobIndex = 0;
          await delay(5000);
        } else {
          guard?.notifyUser(`Reached end of ZipRecruiter results before target limit (${currentLimit}). Navigate to more jobs to continue.`, 'needs_user_input');
          isCrawling = false;
          break;
        }
        continue;
      }

      const card = jobCards[jobIndex];
      card.scrollIntoView({ behavior: 'smooth', block: 'center' });
      
      const title = card.querySelector('.job_title, h2')?.textContent?.trim() || 'Unknown Title';
      const company = card.querySelector('.name, .company')?.textContent?.trim() || 'Unknown Company';
      
      // Look for Quick Apply button inside card
      const quickApplyBtn = card.querySelector('.quick_apply, a.button-quick-apply, button.quick-apply');
      if (quickApplyBtn) {
        showNotification(`Quick Applying to "${title} | ${company}"...`, 'success');
        await (guard ? guard.safeClick(quickApplyBtn, { shouldContinue: () => isCrawling }) : Promise.resolve(quickApplyBtn.click()));
        await guard?.clearObstructions();

        const appRecord = {
          id: `ziprecruiter-${Date.now()}`,
          jobId: `ziprecruiter-${Date.now()}`,
          title,
          company,
          location: 'Remote',
          platform: 'ZipRecruiter',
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
          appliedCount: jobIndex + 1,
          status: 'Applying',
          log: `✅ Successfully Quick Applied on ZipRecruiter: "${title} | ${company}"`,
          jobTitle: title,
          company: company,
          platform: 'ZipRecruiter',
          userEmail: userEmail
        };

        fetch(`${hostUrl}/api/auto-apply/sync`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(apiToken ? { 'Authorization': `Bearer ${apiToken}` } : {})
          },
          body: JSON.stringify(syncPayload)
        }).catch(() => {
          if (!isLocalHostUrl(hostUrl)) return;
          const fallback = hostUrl.includes('3000') ? 'http://localhost:3001' : 'http://localhost:3000';
          fetch(`${fallback}/api/auto-apply/sync`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              ...(apiToken ? { 'Authorization': `Bearer ${apiToken}` } : {})
            },
            body: JSON.stringify(syncPayload)
          }).catch(() => {});
        });

        if (window.JobMergeAntiBot?.enforceBatchPacing) {
          await window.JobMergeAntiBot.enforceBatchPacing({
            appliedCount: jobIndex + 1,
            batchSize: 5,
            cooldownSeconds: 240,
            minInterAppMs: 4500,
            maxInterAppMs: 9500,
            shouldContinue: () => isCrawling,
            onCooldownTick: (timeStr) => showNotification(`Rate Limit Guard: resting (${timeStr} remaining)`, 'info')
          });
        } else {
          await delay(3000);
        }
      } else {
        showNotification('Skipping (No Quick Apply)', 'info');
      }

      jobIndex++;
      await delay(2500);
    } catch (loopError) {
      console.error('ZipRecruiter crawler error:', loopError);
      jobIndex++;
      await delay(2000);
    }
  }
}

function dismissPostApplyUpgradePrompts() {
  try {
    const dismissTexts = [
      "not now", "no thanks", "no, thanks", "maybe later", "dismiss", 
      "skip", "cancel", "done", "got it", "close", "no thank you"
    ];

    const clickableElements = document.querySelectorAll('button, a, span, div[role="button"], button[type="button"]');
    for (const el of clickableElements) {
      if (!el || !el.offsetWidth || !el.offsetHeight) continue;
      
      const txt = el.textContent.trim().toLowerCase();
      if (dismissTexts.includes(txt)) {
        const isDialogChild = el.closest('[role="dialog"], [role="alertdialog"], .modal, .popup, .overlay, [aria-modal="true"]');
        if (isDialogChild || txt === 'not now' || txt === 'no thanks' || txt === 'maybe later') {
          console.log(`[JobMerge ZipRecruiter Auto-Dismiss] Clicking '${el.textContent.trim()}' to dismiss popup.`);
          el.click();
          return true;
        }
      }
    }

    const closeSelectors = [
      'button[aria-label="Dismiss"]',
      'button[aria-label="Close"]',
      'button[aria-label="close"]',
      'button[data-test-modal-close-btn]',
      'button.modal__close',
      'button.close-button',
      '[data-testid="close-button"]'
    ];

    for (const selector of closeSelectors) {
      const closeBtns = document.querySelectorAll(selector);
      for (const closeBtn of closeBtns) {
        if (closeBtn && closeBtn.offsetWidth && closeBtn.offsetHeight) {
          console.log(`[JobMerge ZipRecruiter Auto-Dismiss] Clicking Close ('X') icon button.`);
          closeBtn.click();
          return true;
        }
      }
    }
  } catch (e) {}
  return false;
}

// Continuous watcher to automatically dismiss upgrade plan popups and 'X' icons
setInterval(() => {
  if (isCrawling) {
    dismissPostApplyUpgradePrompts();
  }
}, 1500);
