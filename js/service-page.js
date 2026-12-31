/* ==========================================================================
   匯昇活動策劃有限公司 (Glow Up Event Limited Company)
   Shared Interactive Quote Builder, Accessible Mobile Drawer & FAQ Script
   ========================================================================== */

(() => {
  'use strict';

  const WHATSAPP_NUMBER = '85269908080';
  const CONTACT_EMAIL = 'info@glowupevent.com.hk';

  const pageConfig = window.GLOWUP_SERVICE_PAGE || {
    pageType: 'service_page',
    serviceName: '企業及學校服務',
    emailSubject: '【網站報價查詢】匯昇活動策劃有限公司 Glow Up Event'
  };

  const scrollProgressBar = document.getElementById('scrollProgressBar');
  const siteHeader = document.getElementById('siteHeader');
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const toastEl = document.getElementById('toast');

  const form = document.getElementById('serviceQuoteForm');
  const previewEl = document.getElementById('serviceQuotePreview');
  const emailBtn = document.getElementById('serviceEmailBtn');
  const copyBtn = document.getElementById('serviceCopyBtn');

  function trackEvent(eventName, params = {}) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: eventName,
      page_type: pageConfig.pageType,
      ...params
    });
  }

  let toastTimer = null;
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-show'), 2600);
  }

  /* ========================================================================
     1. 動態報價文字產生器（透過 data-quote-label 自動組裝）
     ======================================================================== */
  function buildMessage() {
    const lines = [
      `你好，我想向匯昇活動策劃有限公司（Glow Up Event）查詢「${pageConfig.serviceName}」報價：`,
      ''
    ];

    if (form) {
      // 1) 多選晶片群組（data-quote-group）
      form.querySelectorAll('[data-quote-group]').forEach((groupEl) => {
        const groupTitle = groupEl.dataset.quoteGroup;
        const checked = Array.from(groupEl.querySelectorAll('input[type="checkbox"]:checked')).map((cb) => cb.value);
        if (checked.length > 0) {
          lines.push(`【${groupTitle}】${checked.join('、')}`);
        }
      });

      // 2) 單行欄位（data-quote-field）
      form.querySelectorAll('[data-quote-field]').forEach((input) => {
        const label = input.dataset.quoteField;
        const val = (input.value || '').trim();
        if (val) {
          lines.push(`【${label}】${val}`);
        }
      });

      // 3) 多行詳情（data-quote-block）
      form.querySelectorAll('[data-quote-block]').forEach((textarea) => {
        const label = textarea.dataset.quoteBlock;
        const val = (textarea.value || '').trim();
        if (val) {
          lines.push('');
          lines.push(`【${label}】`);
          lines.push(val);
        }
      });
    }

    lines.push('');
    lines.push('煩請專人回覆正式報價單，謝謝！');
    return lines.join('\n');
  }

  function updatePreview() {
    if (!previewEl) return;
    previewEl.textContent = buildMessage();
  }

  function initQuoteForm() {
    if (!form) return;

    form.querySelectorAll('input, select, textarea').forEach((el) => {
      el.addEventListener('input', updatePreview);
      el.addEventListener('change', updatePreview);
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const message = buildMessage();
      const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
      trackEvent('whatsapp_quote_click', { lead_source: `${pageConfig.pageType}_form` });
      window.open(waUrl, '_blank', 'noopener,noreferrer');
      showToast('正在開啟 WhatsApp（6990 8080）傳送報價查詢');
    });

    if (emailBtn) {
      emailBtn.addEventListener('click', () => {
        const body = buildMessage();
        trackEvent('email_quote_click', { lead_source: `${pageConfig.pageType}_form` });
        window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(pageConfig.emailSubject)}&body=${encodeURIComponent(body)}`;
        showToast(`正在開啟電郵寄送至 ${CONTACT_EMAIL}`);
      });
    }

    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(buildMessage());
          showToast('已複製查詢內容，可直接傳送給 6990 8080 或電郵');
        } catch {
          showToast('請手動選取右側預覽文字複製');
        }
      });
    }

    // 追蹤直接聯絡連結
    document.querySelectorAll('a[href^="https://wa.me/"]').forEach((link) => {
      link.addEventListener('click', () => {
        trackEvent('whatsapp_quote_click', { lead_source: `${pageConfig.pageType}_direct_link` });
      });
    });
    document.querySelectorAll('a[href^="tel:"]').forEach((link) => {
      link.addEventListener('click', () => {
        trackEvent('phone_call_click', { lead_source: `${pageConfig.pageType}_tel_link` });
      });
    });
    document.querySelectorAll('a[href^="mailto:"]').forEach((link) => {
      link.addEventListener('click', () => {
        trackEvent('email_quote_click', { lead_source: `${pageConfig.pageType}_mailto_link` });
      });
    });

    updatePreview();
  }

  /* ========================================================================
     2. FAQ 手風琴
     ======================================================================== */
  function initFaq() {
    const items = Array.from(document.querySelectorAll('.faq-item'));
    items.forEach((item) => {
      const trigger = item.querySelector('.faq-trigger');
      if (!trigger) return;
      trigger.addEventListener('click', () => {
        const wasOpen = item.classList.contains('is-open');
        items.forEach((other) => {
          other.classList.remove('is-open');
          const btn = other.querySelector('.faq-trigger');
          if (btn) btn.setAttribute('aria-expanded', 'false');
        });
        if (!wasOpen) {
          item.classList.add('is-open');
          trigger.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  /* ========================================================================
     3. 捲動進度條 & 無障礙抽屜選單（inert 同步防焦點穿透）
     ======================================================================== */
  function initHeaderAndMenu() {
    let ticking = false;
    window.addEventListener(
      'scroll',
      () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
          const y = window.scrollY;
          const h = document.documentElement.scrollHeight - window.innerHeight;
          if (scrollProgressBar) {
            scrollProgressBar.style.transform = `scaleX(${h > 0 ? Math.min(1, Math.max(0, y / h)) : 0})`;
          }
          if (siteHeader) siteHeader.classList.toggle('is-scrolled', y > 24);
          ticking = false;
        });
      },
      { passive: true }
    );

    if (menuToggle && mobileDrawer) {
      mobileDrawer.inert = true;
      const setOpen = (isOpen) => {
        menuToggle.setAttribute('aria-expanded', String(isOpen));
        mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
        mobileDrawer.inert = !isOpen;
        mobileDrawer.classList.toggle('is-open', isOpen);
        document.body.style.overflow = isOpen ? 'hidden' : '';
      };
      menuToggle.addEventListener('click', () => setOpen(menuToggle.getAttribute('aria-expanded') !== 'true'));
      mobileDrawer.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setOpen(false)));
      window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && mobileDrawer.classList.contains('is-open')) {
          setOpen(false);
          menuToggle.focus();
        }
      });
    }
  }

  const yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  initQuoteForm();
  initFaq();
  initHeaderAndMenu();
})();
