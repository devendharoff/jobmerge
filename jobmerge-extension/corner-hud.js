// corner-hud.js - Top Motion Graphics Island HUD for JobMerge Auto-Applier
(function() {
  if (window.JobMergeHUDInitialized) return;
  window.JobMergeHUDInitialized = true;

  let currentCategory = 'single_master';
  let isPaused = false;
  let appliedCount = 0;
  let targetLimit = 15;
  let currentJobTitle = '';
  let currentCompany = '';
  let currentStatusText = 'Initializing JobMerge Engine...';
  let isCollapsed = false;

  const STYLES = `
    @keyframes jm-glow-pulse {
      0%, 100% { box-shadow: 0 10px 30px -6px rgba(79, 70, 229, 0.45), 0 0 0 1px rgba(99, 102, 241, 0.35); }
      50% { box-shadow: 0 14px 38px -4px rgba(124, 58, 237, 0.55), 0 0 0 1.5px rgba(168, 85, 247, 0.5); }
    }
    @keyframes jm-radar-scan {
      0% { transform: scale(0.9); opacity: 0.8; }
      50% { transform: scale(1.15); opacity: 0.3; }
      100% { transform: scale(0.9); opacity: 0.8; }
    }
    @keyframes jm-shimmer-sweep {
      0% { transform: translateX(-100%); }
      100% { transform: translateX(200%); }
    }
    @keyframes jm-slide-up {
      0% { opacity: 0; transform: translateY(4px); }
      100% { opacity: 1; transform: translateY(0); }
    }
    @keyframes jm-spin-slow {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }

    #jobmerge-hud-container {
      position: fixed;
      top: 14px;
      left: 50%;
      transform: translateX(-50%);
      z-index: 2147483647;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
      user-select: none;
      pointer-events: auto;
      transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
    }
    #jobmerge-hud-container * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    /* Motion Graphics Island HUD */
    .jm-motion-hud {
      display: inline-flex;
      align-items: center;
      gap: 12px;
      height: 44px;
      padding: 0 14px 0 10px;
      background: rgba(15, 23, 42, 0.94);
      backdrop-filter: blur(18px);
      -webkit-backdrop-filter: blur(18px);
      border: 1px solid rgba(255, 255, 255, 0.14);
      border-radius: 9999px;
      animation: jm-glow-pulse 3s infinite ease-in-out;
      color: #f8fafc;
      font-size: 12px;
      position: relative;
      overflow: hidden;
      cursor: default;
      transition: all 0.25s ease;
      min-width: 320px;
      max-width: 620px;
    }
    .jm-motion-hud:hover {
      background: rgba(15, 23, 42, 0.98);
      border-color: rgba(99, 102, 241, 0.5);
    }

    /* Shimmer Sweep */
    .jm-hud-shimmer {
      position: absolute;
      top: 0;
      left: 0;
      width: 40%;
      height: 100%;
      background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.08), transparent);
      animation: jm-shimmer-sweep 4s infinite linear;
      pointer-events: none;
    }

    /* Motion Stage Icon */
    .jm-stage-orb {
      width: 28px;
      height: 28px;
      border-radius: 50%;
      background: linear-gradient(135deg, #4f46e5, #7c3aed);
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      box-shadow: 0 0 12px rgba(99, 102, 241, 0.6);
      position: relative;
      font-size: 13px;
    }
    .jm-stage-orb.paused {
      background: linear-gradient(135deg, #f59e0b, #d97706);
      box-shadow: 0 0 12px rgba(245, 158, 11, 0.6);
    }
    .jm-stage-orb.needs-input {
      background: linear-gradient(135deg, #ef4444, #dc2626);
      box-shadow: 0 0 12px rgba(239, 68, 68, 0.6);
    }

    /* Backward-compatible status dot for internal queries */
    .jm-status-dot {
      display: none;
    }

    /* Strategy Badge */
    .jm-pill-badge {
      font-size: 10px;
      font-weight: 800;
      padding: 2px 7px;
      border-radius: 9999px;
      background: rgba(99, 102, 241, 0.25);
      color: #c7d2fe;
      border: 1px solid rgba(99, 102, 241, 0.4);
      letter-spacing: 0.4px;
      text-transform: uppercase;
      flex-shrink: 0;
    }
    .jm-pill-badge.cat2 {
      background: rgba(168, 85, 247, 0.25);
      color: #e9d5ff;
      border-color: rgba(168, 85, 247, 0.45);
    }

    /* Main Text & Details */
    .jm-pill-content {
      display: flex;
      flex-direction: column;
      justify-content: center;
      white-space: nowrap;
      overflow: hidden;
      flex: 1;
      min-width: 0;
    }
    .jm-pill-text {
      font-weight: 700;
      color: #f1f5f9;
      font-size: 12px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      animation: jm-slide-up 0.2s ease-out;
      line-height: 1.25;
    }
    .jm-pill-subtext {
      font-weight: 500;
      color: #94a3b8;
      font-size: 10px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    /* Progress Count Pill */
    .jm-pill-count {
      font-weight: 900;
      font-size: 11px;
      color: #38bdf8;
      background: rgba(56, 189, 248, 0.14);
      border: 1px solid rgba(56, 189, 248, 0.25);
      padding: 2px 8px;
      border-radius: 12px;
      flex-shrink: 0;
      letter-spacing: 0.3px;
    }

    /* Control Buttons */
    .jm-pill-controls {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      margin-left: 2px;
      flex-shrink: 0;
    }
    .jm-ctrl-btn {
      background: rgba(255, 255, 255, 0.08);
      border: 1px solid rgba(255, 255, 255, 0.1);
      color: #cbd5e1;
      height: 26px;
      padding: 0 8px;
      border-radius: 13px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 11px;
      font-weight: 700;
      gap: 3px;
      transition: all 0.15s ease;
    }
    .jm-ctrl-btn:hover {
      background: rgba(255, 255, 255, 0.18);
      color: #ffffff;
      border-color: rgba(255, 255, 255, 0.25);
      transform: translateY(-1px);
    }
    .jm-ctrl-btn.icon-only {
      width: 26px;
      padding: 0;
    }
    .jm-ctrl-btn.stop:hover {
      background: rgba(239, 68, 68, 0.35);
      color: #fca5a5;
      border-color: rgba(239, 68, 68, 0.5);
    }

    /* Glowing Progress Bar */
    .jm-progress-line {
      position: absolute;
      bottom: 0;
      left: 0;
      height: 2.5px;
      background: linear-gradient(90deg, #4f46e5, #7c3aed, #06b6d4, #10b981);
      width: 0%;
      box-shadow: 0 0 8px rgba(99, 102, 241, 0.8);
      transition: width 0.35s ease;
    }

    /* Collapsed Notch Mode */
    .jm-motion-hud.collapsed {
      min-width: 0;
      max-width: 140px;
      padding: 0 8px;
      height: 32px;
      gap: 6px;
    }
    .jm-motion-hud.collapsed .jm-pill-content,
    .jm-motion-hud.collapsed .jm-pill-badge,
    .jm-motion-hud.collapsed .jm-ctrl-btn:not(.expand-btn) {
      display: none;
    }
  `;

  let styleEl = document.getElementById('jobmerge-hud-styles');
  if (!styleEl) {
    styleEl = document.createElement('style');
    styleEl.id = 'jobmerge-hud-styles';
    styleEl.textContent = STYLES;
    document.head.appendChild(styleEl);
  }

  const container = document.createElement('div');
  container.id = 'jobmerge-hud-container';
  container.style.display = 'none';

  container.innerHTML = `
    <div id="jm-micro-pill" class="jm-motion-hud" title="JobMerge Motion Auto-Applier">
      <div id="jm-stage-orb" class="jm-stage-orb">⚡</div>
      <div id="jm-status-dot" class="jm-status-dot"></div>
      <span id="jm-pill-badge" class="jm-pill-badge">Master</span>
      <div class="jm-pill-content">
        <span id="jm-pill-text" class="jm-pill-text">Starting Auto-Applier...</span>
        <span id="jm-pill-subtext" class="jm-pill-subtext">JobMerge Engine Active</span>
      </div>
      <span id="jm-pill-count" class="jm-pill-count">0/15</span>
      <div class="jm-pill-controls">
        <button id="jm-btn-pause" class="jm-ctrl-btn icon-only" title="Pause / Resume">⏸</button>
        <button id="jm-btn-skip" class="jm-ctrl-btn" title="Skip current job">⏭ Skip</button>
        <button id="jm-btn-close" class="jm-ctrl-btn stop icon-only" title="Stop Auto-Applier">✕</button>
      </div>
      <div class="jm-hud-shimmer"></div>
      <div id="jm-progress-line" class="jm-progress-line"></div>
    </div>
  `;

  document.body.appendChild(container);

  const pillEl = document.getElementById('jm-micro-pill');
  const stageOrbEl = document.getElementById('jm-stage-orb');
  const dotEl = document.getElementById('jm-status-dot');
  const badgeEl = document.getElementById('jm-pill-badge');
  const textEl = document.getElementById('jm-pill-text');
  const subtextEl = document.getElementById('jm-pill-subtext');
  const countEl = document.getElementById('jm-pill-count');
  const progressLineEl = document.getElementById('jm-progress-line');
  const pauseBtn = document.getElementById('jm-btn-pause');
  const skipBtn = document.getElementById('jm-btn-skip');
  const closeBtn = document.getElementById('jm-btn-close');

  // Controls
  pauseBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    isPaused = !isPaused;
    if (isPaused) {
      pauseBtn.textContent = '▶';
      stageOrbEl.className = 'jm-stage-orb paused';
      stageOrbEl.textContent = '⏸';
      textEl.textContent = 'Paused by User';
      subtextEl.textContent = 'Tap Play to resume queue';
      chrome.runtime.sendMessage({ action: 'PAUSE_BOT' });
    } else {
      pauseBtn.textContent = '⏸';
      stageOrbEl.className = 'jm-stage-orb';
      stageOrbEl.textContent = '⚡';
      textEl.textContent = currentStatusText;
      subtextEl.textContent = currentCompany ? `Working on ${currentCompany}` : 'JobMerge Engine Active';
      chrome.runtime.sendMessage({ action: 'RESUME_BOT' });
    }
  });

  skipBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    window.dispatchEvent(new CustomEvent('JOBMERGE_SKIP_CURRENT_JOB'));
    textEl.textContent = '⏭️ Skipping current job...';
    subtextEl.textContent = 'Advancing queue immediately';
  });

  closeBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    chrome.runtime.sendMessage({ action: 'STOP_BOT' });
    container.style.display = 'none';
  });

  // Public HUD API
  window.JobMergeHUD = {
    show: () => {
      container.style.display = 'block';
    },
    hide: () => {
      container.style.display = 'none';
    },
    setStrategy: (strategy) => {
      currentCategory = strategy;
      if (strategy === 'tailored_per_job') {
        badgeEl.textContent = 'AI Tailor';
        badgeEl.className = 'jm-pill-badge cat2';
      } else {
        badgeEl.textContent = 'Master';
        badgeEl.className = 'jm-pill-badge';
      }
    },
    setCounters: (applied, limit) => {
      if (typeof applied === 'number') appliedCount = applied;
      if (typeof limit === 'number') targetLimit = limit;
      countEl.textContent = `${appliedCount}/${targetLimit}`;
    },
    setJob: (title, company = '') => {
      if (title) currentJobTitle = title;
      if (company) currentCompany = company;
    },
    updateState: (state, meta = {}) => {
      container.style.display = 'block';
      if (meta.currentJob?.title) currentJobTitle = meta.currentJob.title;
      if (meta.currentJob?.company) currentCompany = meta.currentJob.company;
      if (meta.applied !== undefined || meta.limit !== undefined) {
        window.JobMergeHUD.setCounters(meta.applied, meta.limit);
      }

      let text = 'Working...';
      let subtext = currentCompany || 'JobMerge Engine';
      let orbIcon = '⚡';
      let pct = 20;
      stageOrbEl.className = 'jm-stage-orb';

      switch (state) {
        case 'scanning':
          text = '🔍 Scanning Opportunities...';
          subtext = `Analyzing feed cards • ${appliedCount}/${targetLimit} applied`;
          orbIcon = '🌐';
          pct = 15;
          break;
        case 'evaluating':
          text = currentJobTitle ? `📋 Inspecting: ${currentJobTitle}` : 'Opening job listing...';
          subtext = currentCompany ? `${currentCompany} • Verifying Easy Apply` : 'Evaluating requirements';
          orbIcon = '📄';
          pct = 30;
          break;
        case 'extracting_jd':
          text = '📊 Extracting Job Description...';
          subtext = currentJobTitle || 'Reading core duties and qualifications';
          orbIcon = '📑';
          pct = 45;
          break;
        case 'analyzing_keywords':
          text = '✨ Analyzing ATS Keywords...';
          subtext = 'Mapping skills & requirements to your profile';
          orbIcon = '🔍';
          pct = 60;
          break;
        case 'tailoring_resume':
          text = '🎯 Generating Tailored Resume...';
          subtext = meta.keywords?.length ? `Matched ${meta.keywords.slice(0, 3).join(', ')}` : 'Optimizing for ATS score';
          orbIcon = '🪄';
          pct = 75;
          break;
        case 'uploading_resume':
          text = '📎 Attaching Tailored Resume...';
          subtext = 'Uploading vector-clean PDF into application';
          orbIcon = '📤';
          pct = 85;
          break;
        case 'preparing_application':
          text = '🚀 Launching Application Form...';
          subtext = currentJobTitle ? `${currentJobTitle} at ${currentCompany}` : 'Preparing modal';
          orbIcon = '⚡';
          pct = 50;
          break;
        case 'filling_form':
          text = meta.log || '✍️ Auto-Filling Candidate Details...';
          subtext = 'Contact, experience & verified responses';
          orbIcon = '✍️';
          pct = 80;
          break;
        case 'submitting':
          text = '📨 Submitting Application...';
          subtext = 'Sending form to employer';
          orbIcon = '🚀';
          pct = 95;
          break;
        case 'syncing':
          text = '✅ Applied! Syncing to Dashboard...';
          subtext = `Saved to Supabase database • [${appliedCount}/${targetLimit}]`;
          orbIcon = '✅';
          pct = 100;
          break;
        case 'needs_user_input':
          text = '⚠️ Action Needed: Review Question';
          subtext = meta.log || 'Sensitive question requires your answer';
          orbIcon = '❓';
          stageOrbEl.className = 'jm-stage-orb needs-input';
          pct = 80;
          break;
        case 'completed':
          text = '🎉 Goal Achieved! All Applications Submitted.';
          subtext = `Completed ${appliedCount}/${targetLimit} jobs cleanly`;
          orbIcon = '🏆';
          pct = 100;
          break;
        case 'paused':
          text = '⏸️ Automation Paused';
          subtext = 'Tap Resume to continue applying';
          orbIcon = '⏸';
          stageOrbEl.className = 'jm-stage-orb paused';
          break;
        case 'cooldown':
        case 'batch_cooldown':
          text = '☕ Rate Limit Guard: 4-Min Cooldown';
          subtext = meta.cooldownRemaining ? ('Next batch in ' + meta.cooldownRemaining) : 'Resting between 5-job batches...';
          orbIcon = '☕';
          stageOrbEl.className = 'jm-stage-orb paused';
          break;
        case 'cancelled':
        case 'idle':
          text = '⏹️ Automation Stopped';
          subtext = meta.log || 'Session ended cleanly';
          orbIcon = '⏹️';
          stageOrbEl.className = 'jm-stage-orb paused';
          pct = 0;
          setTimeout(() => { container.style.display = 'none'; }, 3000);
          break;
        case 'failed':
          text = '❌ Session Interrupted';
          subtext = meta.log || 'Crawler encountered an error';
          orbIcon = '⚠️';
          stageOrbEl.className = 'jm-stage-orb needs-input';
          pct = 0;
          break;
        default:
          text = meta.log || currentJobTitle || 'Processing application...';
          subtext = currentCompany || 'JobMerge Auto-Applier';
          orbIcon = '⚡';
          pct = 40;
      }

      lastHudState = state;
      lastHudActivityAt = Date.now();
      currentStatusText = text;
      textEl.textContent = text;
      subtextEl.textContent = subtext;
      stageOrbEl.textContent = orbIcon;
      progressLineEl.style.width = `${pct}%`;
    }
  };

  let lastHudState = 'idle';
  let lastHudActivityAt = Date.now();
  const STABLE_HUD_STATES = new Set(['idle', 'paused', 'cooldown', 'batch_cooldown', 'needs_user_input', 'completed', 'cancelled', 'failed']);

  // Inactivity watchdog: prevents HUD from staying stuck on "Applying" if crawler hangs
  setInterval(() => {
    if (container.style.display === 'none') return;
    if (STABLE_HUD_STATES.has(lastHudState)) return;
    if (Date.now() - lastHudActivityAt > 75000) {
      chrome.storage.local.get(['isApplying', 'isPaused', 'isCooldownActive'], (st) => {
        if (!st.isApplying) {
          window.JobMergeHUD.updateState('cancelled', { log: 'Session ended' });
        } else if (!st.isPaused && !st.isCooldownActive) {
          window.JobMergeHUD.updateState('needs_user_input', {
            log: 'Crawler appears stalled — click Stop or Resume to continue'
          });
        }
      });
    }
  }, 15000);

  // Sync initial storage
  chrome.storage.local.get(['isApplying', 'appLimit', 'appliedCount', 'candidateInfo', 'resumeStrategy', 'currentState'], (data) => {
    if (data.isApplying) {
      container.style.display = 'block';
    }
    const strategy = data.candidateInfo?.resumeStrategy || data.resumeStrategy || 'single_master';
    window.JobMergeHUD.setStrategy(strategy);
    window.JobMergeHUD.setCounters(data.appliedCount || 0, data.appLimit || 15);
    if (data.isApplying && data.currentState) {
      window.JobMergeHUD.updateState(data.currentState, {});
    }
  });

  // Listen to runtime state updates
  chrome.runtime.onMessage.addListener((msg, sender) => {
    if (sender?.id && sender.id !== chrome.runtime.id) return;
    if (msg.action === 'STATE_MACHINE_UPDATE' || msg.action === 'STATE_TRANSITION') {
      window.JobMergeHUD.updateState(msg.state, msg);
    } else if (msg.action === 'STOP_BOT' || msg.action === 'STOP_CRAWLING' || msg.action === 'BOT_STOPPED') {
      container.style.display = 'none';
    }
  });

  console.log('[JobMerge HUD] Top Motion Graphics Island HUD Ready');
})();
