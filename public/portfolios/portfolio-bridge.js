(function () {
  if (window.__JM_BRIDGE_INSTALLED__) return;
  window.__JM_BRIDGE_INSTALLED__ = true;

  var editMode = false;
  var textNodesMap = new Map(); // slotId -> { node: Text, original: string }
  var mediaNodesMap = new Map(); // slotId -> { el: HTMLElement, mediaType: 'image'|'video'|'bg', originalSrc: string, originalSrcset?: string }
  var linkNodesMap = new Map(); // slotId -> { el: HTMLAnchorElement, originalHref: string, label: string, textSlotId?: string }
  var lastTextOverrides = {};
  var lastMediaOverrides = {};
  var lastLinkOverrides = {};
  var scanTimer = null;
  var bridgeReadySent = false;

  var styleEl = document.createElement('style');
  styleEl.id = 'jm-bridge-styles';
  styleEl.textContent = [
    '.jm-edit-mode [data-jm-media],',
    '.jm-edit-mode [data-jm-text],',
    '.jm-edit-mode [data-jm-link] {',
    '  pointer-events: auto !important;',
    '}',
    '.jm-edit-mode [data-jm-media] {',
    '  cursor: pointer !important;',
    '  outline: 2px dashed rgba(99, 102, 241, 0.75) !important;',
    '  outline-offset: 2px !important;',
    '  transition: outline-color 0.15s ease, filter 0.15s ease !important;',
    '}',
    '.jm-edit-mode [data-jm-media]:hover {',
    '  outline: 3px solid #4f46e5 !important;',
    '  filter: brightness(0.88) !important;',
    '}',
    '.jm-edit-mode [data-jm-text]:hover {',
    '  outline: 2px dashed rgba(16, 185, 129, 0.85) !important;',
    '  outline-offset: 2px !important;',
    '  cursor: text !important;',
    '}',
    '.jm-edit-mode [data-jm-link]:hover {',
    '  outline: 2px dashed rgba(245, 158, 11, 0.9) !important;',
    '  outline-offset: 2px !important;',
    '  cursor: pointer !important;',
    '}'
  ].join('\n');
  document.head.appendChild(styleEl);

  function toAbsoluteUrl(src) {
    if (!src) return '';
    if (src.startsWith('data:') || src.startsWith('blob:') || src.startsWith('http://') || src.startsWith('https://')) {
      return src;
    }
    try {
      return new URL(src, window.location.href).href;
    } catch (_) {
      return src;
    }
  }

  function isVisible(el) {
    if (!el || el.nodeType !== 1) return false;
    var tag = el.tagName;
    if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'NOSCRIPT' || tag === 'SVG' || tag === 'PATH') return false;
    return true;
  }

  function extractBgUrl(bgValue) {
    if (!bgValue || bgValue === 'none') return null;
    var m = bgValue.match(/url\(["']?([^"')]+)["']?\)/i);
    if (!m || !m[1]) return null;
    if (m[1].startsWith('data:')) return null;
    return toAbsoluteUrl(m[1]);
  }

  function scanDom() {
    if (!document.body) return;
    textNodesMap.clear();
    mediaNodesMap.clear();
    linkNodesMap.clear();

    // 1. Discover leaf text nodes
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: function (node) {
        if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        var parent = node.parentElement;
        if (!parent || !isVisible(parent)) return NodeFilter.FILTER_REJECT;
        if (parent.closest('script, style, noscript, svg')) return NodeFilter.FILTER_REJECT;
        if (node.nodeValue.trim().length < 1) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });

    var txtIdx = 0;
    var current;
    while ((current = walker.nextNode())) {
      var id = 'txt-' + txtIdx++;
      if (!current.__jmOriginalText) {
        current.__jmOriginalText = current.nodeValue;
      }
      var parentEl = current.parentElement;
      if (parentEl) {
        parentEl.setAttribute('data-jm-text', id);
      }
      textNodesMap.set(id, {
        node: current,
        original: current.__jmOriginalText
      });
    }

    // 2. Discover <img> and <video> elements
    var imgIdx = 0;
    document.querySelectorAll('img').forEach(function (img) {
      var rawSrc = img.getAttribute('src') || img.currentSrc || '';
      if (!rawSrc) return;
      var absSrc = toAbsoluteUrl(rawSrc);
      var slotId = img.getAttribute('data-jm-media') || ('img-' + imgIdx++);
      img.setAttribute('data-jm-media', slotId);
      if (!img.dataset.jmOriginalSrc) {
        img.dataset.jmOriginalSrc = absSrc;
        if (img.getAttribute('srcset')) {
          img.dataset.jmOriginalSrcset = img.getAttribute('srcset');
        }
      }
      mediaNodesMap.set(slotId, {
        el: img,
        mediaType: 'image',
        originalSrc: img.dataset.jmOriginalSrc,
        originalSrcset: img.dataset.jmOriginalSrcset || ''
      });
    });

    var vidIdx = 0;
    document.querySelectorAll('video').forEach(function (vid) {
      var sourceEl = vid.querySelector('source');
      var rawSrc = vid.getAttribute('src') || (sourceEl ? sourceEl.getAttribute('src') : '') || vid.currentSrc || '';
      if (!rawSrc) return;
      var absSrc = toAbsoluteUrl(rawSrc);
      var slotId = vid.getAttribute('data-jm-media') || ('vid-' + vidIdx++);
      vid.setAttribute('data-jm-media', slotId);
      if (!vid.dataset.jmOriginalSrc) {
        vid.dataset.jmOriginalSrc = absSrc;
      }
      mediaNodesMap.set(slotId, {
        el: vid,
        mediaType: 'video',
        originalSrc: vid.dataset.jmOriginalSrc
      });
    });

    // Leaf CSS background-image elements only (never containers with text/media inside)
    var bgIdx = 0;
    document.querySelectorAll('div, figure').forEach(function (el) {
      if (el.hasAttribute('data-jm-media') || el.hasAttribute('data-jm-text')) return;
      if (el.querySelector('[data-jm-text], img, video')) return;
      if (el.textContent && el.textContent.trim().length > 0) return;
      var styleBg = el.style && el.style.backgroundImage ? extractBgUrl(el.style.backgroundImage) : null;
      var compBg = !styleBg ? extractBgUrl(window.getComputedStyle(el).backgroundImage) : styleBg;
      if (!compBg) return;
      var rect = el.getBoundingClientRect();
      if (rect.width < 40 || rect.height < 40) return;

      var slotId = el.getAttribute('data-jm-bg') || ('bg-' + bgIdx++);
      el.setAttribute('data-jm-bg', slotId);
      if (!el.dataset.jmOriginalSrc) {
        el.dataset.jmOriginalSrc = compBg;
      }
      mediaNodesMap.set(slotId, {
        el: el,
        mediaType: 'bg',
        originalSrc: el.dataset.jmOriginalSrc
      });
    });

    // 3. Discover external/contact/social links & buttons (<a> with href)
    var lnkIdx = 0;
    document.querySelectorAll('a[href]').forEach(function (anchor) {
      var href = anchor.getAttribute('href') || '';
      if (!href || href === '#' || href.startsWith('#') || href.startsWith('javascript:')) return;
      var slotId = anchor.getAttribute('data-jm-link') || ('lnk-' + lnkIdx++);
      anchor.setAttribute('data-jm-link', slotId);
      if (!anchor.dataset.jmOriginalHref) {
        anchor.dataset.jmOriginalHref = href;
      }
      var textEl = anchor.hasAttribute('data-jm-text') ? anchor : anchor.querySelector('[data-jm-text]');
      var textSlotId = textEl ? textEl.getAttribute('data-jm-text') : undefined;
      var label =
        anchor.getAttribute('aria-label') ||
        anchor.getAttribute('title') ||
        (anchor.textContent ? anchor.textContent.trim() : '') ||
        href;

      linkNodesMap.set(slotId, {
        el: anchor,
        originalHref: anchor.dataset.jmOriginalHref,
        label: label.slice(0, 60),
        textSlotId: textSlotId
      });
    });

    // Only apply overrides that actually exist (never touch unedited animated nodes)
    if (Object.keys(lastTextOverrides).length > 0) applyTextOverrides(lastTextOverrides);
    if (Object.keys(lastMediaOverrides).length > 0) applyMediaOverrides(lastMediaOverrides);
    if (Object.keys(lastLinkOverrides).length > 0) applyLinkOverrides(lastLinkOverrides);

    notifyParent();
  }

  function notifyParent() {
    var textSlots = [];
    textNodesMap.forEach(function (entry, id) {
      var trimmed = entry.original.trim();
      textSlots.push({
        id: id,
        originalText: trimmed,
        maxLength: Math.max(trimmed.length + 15, Math.round(trimmed.length * 1.15))
      });
    });

    var mediaSlots = [];
    mediaNodesMap.forEach(function (entry, id) {
      var currentSrc = entry.originalSrc;
      if (entry.mediaType === 'bg') {
        currentSrc = extractBgUrl(entry.el.style.backgroundImage) || entry.originalSrc;
      } else if (entry.mediaType === 'video') {
        var s = entry.el.querySelector('source');
        currentSrc = toAbsoluteUrl(entry.el.getAttribute('src') || (s ? s.getAttribute('src') : '') || entry.el.currentSrc) || entry.originalSrc;
      } else {
        currentSrc = toAbsoluteUrl(entry.el.getAttribute('src') || entry.el.currentSrc) || entry.originalSrc;
      }
      mediaSlots.push({
        id: id,
        mediaType: entry.mediaType === 'video' ? 'video' : 'image',
        originalSrc: entry.originalSrc,
        currentSrc: currentSrc,
        alt: entry.el.getAttribute('alt') || entry.el.getAttribute('aria-label') || ''
      });
    });

    var linkSlots = [];
    linkNodesMap.forEach(function (entry, id) {
      linkSlots.push({
        id: id,
        label: entry.label,
        originalHref: entry.originalHref,
        currentHref: entry.el.getAttribute('href') || entry.originalHref,
        textSlotId: entry.textSlotId || null
      });
    });

    window.parent.postMessage({
      type: bridgeReadySent ? 'TEMPLATE_SLOTS_UPDATED' : 'BRIDGE_READY',
      textSlots: textSlots,
      mediaSlots: mediaSlots,
      linkSlots: linkSlots
    }, '*');
    bridgeReadySent = true;
  }

  function applyTextOverrides(overrides) {
    lastTextOverrides = overrides || {};
    textNodesMap.forEach(function (entry, id) {
      if (Object.prototype.hasOwnProperty.call(lastTextOverrides, id) && typeof lastTextOverrides[id] === 'string') {
        if (entry.node.nodeValue !== lastTextOverrides[id]) {
          entry.node.nodeValue = lastTextOverrides[id];
        }
      } else if (entry.node.nodeValue !== entry.original) {
        entry.node.nodeValue = entry.original;
      }
    });
  }

  function applyMediaOverrides(overrides) {
    lastMediaOverrides = overrides || {};
    mediaNodesMap.forEach(function (entry, id) {
      var nextUrl = lastMediaOverrides[id];
      if (entry.mediaType === 'bg') {
        entry.el.style.backgroundImage = nextUrl ? 'url("' + nextUrl + '")' : 'url("' + entry.originalSrc + '")';
      } else if (entry.mediaType === 'image') {
        if (nextUrl) {
          entry.el.setAttribute('src', nextUrl);
          entry.el.removeAttribute('srcset');
        } else {
          entry.el.setAttribute('src', entry.originalSrc);
          if (entry.originalSrcset) {
            entry.el.setAttribute('srcset', entry.originalSrcset);
          }
        }
      } else if (entry.mediaType === 'video') {
        var targetUrl = nextUrl || entry.originalSrc;
        var sourceEl = entry.el.querySelector('source');
        if (sourceEl) sourceEl.setAttribute('src', targetUrl);
        entry.el.setAttribute('src', targetUrl);
        try {
          entry.el.load();
          if (entry.el.autoplay || entry.el.loop) {
            entry.el.play().catch(function () {});
          }
        } catch (_) {}
      }
    });
  }

  function applyLinkOverrides(overrides) {
    lastLinkOverrides = overrides || {};
    linkNodesMap.forEach(function (entry, id) {
      var nextHref = lastLinkOverrides[id];
      entry.el.setAttribute('href', nextHref || entry.originalHref);
    });
  }

  function sendMediaClick(slotId) {
    var entry = mediaNodesMap.get(slotId);
    if (!entry) return;
    var currentSrc = entry.mediaType === 'bg'
      ? (extractBgUrl(entry.el.style.backgroundImage) || entry.originalSrc)
      : (toAbsoluteUrl(entry.el.getAttribute('src') || entry.el.currentSrc) || entry.originalSrc);
    window.parent.postMessage({
      type: 'MEDIA_CLICKED',
      slotId: slotId,
      mediaType: entry.mediaType === 'video' ? 'video' : 'image',
      originalSrc: entry.originalSrc,
      currentSrc: currentSrc,
      alt: entry.el.getAttribute('alt') || ''
    }, '*');
  }

  function sendLinkClick(lnkId) {
    var lnkEntry = linkNodesMap.get(lnkId);
    if (!lnkEntry) return;
    var txtEntryForLink = lnkEntry.textSlotId ? textNodesMap.get(lnkEntry.textSlotId) : null;
    window.parent.postMessage({
      type: 'LINK_CLICKED',
      slotId: lnkId,
      label: lnkEntry.label,
      originalHref: lnkEntry.originalHref,
      currentHref: lnkEntry.el.getAttribute('href') || lnkEntry.originalHref,
      textSlotId: lnkEntry.textSlotId || null,
      originalText: txtEntryForLink ? txtEntryForLink.original.trim() : null,
      currentText: txtEntryForLink ? (txtEntryForLink.node.nodeValue || '').trim() : null
    }, '*');
  }

  function sendTextClick(txtId) {
    var txtEntry = textNodesMap.get(txtId);
    if (!txtEntry) return;
    window.parent.postMessage({
      type: 'TEXT_CLICKED',
      slotId: txtId,
      originalText: txtEntry.original.trim(),
      currentText: (txtEntry.node.nodeValue || '').trim()
    }, '*');
  }

  document.addEventListener('click', function (e) {
    if (!editMode) return;
    var target = e.target;
    if (!target || !target.closest) return;

    // 1. If user directly clicked an <img> or <video>, open Media Swap
    if (target.tagName === 'IMG' || target.tagName === 'VIDEO' || target.closest('video')) {
      var directMedia = target.closest('[data-jm-media]');
      if (directMedia) {
        e.preventDefault();
        e.stopPropagation();
        sendMediaClick(directMedia.getAttribute('data-jm-media'));
        return;
      }
    }

    // 2. If user clicked a link/button with external href, open Link/Button Editor
    var linkTarget = target.closest('[data-jm-link]');
    if (linkTarget) {
      e.preventDefault();
      e.stopPropagation();
      sendLinkClick(linkTarget.getAttribute('data-jm-link'));
      return;
    }

    // 3. If user clicked text directly, ALWAYS open Text Editor (never an underlying image)
    var textTarget = target.closest('[data-jm-text]');
    if (textTarget) {
      e.preventDefault();
      e.stopPropagation();
      sendTextClick(textTarget.getAttribute('data-jm-text'));
      return;
    }

    // 4. If user clicked padding of a heading/paragraph whose child is [data-jm-text]
    if (target.querySelector) {
      var childText = target.querySelector('[data-jm-text]');
      if (childText && target.tagName !== 'SECTION' && target.tagName !== 'MAIN' && target.tagName !== 'BODY') {
        e.preventDefault();
        e.stopPropagation();
        sendTextClick(childText.getAttribute('data-jm-text'));
        return;
      }
    }

    // 5. Otherwise check leaf background image or underlying media element
    var bgTarget = target.closest('[data-jm-bg]');
    if (bgTarget) {
      e.preventDefault();
      e.stopPropagation();
      sendMediaClick(bgTarget.getAttribute('data-jm-bg'));
      return;
    }

    if (typeof document.elementsFromPoint === 'function') {
      var stack = document.elementsFromPoint(e.clientX, e.clientY);
      for (var i = 0; i < stack.length; i++) {
        var el = stack[i];
        if (el.hasAttribute && el.hasAttribute('data-jm-text')) {
          e.preventDefault();
          e.stopPropagation();
          sendTextClick(el.getAttribute('data-jm-text'));
          return;
        }
        if (el.hasAttribute && el.hasAttribute('data-jm-media')) {
          e.preventDefault();
          e.stopPropagation();
          sendMediaClick(el.getAttribute('data-jm-media'));
          return;
        }
      }
    }
  }, true);

  window.addEventListener('message', function (event) {
    var data = event.data;
    if (!data || typeof data !== 'object') return;

    if (data.type === 'SET_EDIT_MODE') {
      editMode = Boolean(data.enabled);
      document.documentElement.classList.toggle('jm-edit-mode', editMode);
    } else if (data.type === 'UPDATE_TEXT_SLOTS') {
      applyTextOverrides(data.textSlots || {});
    } else if (data.type === 'UPDATE_MEDIA_SLOTS') {
      applyMediaOverrides(data.mediaOverrides || {});
      notifyParent();
    } else if (data.type === 'UPDATE_LINK_SLOTS') {
      applyLinkOverrides(data.linkOverrides || {});
      notifyParent();
    } else if (data.type === 'HYDRATE_PORTFOLIO') {
      applyTextOverrides(data.textSlots || {});
      applyMediaOverrides(data.mediaOverrides || {});
      applyLinkOverrides(data.linkOverrides || {});
      notifyParent();
    } else if (data.type === 'RESET_ALL') {
      applyTextOverrides({});
      applyMediaOverrides({});
      applyLinkOverrides({});
      notifyParent();
    } else if (data.type === 'REQUEST_SLOTS') {
      scanDom();
    }
  });

  function scheduleScan() {
    if (scanTimer) clearTimeout(scanTimer);
    scanTimer = setTimeout(scanDom, 450);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', scheduleScan);
  } else {
    scheduleScan();
  }

  window.addEventListener('load', function () {
    setTimeout(scanDom, 500);
    setTimeout(scanDom, 1600);
    setTimeout(scanDom, 3200);
  });

  var observer = new MutationObserver(function (mutations) {
    var hasElementAdded = mutations.some(function (m) {
      if (m.type !== 'childList' || m.addedNodes.length === 0) return false;
      for (var i = 0; i < m.addedNodes.length; i++) {
        if (m.addedNodes[i].nodeType === 1) return true;
      }
      return false;
    });
    if (hasElementAdded) scheduleScan();
  });

  if (document.body) {
    observer.observe(document.body, { childList: true, subtree: true });
  } else {
    document.addEventListener('DOMContentLoaded', function () {
      observer.observe(document.body, { childList: true, subtree: true });
    });
  }
})();
