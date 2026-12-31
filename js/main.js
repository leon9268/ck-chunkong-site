/* ==========================================================================
   匯昇活動策劃有限公司 (Glow Up Event Limited Company)
   Kinetic Motion Engine & Interactive Quote Workbench
   ========================================================================== */

(() => {
  'use strict';

  const WHATSAPP_NUMBER = '85269908080';
  const CONTACT_EMAIL = 'info@glowupevent.com.hk';
  const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 六大核心業務結構化資料
  const SERVICES = {
    event: {
      index: '01 / 06',
      tag: 'EVENT & RENTAL · 活動策劃及用品租購',
      title: '活動策劃及用品租購',
      image: 'assets/images/service-event.webp',
      alt: '香港戶外活動 3x3m 白色 Marquee 帳篷、摺檯摺椅及舞台背景板搭建現場',
      summary:
        '從前期策劃、牌照申請、現場人手營運，到 Marquee 帳篷、摺檯摺椅、舞台 Backdrop 租借及活動展覽用品採購，全盤統籌交付。',
      specs: [
        {
          title: '活動策劃與現場管理',
          desc: 'Production、Event Planning & Management、Staffing 人手調配、現場 Operations 及相關牌照申請。'
        },
        {
          title: 'Marquee 帳篷租借',
          desc: '提供 2×2m、3×3m、3×6m 等常用尺寸摺疊帳篷（白／透明／紅藍款），配加厚碳鋼架及沙包配重。'
        },
        {
          title: '場地桌椅及舞台設備',
          desc: '活動摺檯連檯布、疊椅、模組舞台、Backdrop 背景板、不鏽鋼排隊圍欄及音響支援。'
        },
        {
          title: '活動用品及展覽採購',
          desc: '展覽攤位、環保展板、噴畫橫額、宣傳易拉架、攤位遊戲物資及活動紀念品一站採購。'
        }
      ],
      audience: '學校開放日、戶外市集、商場 Roadshow、企業嘉年華、典禮及商業展覽'
    },
    sports: {
      index: '02 / 06',
      tag: 'SPORTS EQUIPMENT · 體育用品採購',
      title: '體育用品採購',
      image: 'assets/images/service-sports.webp',
      alt: '香港學校體育館球類收納車、籃球排球羽毛球及田徑跨欄器材',
      summary:
        '熟悉香港學校及康體團體採購流程，提供各類球類消耗品、田徑競賽器材、體操墊及球場工程防護設施，輕鬆完成學年採購。',
      specs: [
        {
          title: '學校及團體球類用品',
          desc: '籃球、足球、排球、羽毛球及球拍、手球、乒乓球等常備訓練及比賽規格用球批發。'
        },
        {
          title: '田徑及陸運會器材',
          desc: '田徑跨欄、起跑器、室內包膠鉛球、接力棒、捲尺、計時及場地標記用品。'
        },
        {
          title: '體操及室內訓練裝備',
          desc: '防滑體操墊、瑜伽墊、體適能訓練道具、活動球車收納架及電子／翻頁計分板。'
        },
        {
          title: '球場防護及看台設施',
          desc: '球場保護隔網（擋波網）、防水纖維看台長凳、網球及多用途球場配套設備。'
        }
      ],
      audience: '中小學體育科、大專院校、體育會、青少年中心及屋苑會所'
    },
    stationery: {
      index: '03 / 06',
      tag: 'OFFICE STATIONERY · 文儀用品供應',
      title: '文儀用品供應',
      image: 'assets/images/service-stationery.webp',
      alt: '整齊疊放的 A4 影印紙、檔案夾、桌面文具與辦公室列印耗材',
      summary:
        '為香港辦公室、學校校務處及非牟利機構穩定供應影印紙、檔案收納、日常文具及列印耗材，支援定期補貨及整箱直送。',
      specs: [
        {
          title: '各規格影印紙及紙品',
          desc: 'A4 / A3 常用 70g–80g 影印紙、彩色色紙、環保再生紙整箱批發，直送校務處或寫字樓。'
        },
        {
          title: '檔案夾及桌面文具',
          desc: '快勞夾、活頁夾、透明文件套、釘書機、長尾夾、白板筆、筆記簿及教學常備文具。'
        },
        {
          title: '列印及電腦耗材',
          desc: '各品牌雷射碳粉盒、噴墨墨盒、標籤帶、過膠膜及釘裝機耗材一站配齊。'
        },
        {
          title: '行政及茶水間物資',
          desc: '企業日常行政用品、清潔紙品及會議常備物資，支援月結或定期補貨清單管理。'
        }
      ],
      audience: '學校校務處、補習社、寫字樓行政部、社福機構及商舖'
    },
    printing: {
      index: '04 / 06',
      tag: 'CAMPUS PRINTING · 專業校園印刷',
      title: '專業校園印刷',
      image: 'assets/images/service-printing.webp',
      alt: '專業校園精裝校刊、學生手冊、練習簿與高品質印刷打稿色樣',
      summary:
        '貼合香港學校學年節奏，由版面印刷製作、打稿校色至裝釘送校一條龍跟進，涵蓋日常教學刊物至大型校慶特刊。',
      specs: [
        {
          title: '校刊・年報・招生簡介',
          desc: '精裝／膠裝校刊、週年紀念特刊、學校概覽及開放日宣傳小冊子，色彩穩定細膩。'
        },
        {
          title: '學生手冊及課業簿冊',
          desc: '度身訂印學生手冊、家課冊、單行簿、方格簿、學校專印文件夾及通告信封。'
        },
        {
          title: '運動會及典禮印刷品',
          desc: '陸運會／水運會場刊、防水運動員號碼布、畢業典禮場刊、獎狀、證書及邀請卡。'
        },
        {
          title: '大型噴畫及場地宣傳',
          desc: '戶外帆布橫額 Banner、易拉架、KT Board 展板、海報及活動紀念貼紙。'
        }
      ],
      audience: '幼稚園、小學、中學、大專學系、家長教師會及校友會'
    },
    taobao: {
      index: '05 / 06',
      tag: 'TAOBAO SOURCING · 淘寶代購及企業集運',
      title: '淘寶代購及企業集運',
      image: 'assets/images/service-taobao.webp',
      alt: '現代整潔的香港企業集運驗貨倉庫與分檢物流紙箱',
      summary:
        '專為香港學校、社福機構及企業解決內地網購報銷難題：代找貨源、港幣正式報價單及發票配合、驗貨集運直送上門。',
      specs: [
        {
          title: '正規香港公司報價及發票',
          desc: '將淘寶／天貓／1688 貨品及運費折算港幣，出具匯昇活動策劃有限公司報價單與 Invoice 配合核數。'
        },
        {
          title: '代搵貨源及規格核對',
          desc: '協助聯絡內地供應商確認尺寸、電壓、包裝及發貨期，減少買錯規格或漏件風險。'
        },
        {
          title: '多店集運及大件物流',
          desc: '多筆訂單集中收貨合併運港，涵蓋大型道具、教具、展架及重貨清關運輸。'
        },
        {
          title: '到港點貨及專車直送',
          desc: '貨件抵港後核對件數與外箱狀態，直接安排派送至香港學校、辦公室或活動場地。'
        }
      ],
      audience: '需採購教具／活動物資／辦公設備並須公司單據報銷的學校、NGO 及企業'
    },
    moving: {
      index: '06 / 06',
      tag: 'MOVING & LOGISTICS · 專業搬運及物流',
      title: '專業搬運及物流',
      image: 'assets/images/service-moving.webp',
      alt: '香港專業搬運團隊將妥善包裝的辦公室及活動物資裝車運送',
      summary:
        '覆蓋全港十八區寫字樓、學校、家居搬遷及活動物資運送，配備專業保護包裝、拆裝工具及存倉選項，準時可靠。',
      specs: [
        {
          title: '寫字樓・學校・商舖搬遷',
          desc: '辦公桌椅、文件櫃、電腦設備及課室傢俬分區編號搬運，配合非辦公時段減少營運影響。'
        },
        {
          title: '家居及村屋搬運服務',
          desc: '住宅屋苑、唐樓及村屋搬屋，提供厚身紙箱、保護膜、毛氈包覆及大型傢俬拆裝。'
        },
        {
          title: '活動物資來回運送',
          desc: '配合展覽、市集及學校活動時間，負責場地準時進場、現場搬抬及散場清場撤運。'
        },
        {
          title: '清拆棄置及存倉支援',
          desc: '舊傢俬及展覽物資清場處理，並提供長短期存倉安排，靈活銜接裝修或過渡期。'
        }
      ],
      audience: '寫字樓企業、學校校舍、活動主辦機構、商舖及香港家庭'
    }
  };

  // 四大獨立業務專頁對應映射
  const SERVICE_PAGES = {
    event: { url: 'event-equipment-rental/', label: '進入器材自助報價專頁 →' },
    printing: { url: 'campus-printing/', label: '進入校園印刷專頁了解詳情 →' },
    taobao: { url: 'taobao-corporate-sourcing/', label: '進入淘寶企業代購專頁 →' },
    moving: { url: 'office-school-moving/', label: '進入商業及學校搬運專頁 →' }
  };

  let activeServiceKey = 'event';
  const selectedQuoteServices = new Set();

  // DOM 參照
  const introCurtain = document.getElementById('introCurtain');
  const scrollProgressBar = document.getElementById('scrollProgressBar');
  const siteHeader = document.getElementById('siteHeader');
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const fabQuote = document.getElementById('fabQuote');
  const headerQuoteCount = document.getElementById('headerQuoteCount');
  const fabQuoteCount = document.getElementById('fabQuoteCount');
  const toastEl = document.getElementById('toast');

  // Workbench DOM
  const railTabs = Array.from(document.querySelectorAll('.rail-tab'));
  const workbenchIndicator = document.getElementById('workbenchIndicator');
  const stagePanel = document.getElementById('serviceStagePanel');
  const stageMedia = document.getElementById('stageMedia');
  const stageImage = document.getElementById('stageImage');
  const stageWipe = document.getElementById('stageWipe');
  const stageIndex = document.getElementById('stageIndex');
  const stageTag = document.getElementById('stageTag');
  const stageTitle = document.getElementById('stageTitle');
  const stageSummary = document.getElementById('stageSummary');
  const stageSpecs = document.getElementById('stageSpecs');
  const stageAudience = document.getElementById('stageAudience');
  const stageAddQuoteBtn = document.getElementById('stageAddQuoteBtn');
  const stageWhatsappBtn = document.getElementById('stageWhatsappBtn');
  const stageRentalPageBtn = document.getElementById('stageRentalPageBtn');

  // Quote Form DOM
  const quoteForm = document.getElementById('quoteForm');
  const serviceCheckboxes = Array.from(document.querySelectorAll('#quoteServiceSelector input[type="checkbox"]'));
  const clientTypeInput = document.getElementById('clientType');
  const contactNameInput = document.getElementById('contactName');
  const contactPhoneInput = document.getElementById('contactPhone');
  const targetDateInput = document.getElementById('targetDate');
  const detailsInput = document.getElementById('details');
  const quotePreview = document.getElementById('quotePreview');
  const emailQuoteBtn = document.getElementById('emailQuoteBtn');
  const copyQuoteBtn = document.getElementById('copyQuoteBtn');

  let toastTimer = null;
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('is-show');
    }, 2600);
  }

  /* ========================================================================
     1. 開場躍升幕布 + Hero 進場編排
     ======================================================================== */
  function initIntro() {
    if (REDUCED_MOTION) {
      document.body.classList.remove('is-loading');
      document.body.classList.add('is-ready');
      if (introCurtain) introCurtain.classList.add('is-done');
      startCounters();
      return;
    }

    requestAnimationFrame(() => {
      setTimeout(() => {
        document.body.classList.remove('is-loading');
        document.body.classList.add('is-ready');
        startCounters();
      }, 90);

      setTimeout(() => {
        if (introCurtain) introCurtain.classList.add('is-done');
      }, 920);
    });
  }

  /* ========================================================================
     2. 數字滾動計數器
     ======================================================================== */
  let countersStarted = false;
  function startCounters() {
    if (countersStarted) return;
    countersStarted = true;

    const counters = document.querySelectorAll('.counter');
    counters.forEach((el) => {
      const target = Number(el.dataset.target || 0);
      if (REDUCED_MOTION) {
        el.textContent = String(target);
        return;
      }

      const duration = 900;
      const startTime = performance.now();

      function tick(now) {
        const progress = Math.min(1, (now - startTime) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = String(Math.round(target * eased));
        if (progress < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  }

  /* ========================================================================
     3. 捲動進度條、導覽列狀態、浮動鈕自動避開頁尾與微距視差
     ======================================================================== */
  const parallaxEl = document.querySelector('[data-parallax]');
  const navLinks = Array.from(document.querySelectorAll('.site-nav .nav-link[href^="#"]'));
  const observedSections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  let ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;

      if (scrollProgressBar) {
        scrollProgressBar.style.transform = `scaleX(${progress})`;
      }

      if (siteHeader) {
        siteHeader.classList.toggle('is-scrolled', scrollY > 24);
      }

      if (fabQuote) {
        const footerEl = document.querySelector('.site-footer');
        const nearFooter = footerEl
          ? footerEl.getBoundingClientRect().top < window.innerHeight - 40
          : false;
        fabQuote.classList.toggle('is-visible', scrollY > 420 && !nearFooter);
      }

      if (parallaxEl && !REDUCED_MOTION && window.innerWidth > 900 && scrollY < 900) {
        const speed = Number(parallaxEl.dataset.parallax || 0.06);
        parallaxEl.style.transform = `translate3d(0, ${scrollY * speed}px, 0)`;
      }

      let currentId = '';
      observedSections.forEach((sec) => {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= 160) currentId = sec.id;
      });
      navLinks.forEach((link) => {
        link.classList.toggle('is-active', link.getAttribute('href') === `#${currentId}`);
      });

      ticking = false;
    });
  }

  /* ========================================================================
     4. Scroll Reveal 與流程時間軸繪製動畫（漸進增強：僅動畫尚未進入視窗的元素）
     ======================================================================== */
  function initScrollObservers() {
    const revealEls = Array.from(document.querySelectorAll('.reveal'));
    const timelineEl = document.getElementById('processTimeline');

    if (REDUCED_MOTION || !('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('is-visible'));
      if (timelineEl) timelineEl.classList.add('is-drawn');
      return;
    }

    // 僅針對目前位於首屏下方的區塊套用進場動畫，確保首屏與爬蟲永遠立即可見
    const pendingEls = revealEls.filter((el) => el.getBoundingClientRect().top > window.innerHeight * 0.95);
    pendingEls.forEach((el) => el.classList.add('will-reveal'));

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.04, rootMargin: '0px 0px 80px 0px' }
    );

    pendingEls.forEach((el) => revealObserver.observe(el));

    const revealVisibleNow = () => {
      pendingEls.forEach((el) => {
        if (el.classList.contains('is-visible')) return;
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight + 120) {
          el.classList.add('is-visible');
        }
      });
    };
    window.addEventListener('hashchange', () => setTimeout(revealVisibleNow, 60));
    window.addEventListener('scroll', revealVisibleNow, { passive: true });

    if (timelineEl) {
      const timelineObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              timelineEl.classList.add('is-drawn');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.2 }
      );
      timelineObserver.observe(timelineEl);
    }
  }

  /* ========================================================================
     5. 六大核心業務互動工作台
     ======================================================================== */
  function updateIndicatorPosition(tabEl) {
    if (!workbenchIndicator || !tabEl || window.innerWidth <= 860) return;
    const offsetTop = tabEl.offsetTop - 12;
    workbenchIndicator.style.transform = `translateY(${offsetTop}px)`;
    workbenchIndicator.style.height = `${tabEl.offsetHeight}px`;
  }

  function renderServiceSpecs(specs) {
    stageSpecs.innerHTML = '';
    specs.forEach((item) => {
      const box = document.createElement('div');
      box.className = 'spec-box';
      const heading = document.createElement('h4');
      heading.textContent = item.title;
      const desc = document.createElement('p');
      desc.textContent = item.desc;
      box.append(heading, desc);
      stageSpecs.appendChild(box);
    });
  }

  function syncQuoteButtonStates() {
    const isActiveSelected = selectedQuoteServices.has(activeServiceKey);
    if (stageAddQuoteBtn) {
      stageAddQuoteBtn.dataset.service = activeServiceKey;
      stageAddQuoteBtn.classList.toggle('is-selected', isActiveSelected);
      const label = stageAddQuoteBtn.querySelector('.btn__label');
      if (label) {
        label.textContent = isActiveSelected ? '✓ 已加入報價清單（點此移除）' : '＋ 加入報價清單';
      }
    }

    document.querySelectorAll('[data-toggle-quote]').forEach((btn) => {
      const key = btn.dataset.toggleQuote;
      const selected = selectedQuoteServices.has(key);
      btn.classList.toggle('is-selected', selected);
      btn.textContent = selected ? '✓ 已加入報價' : '＋ 加入報價';
    });

    serviceCheckboxes.forEach((checkbox) => {
      const key = checkbox.dataset.serviceKey;
      checkbox.checked = selectedQuoteServices.has(key);
    });

    const count = selectedQuoteServices.size;
    [headerQuoteCount, fabQuoteCount].forEach((badge) => {
      if (!badge) return;
      if (count > 0) {
        badge.hidden = false;
        badge.textContent = String(count);
        badge.classList.remove('is-bump');
        void badge.offsetWidth;
        badge.classList.add('is-bump');
      } else {
        badge.hidden = true;
      }
    });

    updateQuotePreview();
  }

  function selectService(serviceKey, animate = true) {
    const data = SERVICES[serviceKey];
    if (!data) return;

    activeServiceKey = serviceKey;

    let activeTab = null;
    railTabs.forEach((tab) => {
      const isMatch = tab.dataset.service === serviceKey;
      tab.classList.toggle('is-active', isMatch);
      tab.setAttribute('aria-selected', String(isMatch));
      if (isMatch) activeTab = tab;
    });

    if (activeTab) {
      stagePanel.setAttribute('aria-labelledby', activeTab.id);
      updateIndicatorPosition(activeTab);
    }

    const applyContent = () => {
      stageImage.src = data.image;
      stageImage.alt = data.alt;
      stageIndex.textContent = data.index;
      stageTag.textContent = data.tag;
      stageTitle.textContent = data.title;
      stageSummary.textContent = data.summary;
      stageAudience.textContent = data.audience;
      renderServiceSpecs(data.specs);

      const directMsg = `你好，我想查詢匯昇活動策劃（Glow Up Event）的「${data.title}」服務報價。`;
      stageWhatsappBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(directMsg)}`;
      if (stageRentalPageBtn) {
        const pageInfo = SERVICE_PAGES[serviceKey];
        if (pageInfo) {
          stageRentalPageBtn.hidden = false;
          stageRentalPageBtn.href = pageInfo.url;
          const labelSpan = stageRentalPageBtn.querySelector('.btn__label');
          if (labelSpan) labelSpan.textContent = pageInfo.label;
        } else {
          stageRentalPageBtn.hidden = true;
        }
      }
      syncQuoteButtonStates();
    };

    if (!animate || REDUCED_MOTION) {
      applyContent();
      return;
    }

    stageWipe.classList.remove('is-wiping');
    stageMedia.classList.add('is-entering');
    void stageWipe.offsetWidth;
    stageWipe.classList.add('is-wiping');

    setTimeout(() => {
      applyContent();
    }, 220);

    setTimeout(() => {
      stageMedia.classList.remove('is-entering');
    }, 560);
  }

  function toggleServiceInQuote(serviceKey) {
    const data = SERVICES[serviceKey];
    if (!data) return;

    if (selectedQuoteServices.has(serviceKey)) {
      selectedQuoteServices.delete(serviceKey);
      showToast(`已從報價清單移除：${data.title}`);
    } else {
      selectedQuoteServices.add(serviceKey);
      showToast(`已加入報價清單：${data.title}`);
    }
    syncQuoteButtonStates();
  }

  function initWorkbench() {
    Object.values(SERVICES).forEach((svc) => {
      const img = new Image();
      img.src = svc.image;
    });

    railTabs.forEach((tab, idx) => {
      tab.addEventListener('click', () => {
        if (tab.dataset.service !== activeServiceKey) {
          selectService(tab.dataset.service, true);
        }
      });

      tab.addEventListener('keydown', (e) => {
        let nextIdx = null;
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
          nextIdx = (idx + 1) % railTabs.length;
        } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
          nextIdx = (idx - 1 + railTabs.length) % railTabs.length;
        }
        if (nextIdx !== null) {
          e.preventDefault();
          railTabs[nextIdx].focus();
          selectService(railTabs[nextIdx].dataset.service, true);
        }
      });
    });

    if (stageAddQuoteBtn) {
      stageAddQuoteBtn.addEventListener('click', () => {
        toggleServiceInQuote(activeServiceKey);
      });
    }

    document.querySelectorAll('[data-jump-service], [data-select-workbench]').forEach((el) => {
      el.addEventListener('click', (e) => {
        const key = el.dataset.jumpService || el.dataset.selectWorkbench;
        if (!SERVICES[key]) return;
        if (el.tagName === 'BUTTON') e.preventDefault();
        selectService(key, true);
        const section = document.getElementById('services');
        if (section) {
          section.scrollIntoView({ behavior: REDUCED_MOTION ? 'auto' : 'smooth' });
        }
      });
    });

    document.querySelectorAll('[data-toggle-quote]').forEach((btn) => {
      btn.addEventListener('click', () => {
        toggleServiceInQuote(btn.dataset.toggleQuote);
      });
    });

    selectService('event', false);
    window.addEventListener('resize', () => {
      const activeTab = railTabs.find((t) => t.dataset.service === activeServiceKey);
      updateIndicatorPosition(activeTab);
    });
  }

  /* ========================================================================
     6. FAQ 手風琴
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
          const otherBtn = other.querySelector('.faq-trigger');
          if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
        });

        if (!wasOpen) {
          item.classList.add('is-open');
          trigger.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  /* ========================================================================
     7. 互動式即時報價單（WhatsApp + 電郵 + 一鍵複製）
     ======================================================================== */
  function buildQuoteMessage() {
    const chosenTitles = Array.from(selectedQuoteServices).map((k) => SERVICES[k].title);
    const serviceLine = chosenTitles.length > 0 ? chosenTitles.join('、') : '（尚未指定，請協助介紹報價）';
    const clientType = clientTypeInput ? clientTypeInput.value : '學校 / 教育機構';
    const name = contactNameInput ? contactNameInput.value.trim() : '';
    const phone = contactPhoneInput ? contactPhoneInput.value.trim() : '';
    const targetDate = targetDateInput ? targetDateInput.value.trim() : '';
    const details = detailsInput ? detailsInput.value.trim() : '';

    const lines = [
      '你好，我想向匯昇活動策劃有限公司（Glow Up Event）查詢報價：',
      '',
      `【查詢服務】${serviceLine}`,
      `【機構類型】${clientType}`
    ];

    if (name) lines.push(`【聯絡人】${name}`);
    if (phone) lines.push(`【聯絡電話】${phone}`);
    if (targetDate) lines.push(`【日期 / 地區】${targetDate}`);
    if (details) {
      lines.push('');
      lines.push('【補充需求】');
      lines.push(details);
    }
    lines.push('');
    lines.push('煩請專人跟進回覆，謝謝！');

    return lines.join('\n');
  }

  function updateQuotePreview() {
    if (!quotePreview) return;
    quotePreview.textContent = buildQuoteMessage();
  }

  function initQuoteForm() {
    serviceCheckboxes.forEach((cb) => {
      cb.addEventListener('change', () => {
        const key = cb.dataset.serviceKey;
        if (cb.checked) {
          selectedQuoteServices.add(key);
        } else {
          selectedQuoteServices.delete(key);
        }
        syncQuoteButtonStates();
      });
    });

    [clientTypeInput, contactNameInput, contactPhoneInput, targetDateInput, detailsInput].forEach((input) => {
      if (!input) return;
      input.addEventListener('input', updateQuotePreview);
      input.addEventListener('change', updateQuotePreview);
    });

    if (quoteForm) {
      quoteForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const message = buildQuoteMessage();
        const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
        trackEvent('whatsapp_quote_click', {
          lead_source: 'quote_form',
          selected_services: Array.from(selectedQuoteServices).join(',') || 'unspecified'
        });
        window.open(waUrl, '_blank', 'noopener,noreferrer');
        showToast('正在開啟 WhatsApp（6990 8080）傳送報價查詢');
      });
    }

    if (emailQuoteBtn) {
      emailQuoteBtn.addEventListener('click', () => {
        const subject = '【網站報價查詢】匯昇活動策劃有限公司 Glow Up Event';
        const body = buildQuoteMessage();
        trackEvent('email_quote_click', {
          lead_source: 'quote_form',
          selected_services: Array.from(selectedQuoteServices).join(',') || 'unspecified'
        });
        window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        showToast(`正在開啟電郵寄送至 ${CONTACT_EMAIL}`);
      });
    }

    if (copyQuoteBtn) {
      copyQuoteBtn.addEventListener('click', async () => {
        const text = buildQuoteMessage();
        try {
          await navigator.clipboard.writeText(text);
          showToast('已複製查詢內容，可直接傳送給 6990 8080 或電郵');
        } catch {
          showToast('請手動選取右側預覽文字進行複製');
        }
      });
    }

    updateQuotePreview();
  }

  /* ========================================================================
     8. 手機版抽屜選單
     ======================================================================== */
  function initMobileMenu() {
    if (!menuToggle || !mobileDrawer) return;
    mobileDrawer.inert = true;

    function setOpen(isOpen) {
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
      mobileDrawer.inert = !isOpen;
      mobileDrawer.classList.toggle('is-open', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    }

    menuToggle.addEventListener('click', () => {
      const next = menuToggle.getAttribute('aria-expanded') !== 'true';
      setOpen(next);
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setOpen(false));
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileDrawer.classList.contains('is-open')) {
        setOpen(false);
        menuToggle.focus();
      }
    });
  }

  /* ========================================================================
     9. GTM / Google Ads 轉化事件推送（dataLayer）
     ======================================================================== */
  function trackEvent(eventName, params = {}) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: eventName, ...params });
  }

  function initConversionTracking() {
    document.querySelectorAll('a[href^="https://wa.me/"]').forEach((link) => {
      link.addEventListener('click', () => {
        trackEvent('whatsapp_quote_click', {
          lead_source: link.id || 'direct_link',
          link_text: link.textContent.trim()
        });
      });
    });

    document.querySelectorAll('a[href^="tel:"]').forEach((link) => {
      link.addEventListener('click', () => {
        trackEvent('phone_call_click', {
          lead_source: link.className || 'tel_link',
          phone_number: '69908080'
        });
      });
    });

    document.querySelectorAll('a[href^="mailto:"]').forEach((link) => {
      link.addEventListener('click', () => {
        trackEvent('email_quote_click', {
          lead_source: link.className || 'mailto_link',
          email: CONTACT_EMAIL
        });
      });
    });
  }

  /* ========================================================================
     啟動
     ======================================================================== */
  const yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  initIntro();
  initScrollObservers();
  initWorkbench();
  initFaq();
  initQuoteForm();
  initMobileMenu();
  initConversionTracking();

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();
