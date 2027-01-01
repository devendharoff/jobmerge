// ai-form-engine.js - Shared AI Form Solver, Resume Attachment, Deduplication & Backend Sync Engine
(function() {
  if (window.JobMergeFormEngine) return;

  function isLocalHostUrl(url) {
    return /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?(\/|$)/i.test(url || '');
  }

  async function fetchWithTimeout(url, options = {}, timeoutMs = 12000) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      return await fetch(url, { ...options, signal: controller.signal });
    } finally {
      clearTimeout(timer);
    }
  }

  async function postToBackend(hostUrl, path, body, apiToken = '', timeoutMs = 12000) {
    const base = (hostUrl || 'http://localhost:3000').replace(/\/+$/, '');
    const headers = {
      'Content-Type': 'application/json',
      ...(apiToken ? { 'Authorization': `Bearer ${apiToken}` } : {})
    };
    const reqInit = {
      method: 'POST',
      headers,
      body: JSON.stringify(body)
    };

    try {
      return await fetchWithTimeout(`${base}${path}`, reqInit, timeoutMs);
    } catch (err) {
      if (!isLocalHostUrl(base)) throw err;
      const fallback = base.includes('3000') ? base.replace(':3000', ':3001') : base.replace(':3001', ':3000');
      return await fetchWithTimeout(`${fallback}${path}`, reqInit, timeoutMs);
    }
  }

  function loadCandidateContext() {
    return new Promise((resolve) => {
      chrome.storage.local.get([
        'backendUrl',
        'apiToken',
        'userEmail',
        'candidateInfo',
        'resumeStrategy',
        'targetResumeName',
        'resumeBase64',
        'excludedCompanies',
        'excludedKeywords'
      ], async (data) => {
        const hostUrl = data.backendUrl || 'http://localhost:3000';
        const apiToken = data.apiToken || '';
        const localInfo = data.candidateInfo || {};
        let profile = {};

        try {
          const res = await fetchWithTimeout(`${hostUrl.replace(/\/+$/, '')}/api/user/profile`, {
            headers: apiToken ? { 'Authorization': `Bearer ${apiToken}` } : {}
          }, 5000);
          if (res.ok) profile = await res.json();
        } catch (_) {}

        const merged = {
          ...localInfo,
          ...profile,
          targetResumeName: data.targetResumeName || localInfo.targetResumeName || profile.targetResumeName || 'Resume.pdf',
          resumeStrategy: data.resumeStrategy || localInfo.resumeStrategy || 'single_master',
          resumeBase64: data.resumeBase64 || localInfo.resumeBase64 || ''
        };

        resolve({
          hostUrl,
          apiToken,
          userEmail: data.userEmail || merged.email || '',
          personalInfo: merged,
          excludedCompanies: Array.isArray(data.excludedCompanies) ? data.excludedCompanies : [],
          excludedKeywords: Array.isArray(data.excludedKeywords) ? data.excludedKeywords : []
        });
      });
    });
  }

  function isCompanyOrKeywordExcluded(title, company, excludedCompanies = [], excludedKeywords = []) {
    const t = String(title || '').toLowerCase();
    const c = String(company || '').toLowerCase();
    for (const comp of excludedCompanies) {
      const needle = String(comp || '').trim().toLowerCase();
      if (needle && c.includes(needle)) return `Excluded company: ${comp}`;
    }
    for (const kw of excludedKeywords) {
      const needle = String(kw || '').trim().toLowerCase();
      if (needle && t.includes(needle)) return `Excluded keyword: ${kw}`;
    }
    return null;
  }

  function hasAlreadyApplied(jobId, title, company) {
    return new Promise((resolve) => {
      chrome.storage.local.get(['appliedJobsHistory', 'visitedJobIds'], (res) => {
        const history = Array.isArray(res.appliedJobsHistory) ? res.appliedJobsHistory : [];
        const visited = Array.isArray(res.visitedJobIds) ? res.visitedJobIds : [];
        const normTitle = String(title || '').trim().toLowerCase();
        const normComp = String(company || '').trim().toLowerCase();

        if (jobId && visited.includes(jobId)) {
          resolve(true);
          return;
        }
        const dup = history.some(h =>
          (jobId && (h.id === jobId || h.jobId === jobId)) ||
          (normTitle && normComp &&
            String(h.title || '').trim().toLowerCase() === normTitle &&
            String(h.company || '').trim().toLowerCase() === normComp)
        );
        resolve(dup);
      });
    });
  }

  function isSensitiveQuestion(labelText, personalInfo = {}) {
    const q = String(labelText || '').toLowerCase();
    if (!q) return false;

    const configuredAuth = Boolean(personalInfo.legallyAuthorized);
    const configuredVisa = Boolean(personalInfo.requireVisa);

    if ((q.includes('authorized to work') || q.includes('legally authorized') || q.includes('work authorization')) && configuredAuth) {
      return false;
    }
    if ((q.includes('visa') || q.includes('sponsorship')) && configuredVisa) {
      return false;
    }

    const hardSensitivePatterns = [
      'race', 'ethnicity', 'hispanic', 'latino', 'gender', 'sexual orientation',
      'veteran', 'disability', 'disabled', 'protected class',
      'criminal', 'felony', 'conviction', 'background check',
      'signature', 'acknowledge', 'certify that', 'declare that',
      'social security', 'ssn', 'passport', 'national id', 'aadhaar', 'pan card'
    ];

    if (!configuredAuth && (q.includes('authorized to work') || q.includes('legally authorized'))) {
      return true;
    }
    if (!configuredVisa && (q.includes('visa sponsorship') || q.includes('require sponsorship'))) {
      return true;
    }

    return hardSensitivePatterns.some(p => q.includes(p));
  }

  async function solveQuestionWithAI(hostUrl, apiToken, question, options = [], userInfo = {}) {
    if (!question) return '';
    try {
      const res = await postToBackend(hostUrl, '/api/auto-apply/solve', {
        question,
        options,
        userInfo
      }, apiToken, 10000);
      if (!res.ok) return '';
      const data = await res.json();
      return String(data?.answer || '').trim();
    } catch (_) {
      return '';
    }
  }

  function base64ToFile(base64, filename = 'Resume.pdf', mimeType = 'application/pdf') {
    const clean = String(base64 || '').replace(/^data:[^;]+;base64,/, '');
    const binary = atob(clean);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return new File([bytes], filename, { type: mimeType });
  }

  async function attachResumeToInputs(container = document, opts = {}) {
    const {
      hostUrl = 'http://localhost:3000',
      apiToken = '',
      personalInfo = {},
      jobTitle = '',
      company = '',
      jobDescription = ''
    } = opts;

    const fileInputs = Array.from(container.querySelectorAll('input[type="file"]')).filter((input) => {
      const hint = `${input.name || ''} ${input.id || ''} ${input.accept || ''} ${input.getAttribute('aria-label') || ''}`.toLowerCase();
      return !hint.includes('photo') && !hint.includes('avatar') && !hint.includes('cover');
    });

    if (fileInputs.length === 0) return false;

    let pdfBase64 = personalInfo.resumeBase64 || '';
    let filename = personalInfo.targetResumeName || personalInfo.resumeFilename || 'Resume.pdf';

    if (
      (personalInfo.resumeStrategy === 'tailor_per_job' || personalInfo.resumeStrategy === 'per_job_tailored') &&
      jobDescription &&
      jobDescription.length > 40
    ) {
      try {
        const res = await postToBackend(hostUrl, '/api/auto-apply/tailor-for-job', {
          jobTitle,
          company,
          jobDescription,
          masterProfile: personalInfo
        }, apiToken, 15000);
        if (res.ok) {
          const data = await res.json();
          if (data?.pdfBase64 || data?.tailoredResumePdf) {
            pdfBase64 = data.pdfBase64 || data.tailoredResumePdf;
            if (data.filename) filename = data.filename;
          }
        }
      } catch (_) {}
    }

    if (!pdfBase64) return false;

    let attached = false;
    for (const input of fileInputs) {
      try {
        const file = base64ToFile(pdfBase64, filename, 'application/pdf');
        const dt = new DataTransfer();
        dt.items.add(file);
        input.files = dt.files;
        input.dispatchEvent(new Event('input', { bubbles: true }));
        input.dispatchEvent(new Event('change', { bubbles: true }));
        attached = true;
      } catch (_) {}
    }
    return attached;
  }

  function getFieldLabel(el) {
    if (!el) return '';
    if (el.id) {
      try {
        const lbl = document.querySelector(`label[for="${CSS.escape(el.id)}"]`);
        if (lbl?.textContent) return lbl.textContent.trim();
      } catch (_) {}
    }
    const parentLabel = el.closest('label, .field, .application-question, .form-group, [data-qa="question"]');
    if (parentLabel) {
      const clone = parentLabel.cloneNode(true);
      clone.querySelectorAll('input, select, textarea').forEach(n => n.remove());
      const txt = clone.textContent?.trim();
      if (txt) return txt;
    }
    return el.getAttribute('aria-label') || el.placeholder || el.name || '';
  }

  function matchProfileAnswer(hint, personalInfo = {}) {
    const h = hint.toLowerCase();
    const fullName = `${personalInfo.firstName || ''} ${personalInfo.lastName || ''}`.trim();
    const phone = personalInfo.phone || personalInfo.phoneNumber || '';

    if (h.includes('first name') || h === 'first_name') return personalInfo.firstName || '';
    if (h.includes('last name') || h === 'last_name') return personalInfo.lastName || '';
    if (h.includes('full name') || h === 'name') return fullName;
    if (h.includes('email')) return personalInfo.email || '';
    if (h.includes('phone') || h.includes('mobile') || h.includes('tel')) return phone;
    if (h.includes('linkedin')) return personalInfo.linkedinUrl || personalInfo.linkedIn || '';
    if (h.includes('github') || h.includes('portfolio') || h.includes('website') || h.includes('urls[portfolio]')) {
      return personalInfo.websiteUrl || personalInfo.portfolio || '';
    }
    if (h.includes('city') || h.includes('location') || h.includes('address')) return personalInfo.city || personalInfo.currentCity || '';
    if (h.includes('current company') || h.includes('current organization') || h === 'org') return personalInfo.company || '';
    if (h.includes('notice period')) return String(personalInfo.noticePeriod || '30');
    if (h.includes('current ctc') || h.includes('current salary') || h.includes('current compensation')) return String(personalInfo.currentCtc || '');
    if (h.includes('expected ctc') || h.includes('desired salary') || h.includes('expected salary') || h.includes('salary expectation')) {
      return String(personalInfo.desiredSalary || '');
    }
    if (h.includes('years of experience') || h.includes('how many years') || h.includes('total experience')) {
      return String(personalInfo.experienceYears || '3');
    }
    if (h.includes('graduation year')) return String(personalInfo.graduationYear || '2026');
    if (h.includes('authorized to work') || h.includes('legally authorized')) return personalInfo.legallyAuthorized || 'Yes';
    if (h.includes('visa') || h.includes('sponsorship')) return personalInfo.requireVisa || 'No';
    if (h.includes('relocate')) return personalInfo.willingToRelocate || 'Yes';
    if (h.includes('commute')) return personalInfo.comfortableCommute || 'Yes';
    if (h.includes('english')) return personalInfo.englishProficiency || 'Professional';
    if (h.includes('education') || h.includes('degree')) return personalInfo.educationLevel || "Bachelor's Degree";
    return '';
  }

  function selectBestOption(selectEl, targetVal) {
    if (!selectEl || !targetVal) return false;
    const needle = String(targetVal).trim().toLowerCase();
    const options = Array.from(selectEl.options || []);
    const exact = options.find(o => o.text.trim().toLowerCase() === needle || o.value.trim().toLowerCase() === needle);
    const partial = options.find(o =>
      o.value && !o.disabled &&
      (o.text.toLowerCase().includes(needle) || needle.includes(o.text.trim().toLowerCase()))
    );
    const chosen = exact || partial;
    if (chosen) {
      selectEl.value = chosen.value;
      selectEl.dispatchEvent(new Event('change', { bubbles: true }));
      return true;
    }
    return false;
  }

  async function fillFormContainer(container = document, personalInfo = {}, opts = {}) {
    const {
      hostUrl = 'http://localhost:3000',
      apiToken = '',
      shouldContinue = () => true,
      onSensitiveQuestion = null
    } = opts;

    const antiBot = window.JobMergeAntiBot;
    const controls = Array.from(container.querySelectorAll('input, textarea, select')).filter((el) => {
      const type = (el.type || '').toLowerCase();
      if (['hidden', 'submit', 'button', 'file', 'image', 'reset'].includes(type)) return false;
      if (el.disabled || el.readOnly) return false;
      if (el.offsetParent === null) return false;
      return true;
    });

    for (const el of controls) {
      if (!shouldContinue()) return { completed: false, pausedForUser: false };

      const type = (el.type || '').toLowerCase();
      if ((type === 'text' || type === 'email' || type === 'tel' || type === 'url' || type === 'number' || el.tagName === 'TEXTAREA') && el.value?.trim()) {
        continue;
      }

      const label = getFieldLabel(el);
      const hint = `${label} ${el.name || ''} ${el.id || ''} ${el.placeholder || ''}`.trim();

      if (isSensitiveQuestion(hint, personalInfo)) {
        if (typeof onSensitiveQuestion === 'function') {
          await onSensitiveQuestion(label || hint);
        }
        return { completed: false, pausedForUser: true, question: label || hint };
      }

      if (el.tagName === 'SELECT') {
        const optionTexts = Array.from(el.options || [])
          .filter(o => o.value && !o.disabled)
          .map(o => o.text.trim())
          .filter(Boolean);
        if (optionTexts.length === 0) continue;

        let answer = matchProfileAnswer(hint, personalInfo);
        if (!answer && el.required) {
          answer = await solveQuestionWithAI(hostUrl, apiToken, label || hint, optionTexts, personalInfo);
        }
        if (answer) selectBestOption(el, answer);
        continue;
      }

      if (type === 'radio' || type === 'checkbox') {
        if (type === 'checkbox' && el.checked) continue;
        const answer = matchProfileAnswer(hint, personalInfo);
        if (type === 'radio') {
          const group = container.querySelectorAll(`input[type="radio"][name="${CSS.escape(el.name || '')}"]`);
          const anyChecked = Array.from(group).some(r => r.checked);
          if (anyChecked) continue;
          const radioOpts = Array.from(group).map(r => getFieldLabel(r)).filter(Boolean);
          const resolved = answer || (el.required ? await solveQuestionWithAI(hostUrl, apiToken, label || hint, radioOpts, personalInfo) : '');
          if (resolved) {
            const match = Array.from(group).find(r => getFieldLabel(r).toLowerCase().includes(resolved.toLowerCase()));
            if (match) match.click();
          }
        } else if (type === 'checkbox' && el.required && !el.checked) {
          el.click();
        }
        continue;
      }

      let val = matchProfileAnswer(hint, personalInfo);
      if (!val && (el.required || el.tagName === 'TEXTAREA')) {
        val = await solveQuestionWithAI(hostUrl, apiToken, label || hint, [], personalInfo);
      }

      if (val) {
        if (antiBot?.humanScroll) await antiBot.humanScroll(el, shouldContinue);
        if (antiBot?.humanType) {
          await antiBot.humanType(el, val, shouldContinue);
        } else {
          el.value = val;
          el.dispatchEvent(new Event('input', { bubbles: true }));
          el.dispatchEvent(new Event('change', { bubbles: true }));
        }
      }
    }

    return { completed: true, pausedForUser: false };
  }

  function recordAndSyncApplication(appRecord, hostUrl, apiToken = '', userEmail = '') {
    chrome.storage.local.get(['appliedJobsHistory', 'visitedJobIds'], (res) => {
      const history = Array.isArray(res.appliedJobsHistory) ? res.appliedJobsHistory : [];
      const visited = Array.isArray(res.visitedJobIds) ? res.visitedJobIds : [];

      if (!history.some(h => h.id === appRecord.id || (h.title === appRecord.title && h.company === appRecord.company))) {
        history.unshift(appRecord);
      }
      if (appRecord.jobId && !visited.includes(appRecord.jobId)) {
        visited.push(appRecord.jobId);
      }
      chrome.storage.local.set({ appliedJobsHistory: history, visitedJobIds: visited });
    });

    chrome.runtime.sendMessage({
      action: 'JOB_APPLIED',
      jobId: appRecord.jobId,
      title: appRecord.title,
      company: appRecord.company,
      platform: appRecord.platform,
      resumeUsed: appRecord.resumeUsed,
      record: appRecord
    }).catch(() => {});

    postToBackend(hostUrl, '/api/auto-apply/sync', {
      appliedCount: 1,
      log: `Applied on ${appRecord.platform}: "${appRecord.title} | ${appRecord.company}"`,
      jobTitle: appRecord.title,
      company: appRecord.company,
      platform: appRecord.platform,
      userEmail
    }, apiToken).catch(() => {});
  }

  window.JobMergeFormEngine = {
    fetchWithTimeout,
    postToBackend,
    loadCandidateContext,
    isCompanyOrKeywordExcluded,
    hasAlreadyApplied,
    isSensitiveQuestion,
    solveQuestionWithAI,
    attachResumeToInputs,
    fillFormContainer,
    recordAndSyncApplication
  };
})();
