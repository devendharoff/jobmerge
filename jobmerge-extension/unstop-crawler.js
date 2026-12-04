// unstop-crawler.js - Resilient Unstop Auto-Applier with Registration Modal Handling, Category 1 & 2 Support & MV3 Keepalive
(function() {
  console.log('[JobMerge Extension] Enhanced Unstop Crawler Loaded');

  let isCrawling = false;
  let isPaused = false;
  let appliedCount = 0;
  let failedCount = 0;
  let skippedCount = 0;
  let targetLimit = 15;
  let personalInfo = {};
  let hostUrl = 'http://localhost:3000';
  let apiToken = '';
  let userEmail = '';
  let visitedJobIds = new Set();
  let skipRequested = false;

  // Keepalive Port
  let keepalivePort = null;
  function ensureKeepalivePort() {
    try {
      if (!keepalivePort && chrome?.runtime?.connect) {
        keepalivePort = chrome.runtime.connect({ name: 'jobmerge-crawler-keepalive' });
        keepalivePort.onDisconnect.addListener(() => {
          keepalivePort = null;
          setTimeout(ensureKeepalivePort, 2000);
        });
        setInterval(() => {
          if (keepalivePort) {
            try { keepalivePort.postMessage({ action: 'HEARTBEAT_PING' }); } catch (_) {}
          }
        }, 10000);
      }
    } catch (_) {}
  }
  ensureKeepalivePort();

  window.addEventListener('JOBMERGE_SKIP_CURRENT_JOB', () => {
    skipRequested = true;
  });

  function setUnstopState(newState, meta = {}) {
    if (window.JobMergeHUD && typeof window.JobMergeHUD.updateState === 'function') {
      window.JobMergeHUD.updateState(newState, {
        ...meta,
        applied: appliedCount,
        limit: targetLimit,
        failed: failedCount,
        skipped: skippedCount
      });
    }
    chrome.runtime.sendMessage({
      action: 'STATE_TRANSITION',
      state: newState,
      currentJob: meta.currentJob || null,
      log: meta.log || '',
      keywords: meta.keywords || null,
      matchScore: meta.matchScore || null
    }).catch(() => {});
  }

  chrome.runtime.onMessage.addListener((message) => {
    if (message.action === 'STOP_CRAWLING' || message.action === 'STOP_BOT') {
      isCrawling = false;
      isPaused = false;
      chrome.storage.local.set({ isApplying: false });
      showNotification('Unstop Auto-Applier Stopped', 'info');
      setUnstopState('cancelled', { log: 'Unstop auto-applier stopped by user' });
    } else if (message.action === 'PAUSE_CRAWLING' || message.action === 'PAUSE_BOT') {
      isPaused = true;
      setUnstopState('paused', { log: 'Unstop auto-applier paused' });
    } else if (message.action === 'RESUME_CRAWLING' || message.action === 'RESUME_BOT') {
      isPaused = false;
      isCrawling = true;
      setUnstopState('scanning', { log: 'Resuming Unstop auto-applier' });
    }
  });

  chrome.storage.local.get(['isApplying', 'appLimit', 'appliedCount', 'failedCount', 'skippedCount', 'backendUrl', 'userEmail', 'apiToken', 'candidateInfo'], (data) => {
    if (data.backendUrl) hostUrl = data.backendUrl;
    if (data.appLimit) targetLimit = data.appLimit;
    if (data.userEmail) userEmail = data.userEmail;
    if (data.apiToken) apiToken = data.apiToken;
    if (typeof data.appliedCount === 'number') appliedCount = data.appliedCount;
    if (typeof data.failedCount === 'number') failedCount = data.failedCount;
    if (typeof data.skippedCount === 'number') skippedCount = data.skippedCount;

    if (data.isApplying) {
      isCrawling = true;
      if (data.candidateInfo) {
        applyCandidateProfile(data.candidateInfo);
        startUnstopCrawler();
      } else {
        fetchWithTimeout(`${hostUrl}/api/user/profile`, {
          headers: apiToken ? { 'Authorization': `Bearer ${apiToken}` } : {}
        }, 3500)
          .then(r => r.json())
          .then(profile => {
            applyCandidateProfile(profile);
            startUnstopCrawler();
          })
          .catch(() => {
            applyCandidateProfile({});
            startUnstopCrawler();
          });
      }
    }
  });

  function applyCandidateProfile(p) {
    personalInfo = {
      firstName: p.firstName || "Applicant",
      lastName: p.lastName || "Candidate",
      phone: p.phone || "",
      city: p.city || "Bengaluru, India",
      experienceYears: p.experienceYears || "3",
      desiredSalary: p.desiredSalary || "1200000",
      skills: Array.isArray(p.skills) ? p.skills : ['React', 'JavaScript', 'TypeScript', 'Node.js'],
      resumeStrategy: p.resumeStrategy || "single_master",
      targetResumeName: p.targetResumeName || p.resumeFilename || ""
    };
    if (window.JobMergeHUD && typeof window.JobMergeHUD.setStrategy === 'function') {
      window.JobMergeHUD.setStrategy(personalInfo.resumeStrategy || 'single_master');
    }
  }

  function extractUnstopJobDescription(card) {
    const descEl = card.querySelector('.opportunity_details, .brief, .desc, p');
    return descEl ? descEl.innerText.trim() : '';
  }

  async function handleUnstopRegistrationModal(title, company, tailoredPayload = null) {
    const modal = document.querySelector('.unstop-modal, .dialog-box, div[role="dialog"], .reg-form-container');
    if (!modal) return true;

    setUnstopState('filling_form', {
      currentJob: { title, company },
      log: `Completing Unstop registration for "${title}"...`
    });

    const inputs = modal.querySelectorAll('input:not([type="hidden"]), textarea');
    inputs.forEach(input => {
      const ph = (input.placeholder || input.name || '').toLowerCase();
      if (ph.includes('phone') || ph.includes('mobile')) {
        input.value = personalInfo.phone;
        input.dispatchEvent(new Event('input', { bubbles: true }));
      } else if (ph.includes('college') || ph.includes('institute')) {
        input.value = "Institute of Technology";
        input.dispatchEvent(new Event('input', { bubbles: true }));
      } else if (ph.includes('year') || ph.includes('batch')) {
        input.value = "2024";
        input.dispatchEvent(new Event('input', { bubbles: true }));
      }
    });

    // Check for resume upload input in modal
    const fileInput = modal.querySelector('input[type="file"]');
    if (fileInput && tailoredPayload && tailoredPayload.pdfBase64) {
      try {
        const byteCharacters = atob(tailoredPayload.pdfBase64);
        const byteNumbers = new Array(byteCharacters.length);
        for (let i = 0; i < byteCharacters.length; i++) byteNumbers[i] = byteCharacters.charCodeAt(i);
        const byteArray = new Uint8Array(byteNumbers);
        const blob = new Blob([byteArray], { type: 'application/pdf' });
        const file = new File([blob], tailoredPayload.filename || 'Tailored_Resume.pdf', { type: 'application/pdf' });
        const dt = new DataTransfer();
        dt.items.add(file);
        fileInput.files = dt.files;
        fileInput.dispatchEvent(new Event('change', { bubbles: true }));
        await delay(1000);
      } catch (_) {}
    }

    // Submit modal
    const submitBtn = modal.querySelector('button[type="submit"], button.btn-primary, button.submit_btn, button[class*="submit"]');
    if (submitBtn) {
      submitBtn.click();
      await delay(2000);
    }

    return true;
  }

  async function startUnstopCrawler() {
    setUnstopState('scanning', { log: 'Starting Unstop auto-applier...' });
    showNotification('Starting Unstop Auto-Applier...', 'info');
    await delay(2000);

    while (isCrawling && appliedCount < targetLimit) {
      while (isPaused && isCrawling) {
        await delay(1000);
      }
      if (!isCrawling) break;

      const opportunityCards = Array.from(document.querySelectorAll('.single_opportunity, .opportunity_card, article, div[class*="opportunity-card"]'));
      if (opportunityCards.length === 0) {
        setUnstopState('scanning', { log: 'Searching for Unstop opportunities...' });
        await delay(3000);
        continue;
      }

      let nextCard = null;
      for (const card of opportunityCards) {
        const title = card.querySelector('.opportunity_title, h3, h2, a[class*="title"]')?.textContent?.trim() || 'Software Engineer';
        const company = card.querySelector('.organisation, .company_name, span[class*="org"]')?.textContent?.trim() || 'Company';
        const rawId = card.getAttribute('id') || `${encodeURIComponent(title)}-${encodeURIComponent(company)}`.toLowerCase();
        const stableId = `us-${rawId}`;

        if (!visitedJobIds.has(stableId)) {
          nextCard = { card, title, company, stableId };
          break;
        }
      }

      if (!nextCard) {
        // Scroll down or next
        window.scrollBy({ top: 600, behavior: 'smooth' });
        await delay(2500);

        const nextBtn = document.querySelector('a.pagination_next, button[aria-label="Next Page"]');
        if (nextBtn) {
          nextBtn.click();
          setUnstopState('scanning', { log: 'Navigating to next Unstop opportunities page...' });
          await delay(4500);
          continue;
        } else {
          setUnstopState('completed', { log: `Unstop scan complete! Applied: ${appliedCount}/${targetLimit}` });
          isCrawling = false;
          chrome.storage.local.set({ isApplying: false });
          chrome.runtime.sendMessage({ action: 'STOP_BOT' });
          break;
        }
      }

      const { card, title, company, stableId } = nextCard;
      visitedJobIds.add(stableId);
      card.scrollIntoView({ behavior: 'smooth', block: 'center' });

      // Hard Watchdog: No single Unstop job can stall or hang longer than 35 seconds
      const watchdogPromise = new Promise((resolve) => {
        setTimeout(() => resolve({ outcome: 'timed_out', reason: 'Safety limit exceeded (35s speed limit per job)' }), 35000);
      });

      const outcome = await Promise.race([
        processUnstopJobCard(card, title, company, stableId),
        watchdogPromise
      ]);

      if (outcome && outcome.outcome === 'timed_out') {
        console.warn(`[JobMerge Watchdog] Timed out on Unstop job "${title} | ${company}" after 35s. Advancing immediately.`);
        skippedCount++;
        setUnstopState('scanning', {
          currentJob: { title, company },
          log: `⚡ 35s watchdog triggered for "${title}". Advancing to next listing...`
        });
        showNotification(`⚡ Auto-advancing: "${title}" took >35s.`, 'info');
      }

      await delay(2000);
    }

    if (appliedCount >= targetLimit) {
      setUnstopState('completed', { log: `Goal reached! Completed ${appliedCount}/${targetLimit} on Unstop!` });
      showNotification(`Goal reached! Completed ${appliedCount}/${targetLimit} on Unstop!`, 'success');
      isCrawling = false;
      chrome.storage.local.set({ isApplying: false });
    }
  }

  async function processUnstopJobCard(card, title, company, stableId) {
    setUnstopState('evaluating', {
      currentJob: { title, company },
      log: `Evaluating [${appliedCount + 1}/${targetLimit}]: "${title} | ${company}"...`
    });

    const applyBtn = card.querySelector('button.register-btn, button.apply_btn, button[aria-label*="Register"], button[aria-label*="Apply"], a[class*="register"]');
    if (applyBtn && !applyBtn.textContent.toLowerCase().includes('registered')) {
      let tailoredPayload = null;

      if (personalInfo.resumeStrategy === 'tailored_per_job') {
        const jdText = extractUnstopJobDescription(card);
        setUnstopState('extracting_jd', {
          currentJob: { title, company },
          log: `Extracting JD for "${title}"...`
        });
        await delay(400);

        setUnstopState('analyzing_keywords', {
          currentJob: { title, company },
          log: `Analyzing ATS keywords & skills...`
        });

        try {
          const tailorRes = await fetchWithTimeout(`${hostUrl}/api/auto-apply/tailor-for-job`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              ...(apiToken ? { 'Authorization': `Bearer ${apiToken}` } : {})
            },
            body: JSON.stringify({
              jobTitle: title,
              company: company,
              jobDescription: jdText || `${title} at ${company}`,
              masterProfile: personalInfo,
              templateId: 'classic-ats'
            })
          }, 3500);

          if (tailorRes.ok) {
            tailoredPayload = await tailorRes.json();
            setUnstopState('tailoring_resume', {
              currentJob: { title, company },
              keywords: tailoredPayload.extractedKeywords || [],
              matchScore: tailoredPayload.matchScore || 88,
              log: `Tailored resume generated: ${tailoredPayload.filename}`
            });
            await delay(600);
          }
        } catch (_) {}
      }

      setUnstopState('preparing_application', {
        currentJob: { title, company },
        log: `Opening Unstop apply modal for "${title}"...`
      });

      applyBtn.click();
      await delay(1800);

      await handleUnstopRegistrationModal(title, company, tailoredPayload);

      appliedCount++;
      setUnstopState('syncing', {
        currentJob: { title, company },
        log: `✅ Applied on Unstop: "${title} | ${company}"`
      });

      const appRecord = {
        id: `unstop-${Date.now()}`,
        jobId: `unstop-${Date.now()}`,
        title,
        company,
        location: 'Remote',
        platform: 'Unstop',
        appliedOn: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        status: 'Applied',
        resumeUsed: tailoredPayload?.filename || personalInfo.targetResumeName || 'Resume.pdf',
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
        log: `✅ Applied on Unstop: "${title} | ${company}"`,
        jobTitle: title,
        company: company,
        platform: 'Unstop',
        userEmail: userEmail
      };

      fetchWithTimeout(`${hostUrl}/api/auto-apply/sync`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(syncPayload)
      }, 3500).catch(() => {});

      showNotification(`Applied on Unstop! (${appliedCount}/${targetLimit})`, 'success');
      return { outcome: 'submitted' };
    } else {
      skippedCount++;
      setUnstopState('scanning', { log: `Skipping already applied or external: "${title}"` });
      return { outcome: 'skipped', reason: 'Already applied or external' };
    }
  }

  function showNotification(text, type = 'info') {
    console.log(`[JobMerge Unstop] [${type.toUpperCase()}] (${appliedCount}/${targetLimit}): ${text}`);
    const existingBanner = document.getElementById('jobmerge-banner');
    if (existingBanner) existingBanner.remove();
    if (window.JobMergeHUD && typeof window.JobMergeHUD.updateState === 'function') {
      window.JobMergeHUD.updateState('processing', { log: text, applied: appliedCount, limit: targetLimit });
    }
  }

  function fetchWithTimeout(url, options = {}, timeoutMs = 3500) {
    const controller = new AbortController();
    const id = setTimeout(() => controller.abort(), timeoutMs);
    return fetch(url, { ...options, signal: controller.signal })
      .finally(() => clearTimeout(id));
  }

  async function delay(ms) {
    if (!isCrawling) return;
    if (window.JobMergeAntiBot?.detectBotChallenge?.()) {
      isPaused = true;
      setUnstopState('needs_user_input', { log: 'Bot check detected — solve verification and click Resume.' });
      return;
    }
    if (window.JobMergeAntiBot?.humanDelay) {
      await window.JobMergeAntiBot.humanDelay(Math.round(ms * 0.8), Math.round(ms * 1.45), () => isCrawling);
      return;
    }
    return new Promise(resolve => {
      let timer = null;
      let checker = null;
      timer = setTimeout(() => {
        if (checker) clearInterval(checker);
        resolve();
      }, ms);
      checker = setInterval(() => {
        if (!isCrawling) {
          if (timer) clearTimeout(timer);
          if (checker) clearInterval(checker);
          resolve();
        }
      }, 100);
    });
  }
})();
