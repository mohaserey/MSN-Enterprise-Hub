// 🛡️ ULTRA SECURE MODE - MOBILE & DESKTOP COMPATIBLE
(function() {
  const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);

  // Helper to check if user is interacting with a text field
  const isInputField = (el) => {
    if (!el) return false;
    const tag = el.tagName ? el.tagName.toLowerCase() : '';
    return tag === 'input' || tag === 'textarea' || el.isContentEditable;
  };

  // Block right-click (silently do nothing, allows normal tap on inputs)
  document.addEventListener('contextmenu', e => {
    if (!isInputField(e.target)) {
      e.preventDefault();
      e.stopImmediatePropagation();
      return false;
    }
  });

  // Block DevTools shortcuts WITHOUT blocking normal alphabet typing
  document.addEventListener('keydown', e => {
    const key = e.key ? e.key.toLowerCase() : '';
    const isCtrlOrCmd = e.ctrlKey || e.metaKey; // Supports both Windows (Ctrl) and Mac (Cmd)

    const isFunctionKey = ['F1','F2','F3','F4','F5','F6','F7','F8','F9','F10','F11','F12'].includes(e.key);
    
    // Only block I, C, J, U, S when combined with Ctrl/Cmd (and Shift for DevTools)
    const isDevShortcut =
      (isCtrlOrCmd && e.shiftKey && ['i', 'c', 'j', 'k'].includes(key)) ||
      (isCtrlOrCmd && e.altKey && ['i', 'c', 'j', 'u'].includes(key)) || // Mac Safari/Chrome DevTools
      (isCtrlOrCmd && ['u', 's'].includes(key));

    // Allow Ctrl+C / Ctrl+V inside inputs, block View Source / Save / Inspect everywhere
    if (isFunctionKey || isDevShortcut) {
      e.preventDefault();
      e.stopImmediatePropagation();
      document.title = '🚫 SECURE MODE ACTIVE';
      return false;
    }
  }, true);

  // DevTools detection loop (Desktop only — prevents false triggers from mobile keyboards on Android/iOS)
  if (!isMobile) {
    setInterval(() => {
      const threshold = 200;
      const heightDiff = window.outerHeight - window.innerHeight > threshold;
      const widthDiff = window.outerWidth - window.innerWidth > threshold;

      if (heightDiff || widthDiff || (window.console && window.console.profiles)) {
        document.body.innerHTML = '<div style="background:#000;color:#f00;font-family:monospace;text-align:center;padding-top:30vh;font-size:3em;">🕵️ DEVELOPER TOOLS DETECTED<br>DATA TERMINATED</div>';
      }
    }, 500);
  }

  // Disable text selection & dragging EXCEPT inside input/textarea fields
  document.addEventListener('selectstart', e => {
    if (!isInputField(e.target)) {
      e.preventDefault();
    }
  });

  document.addEventListener('dragstart', e => {
    e.preventDefault();
  });
})();
