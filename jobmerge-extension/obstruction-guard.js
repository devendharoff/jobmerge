// obstruction-guard.js - Unified 4-Layer Popup, Promotion & Obstacle Handler
(function() {
  if (window.JobMergeObstructionGuard) return;

  const DISMISS_TEXTS = new Set([
    'not now', 'no thanks', 'no, thanks', 'maybe later', 'dismiss',
    'skip', 'skip for now', 'done', 'got it', 'close', 'no thank you',
    'remind me later', 'continue without saving', 'accept all', 'reject all'
  ]);

  const HARD_BLOCKER_PHRASES = [
    'verify you are human',
    'unusual traffic',
    'complete the security check',
    'sign in to continue',
    'log in to continue',
    'create an account to continue',
    'session expired',
    'too many requests'
  ];

  const CLOSE_SELECTORS = [
    'button[aria-label*="Dismiss" i]',
    'button[aria-label*="Close" i]',
    'button[data-test-modal-close-btn]',
    'button[data-testid*="close" i]',
    'button.modal__close',
    'button.artdeco-modal__dismiss',
    '[role="dialog"] button[aria-label="Close"]',
    '[role="dialog"] button.close'
  ];

  const SITE_RULES = {
    'linkedin.com': {
      ignoreModalSelectors: ['.jobs-easy-apply-modal', '[data-test-modal-id="easy-apply-modal"]'],
      extraDismissSelectors: ['button[data-control-name="discard_application_confirm_btn"]']
    },
    'indeed.com': {
      ignoreModalSelectors: ['.ia-BasePage', '#ia-container'],
      extraDismissSelectors: ['button[aria-label="Close popup"]', 'button[data-tn-element="close-modal"]']
    },
    'glassdoor.com': {
      ignoreModalSelectors: ['.job-apply-modal'],
      extraDismissSelectors: ['button.CloseButton', '[data-test="close-modal"]']
    },
    'naukri.com': {
      ignoreModalSelectors: ['.apply-modal', '.chatbot_Drawer'],
      extraDismissSelectors: ['.crossIcon', 'span.fr.cross']
    },
    'wellfound.com': {
      ignoreModalSelectors: ['div[data-test="ApplicationModal"]'],
      extraDismissSelectors: ['button[data-test="ModalCloseButton"]']
    },
    'workatastartup.com': {
      ignoreModalSelectors: [],
      extraDismissSelectors: ['button.close-modal']
    }
  };

  let observer = null;
  let observerTimer = null;

  function isVisible(el) {
    if (!el) return false;
    const style = window.getComputedStyle(el);
    if (style.display === 'none' || style.visibility === 'hidden' || style.opacity === '0') return false;
    const rect = el.getBoundingClientRect();
    return rect.width > 0 && rect.height > 0;
  }

  function getSiteRule() {
    const host = window.location.hostname.toLowerCase();
    for (const domain of Object.keys(SITE_RULES)) {
      if (host.includes(domain)) return SITE_RULES[domain];
    }
    return { ignoreModalSelectors: [], extraDismissSelectors: [] };
  }

  function isProtectedElement(el) {
    if (!el) return true;
    if (el.closest('#jobmerge-hud-container')) return true;
    const rule = getSiteRule();
    for (const sel of rule.ignoreModalSelectors) {
      if (el.closest(sel)) return true;
    }
    return false;
  }

  function notifyUser(message, state = 'needs_user_input', extra = {}) {
    console.warn(`[JobMerge ObstructionGuard] ${message}`);
    if (window.JobMergeHUD && typeof window.JobMergeHUD.updateState === 'function') {
      window.JobMergeHUD.updateState(state, { log: message, ...extra });
    }
    try {
      chrome.runtime.sendMessage({
        action: 'STATE_TRANSITION',
        state,
        log: message,
        ...extra
      }).catch(() => {});
    } catch (_) {}
  }

  /**
   * Checks if a dialog is a hard blocker (login wall / CAPTCHA) vs. a dismissible promo/popup.
   */
  function detectHardBlocker(root = document) {
    const challenge = window.JobMergeAntiBot?.detectBotChallenge?.();
    if (challenge) return challenge;

    const dialogs = root.querySelectorAll('[role="dialog"], [role="alertdialog"], [aria-modal="true"], .modal');
    for (const dlg of dialogs) {
      if (!isVisible(dlg) || isProtectedElement(dlg)) continue;
      const text = (dlg.innerText || '').slice(0, 1500).toLowerCase();
      for (const phrase of HARD_BLOCKER_PHRASES) {
        if (text.includes(phrase)) {
          return `Obstacle requires your attention: "${phrase}"`;
        }
      }
    }
    return null;
  }

  /**
   * Dismisses promotions, "Save this job", feedback/thought modals, and cookie banners.
   * Returns { dismissed: boolean, hardBlocker: string | null }.
   */
  async function clearObstructions(options = {}) {
    const {
      popupDismissAction = 'discard',
      onHardBlocker = null
    } = options;

    const hardBlocker = detectHardBlocker();
    if (hardBlocker) {
      notifyUser(hardBlocker, 'needs_user_input');
      if (typeof onHardBlocker === 'function') {
        await onHardBlocker(hardBlocker);
      }
      return { dismissed: false, hardBlocker };
    }

    const rule = getSiteRule();
    let dismissed = false;

    // 1. Check semantic dismiss buttons inside dialogs/modals/overlays
    const dialogs = document.querySelectorAll('[role="dialog"], [role="alertdialog"], [aria-modal="true"], .modal, .artdeco-modal, .popup, .overlay');
    for (const dlg of dialogs) {
      if (!isVisible(dlg) || isProtectedElement(dlg)) continue;

      const dlgText = (dlg.innerText || '').toLowerCase();
      // Respect user preference on "Discard application?" prompts
      if (dlgText.includes('discard') && dlgText.includes('save')) {
        const preferred = popupDismissAction === 'save' ? 'save' : 'discard';
        const matchBtn = Array.from(dlg.querySelectorAll('button, a')).find(b =>
          (b.textContent || '').trim().toLowerCase().includes(preferred)
        );
        if (matchBtn && isVisible(matchBtn)) {
          matchBtn.click();
          dismissed = true;
          continue;
        }
      }

      const buttons = dlg.querySelectorAll('button, a, span[role="button"], div[role="button"]');
      for (const btn of buttons) {
        if (!isVisible(btn) || isProtectedElement(btn)) continue;
        const txt = (btn.textContent || '').trim().toLowerCase();
        if (DISMISS_TEXTS.has(txt)) {
          btn.click();
          dismissed = true;
          break;
        }
      }
    }

    // 2. Check explicit close ('X') & site-specific selectors
    if (!dismissed) {
      const allCloseSelectors = [...CLOSE_SELECTORS, ...rule.extraDismissSelectors];
      for (const sel of allCloseSelectors) {
        const btn = document.querySelector(sel);
        if (btn && isVisible(btn) && !isProtectedElement(btn)) {
          btn.click();
          dismissed = true;
          break;
        }
      }
    }

    return { dismissed, hardBlocker: null };
  }

  /**
   * Hit-test click: verifies the target element isn't covered by an unexpected overlay.
   * If covered, clears obstructions or sends Escape, notifies if blocked, and retries.
   */
  async function safeClick(el, options = {}) {
    if (!el) return false;
    try {
      if (window.JobMergeAntiBot?.humanScroll) {
        await window.JobMergeAntiBot.humanScroll(el, options.shouldContinue);
      } else {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }

      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const topEl = document.elementFromPoint(cx, cy);

      if (topEl && topEl !== el && !el.contains(topEl) && !topEl.contains(el)) {
        await clearObstructions(options);
        if (window.JobMergeAntiBot?.humanDelay) {
          await window.JobMergeAntiBot.humanDelay(400, 900, options.shouldContinue);
        }
        const retryTop = document.elementFromPoint(cx, cy);
        if (retryTop && retryTop !== el && !el.contains(retryTop) && !retryTop.contains(el)) {
          document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
          if (window.JobMergeAntiBot?.humanDelay) {
            await window.JobMergeAntiBot.humanDelay(350, 700, options.shouldContinue);
          }
        }
      }

      el.click();
      return true;
    } catch (err) {
      notifyUser(`Obstruction prevented clicking element: ${err.message}`, 'evaluating');
      return false;
    }
  }

  /**
   * Starts a throttled MutationObserver to automatically clear popups during active runs.
   */
  function startObserver(options = {}) {
    if (observer) return;
    observer = new MutationObserver(() => {
      if (observerTimer) return;
      observerTimer = setTimeout(() => {
        observerTimer = null;
        clearObstructions(options).catch(() => {});
      }, 350);
    });
    if (document.body) {
      observer.observe(document.body, { childList: true, subtree: true });
    }
  }

  function stopObserver() {
    if (observer) {
      observer.disconnect();
      observer = null;
    }
    if (observerTimer) {
      clearTimeout(observerTimer);
      observerTimer = null;
    }
  }

  window.JobMergeObstructionGuard = {
    clearObstructions,
    detectHardBlocker,
    safeClick,
    notifyUser,
    startObserver,
    stopObserver
  };
})();
