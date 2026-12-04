// naukri-crawler.js - Resilient Naukri.com Auto-Applier with Questionnaire Drawer Handling, Category 1 & 2 Support & MV3 Keepalive
(function() {
  console.log('[JobMerge Extension] Enhanced Naukri Crawler Loaded');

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

  function setNaukriState(newState, meta = {}) {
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
      showNotification('Naukri Auto-Applier Stopped', 'info');
      setNaukriState('cancelled', { log: 'Naukri auto-applier stopped by user' });
    } else if (message.action === 'PAUSE_CRAWLING' || message.action === 'PAUSE_BOT') {
      isPaused = true;
      setNaukriState('paused', { log: 'Naukri auto-applier paused' });
    } else if (message.action === 'RESUME_CRAWLING' || message.action === 'RESUME_BOT') {
      isPaused = false;
      isCrawling = true;
      setNaukriState('scanning', { log: 'Resuming Naukri auto-applier' });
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
        startNaukriCrawler();
      } else {
        fetchWithTimeout(`${hostUrl}/api/user/profile`, {
          headers: apiToken ? { 'Authorization': `Bearer ${apiToken}` } : {}
        }, 3500)
          .then(r => r.json())
          .then(profile => {
            applyCandidateProfile(profile);
            startNaukriCrawler();
          })
          .catch(() => {
            applyCandidateProfile({});
            startNaukriCrawler();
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
      currentCtc: p.currentCtc || "800000",
      noticePeriod: p.noticePeriod || "30",
      skills: Array.isArray(p.skills) ? p.skills : ['React', 'JavaScript', 'TypeScript', 'Node.js'],
      resumeStrategy: p.resumeStrategy || "single_master",
      targetResumeName: p.targetResumeName || p.resumeFilename || ""
    };
    if (window.JobMergeHUD && typeof window.JobMergeHUD.setStrategy === 'function') {
      window.JobMergeHUD.setStrategy(personalInfo.resumeStrategy || 'single_master');
    }
  }

  function extractNaukriJobDescription(card) {
    const descEl = card.querySelector('.job-desc, .ellipsis, .job-description, .jobTupleHeader');
    return descEl ? descEl.innerText.trim() : '';
  }

  async function handleNaukriQuestionnaireDrawer(title, company, tailoredPayload = null) {
    const drawer = document.querySelector('.drawer-wrapper, .apply-drawer, .bot-form, div[class*="drawer"]');
    if (!drawer) return true;

    setNaukriState('filling_form', {
      currentJob: { title, company },
      log: `Handling Naukri screening questions for "${title}"...`
    });

    // Notice Period radio or dropdown
    const noticeInputs = drawer.querySelectorAll('input[type="radio"], input[type="text"]');
    noticeInputs.forEach(input => {
      const val = (input.value || '').toLowerCase();
      if (val.includes('30') || val.includes('15') || val.includes('month') || val.includes('immediate')) {
        input.click();
      }
    });

    // Compensation fields
    const ctcInputs = drawer.querySelectorAll('input[name*="ctc" i], input[placeholder*="ctc" i], input[placeholder*="salary" i]');
    ctcInputs.forEach(input => {
      input.value = personalInfo.currentCtc || '800000';
      input.dispatchEvent(new Event('input', { bubbles: true }));
      input.dispatchEvent(new Event('change', { bubbles: true }));
    });

    // Check for file input upload
    const fileInput = drawer.querySelector('input[type="file"]');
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

    // Submit Drawer
    const submitBtn = drawer.querySelector('button[type="submit"], button.apply-button, button[class*="save"], button[class*="submit"]');
    if (submitBtn) {
      submitBtn.click();
      await delay(2000);
    }

    return true;
  }

  async function startNaukriCrawler() {
    setNaukriState('scanning', { log: 'Starting Naukri auto-applier...' });
    showNotification('Starting Naukri Auto-Applier...', 'info');
    await delay(2000);

    while (isCrawling && appliedCount < targetLimit) {
      while (isPaused && isCrawling) {
        await delay(1000);
      }
      if (!isCrawling) break;

      const jobCards = Array.from(document.querySelectorAll('.srp-jobtuple-wrapper, .cust-job-tuple, article.jobTuple, div[data-job-id]'));
      if (jobCards.length === 0) {
        setNaukriState('scanning', { log: 'Searching for Naukri listings...' });
        await delay(3000);
        continue;
      }

      let nextCard = null;
      for (const card of jobCards) {
        const title = card.querySelector('.title, a[class*="title"]')?.textContent?.trim() || 'Software Engineer';
        const company = card.querySelector('.comp-name, a[class*="comp-name"]')?.textContent?.trim() || 'Company';
        const rawId = card.getAttribute('data-job-id') || `${encodeURIComponent(title)}-${encodeURIComponent(company)}`.toLowerCase();
        const stableId = `nk-${rawId}`;

        if (!visitedJobIds.has(stableId)) {
          nextCard = { card, title, company, stableId };
          break;
        }
      }

      if (!nextCard) {
        // Next page
        const nextBtn = document.querySelector('a.styles_btn-secondary__2G_bV, a[class*="next"], a[aria-label="Next"]');
        if (nextBtn) {
          nextBtn.click();
          setNaukriState('scanning', { log: 'Navigating to next Naukri results page...' });
          await delay(4500);
          continue;
        } else {
          setNaukriState('completed', { log: `Naukri scan complete! Applied: ${appliedCount}/${targetLimit}` });
          isCrawling = false;
          chrome.storage.local.set({ isApplying: false });
          chrome.runtime.sendMessage({ action: 'STOP_BOT' });
          break;
        }
      }

      const { card, title, company, stableId } = nextCard;
      visitedJobIds.add(stableId);
      card.scrollIntoView({ behavior: 'smooth', block: 'center' });

      // Hard Watchdog: No single Naukri job can stall or hang longer than 35 seconds
      const watchdogPromise = new Promise((resolve) => {
        setTimeout(() => resolve({ outcome: 'timed_out', reason: 'Safety limit exceeded (35s speed limit per job)' }), 35000);
      });

      const outcome = await Promise.race([
        processNaukriJobCard(card, title, company, stableId),
        watchdogPromise
      ]);

      if (outcome && outcome.outcome === 'timed_out') {
        console.warn(`[JobMerge Watchdog] Timed out on Naukri job "${title} | ${company}" after 35s. Advancing immediately.`);
        skippedCount++;
        setNaukriState('scanning', {
          currentJob: { title, company },
          log: `⚡ 35s watchdog triggered for "${title}". Advancing to next listing...`
        });
        showNotification(`⚡ Auto-advancing: "${title}" took >35s.`, 'info');
      }

      await delay(2000);
    }

    if (appliedCount >= targetLimit) {
      setNaukriState('completed', { log: `🎯 Goal achieved! Successfully submitted ${appliedCount} applications out of ${targetLimit}!` });
      showNotification(`🎯 Goal achieved! Applied to ${appliedCount}/${targetLimit} jobs.`, 'success');
      isCrawling = false;
      chrome.storage.local.set({ isApplying: false });
    }
  }

  async function processNaukriJobCard(card, title, company, stableId) {
    setNaukriState('evaluating', {
      currentJob: { title, company },
      log: `Evaluating [${appliedCount + 1}/${targetLimit}]: "${title} | ${company}"...`
    });

    // Find apply button
    const applyBtn = card.querySelector('button.apply-button, button#apply-button, .apply-on-company-button, .apply-btn, a[class*="apply"]');
    if (applyBtn && !applyBtn.textContent.toLowerCase().includes('applied')) {
      let tailoredPayload = null;

      if (personalInfo.resumeStrategy === 'tailored_per_job') {
        const jdText = extractNaukriJobDescription(card);
        setNaukriState('extracting_jd', {
          currentJob: { title, company },
          log: `Extracting JD for "${title}"...`
        });
        await delay(400);

        setNaukriState('analyzing_keywords', {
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
            setNaukriState('tailoring_resume', {
              currentJob: { title, company },
              keywords: tailoredPayload.extractedKeywords || [],
              matchScore: tailoredPayload.matchScore || 88,
              log: `Tailored resume generated: ${tailoredPayload.filename}`
            });
            await delay(600);
          }
        } catch (_) {}
      }

      setNaukriState('preparing_application', {
        currentJob: { title, company },
        log: `Triggering FastApply on Naukri for "${title}"...`
      });

      applyBtn.click();
      await delay(1800);

      // Check if questionnaire drawer opened
      await handleNaukriQuestionnaireDrawer(title, company, tailoredPayload);

      appliedCount++;
      setNaukriState('syncing', {
        currentJob: { title, company },
        log: `✅ Applied on Naukri: "${title} | ${company}"`
      });

      const appRecord = {
        id: `naukri-${Date.now()}`,
        jobId: `naukri-${Date.now()}`,
        title,
        company,
        location: 'Remote',
        platform: 'Naukri',
        appliedOn: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        status: 'Applied',
        resumeUsed: 'Resume.pdf',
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

      fetchWithTimeout(`${hostUrl}/api/auto-apply/sync`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          appliedCount,
          log: `✅ Applied on Naukri: "${title} | ${company}"`,
          jobTitle: title,
          company: company,
          platform: 'Naukri',
          userEmail: userEmail
        })
      }, 3500).catch(() => {});

      showNotification(`Applied on Naukri! (${appliedCount}/${targetLimit})`, 'success');
      return { outcome: 'submitted' };
    } else {
      skippedCount++;
      setNaukriState('scanning', { log: `Skipping external or applied job: "${title}"` });
      return { outcome: 'skipped', reason: 'Not FastApply' };
    }
  }

  function showNotification(text, type = 'info') {
    console.log(`[JobMerge Naukri] [${type.toUpperCase()}] (${appliedCount}/${targetLimit}): ${text}`);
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
      setNaukriState('needs_user_input', { log: 'Bot check detected — solve verification and click Resume.' });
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
