/* ==========================================================================
   Aircraft Charters International Pte Ltd â€” Interactive & Mobile UX Engine
   Pure Vanilla JS (Zero Dependencies) | Ready for Static cPanel Hosting
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Sticky Header Scroll Polish & Full-Touch Mobile Drawer
     ------------------------------------------------------------------------ */
  const header = document.getElementById('siteHeader');
  if (header) {
    const onScroll = () => {
      if (window.scrollY > 18) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  const hamburgerIcon = document.getElementById('hamburgerIcon');
  const closeIcon = document.getElementById('closeIcon');

  // Create mobile menu dim backdrop dynamically so tapping outside closes cleanly
  let menuBackdrop = document.getElementById('mobileMenuBackdrop');
  if (mobileMenu && !menuBackdrop) {
    menuBackdrop = document.createElement('div');
    menuBackdrop.id = 'mobileMenuBackdrop';
    menuBackdrop.className = 'fixed inset-0 z-40 bg-black/70 backdrop-blur-sm hidden md:hidden';
    document.body.appendChild(menuBackdrop);
    menuBackdrop.addEventListener('click', () => window.toggleMenu(true));
  }

  window.toggleMenu = function (forceClose) {
    if (!mobileMenu) return;
    const shouldClose = forceClose === true || !mobileMenu.classList.contains('hidden');
    if (shouldClose) {
      mobileMenu.classList.add('hidden');
      if (menuBackdrop) menuBackdrop.classList.add('hidden');
      if (hamburgerIcon) hamburgerIcon.classList.remove('hidden');
      if (closeIcon) closeIcon.classList.add('hidden');
      if (mobileMenuBtn) mobileMenuBtn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    } else {
      mobileMenu.classList.remove('hidden');
      if (menuBackdrop) menuBackdrop.classList.remove('hidden');
      if (hamburgerIcon) hamburgerIcon.classList.add('hidden');
      if (closeIcon) closeIcon.classList.remove('hidden');
      if (mobileMenuBtn) mobileMenuBtn.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
    }
  };

  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => window.toggleMenu());
  }

  // Auto-close mobile drawer if resized to desktop
  window.addEventListener('resize', () => {
    if (window.innerWidth >= 768 && mobileMenu && !mobileMenu.classList.contains('hidden')) {
      window.toggleMenu(true);
    }
  });

  /* ------------------------------------------------------------------------
     2. Trip Type Segmented Selector (Hero Bar â€” Full-Width on Mobile)
     ------------------------------------------------------------------------ */
  let currentTripType = 'One Way';
  window.setTripType = function (type) {
    const map = { oneway: 'One Way', roundtrip: 'Round Trip', multicity: 'Multi-City' };
    currentTripType = map[type] || 'One Way';
    ['oneway', 'roundtrip', 'multicity'].forEach((t) => {
      const btn = document.getElementById('tab-' + t);
      if (!btn) return;
      if (t === type) {
        btn.className =
          'py-2.5 px-3 sm:px-4 rounded-full text-[11px] sm:text-xs font-semibold tracking-wider text-center transition-all gold-btn';
      } else {
        btn.className =
          'py-2.5 px-3 sm:px-4 rounded-full text-[11px] sm:text-xs font-medium tracking-wider text-center text-gray-400 hover:text-white transition-all';
      }
    });
  };

  /* ------------------------------------------------------------------------
     3. Charter Inquiry Modal (Bottom Sheet on Mobile, Centered on Desktop)
     ------------------------------------------------------------------------ */
  let charterModal = document.getElementById('charterModal');

  // Ensure every page has the bottom-sheet Charter Modal if not present in HTML
  if (!charterModal) {
    charterModal = document.createElement('div');
    charterModal.id = 'charterModal';
    charterModal.className =
      'fixed inset-0 z-[60] hidden flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/80 backdrop-blur-md';
    charterModal.innerHTML =
      '<div class="glass-card w-full sm:max-w-lg rounded-t-3xl sm:rounded-3xl p-5 sm:p-8 safe-bottom-sheet border-t sm:border border-gold-500/30 relative max-h-[90dvh] overflow-y-auto">' +
      '<div class="w-10 h-1 rounded-full bg-white/20 mx-auto mb-4 sm:hidden"></div>' +
      '<button onclick="closeModal()" class="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-white" aria-label="Close Modal">' +
      '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M6 18L18 6M6 6l12 12"/></svg>' +
      '</button>' +
      '<div class="text-center mb-5 pr-6 sm:pr-0">' +
      '<span class="text-[10px] uppercase tracking-[0.26em] text-gold-400 font-semibold block mb-1">Confidential Dispatch</span>' +
      '<h3 id="modalTitle" class="font-serif text-2xl sm:text-3xl text-white font-light">Request a Private Charter</h3>' +
      '<p class="text-xs text-gray-400 mt-1">Changi 24/7 Flight Ops responds within 30 minutes.</p>' +
      '</div>' +
      '<form onsubmit="handleInquirySubmit(event, \'modal\')" class="space-y-3.5">' +
      '<div class="grid grid-cols-1 sm:grid-cols-2 gap-3">' +
      '<input type="text" required placeholder="Full Name" class="w-full min-h-[48px] bg-obsidian/90 border border-white/15 rounded-xl px-4 py-3 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-gold-500" />' +
      '<input type="tel" required placeholder="Phone / WhatsApp" class="w-full min-h-[48px] bg-obsidian/90 border border-white/15 rounded-xl px-4 py-3 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-gold-500" />' +
      '</div>' +
      '<input type="email" required placeholder="Corporate or Personal Email" class="w-full min-h-[48px] bg-obsidian/90 border border-white/15 rounded-xl px-4 py-3 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-gold-500" />' +
      '<div class="grid grid-cols-1 sm:grid-cols-2 gap-3">' +
      '<input id="modalOrigin" type="text" placeholder="Origin Airport (e.g. SIN / XSP)" class="w-full min-h-[48px] bg-obsidian/90 border border-white/15 rounded-xl px-4 py-3 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-gold-500" />' +
      '<input id="modalDest" type="text" placeholder="Destination Airport" class="w-full min-h-[48px] bg-obsidian/90 border border-white/15 rounded-xl px-4 py-3 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-gold-500" />' +
      '</div>' +
      '<textarea id="modalNotes" rows="3" placeholder="Passengers, dates, aircraft preference, or cargo specs..." class="w-full bg-obsidian/90 border border-white/15 rounded-xl px-4 py-3 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-gold-500"></textarea>' +
      '<button type="submit" class="w-full min-h-[48px] py-3.5 rounded-xl text-xs font-semibold uppercase tracking-widest gold-btn">Transmit Charter Brief</button>' +
      '</form>' +
      '</div>';
    document.body.appendChild(charterModal);
  }

  const modalTitle = document.getElementById('modalTitle');
  const modalOrigin = document.getElementById('modalOrigin');
  const modalDest = document.getElementById('modalDest');
  const modalNotes = document.getElementById('modalNotes');

  window.openModal = function (subject, originVal, destVal, extraNote) {
    // Ensure mobile drawer closes first if open
    if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
      window.toggleMenu(true);
    }
    if (!charterModal) return;
    charterModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';

    if (modalTitle) {
      modalTitle.textContent = subject ? 'Inquire: ' + subject : 'Request a Private Charter';
    }
    if (modalOrigin && originVal !== undefined) modalOrigin.value = originVal;
    if (modalDest && destVal !== undefined) modalDest.value = destVal;
    if (modalNotes) {
      if (extraNote) {
        modalNotes.value = extraNote;
      } else if (subject) {
        modalNotes.value = 'Interested in: ' + subject + '. Please provide live aircraft availability and pricing.';
      } else {
        modalNotes.value = '';
      }
    }
  };

  window.closeModal = function () {
    if (!charterModal) return;
    charterModal.classList.add('hidden');
    document.body.style.overflow = '';
  };

  if (charterModal) {
    charterModal.addEventListener('click', (e) => {
      if (e.target === charterModal) window.closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !charterModal.classList.contains('hidden')) {
        window.closeModal();
      }
    });
  }

  /* ------------------------------------------------------------------------
     4. Mobile-Safe Toast Notification
     ------------------------------------------------------------------------ */
  window.showToast = function (title, message) {
    let toast = document.getElementById('aciToast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'aciToast';
      toast.className =
        'fixed left-4 right-4 sm:left-auto sm:right-6 bottom-24 z-[70] sm:max-w-sm glass-card border border-gold-500/50 rounded-2xl p-4 sm:p-5 shadow-2xl transition-all duration-300 toast-exit';
      document.body.appendChild(toast);
    }
    toast.innerHTML =
      '<div class="flex items-start gap-3">' +
      '<div class="w-8 h-8 rounded-full bg-gold-500/15 border border-gold-500/40 flex items-center justify-center text-gold-400 flex-shrink-0 mt-0.5">' +
      '<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>' +
      '</div>' +
      '<div>' +
      '<div class="text-xs font-semibold uppercase tracking-widest text-gold-400 mb-1">' + title + '</div>' +
      '<p class="text-xs text-gray-300 leading-relaxed">' + message + '</p>' +
      '</div>' +
      '</div>';

    requestAnimationFrame(() => {
      toast.classList.remove('toast-exit');
      toast.classList.add('toast-enter');
    });

    clearTimeout(window._toastTimer);
    window._toastTimer = setTimeout(() => {
      toast.classList.remove('toast-enter');
      toast.classList.add('toast-exit');
    }, 5200);
  };

  /* Hero Quick Search Handler */
  window.handleHeroSearch = function (e) {
    e.preventDefault();
    const dep = (document.getElementById('heroDeparture') || {}).value || '';
    const arr = (document.getElementById('heroDestination') || {}).value || '';
    const date = (document.getElementById('heroDate') || {}).value || '';
    const pax = (document.getElementById('heroPax') || {}).value || '5-9 Pax';

    const summary =
      'Trip Type: ' + currentTripType +
      (date ? ' | Target Date: ' + date : '') +
      ' | Passengers: ' + pax +
      ' | Please prepare live aircraft options and all-inclusive charter quotation.';

    window.openModal('Charter Quote (' + currentTripType + ')', dep, arr, summary);
  };

  /* Modal & Contact Form Submit Handler */
  window.handleInquirySubmit = function (e, formType) {
    e.preventDefault();
    const form = e.target;
    if (formType === 'modal') {
      window.closeModal();
    }
    form.reset();
    window.showToast(
      'Dispatch Request Received',
      'Our 24/7 Changi Flight Operations Desk has logged your brief. A charter specialist will contact you within 30 minutes.'
    );
  };

  /* ------------------------------------------------------------------------
     5. Interactive Aircraft Matcher & Charter Cost Estimator (Homepage)
     ------------------------------------------------------------------------ */
  const estRoute = document.getElementById('estRoute');
  const estPax = document.getElementById('estPax');
  const estTrip = document.getElementById('estTrip');
  const estDistanceSlider = document.getElementById('estDistanceSlider');
  const estDistanceLabel = document.getElementById('estDistanceLabel');

  const routePresets = {
    'sin-dps': { label: 'Singapore (XSP/SIN) â†” Bali (DPS)', nm: 910 },
    'sin-bkk': { label: 'Singapore (XSP/SIN) â†” Bangkok (DMK/BKK)', nm: 780 },
    'sin-hkg': { label: 'Singapore (XSP/SIN) â†” Hong Kong (HKG)', nm: 1390 },
    'sin-hnd': { label: 'Singapore (XSP/SIN) â†” Tokyo (HND)', nm: 2880 },
    'sin-dxb': { label: 'Singapore (XSP/SIN) â†” Dubai (DWC/DXB)', nm: 3160 },
    'sin-lhr': { label: 'Singapore (XSP/SIN) â†” London (FAB/LTN)', nm: 5870 },
    'custom': { label: 'Custom Global Sector', nm: 1800 }
  };

  function updateEstimator() {
    if (!estRoute || !estPax || !estTrip || !estDistanceSlider) return;

    const nm = parseInt(estDistanceSlider.value, 10) || 1200;
    const paxMode = estPax.value;
    const isRoundTrip = estTrip.value === 'roundtrip';

    if (estDistanceLabel) {
      estDistanceLabel.textContent = nm.toLocaleString() + ' nm';
    }

    let category = 'Super Midsize Jet';
    let aircraft = 'Bombardier Challenger 350 / Citation Longitude';
    let speedKtas = 465;
    let hourlyLow = 6800;
    let hourlyHigh = 8200;
    let rationale = 'Balanced trans-regional range, stand-up double-club cabin, and efficient tarmac access.';

    if (paxMode === 'cargo') {
      category = 'Dedicated Cargo & AOG Freighter';
      aircraft = 'B737-800F / B767F / Heavy Widebody Freighter';
      speedKtas = 450;
      hourlyLow = 14500;
      hourlyHigh = 24000;
      rationale = 'Priority ramp clearance, odd-size payload engineering, and rapid AOG mobilization.';
    } else if (paxMode === 'group') {
      category = 'VIP Airliner / Group Charter';
      aircraft = 'Boeing BBJ / Airbus ACJ320 / Regional Airliner';
      speedKtas = 470;
      hourlyLow = 16500;
      hourlyHigh = 24500;
      rationale = 'Ideal for diplomatic delegations, corporate roadshows, sports teams, and large-group charters.';
    } else if (nm > 3400 || paxMode === '10-16') {
      category = 'Ultra-Long Range Flagship';
      aircraft = 'Gulfstream G650ER / Bombardier Global 7500';
      speedKtas = 510;
      hourlyLow = 11500;
      hourlyHigh = 14800;
      rationale = 'Non-stop intercontinental capability with private stateroom, full galley, and high-speed Ka-band Wi-Fi.';
    } else if (nm <= 1800 && paxMode === '1-6') {
      category = 'Light Executive Jet';
      aircraft = 'Cessna Citation CJ4 / Embraer Phenom 300E';
      speedKtas = 435;
      hourlyLow = 4200;
      hourlyHigh = 5400;
      rationale = 'Agile regional efficiency with direct access to shorter private strips across Southeast Asia.';
    }

    const flightHours = Math.max(1.2, nm / speedKtas + 0.35);
    const multiplier = isRoundTrip ? 1.9 : 1;
    const handlingFees = nm > 3000 ? 6500 : 2800;

    const lowTotal = Math.round((flightHours * hourlyLow * multiplier + handlingFees) / 500) * 500;
    const highTotal = Math.round((flightHours * hourlyHigh * multiplier + handlingFees * 1.35) / 500) * 500;

    const hrs = Math.floor(flightHours);
    const mins = Math.round((flightHours - hrs) * 60);

    const elCat = document.getElementById('estOutCategory');
    const elAir = document.getElementById('estOutAircraft');
    const elTime = document.getElementById('estOutTime');
    const elPrice = document.getElementById('estOutPrice');
    const elNote = document.getElementById('estOutRationale');

    if (elCat) elCat.textContent = category;
    if (elAir) elAir.textContent = aircraft;
    if (elTime) elTime.textContent = hrs + 'h ' + String(mins).padStart(2, '0') + 'm (one-way)';
    if (elPrice) elPrice.textContent = 'US$' + lowTotal.toLocaleString() + ' â€“ US$' + highTotal.toLocaleString();
    if (elNote) elNote.textContent = rationale;

    window._lastEstimate = {
      route: (routePresets[estRoute.value] || routePresets.custom).label,
      nm,
      category,
      aircraft,
      trip: isRoundTrip ? 'Round Trip' : 'One Way',
      price: 'US$' + lowTotal.toLocaleString() + ' â€“ US$' + highTotal.toLocaleString()
    };
  }

  if (estRoute && estDistanceSlider) {
    estRoute.addEventListener('change', () => {
      const preset = routePresets[estRoute.value];
      if (preset && estRoute.value !== 'custom') {
        estDistanceSlider.value = preset.nm;
      }
      updateEstimator();
    });
    estDistanceSlider.addEventListener('input', () => {
      estRoute.value = 'custom';
      updateEstimator();
    });
    if (estPax) estPax.addEventListener('change', updateEstimator);
    if (estTrip) estTrip.addEventListener('change', updateEstimator);
    updateEstimator();
  }

  window.lockEstimateQuote = function () {
    const est = window._lastEstimate;
    if (!est) {
      window.openModal('Custom Charter Estimate');
      return;
    }
    const note =
      'Estimator Match: ' + est.category + ' (' + est.aircraft + ')\n' +
      'Sector: ' + est.route + ' (~' + est.nm.toLocaleString() + ' nm, ' + est.trip + ')\n' +
      'Indicative Bracket Shown: ' + est.price + '\n' +
      'Please verify live tail availability, airport slots, and formal quote.';
    window.openModal(est.category, est.route, '', note);
  };

  /* ------------------------------------------------------------------------
     6. Fleet Category Filter (Preserves Mobile Horizontal Scroll Classes!)
     ------------------------------------------------------------------------ */
  window.filterFleet = function (category) {
    const cards = document.querySelectorAll('[data-fleet-cat]');
    const buttons = document.querySelectorAll('[data-filter-btn]');

    buttons.forEach((btn) => {
      const active = btn.getAttribute('data-filter-btn') === category;
      if (active) {
        btn.className =
          'whitespace-nowrap shrink-0 min-h-[42px] px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider gold-btn';
      } else {
        btn.className =
          'whitespace-nowrap shrink-0 min-h-[42px] px-4 py-2 rounded-full text-xs font-medium uppercase tracking-wider bg-obsidian border border-white/15 text-gray-300 hover:border-gold-500/50 hover:text-white transition-all';
      }
    });

    cards.forEach((card) => {
      const cat = card.getAttribute('data-fleet-cat');
      if (category === 'all' || cat === category) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  };

  /* ------------------------------------------------------------------------
     7. FAQ Accordions
     ------------------------------------------------------------------------ */
  document.querySelectorAll('.faq-trigger').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      if (!item) return;
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach((el) => el.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });

  /* ------------------------------------------------------------------------
     8. Universal Mobile Bottom Concierge Dock (< md) + Desktop Concierge (md+)
     ------------------------------------------------------------------------ */
  // Inject unified Mobile Bottom Dock across all pages if not already present
  if (!document.getElementById('mobileBottomDock')) {
    const dock = document.createElement('div');
    dock.id = 'mobileBottomDock';
    dock.className =
      'md:hidden fixed bottom-0 left-0 right-0 z-40 glass-nav border-t border-white/15 px-3 pt-2.5 safe-bottom-dock';
    dock.innerHTML =
      '<div class="grid grid-cols-12 gap-2 items-center max-w-md mx-auto">' +
      '<a href="tel:+6565420800" class="col-span-3 min-h-[44px] rounded-xl bg-surface border border-white/10 flex items-center justify-center gap-1.5 text-[11px] font-medium text-gray-200 active:bg-white/10">' +
      '<svg class="w-3.5 h-3.5 text-gold-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>' +
      '<span>Call</span>' +
      '</a>' +
      '<a href="https://wa.me/6565420800?text=Hello%20Aircraft%20Charters%20International%2C%20I%20would%20like%20to%20inquire%20about%20a%20charter." target="_blank" rel="noopener" class="col-span-4 min-h-[44px] rounded-xl bg-surface border border-emerald-500/30 flex items-center justify-center gap-1.5 text-[11px] font-medium text-emerald-300 active:bg-emerald-500/10">' +
      '<span class="w-2 h-2 rounded-full bg-emerald-400 shrink-0"></span>' +
      '<span>WhatsApp</span>' +
      '</a>' +
      '<button type="button" onclick="openModal()" class="col-span-5 min-h-[44px] rounded-xl text-[11px] font-semibold uppercase tracking-wider gold-btn flex items-center justify-center">' +
      'Get Quote' +
      '</button>' +
      '</div>';
    document.body.appendChild(dock);

    // Ensure footer always has bottom clearance for the mobile dock
    const footer = document.querySelector('footer');
    if (footer) {
      footer.classList.add('pb-24', 'md:pb-10');
    }
  }

  // Desktop Floating Concierge Toggle
  const conciergeToggle = document.getElementById('conciergeToggle');
  const conciergePanel = document.getElementById('conciergePanel');
  if (conciergeToggle && conciergePanel) {
    conciergeToggle.addEventListener('click', () => {
      conciergePanel.classList.toggle('hidden');
    });
    document.addEventListener('click', (e) => {
      if (!conciergeToggle.contains(e.target) && !conciergePanel.contains(e.target)) {
        conciergePanel.classList.add('hidden');
      }
    });
  }

  /* ------------------------------------------------------------------------
     9. Real-Time Global Flight Desk Clocks (Singapore HQ + Key Hubs)
     ------------------------------------------------------------------------ */
  function updateClocks() {
    const opts = { hour: '2-digit', minute: '2-digit', hour12: false };
    const zones = [
      { id: 'tz-sg', tz: 'Asia/Singapore', suffix: 'SGT' },
      { id: 'tz-dxb', tz: 'Asia/Dubai', suffix: 'GST' },
      { id: 'tz-lon', tz: 'Europe/London', suffix: 'LON' },
      { id: 'tz-ny', tz: 'America/New_York', suffix: 'NYC' }
    ];
    zones.forEach((z) => {
      const el = document.getElementById(z.id);
      if (!el) return;
      try {
        const t = new Date().toLocaleTimeString('en-GB', { ...opts, timeZone: z.tz });
        el.textContent = t + ' ' + z.suffix;
      } catch (_) {}
    });
  }
  updateClocks();
  setInterval(updateClocks, 30000);

  /* ------------------------------------------------------------------------
     10. Smooth Scroll Reveal Observer
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }
})();
