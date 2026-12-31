/* ==========================================================================
   匯昇活動策劃有限公司 (Glow Up Event Limited Company)
   Event Equipment Rental Interactive Selector & Quote Builder
   ========================================================================== */

(() => {
  'use strict';

  const WHATSAPP_NUMBER = '85269908080';
  const CONTACT_EMAIL = 'info@glowupevent.com.hk';

  // 已選清單：Map<key, { id, name, option, qty }>
  const cart = new Map();
  const selectedAddons = new Set();

  // 一鍵熱門活動套裝預設
  const PRESETS = {
    market: {
      label: '市集單攤位套裝',
      items: [
        { id: 'marquee-3x3', name: '摺疊帳篷 Marquee 3m × 3m', option: '藍色 Blue（標準）', qty: 1 },
        { id: 'folding-table', name: '標準摺疊長桌 Folding Table', option: '標準尺寸（淨檯）', qty: 1 },
        { id: 'folding-chair', name: '標準摺疊椅 Folding Chair', option: '標準款式 Standard', qty: 2 }
      ]
    },
    school: {
      label: '學校開放日 5 攤位套裝',
      items: [
        { id: 'marquee-3x3', name: '摺疊帳篷 Marquee 3m × 3m', option: '白色 White（需額外收費 Extra Fee）', qty: 5 },
        { id: 'folding-table', name: '標準摺疊長桌 Folding Table', option: '標準尺寸（需另加檯布）', qty: 10 },
        { id: 'folding-chair', name: '標準摺疊椅 Folding Chair', option: '標準款式 Standard', qty: 20 },
        { id: 'stanchion', name: '伸縮拉帶圍欄柱 Queue Stanchion', option: '標準伸縮拉帶柱（每支）', qty: 6 }
      ]
    },
    summer: {
      label: '戶外嘉年華消暑套裝',
      items: [
        { id: 'marquee-3x6', name: '大型摺疊帳篷 Marquee 3m × 6m', option: '白色 White（需額外收費 Extra Fee）', qty: 2 },
        { id: 'parasol', name: '戶外太陽傘 Parasol', option: '標準戶外太陽傘（連底座）', qty: 4 },
        { id: 'floor-fan', name: '強力坐地風機 Heavy-Duty Floor Fan', option: '標準強力坐地風機', qty: 4 },
        { id: 'folding-table', name: '標準摺疊長桌 Folding Table', option: '標準尺寸（淨檯）', qty: 4 },
        { id: 'folding-chair', name: '標準摺疊椅 Folding Chair', option: '標準款式 Standard', qty: 16 }
      ]
    }
  };

  // DOM 參照
  const scrollProgressBar = document.getElementById('scrollProgressBar');
  const siteHeader = document.getElementById('siteHeader');
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const headerCartCount = document.getElementById('headerCartCount');
  const sidebarItemCount = document.getElementById('sidebarItemCount');
  const clearCartBtn = document.getElementById('clearCartBtn');
  const selectionEmpty = document.getElementById('selectionEmpty');
  const selectionList = document.getElementById('selectionList');
  const selectionAddons = document.getElementById('selectionAddons');
  const selectionAddonsText = document.getElementById('selectionAddonsText');
  const mobileCartBar = document.getElementById('mobileCartBar');
  const mobileCartCount = document.getElementById('mobileCartCount');
  const toastEl = document.getElementById('toast');

  // Form DOM
  const rentalQuoteForm = document.getElementById('rentalQuoteForm');
  const rName = document.getElementById('rName');
  const rCompany = document.getElementById('rCompany');
  const rPhone = document.getElementById('rPhone');
  const rEmail = document.getElementById('rEmail');
  const rStartDate = document.getElementById('rStartDate');
  const rEndDate = document.getElementById('rEndDate');
  const rAccessTime = document.getElementById('rAccessTime');
  const rReadyTime = document.getElementById('rReadyTime');
  const rTeardownTime = document.getElementById('rTeardownTime');
  const rTimeTbc = document.getElementById('rTimeTbc');
  const rVenue = document.getElementById('rVenue');
  const rNotes = document.getElementById('rNotes');
  const rentalPreview = document.getElementById('rentalPreview');
  const rentalEmailBtn = document.getElementById('rentalEmailBtn');
  const rentalCopyBtn = document.getElementById('rentalCopyBtn');

  // GTM dataLayer 轉化事件推送
  function trackEvent(eventName, params = {}) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: eventName, page_type: 'event_equipment_rental', ...params });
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
     1. 清單管理與畫面同步
     ======================================================================== */
  function addToCart(id, name, option, qty) {
    const validQty = Math.max(1, parseInt(qty, 10) || 1);
    const key = `${id}__${option}`;
    if (cart.has(key)) {
      cart.get(key).qty += validQty;
    } else {
      cart.set(key, { id, name, option, qty: validQty });
    }
    renderCart();
  }

  function updateItemQty(key, delta) {
    if (!cart.has(key)) return;
    const item = cart.get(key);
    item.qty += delta;
    if (item.qty <= 0) {
      cart.delete(key);
    }
    renderCart();
  }

  function renderCart() {
    const entries = Array.from(cart.entries());
    const distinctCount = entries.length;
    const totalUnits = entries.reduce((sum, [, item]) => sum + item.qty, 0);

    if (sidebarItemCount) sidebarItemCount.textContent = String(distinctCount);
    if (clearCartBtn) clearCartBtn.hidden = distinctCount === 0 && selectedAddons.size === 0;
    if (selectionEmpty) selectionEmpty.hidden = distinctCount > 0;

    if (selectionList) {
      selectionList.innerHTML = '';
      entries.forEach(([key, item]) => {
        const li = document.createElement('li');
        li.className = 'selection-row';

        const info = document.createElement('div');
        const nameSpan = document.createElement('span');
        nameSpan.className = 'selection-row__name';
        nameSpan.textContent = item.name;
        const optSpan = document.createElement('span');
        optSpan.className = 'selection-row__opt';
        optSpan.textContent = item.option;
        info.append(nameSpan, optSpan);

        const actions = document.createElement('div');
        actions.className = 'selection-row__actions';

        const decBtn = document.createElement('button');
        decBtn.type = 'button';
        decBtn.className = 'mini-qty-btn';
        decBtn.textContent = '−';
        decBtn.setAttribute('aria-label', `減少 ${item.name}`);
        decBtn.addEventListener('click', () => updateItemQty(key, -1));

        const qtyVal = document.createElement('span');
        qtyVal.className = 'mini-qty-val';
        qtyVal.textContent = String(item.qty);

        const incBtn = document.createElement('button');
        incBtn.type = 'button';
        incBtn.className = 'mini-qty-btn';
        incBtn.textContent = '＋';
        incBtn.setAttribute('aria-label', `增加 ${item.name}`);
        incBtn.addEventListener('click', () => updateItemQty(key, 1));

        actions.append(decBtn, qtyVal, incBtn);
        li.append(info, actions);
        selectionList.appendChild(li);
      });
    }

    // 配送及裝拆增值選項
    if (selectionAddons && selectionAddonsText) {
      if (selectedAddons.size > 0) {
        selectionAddons.hidden = false;
        selectionAddonsText.textContent = Array.from(selectedAddons).join('、');
      } else {
        selectionAddons.hidden = true;
      }
    }

    // 頂部徽章與手機底部條
    if (headerCartCount) {
      if (distinctCount > 0) {
        headerCartCount.hidden = false;
        headerCartCount.textContent = String(distinctCount);
        headerCartCount.classList.remove('is-bump');
        void headerCartCount.offsetWidth;
        headerCartCount.classList.add('is-bump');
      } else {
        headerCartCount.hidden = true;
      }
    }

    if (mobileCartBar && mobileCartCount) {
      mobileCartCount.textContent = `${distinctCount} 款（共 ${totalUnits} 件）`;
      const showBar = distinctCount > 0;
      mobileCartBar.classList.toggle('has-items', showBar);
      document.body.classList.toggle('has-mobile-cart', showBar);
    }

    updatePreview();
  }

  /* ========================================================================
     2. 器材目錄互動（數量步進器、加入清單、分類過濾、套裝帶入）
     ======================================================================== */
  function initCatalog() {
    document.querySelectorAll('.rental-item').forEach((card) => {
      const id = card.dataset.itemId;
      const name = card.dataset.itemName;
      const select = card.querySelector('.control-select');
      const qtyInput = card.querySelector('.qty-input');
      const decBtn = card.querySelector('.qty-dec');
      const incBtn = card.querySelector('.qty-inc');
      const addBtn = card.querySelector('.add-item-btn');

      if (decBtn && qtyInput) {
        decBtn.addEventListener('click', () => {
          const cur = Math.max(1, (parseInt(qtyInput.value, 10) || 1) - 1);
          qtyInput.value = String(cur);
        });
      }

      if (incBtn && qtyInput) {
        incBtn.addEventListener('click', () => {
          const cur = Math.min(1000, (parseInt(qtyInput.value, 10) || 1) + 1);
          qtyInput.value = String(cur);
        });
      }

      if (addBtn) {
        addBtn.addEventListener('click', () => {
          const option = select ? select.value : '標準 Standard';
          const qty = qtyInput ? parseInt(qtyInput.value, 10) || 1 : 1;
          addToCart(id, name, option, qty);
          showToast(`已加入：${name} × ${qty}`);
        });
      }
    });

    // 配送／自取／裝拆勾選
    document.querySelectorAll('input[name="addons"]').forEach((cb) => {
      cb.addEventListener('change', () => {
        if (cb.checked) {
          selectedAddons.add(cb.value);
        } else {
          selectedAddons.delete(cb.value);
        }
        renderCart();
      });
    });

    // 清空按鈕
    if (clearCartBtn) {
      clearCartBtn.addEventListener('click', () => {
        cart.clear();
        selectedAddons.clear();
        document.querySelectorAll('input[name="addons"]').forEach((cb) => {
          cb.checked = false;
        });
        renderCart();
        showToast('已清空已選租借清單');
      });
    }

    // 分類快速過濾
    const catPills = Array.from(document.querySelectorAll('.cat-pill'));
    const catGroups = Array.from(document.querySelectorAll('.catalog-group[data-category]'));
    catPills.forEach((pill) => {
      pill.addEventListener('click', () => {
        const filter = pill.dataset.filter;
        catPills.forEach((p) => p.classList.toggle('is-active', p === pill));
        catGroups.forEach((group) => {
          const match = filter === 'all' || group.dataset.category === filter;
          group.classList.toggle('is-hidden', !match);
        });
      });
    });

    // 一鍵熱門活動套裝
    document.querySelectorAll('[data-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const preset = PRESETS[btn.dataset.preset];
        if (!preset) return;
        cart.clear();
        preset.items.forEach((it) => addToCart(it.id, it.name, it.option, it.qty));
        showToast(`已套用「${preset.label}」，可於右側自由微調數量`);
      });
    });
  }

  /* ========================================================================
     3. 即時報價單文字產生（WhatsApp / Email / 複製）
     ======================================================================== */
  function buildRentalMessage() {
    const lines = ['你好，我想向匯昇活動策劃有限公司（Glow Up Event）查詢「活動器材及帳篷租借」報價：', ''];

    lines.push('【租借器材清單】');
    if (cart.size === 0) {
      lines.push('- （尚未於表格點選器材，請見下方備註）');
    } else {
      cart.forEach((item) => {
        const freeNote = item.id.startsWith('marquee-') ? ' [含免費沙包]' : '';
        lines.push(`- ${item.name}｜${item.option} × ${item.qty}${freeNote}`);
      });
    }

    if (selectedAddons.size > 0) {
      lines.push('');
      lines.push('【取貨 / 運送 / 裝拆服務】');
      selectedAddons.forEach((addon) => lines.push(`- ${addon}`));
    }

    const start = rStartDate ? rStartDate.value : '';
    const end = rEndDate ? rEndDate.value : '';
    const tbc = rTimeTbc ? rTimeTbc.checked : false;
    const access = rAccessTime ? rAccessTime.value.trim() : '';
    const ready = rReadyTime ? rReadyTime.value.trim() : '';
    const teardown = rTeardownTime ? rTeardownTime.value.trim() : '';
    const venue = rVenue ? rVenue.value.trim() : '';
    const name = rName ? rName.value.trim() : '';
    const company = rCompany ? rCompany.value.trim() : '';
    const phone = rPhone ? rPhone.value.trim() : '';
    const email = rEmail ? rEmail.value.trim() : '';
    const notes = rNotes ? rNotes.value.trim() : '';

    lines.push('');
    lines.push('【活動日期及時間】');
    if (start || end) {
      lines.push(`- 租用日期：${start || '未定'} 至 ${end || '未定'}`);
    } else {
      lines.push('- 租用日期：待定');
    }

    if (tbc) {
      lines.push('- 進退場時間：未定（TBC）');
    } else if (access || ready || teardown) {
      if (access) lines.push(`- 最早進場搭建：${access}`);
      if (ready) lines.push(`- 須完成佈置：${ready}`);
      if (teardown) lines.push(`- 可拆卸回收：${teardown}`);
    }
    if (venue) lines.push(`- 活動地點：${venue}`);

    if (name || company || phone || email) {
      lines.push('');
      lines.push('【聯絡資料】');
      if (name) lines.push(`- 聯絡人：${name}`);
      if (company) lines.push(`- 公司 / 機構：${company}`);
      if (phone) lines.push(`- 電話：${phone}`);
      if (email) lines.push(`- 電郵：${email}`);
    }

    if (notes) {
      lines.push('');
      lines.push('【特別要求 / 備註】');
      lines.push(notes);
    }

    lines.push('');
    lines.push('煩請專人提供正式報價單，謝謝！');
    return lines.join('\n');
  }

  function updatePreview() {
    if (!rentalPreview) return;
    rentalPreview.textContent = buildRentalMessage();
  }

  function initForm() {
    const inputs = [rName, rCompany, rPhone, rEmail, rStartDate, rEndDate, rAccessTime, rReadyTime, rTeardownTime, rTimeTbc, rVenue, rNotes];
    inputs.forEach((el) => {
      if (!el) return;
      el.addEventListener('input', updatePreview);
      el.addEventListener('change', () => {
        if (el === rTimeTbc) {
          const disabled = rTimeTbc.checked;
          [rAccessTime, rReadyTime, rTeardownTime].forEach((t) => {
            if (t) t.disabled = disabled;
          });
        }
        updatePreview();
      });
    });

    if (rentalQuoteForm) {
      rentalQuoteForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const message = buildRentalMessage();
        const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
        trackEvent('whatsapp_quote_click', {
          lead_source: 'rental_quote_form',
          item_count: cart.size
        });
        window.open(waUrl, '_blank', 'noopener,noreferrer');
        showToast('正在開啟 WhatsApp（6990 8080）發送器材租借清單');
      });
    }

    if (rentalEmailBtn) {
      rentalEmailBtn.addEventListener('click', () => {
        const subject = '【活動器材及帳篷租借報價查詢】匯昇活動策劃有限公司';
        const body = buildRentalMessage();
        trackEvent('email_quote_click', {
          lead_source: 'rental_quote_form',
          item_count: cart.size
        });
        window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        showToast(`正在開啟電郵寄送至 ${CONTACT_EMAIL}`);
      });
    }

    if (rentalCopyBtn) {
      rentalCopyBtn.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(buildRentalMessage());
          showToast('已複製完整租借報價清單');
        } catch {
          showToast('請手動選取右側預覽文字複製');
        }
      });
    }

    // 追蹤直接聯絡連結
    document.querySelectorAll('a[href^="https://wa.me/"]').forEach((link) => {
      link.addEventListener('click', () => {
        trackEvent('whatsapp_quote_click', { lead_source: 'rental_direct_link' });
      });
    });
    document.querySelectorAll('a[href^="tel:"]').forEach((link) => {
      link.addEventListener('click', () => {
        trackEvent('phone_call_click', { lead_source: 'rental_tel_link' });
      });
    });
    document.querySelectorAll('a[href^="mailto:"]').forEach((link) => {
      link.addEventListener('click', () => {
        trackEvent('email_quote_click', { lead_source: 'rental_mailto_link' });
      });
    });
  }

  /* ========================================================================
     4. PyjamaHK 風格分類互動式 FAQ
     ======================================================================== */
  function initFaq() {
    const tabs = Array.from(document.querySelectorAll('.faq-tab'));
    const groups = Array.from(document.querySelectorAll('.faq-group'));

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const target = tab.dataset.faqTab;
        tabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-selected', String(active));
        });
        groups.forEach((g) => {
          g.classList.toggle('is-active', g.dataset.faqGroup === target);
        });
      });
    });

    groups.forEach((group) => {
      const items = Array.from(group.querySelectorAll('.faq-item'));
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
    });
  }

  /* ========================================================================
     5. 捲動進度條 & 手機選單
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

  // 啟動
  const yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  initCatalog();
  initForm();
  initFaq();
  initHeaderAndMenu();
  renderCart();
})();
