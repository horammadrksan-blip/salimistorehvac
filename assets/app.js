/**
 * salimihvac — Vanilla JavaScript Application Logic
 * Zero dependencies, zero build step — works directly on GitHub Pages.
 */

(function () {
  'use strict';

  var CONFIG = window.STORE_CONFIG || {
    brand: 'salimihvac',
    brandFa: 'تجهیزات گرمایشی و سرمایشی سلیمی',
    phone: '09187902831',
    phoneHref: 'tel:09187902831',
    telegramUsername: 'salimihvac',
    address: 'کردستان، سنندج، خیابان انقلاب، نرسیده به تونل، جنب اداره تاکسیرانی'
  };

  var CATEGORIES = window.CATEGORIES || [];
  var PRODUCTS = window.PRODUCTS || [];

  /* Helpers */
  function toFaDigits(value) {
    var map = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
    return String(value).replace(/\d/g, function (d) { return map[Number(d)]; });
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getParam(key) {
    try {
      return new URLSearchParams(window.location.search).get(key) || '';
    } catch (e) {
      return '';
    }
  }

  function buildTelegramUrl(message) {
    var handle = (CONFIG.telegramUsername || 'salimihvac').replace(/^@/, '');
    return 'https://t.me/' + encodeURIComponent(handle) + '?text=' + encodeURIComponent(message);
  }

  function telegramSvgIcon(size) {
    var px = size || 18;
    return '<svg width="' + px + '" height="' + px + '" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style="flex-shrink:0">' +
      '<path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>' +
      '</svg>';
  }

  /* Toast notification */
  var toastTimer = null;
  function showToast(message) {
    var existing = document.getElementById('salimi-toast');
    if (existing) existing.remove();
    var el = document.createElement('div');
    el.id = 'salimi-toast';
    el.className = 'toast';
    el.setAttribute('role', 'status');
    el.innerHTML = '<span class="material-symbols-outlined icon-sm text-orange" aria-hidden="true">check_circle</span><span>' + escapeHtml(message) + '</span>';
    document.body.appendChild(el);
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      if (el.parentNode) el.remove();
    }, 3200);
  }

  /* Copy text helper */
  function copyText(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        showToast(successMsg || 'متن با موفقیت کپی شد.');
      }).catch(function () {
        fallbackCopy(text, successMsg);
      });
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast(successMsg || 'متن با موفقیت کپی شد.');
    } catch (e) {
      showToast('امکان کپی خودکار وجود ندارد؛ لطفاً متن را دستی انتخاب کنید.');
    }
    ta.remove();
  }

  /* Global safe image fallback */
  function bindImageFallbacks(root) {
    var imgs = (root || document).querySelectorAll('img');
    imgs.forEach(function (img) {
      if (img.dataset.fallbackBound) return;
      img.dataset.fallbackBound = '1';
      img.addEventListener('error', function () {
        if (img.dataset.fallbackApplied) return;
        img.dataset.fallbackApplied = '1';
        img.src = 'assets/images/prod_kerosene_heater.svg';
      });
    });
  }

  /* Render Product Card HTML */
  function renderProductCard(product, options) {
    var opts = options || {};
    var cardClass = opts.surfaceBg ? 'product-card product-card--bg' : 'product-card';
    var tagClass = product.group === 'cooling' ? 'tag--cooling' : 'tag--heating';
    var detailUrl = 'product.html?id=' + encodeURIComponent(product.id);
    var safeTitle = escapeHtml(product.title);
    var safeCat = escapeHtml(product.category);
    var safeTag = escapeHtml(product.tag || product.category);
    var safeDesc = escapeHtml(product.shortDesc);

    return (
      '<article class="' + cardClass + ' reveal" data-cat="' + escapeHtml(product.catId) + '" data-group="' + escapeHtml(product.group) + '">' +
        '<a href="' + detailUrl + '" class="product-card__media" aria-label="' + safeTitle + '">' +
          '<img class="product-card__img" src="' + escapeHtml(product.image) + '" alt="' + safeTitle + '" loading="lazy">' +
          '<span class="product-card__overlay">' + safeCat + '</span>' +
        '</a>' +
        '<div class="product-card__body">' +
          '<span class="tag ' + tagClass + '">' + safeTag + '</span>' +
          '<h3 class="product-card__title"><a href="' + detailUrl + '">' + safeTitle + '</a></h3>' +
          '<p class="product-card__desc text-pretty">' + safeDesc + '</p>' +
          '<footer class="product-card__footer">' +
            '<div class="product-card__price-row">' +
              '<span class="product-card__price">استعلام قیمت</span>' +
              '<a href="' + CONFIG.phoneHref + '" class="mono ltr tabular-nums text-muted" style="font-size:12px;">' + CONFIG.phone + '</a>' +
            '</div>' +
            '<div class="product-card__actions">' +
              '<a href="' + detailUrl + '" class="btn btn--primary btn--sm">مشاهده محصول</a>' +
              '<button type="button" class="btn btn--telegram-soft btn--sm" data-tg-order="' + escapeHtml(product.id) + '" aria-label="سفارش ' + safeTitle + ' در تلگرام" title="سفارش سریع در تلگرام">' +
                telegramSvgIcon(16) +
                '<span>تلگرام</span>' +
              '</button>' +
            '</div>' +
          '</footer>' +
        '</div>' +
      '</article>'
    );
  }

  /* Render Category Card HTML */
  function renderCategoryCard(cat) {
    var modClass = cat.group === 'cooling' ? 'cat-card--cooling' : 'cat-card--heating';
    return (
      '<a href="products.html?cat=' + encodeURIComponent(cat.id) + '" class="cat-card ' + modClass + ' reveal">' +
        '<div class="cat-card__media">' +
          '<img class="cat-card__img" src="' + escapeHtml(cat.image) + '" alt="' + escapeHtml(cat.name) + '" loading="lazy">' +
        '</div>' +
        '<div class="cat-card__body">' +
          '<div>' +
            '<h3 class="cat-card__title">' + escapeHtml(cat.name) + '</h3>' +
            '<span class="cat-card__link">مشاهده محصولات</span>' +
          '</div>' +
          '<span class="material-symbols-outlined cat-card__arrow" aria-hidden="true">arrow_back</span>' +
        '</div>' +
      '</a>'
    );
  }

  /* Scroll Header & Reveal Observer */
  function initScrollEffects() {
    var header = document.querySelector('.site-header');
    if (header) {
      var onScroll = function () {
        if (window.scrollY > 12) header.classList.add('is-scrolled');
        else header.classList.remove('is-scrolled');
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }

    observeReveals();
  }

  var revealObserver = null;
  function observeReveals() {
    var els = document.querySelectorAll('.reveal:not(.is-visible)');
    if (!els.length) return;
    if (!('IntersectionObserver' in window)) {
      els.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });
    }
    els.forEach(function (el) { revealObserver.observe(el); });
  }

  /* Mobile Drawer */
  function initMobileMenu() {
    var btn = document.getElementById('mobile-menu-btn');
    var drawer = document.getElementById('mobile-nav-drawer');
    if (!btn || !drawer) return;

    btn.addEventListener('click', function () {
      var isHidden = drawer.hasAttribute('hidden');
      if (isHidden) {
        drawer.removeAttribute('hidden');
        btn.setAttribute('aria-expanded', 'true');
        btn.innerHTML = '<span class="material-symbols-outlined icon-lg" aria-hidden="true">close</span>';
      } else {
        drawer.setAttribute('hidden', '');
        btn.setAttribute('aria-expanded', 'false');
        btn.innerHTML = '<span class="material-symbols-outlined icon-lg" aria-hidden="true">menu</span>';
      }
    });

    drawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        drawer.setAttribute('hidden', '');
        btn.setAttribute('aria-expanded', 'false');
        btn.innerHTML = '<span class="material-symbols-outlined icon-lg" aria-hidden="true">menu</span>';
      });
    });
  }

  /* Telegram Quick-Order Modal */
  var currentModalProduct = null;

  function ensureTelegramModal() {
    if (document.getElementById('tg-order-modal')) return;

    var backdrop = document.createElement('div');
    backdrop.id = 'tg-order-modal';
    backdrop.className = 'modal-backdrop';
    backdrop.setAttribute('hidden', '');
    backdrop.setAttribute('role', 'dialog');
    backdrop.setAttribute('aria-modal', 'true');
    backdrop.setAttribute('aria-labelledby', 'tg-modal-title');
    backdrop.innerHTML =
      '<div class="modal">' +
        '<div class="modal__head">' +
          '<div class="modal__title" id="tg-modal-title">' +
            telegramSvgIcon(20) +
            '<span>ثبت سفارش و استعلام در تلگرام</span>' +
          '</div>' +
          '<button type="button" class="modal__close" id="tg-modal-close" aria-label="بستن">' +
            '<span class="material-symbols-outlined icon-md" aria-hidden="true">close</span>' +
          '</button>' +
        '</div>' +
        '<div class="modal__body">' +
          '<div class="field">' +
            '<label for="tg-product" class="field__label">محصول / دسته‌بندی</label>' +
            '<input id="tg-product" type="text" class="input" placeholder="مثال: کولر گازی اسپلیت دیواری">' +
          '</div>' +
          '<div class="form-row-2">' +
            '<div class="field">' +
              '<label for="tg-name" class="field__label">نام و نام خانوادگی</label>' +
              '<input id="tg-name" type="text" class="input" placeholder="مثال: آرمان محمدی">' +
            '</div>' +
            '<div class="field">' +
              '<label for="tg-qty" class="field__label">تعداد</label>' +
              '<input id="tg-qty" type="number" min="1" value="1" class="input tabular-nums">' +
            '</div>' +
          '</div>' +
          '<div class="field">' +
            '<label for="tg-note" class="field__label">توضیحات / متراژ محیط (اختیاری)</label>' +
            '<textarea id="tg-note" class="textarea" rows="3" placeholder="مثال: متراژ محیط ۶۰ متر، نیاز به مشاوره ظرفیت و قیمت روز..."></textarea>' +
          '</div>' +
          '<div>' +
            '<span class="field__label" style="display:block;margin-bottom:6px;">پیش‌نمایش پیام تلگرام</span>' +
            '<div id="tg-preview" class="modal__preview"></div>' +
          '</div>' +
          '<div style="display:grid;grid-template-columns:1fr auto;gap:8px;">' +
            '<a id="tg-send-link" href="#" target="_blank" rel="noopener noreferrer" class="btn btn--telegram">' +
              telegramSvgIcon(18) +
              '<span>ارسال مستقیم در تلگرام</span>' +
            '</a>' +
            '<button type="button" id="tg-copy-btn" class="btn btn--outline-dark btn--sm" title="کپی متن پیام">' +
              '<span class="material-symbols-outlined icon-sm" aria-hidden="true">content_copy</span>' +
              '<span>کپی</span>' +
            '</button>' +
          '</div>' +
          '<a href="' + CONFIG.phoneHref + '" class="btn btn--orange btn--orange-dark-hover btn--full btn--sm">' +
            '<span class="material-symbols-outlined icon-sm" aria-hidden="true">call</span>' +
            '<span>یا تماس مستقیم با فروشگاه: <span class="mono ltr tabular-nums">' + CONFIG.phone + '</span></span>' +
          '</a>' +
        '</div>' +
      '</div>';

    document.body.appendChild(backdrop);

    var closeModal = function () {
      backdrop.setAttribute('hidden', '');
      document.body.style.overflow = '';
    };

    document.getElementById('tg-modal-close').addEventListener('click', closeModal);
    backdrop.addEventListener('click', function (e) {
      if (e.target === backdrop) closeModal();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !backdrop.hasAttribute('hidden')) closeModal();
    });

    ['tg-product', 'tg-name', 'tg-qty', 'tg-note'].forEach(function (id) {
      document.getElementById(id).addEventListener('input', updateTelegramPreview);
    });

    document.getElementById('tg-copy-btn').addEventListener('click', function () {
      var msg = buildOrderMessage();
      copyText(msg, 'متن سفارش کپی شد. می‌توانید در تلگرام ارسال کنید.');
    });

    document.getElementById('tg-send-link').addEventListener('click', function () {
      showToast('در حال باز کردن تلگرام فروشگاه salimihvac...');
    });
  }

  function buildOrderMessage() {
    var prodEl = document.getElementById('tg-product');
    var nameEl = document.getElementById('tg-name');
    var qtyEl = document.getElementById('tg-qty');
    var noteEl = document.getElementById('tg-note');

    var prod = (prodEl ? prodEl.value : '').trim() || 'مشاوره و استعلام قیمت تجهیزات';
    var name = (nameEl ? nameEl.value : '').trim();
    var qty = (qtyEl ? qtyEl.value : '1').trim() || '1';
    var note = (noteEl ? noteEl.value : '').trim();

    var lines = [
      'سلام فروشگاه salimihvac،',
      'درخواست سفارش / استعلام قیمت:',
      'محصول: ' + prod,
      'تعداد: ' + qty
    ];
    if (name) lines.push('نام: ' + name);
    if (note) lines.push('توضیحات: ' + note);
    if (currentModalProduct && currentModalProduct.category) {
      lines.push('دسته‌بندی: ' + currentModalProduct.category);
    }
    return lines.join('\n');
  }

  function updateTelegramPreview() {
    var msg = buildOrderMessage();
    var preview = document.getElementById('tg-preview');
    var sendLink = document.getElementById('tg-send-link');
    if (preview) preview.textContent = msg;
    if (sendLink) sendLink.href = buildTelegramUrl(msg);
  }

  function openTelegramModal(productOrLabel) {
    ensureTelegramModal();
    var modal = document.getElementById('tg-order-modal');
    var prodInput = document.getElementById('tg-product');

    if (productOrLabel && typeof productOrLabel === 'object') {
      currentModalProduct = productOrLabel;
      prodInput.value = productOrLabel.title;
    } else if (typeof productOrLabel === 'string' && productOrLabel.trim()) {
      var found = PRODUCTS.find(function (p) { return p.id === productOrLabel; });
      if (found) {
        currentModalProduct = found;
        prodInput.value = found.title;
      } else {
        currentModalProduct = null;
        prodInput.value = productOrLabel;
      }
    } else {
      currentModalProduct = null;
      prodInput.value = '';
    }

    updateTelegramPreview();
    modal.removeAttribute('hidden');
    document.body.style.overflow = 'hidden';
    setTimeout(function () {
      var focusTarget = prodInput.value ? document.getElementById('tg-name') : prodInput;
      if (focusTarget) focusTarget.focus();
    }, 60);
  }

  /* Global event delegation for Telegram buttons */
  function initTelegramTriggers() {
    document.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-tg-order]');
      if (!btn) return;
      e.preventDefault();
      openTelegramModal(btn.getAttribute('data-tg-order'));
    });

    /* Inject floating Telegram button on every page */
    if (!document.getElementById('fab-telegram')) {
      var fab = document.createElement('button');
      fab.id = 'fab-telegram';
      fab.type = 'button';
      fab.className = 'fab-telegram';
      fab.setAttribute('aria-label', 'سفارش و مشاوره سریع در تلگرام');
      fab.setAttribute('data-tg-order', '');
      fab.innerHTML = telegramSvgIcon(20) + '<span class="fab-telegram__label">سفارش در تلگرام</span>';
      document.body.appendChild(fab);
    }
  }

  /* Page: Home (index.html) */
  function initHomePage() {
    var catGrid = document.getElementById('home-categories-grid');
    if (catGrid) {
      catGrid.innerHTML = CATEGORIES.map(renderCategoryCard).join('');
      bindImageFallbacks(catGrid);
    }

    var featGrid = document.getElementById('home-featured-grid');
    if (featGrid) {
      var featured = PRODUCTS.filter(function (p) { return p.featured; }).slice(0, 4);
      featGrid.innerHTML = featured.map(function (p) {
        return renderProductCard(p, { surfaceBg: true });
      }).join('');
      bindImageFallbacks(featGrid);
    }

    observeReveals();
  }

  /* Page: Catalog (products.html) */
  function initCatalogPage() {
    var grid = document.getElementById('catalog-product-grid');
    if (!grid) return;

    var filtersWrap = document.getElementById('catalog-category-filters');
    var searchInput = document.getElementById('catalog-search');
    var sortSelect = document.getElementById('catalog-sort');
    var countEl = document.getElementById('catalog-count');
    var emptyEl = document.getElementById('catalog-empty');
    var bannerTitle = document.getElementById('catalog-banner-title');
    var bannerDesc = document.getElementById('catalog-banner-desc');
    var resetBtn = document.getElementById('catalog-reset-btn');

    var initialCat = getParam('cat') || 'all';
    var validCat = initialCat === 'all' || CATEGORIES.some(function (c) { return c.id === initialCat; });
    var state = {
      cat: validCat ? initialCat : 'all',
      query: getParam('q') || '',
      sort: 'default'
    };

    if (searchInput && state.query) searchInput.value = state.query;

    /* Render sidebar filter buttons */
    function renderFilters() {
      if (!filtersWrap) return;
      var html = '<button type="button" class="filter-btn' + (state.cat === 'all' ? ' is-active' : '') + '" data-cat="all">' +
        '<span>همه محصولات</span><span class="filter-btn__count tabular-nums">' + toFaDigits(PRODUCTS.length) + '</span></button>';

      CATEGORIES.forEach(function (cat) {
        var count = PRODUCTS.filter(function (p) { return p.catId === cat.id; }).length;
        html += '<button type="button" class="filter-btn' + (state.cat === cat.id ? ' is-active' : '') + '" data-cat="' + escapeHtml(cat.id) + '">' +
          '<span>' + escapeHtml(cat.name) + '</span><span class="filter-btn__count tabular-nums">' + toFaDigits(count) + '</span></button>';
      });

      filtersWrap.innerHTML = html;
      filtersWrap.querySelectorAll('.filter-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          state.cat = btn.getAttribute('data-cat');
          try {
            var url = new URL(window.location.href);
            if (state.cat === 'all') url.searchParams.delete('cat');
            else url.searchParams.set('cat', state.cat);
            window.history.replaceState({}, '', url.toString());
          } catch (e) {}
          renderFilters();
          renderProducts();
        });
      });
    }

    function updateBanner() {
      if (!bannerTitle || !bannerDesc) return;
      if (state.cat === 'all') {
        bannerTitle.textContent = 'کاتالوگ محصولات گرمایشی و سرمایشی';
        bannerDesc.textContent = 'فیلتر بر اساس دسته‌بندی، جستجوی سریع و سفارش مستقیم از طریق تلگرام یا تماس تلفنی';
      } else {
        var catObj = CATEGORIES.find(function (c) { return c.id === state.cat; });
        if (catObj) {
          bannerTitle.textContent = catObj.name;
          bannerDesc.textContent = catObj.description;
        }
      }
    }

    function renderProducts() {
      updateBanner();
      var q = state.query.trim().toLowerCase();
      var filtered = PRODUCTS.filter(function (p) {
        var matchCat = state.cat === 'all' || p.catId === state.cat;
        var haystack = (p.title + ' ' + p.category + ' ' + (p.tag || '') + ' ' + p.shortDesc).toLowerCase();
        var matchQuery = !q || haystack.indexOf(q) !== -1;
        return matchCat && matchQuery;
      });

      if (state.sort === 'cooling') {
        filtered = filtered.slice().sort(function (a, b) {
          return (a.group === 'cooling' ? -1 : 1) - (b.group === 'cooling' ? -1 : 1);
        });
      } else if (state.sort === 'heating') {
        filtered = filtered.slice().sort(function (a, b) {
          return (a.group === 'heating' ? -1 : 1) - (b.group === 'heating' ? -1 : 1);
        });
      }

      if (countEl) {
        countEl.textContent = toFaDigits(filtered.length) + ' محصول نمایش داده شده';
      }

      if (!filtered.length) {
        grid.innerHTML = '';
        grid.hidden = true;
        if (emptyEl) emptyEl.hidden = false;
      } else {
        grid.hidden = false;
        if (emptyEl) emptyEl.hidden = true;
        grid.innerHTML = filtered.map(function (p) { return renderProductCard(p); }).join('');
        bindImageFallbacks(grid);
        observeReveals();
      }
    }

    if (searchInput) {
      searchInput.addEventListener('input', function () {
        state.query = searchInput.value;
        renderProducts();
      });
    }

    if (sortSelect) {
      sortSelect.addEventListener('change', function () {
        state.sort = sortSelect.value;
        renderProducts();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        state.cat = 'all';
        state.query = '';
        state.sort = 'default';
        if (searchInput) searchInput.value = '';
        if (sortSelect) sortSelect.value = 'default';
        renderFilters();
        renderProducts();
      });
    }

    renderFilters();
    renderProducts();
  }

  /* Page: Product Detail (product.html) */
  function initProductDetailPage() {
    var root = document.getElementById('product-detail-root');
    if (!root) return;

    var id = getParam('id');
    var product = PRODUCTS.find(function (p) { return p.id === id; }) || PRODUCTS[0];
    document.title = product.title + ' — salimihvac';

    var breadcrumbCat = document.getElementById('detail-breadcrumb-cat');
    var breadcrumbTitle = document.getElementById('detail-breadcrumb-title');
    if (breadcrumbCat) {
      breadcrumbCat.textContent = product.category;
      breadcrumbCat.href = 'products.html?cat=' + encodeURIComponent(product.catId);
    }
    if (breadcrumbTitle) breadcrumbTitle.textContent = product.title;

    var gallery = product.gallery && product.gallery.length ? product.gallery : [
      product.image,
      'assets/images/hero_hvac_equipment.jpg',
      'assets/images/prod_evaporative_cooler.jpg',
      'assets/images/prod_industrial_heater.jpg'
    ];

    var tagClass = product.group === 'cooling' ? 'tag--cooling' : 'tag--heating';
    var specsHtml = (product.specs || []).map(function (s) {
      return '<div class="spec-row"><span class="spec-row__key">' + escapeHtml(s.key) + '</span><span class="spec-row__val">' + escapeHtml(s.value) + '</span></div>';
    }).join('');

    var thumbsHtml = gallery.map(function (src, idx) {
      return '<button type="button" class="thumb-btn' + (idx === 0 ? ' is-active' : '') + '" data-src="' + escapeHtml(src) + '" aria-label="نمای ' + toFaDigits(idx + 1) + '">' +
        '<img src="' + escapeHtml(src) + '" alt="' + escapeHtml(product.title) + ' — نمای ' + toFaDigits(idx + 1) + '">' +
        '</button>';
    }).join('');

    root.innerHTML =
      '<div class="gallery">' +
        '<div class="gallery__main">' +
          '<img id="main-gallery-img" src="' + escapeHtml(gallery[0]) + '" alt="' + escapeHtml(product.title) + '">' +
        '</div>' +
        '<div class="gallery__thumbs">' + thumbsHtml + '</div>' +
      '</div>' +
      '<div style="display:flex;flex-direction:column;gap:20px;">' +
        '<div style="display:flex;flex-direction:column;gap:10px;padding-bottom:20px;border-bottom:1px solid var(--border-subtle);">' +
          '<span class="tag ' + tagClass + '">دسته‌بندی: ' + escapeHtml(product.category) + '</span>' +
          '<h1 class="section__title" style="font-size:clamp(24px,2.8vw,32px);">' + escapeHtml(product.title) + '</h1>' +
          '<p class="text-muted text-pretty" style="font-size:15px;line-height:1.8;">' + escapeHtml(product.fullDesc || product.shortDesc) + '</p>' +
        '</div>' +
        '<div class="price-box">' +
          '<div>' +
            '<span class="text-muted" style="font-size:13px;display:block;margin-bottom:4px;">وضعیت قیمت و موجودی</span>' +
            '<span class="text-primary" style="font-size:22px;font-weight:700;">استعلام قیمت روز</span>' +
          '</div>' +
          '<div class="price-box__actions">' +
            '<a href="' + CONFIG.phoneHref + '" class="btn btn--orange btn--orange-dark-hover">' +
              '<span class="material-symbols-outlined icon-md" aria-hidden="true">call</span>' +
              '<span>تماس: <span class="mono ltr tabular-nums">' + CONFIG.phone + '</span></span>' +
            '</a>' +
            '<button type="button" class="btn btn--telegram" data-tg-order="' + escapeHtml(product.id) + '">' +
              telegramSvgIcon(18) +
              '<span>سفارش سریع در تلگرام</span>' +
            '</button>' +
          '</div>' +
        '</div>' +
        '<div class="callout-strip">' +
          '<strong class="text-primary" style="font-size:15px;">مشاوره و خرید حضوری در فروشگاه سلیمی</strong>' +
          '<span class="text-muted" style="font-size:14px;">' + escapeHtml(CONFIG.address) + '</span>' +
        '</div>' +
        '<div style="display:flex;flex-direction:column;gap:10px;">' +
          '<h2 class="text-primary" style="font-size:18px;font-weight:700;padding-bottom:8px;border-bottom:1px solid var(--border-strong);">مشخصات فنی</h2>' +
          '<div class="spec-table">' + specsHtml + '</div>' +
        '</div>' +
      '</div>';

    bindImageFallbacks(root);

    /* Gallery switcher */
    var mainImg = document.getElementById('main-gallery-img');
    var thumbs = root.querySelectorAll('.thumb-btn');
    thumbs.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var nextSrc = btn.getAttribute('data-src');
        if (!mainImg || !nextSrc) return;
        mainImg.style.opacity = '0.35';
        setTimeout(function () {
          mainImg.src = nextSrc;
          mainImg.style.opacity = '1';
        }, 120);
        thumbs.forEach(function (t) { t.classList.remove('is-active'); });
        btn.classList.add('is-active');
      });
    });

    /* Related products */
    var relatedGrid = document.getElementById('related-products-grid');
    if (relatedGrid) {
      var related = PRODUCTS.filter(function (p) { return p.id !== product.id && p.catId === product.catId; });
      if (related.length < 3) {
        var extras = PRODUCTS.filter(function (p) { return p.id !== product.id && p.catId !== product.catId; });
        related = related.concat(extras);
      }
      relatedGrid.innerHTML = related.slice(0, 3).map(function (p) {
        return renderProductCard(p);
      }).join('');
      bindImageFallbacks(relatedGrid);
      observeReveals();
    }
  }

  /* Page: Search Results (search.html) */
  function initSearchPage() {
    var grid = document.getElementById('search-results-grid');
    if (!grid) return;

    var queryLabel = document.getElementById('search-query-label');
    var countEl = document.getElementById('search-results-count');
    var emptyEl = document.getElementById('search-empty-state');
    var pageInput = document.getElementById('search-page-input');
    var pageForm = document.getElementById('search-page-form');

    function runSearch(q) {
      var trimmed = (q || '').trim();
      var lower = trimmed.toLowerCase();
      if (queryLabel) queryLabel.textContent = trimmed || 'همه محصولات';
      if (pageInput && pageInput.value !== trimmed) pageInput.value = trimmed;

      var results = PRODUCTS.filter(function (p) {
        if (!lower) return true;
        var hay = (p.title + ' ' + p.category + ' ' + (p.tag || '') + ' ' + p.shortDesc + ' ' + (p.fullDesc || '')).toLowerCase();
        return hay.indexOf(lower) !== -1;
      });

      if (countEl) countEl.textContent = toFaDigits(results.length);
      if (!results.length) {
        grid.innerHTML = '';
        grid.hidden = true;
        if (emptyEl) emptyEl.hidden = false;
      } else {
        grid.hidden = false;
        if (emptyEl) emptyEl.hidden = true;
        grid.innerHTML = results.map(function (p) { return renderProductCard(p); }).join('');
        bindImageFallbacks(grid);
        observeReveals();
      }
    }

    var initialQ = getParam('q');
    runSearch(initialQ);

    if (pageForm && pageInput) {
      pageForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var nextQ = pageInput.value.trim();
        try {
          var url = new URL(window.location.href);
          if (nextQ) url.searchParams.set('q', nextQ);
          else url.searchParams.delete('q');
          window.history.replaceState({}, '', url.toString());
        } catch (err) {}
        runSearch(nextQ);
      });
    }

    document.querySelectorAll('[data-demo-query]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var q = btn.getAttribute('data-demo-query');
        runSearch(q);
      });
    });
  }

  /* Page: Contact Form (contact.html) */
  function initContactPage() {
    var form = document.getElementById('contact-form');
    if (!form) return;

    var successBox = document.getElementById('contact-success');
    var tgDirectBtn = document.getElementById('contact-send-telegram');

    function gatherContactMessage() {
      var name = (document.getElementById('full-name') || {}).value || '';
      var phone = (document.getElementById('phone') || {}).value || '';
      var cat = (document.getElementById('category') || {}).value || '';
      var msg = (document.getElementById('message') || {}).value || '';
      var lines = [
        'سلام فروشگاه salimihvac،',
        'درخواست مشاوره و استعلام قیمت:',
        'نام: ' + (name.trim() || 'ثبت نشده'),
        'شماره تماس: ' + (phone.trim() || 'ثبت نشده'),
        'دسته‌بندی: ' + (cat.trim() || 'عمومی')
      ];
      if (msg.trim()) lines.push('توضیحات: ' + msg.trim());
      return lines.join('\n');
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var message = gatherContactMessage();
      var tgLink = document.getElementById('contact-success-tg');
      if (tgLink) tgLink.href = buildTelegramUrl(message);
      if (successBox) {
        successBox.hidden = false;
        successBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
      showToast('درخواست شما ثبت شد. می‌توانید همین پیام را در تلگرام نیز ارسال کنید.');
    });

    if (tgDirectBtn) {
      var syncTgHref = function () {
        tgDirectBtn.href = buildTelegramUrl(gatherContactMessage());
      };
      ['full-name', 'phone', 'category', 'message'].forEach(function (id) {
        var el = document.getElementById(id);
        if (el) el.addEventListener('input', syncTgHref);
        if (el) el.addEventListener('change', syncTgHref);
      });
      syncTgHref();
      tgDirectBtn.addEventListener('click', function () {
        syncTgHref();
        showToast('در حال باز کردن تلگرام فروشگاه salimihvac...');
      });
    }
  }

  /* Boot */
  document.addEventListener('DOMContentLoaded', function () {
    initScrollEffects();
    initMobileMenu();
    initTelegramTriggers();
    bindImageFallbacks(document);

    initHomePage();
    initCatalogPage();
    initProductDetailPage();
    initSearchPage();
    initContactPage();
  });
})();
