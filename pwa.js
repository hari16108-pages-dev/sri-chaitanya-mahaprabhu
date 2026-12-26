/**
 * Sri Chaitanya Mahaprabhu - Progressive Web App (PWA) Install Manager
 * Enables Chrome Desktop & Android "Install as App" (beforeinstallprompt),
 * iOS Safari Add to Home Screen guide, and Offline Status monitoring.
 */
(function () {
  'use strict';

  let deferredPrompt = null;
  const isIos = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
  const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
  const isAndroidWebView = navigator.userAgent.includes('; wv)') || window.location.protocol === 'file:';

  let installNavBtn = null;
  let installBanner = null;
  let offlineBadge = null;

  function isMobileView() {
    return window.innerWidth <= 768 || /Android|webOS|iPhone|iPad|iPod/i.test(navigator.userAgent);
  }

  // Register Service Worker on HTTP/HTTPS
  if ('serviceWorker' in navigator && (window.location.protocol === 'https:' || window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').then((reg) => {
        reg.onupdatefound = () => {
          const worker = reg.installing;
          if (!worker) return;
          worker.onstatechange = () => {
            if (worker.state === 'installed' && navigator.serviceWorker.controller) {
              showToast('New SRI CHAITANYA MAHAPRABHU Portal update ready! Refresh to apply.');
            }
          };
        };
      }).catch(() => {});
    });
  }

  function bootstrapPwa() {
    installNavBtn = document.getElementById('btn-install-app');
    installBanner = document.getElementById('pwa-install-banner');
    offlineBadge = document.getElementById('offline-indicator');

    const directBtn = document.getElementById('chrome-install-direct-btn');
    if (directBtn) {
      directBtn.addEventListener('click', async () => {
        if (!deferredPrompt) return;
        try {
          deferredPrompt.prompt();
          const res = await deferredPrompt.userChoice;
          if (res && res.outcome === 'accepted') {
            closeChromeInstallModal();
            updateUiForInstalledMode();
          }
          deferredPrompt = null;
          directBtn.classList.add('hidden');
        } catch (_) {}
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeChromeInstallModal();
    });

    setupNetworkListeners();
    setupAppInstallExperience();
  }

  function switchInstallGuideTab(tabId) {
    ['chrome', 'safari', 'other'].forEach((t) => {
      const btn = document.getElementById(`pwa-tab-${t}`);
      const panel = document.getElementById(`panel-${t}`);
      btn?.classList.toggle('active', t === tabId);
      panel?.classList.toggle('hidden', t !== tabId);
    });
  }

  function openBrowserInstallGuide(platform) {
    if (!platform) platform = isIos ? 'safari' : 'chrome';
    switchInstallGuideTab(platform);
    const directBtn = document.getElementById('chrome-install-direct-btn');
    if (directBtn) directBtn.classList.toggle('hidden', !deferredPrompt);
    if (installBanner) installBanner.classList.add('hidden');
    const modal = document.getElementById('pwa-chrome-install-modal');
    if (modal) {
      modal.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeChromeInstallModal() {
    const modal = document.getElementById('pwa-chrome-install-modal');
    if (modal) {
      modal.classList.add('hidden');
      document.body.style.overflow = '';
    }
  }

  function showPwaBanner() {
    if (installBanner) {
      installBanner.classList.remove('hidden');
      document.getElementById('pwa-reopen-pill')?.classList.add('hidden');
    }
  }

  function dismissPwaBanner(persist) {
    if (installBanner) installBanner.classList.add('hidden');
    if (persist) sessionStorage.setItem('scm_pwa_banner_dismissed', 'true');
    if (!isStandalone && !isAndroidWebView) {
      document.getElementById('pwa-reopen-pill')?.classList.remove('hidden');
    }
  }

  function setupAppInstallExperience() {
    if (isStandalone || isAndroidWebView) {
      updateUiForInstalledMode();
      return;
    }

    if (!sessionStorage.getItem('scm_pwa_banner_dismissed')) {
      setTimeout(() => {
        if (!isStandalone && !sessionStorage.getItem('scm_pwa_banner_dismissed')) {
          showPwaBanner();
        }
      }, isMobileView() ? 450 : 1800);
    } else {
      document.getElementById('pwa-reopen-pill')?.classList.remove('hidden');
    }

    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredPrompt = e;
      document.getElementById('chrome-install-direct-btn')?.classList.remove('hidden');
      if (!sessionStorage.getItem('scm_pwa_banner_dismissed')) showPwaBanner();
    });

    window.addEventListener('appinstalled', () => {
      deferredPrompt = null;
      updateUiForInstalledMode();
      closeChromeInstallModal();
      document.getElementById('pwa-reopen-pill')?.classList.add('hidden');
      showToast('SRI CHAITANYA MAHAPRABHU App installed! Launch anytime from your Home Screen.');
    });
  }

  async function handleInstallClick(e) {
    if (e && e.preventDefault) e.preventDefault();
    if (installBanner) installBanner.classList.add('hidden');
    if (isIos) {
      openBrowserInstallGuide('safari');
      return;
    }
    if (deferredPrompt) {
      try {
        deferredPrompt.prompt();
        const choice = await deferredPrompt.userChoice;
        if (choice && choice.outcome === 'accepted') {
          closeChromeInstallModal();
          updateUiForInstalledMode();
        } else {
          openBrowserInstallGuide('chrome');
        }
        deferredPrompt = null;
        return;
      } catch (_) {}
    }
    openBrowserInstallGuide('chrome');
  }

  function updateUiForInstalledMode() {
    if (installNavBtn) {
      installNavBtn.innerHTML = '<div class="action-icon-badge" style="background:#059669;"><i class="fa-solid fa-check"></i></div><span class="install-text">App</span>';
      installNavBtn.title = 'Running as Installed App';
    }
    if (installBanner) installBanner.classList.add('hidden');
    document.getElementById('pwa-reopen-pill')?.classList.add('hidden');
  }

  function setupNetworkListeners() {
    function updateStatus() {
      if (!offlineBadge) return;
      offlineBadge.classList.toggle('hidden', navigator.onLine);
    }
    window.addEventListener('online', updateStatus);
    window.addEventListener('offline', updateStatus);
    updateStatus();
  }

  function showToast(msg) {
    document.querySelectorAll('.pwa-toast').forEach((el) => el.remove());
    const t = document.createElement('div');
    t.className = 'pwa-toast';
    t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(() => t.classList.add('show'), 40);
    setTimeout(() => { t.classList.remove('show'); setTimeout(() => t.remove(), 350); }, 4200);
  }

  window.handlePwaInstallClick = handleInstallClick;
  window.showChromeInstallModal = openBrowserInstallGuide;
  window.closeChromeInstallModal = closeChromeInstallModal;
  window.openBrowserInstallGuide = openBrowserInstallGuide;
  window.switchInstallGuideTab = switchInstallGuideTab;
  window.showPwaBanner = showPwaBanner;
  window.dismissPwaBanner = dismissPwaBanner;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrapPwa);
  } else {
    bootstrapPwa();
  }
})();
