// anti-bot.js - Shared Human-Like Pacing, Typing, Scrolling & Challenge Guard
(function() {
  if (window.JobMergeAntiBot) return;

  /**
   * Returns a random integer between min and max with a mild bell-curve bias
   * (average of two uniform samples) so intervals look human rather than flat uniform.
   */
  function gaussianRandom(min, max) {
    const low = Math.min(min, max);
    const high = Math.max(min, max);
    const u = (Math.random() + Math.random()) / 2;
    return Math.round(low + u * (high - low));
  }

  /**
   * Randomized human-like wait. Resolves early if shouldContinue() returns false.
   */
  async function humanDelay(minMs = 1200, maxMs = 2800, shouldContinue = null) {
    const total = gaussianRandom(minMs, maxMs);
    const step = 250;
    let elapsed = 0;
    while (elapsed < total) {
      if (typeof shouldContinue === 'function' && !shouldContinue()) return false;
      const chunk = Math.min(step, total - elapsed);
      await new Promise(resolve => setTimeout(resolve, chunk));
      elapsed += chunk;
    }
    return true;
  }

  /**
   * Smoothly scrolls an element into view and pauses briefly as if reading.
   */
  async function humanScroll(el, shouldContinue = null) {
    if (!el || typeof el.scrollIntoView !== 'function') return;
    try {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } catch (_) {
      el.scrollIntoView();
    }
    await humanDelay(650, 1450, shouldContinue);
  }

  /**
   * Types text into an input/textarea character-by-character with realistic keystroke jitter.
   */
  async function humanType(el, text, shouldContinue = null) {
    if (!el || text === undefined || text === null) return;
    const str = String(text);
    try {
      el.focus();
      const proto = el.tagName === 'TEXTAREA' ? window.HTMLTextAreaElement.prototype : window.HTMLInputElement.prototype;
      const nativeSetter = Object.getOwnPropertyDescriptor(proto, 'value')?.set;

      if (nativeSetter) {
        nativeSetter.call(el, '');
      } else {
        el.value = '';
      }
      el.dispatchEvent(new Event('input', { bubbles: true }));

      let current = '';
      for (let i = 0; i < str.length; i++) {
        if (typeof shouldContinue === 'function' && !shouldContinue()) return;
        current += str[i];
        if (nativeSetter) {
          nativeSetter.call(el, current);
        } else {
          el.value = current;
        }
        el.dispatchEvent(new KeyboardEvent('keydown', { key: str[i], bubbles: true }));
        el.dispatchEvent(new Event('input', { bubbles: true }));
        el.dispatchEvent(new KeyboardEvent('keyup', { key: str[i], bubbles: true }));
        await new Promise(r => setTimeout(r, gaussianRandom(35, 115)));
      }
      el.dispatchEvent(new Event('change', { bubbles: true }));
      el.dispatchEvent(new Event('blur', { bubbles: true }));
    } catch (_) {
      el.value = str;
      el.dispatchEvent(new Event('input', { bubbles: true }));
      el.dispatchEvent(new Event('change', { bubbles: true }));
    }
  }

  /**
   * Detects common CAPTCHA / anti-bot / rate-limit interstitials on the current page.
   * Returns a reason string if detected, or null if clear.
   */
  function detectBotChallenge() {
    try {
      const challengeSelectors = [
        'iframe[src*="recaptcha"]',
        'iframe[src*="hcaptcha"]',
        'iframe[src*="challenges.cloudflare.com"]',
        '.cf-turnstile',
        '#px-captcha',
        '#captcha-internal',
        '[data-test="captcha"]'
      ];
      for (const sel of challengeSelectors) {
        const node = document.querySelector(sel);
        if (node && node.offsetParent !== null) {
          return 'CAPTCHA / human verification widget detected';
        }
      }

      const bodyText = (document.body?.innerText || '').slice(0, 3000).toLowerCase();
      const triggers = [
        'verify you are human',
        'unusual traffic from your computer',
        'complete the security check',
        'too many requests',
        'rate limit exceeded'
      ];
      for (const phrase of triggers) {
        if (bodyText.includes(phrase)) {
          return `Bot/rate-limit check detected ("${phrase}")`;
        }
      }
    } catch (_) {}
    return null;
  }

  /**
   * Enforces a randomized inter-application rest + a longer batch cooldown every `batchSize` applications.
   */
  async function enforceBatchPacing({
    appliedCount,
    batchSize = 5,
    cooldownSeconds = 240,
    minInterAppMs = 4500,
    maxInterAppMs = 9500,
    shouldContinue = () => true,
    onCooldownTick = null
  }) {
    if (!shouldContinue()) return;

    if (appliedCount > 0 && appliedCount % batchSize === 0) {
      const endTime = Date.now() + cooldownSeconds * 1000;
      chrome.storage.local.set({ isCooldownActive: true });

      while (shouldContinue() && Date.now() < endTime) {
        const remaining = Math.max(0, Math.ceil((endTime - Date.now()) / 1000));
        const mins = Math.floor(remaining / 60);
        const secs = remaining % 60;
        const timeStr = `${mins}:${secs < 10 ? '0' : ''}${secs}`;
        if (typeof onCooldownTick === 'function') {
          onCooldownTick(timeStr, remaining);
        }
        await new Promise(r => setTimeout(r, 1000));
      }

      chrome.storage.local.set({ isCooldownActive: false });
      return;
    }

    await humanDelay(minInterAppMs, maxInterAppMs, shouldContinue);
  }

  window.JobMergeAntiBot = {
    gaussianRandom,
    humanDelay,
    humanScroll,
    humanType,
    detectBotChallenge,
    enforceBatchPacing
  };
})();
