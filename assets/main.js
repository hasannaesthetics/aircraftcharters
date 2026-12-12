/* ==========================================================================
   Aircraft Charters International Pte Ltd — Interactive Engine
   Pure Vanilla JS (Zero Dependencies) | Ready for Static cPanel Hosting
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Sticky Header Scroll Polish & Mobile Drawer
     ------------------------------------------------------------------------ */
  const header = document.getElementById('siteHeader');
  if (header) {
    const onScroll = () => {
      if (window.scrollY > 24) {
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

  window.toggleMenu = function (forceClose) {
    if (!mobileMenu) return;
    const shouldClose = forceClose === true || !mobileMenu.classList.contains('hidden');
    if (shouldClose) {
      mobileMenu.classList.add('hidden');
      if (hamburgerIcon) hamburgerIcon.classList.remove('hidden');
      if (closeIcon) closeIcon.classList.add('hidden');
      if (mobileMenuBtn) mobileMenuBtn.setAttribute('aria-expanded', 'false');
    } else {
      mobileMenu.classList.remove('hidden');
      if (hamburgerIcon) hamburgerIcon.classList.add('hidden');
      if (closeIcon) closeIcon.classList.remove('hidden');
      if (mobileMenuBtn) mobileMenuBtn.setAttribute('aria-expanded', 'true');
    }
  };

  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => window.toggleMenu());
  }

  /* ------------------------------------------------------------------------
     2. Trip Type Selector (Hero Bar)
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
          'px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider transition-all gold-btn';
      } else {
        btn.className =
          'px-4 py-1.5 rounded-full text-xs font-medium tracking-wider text-gray-400 hover:text-white transition-all';
      }
    });
  };

  /* ------------------------------------------------------------------------
     3. Charter Inquiry Modal (Global Across All Pages)
     ------------------------------------------------------------------------ */
  const charterModal = document.getElementById('charterModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalOrigin = document.getElementById('modalOrigin');
  const modalDest = document.getElementById('modalDest');
  const modalNotes = document.getElementById('modalNotes');

  window.openModal = function (subject, originVal, destVal, extraNote) {
    if (!charterModal) {
      window.location.href = 'contactus.htm';
      return;
    }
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
     4. Elegant Toast Notification (Replaces Basic Browser alert())
     ------------------------------------------------------------------------ */
  window.showToast = function (title, message) {
    let toast = document.getElementById('aciToast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'aciToast';
      toast.className =
        'fixed bottom-24 right-5 z-[70] max-w-sm glass-card border border-gold-500/50 rounded-2xl p-5 shadow-2xl transition-all duration-300 toast-exit';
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
    const pax = (document.getElementById('heroPax') || {}).value || '4-6';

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
    'sin-dps': { label: 'Singapore (XSP/SIN) ↔ Bali (DPS)', nm: 910 },
    'sin-bkk': { label: 'Singapore (XSP/SIN) ↔ Bangkok (DMK/BKK)', nm: 780 },
    'sin-hkg': { label: 'Singapore (XSP/SIN) ↔ Hong Kong (HKG)', nm: 1390 },
    'sin-hnd': { label: 'Singapore (XSP/SIN) ↔ Tokyo (HND)', nm: 2880 },
    'sin-dxb': { label: 'Singapore (XSP/SIN) ↔ Dubai (DWC/DXB)', nm: 3160 },
    'sin-lhr': { label: 'Singapore (XSP/SIN) ↔ London (FAB/LTN)', nm: 5870 },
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
    if (elTime) elTime.textContent = hrs + 'h ' + String(mins).padStart(2, '0') + 'm (est. one-way)';
    if (elPrice) elPrice.textContent = 'US$' + lowTotal.toLocaleString() + ' – US$' + highTotal.toLocaleString();
    if (elNote) elNote.textContent = rationale;

    window._lastEstimate = {
      route: (routePresets[estRoute.value] || routePresets.custom).label,
      nm,
      category,
      aircraft,
      trip: isRoundTrip ? 'Round Trip' : 'One Way',
      price: 'US$' + lowTotal.toLocaleString() + ' – US$' + highTotal.toLocaleString()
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
     6. Fleet Category Filter (fleet.htm)
     ------------------------------------------------------------------------ */
  window.filterFleet = function (category) {
    const cards = document.querySelectorAll('[data-fleet-cat]');
    const buttons = document.querySelectorAll('[data-filter-btn]');

    buttons.forEach((btn) => {
      const active = btn.getAttribute('data-filter-btn') === category;
      if (active) {
        btn.className = 'px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider gold-btn';
      } else {
        btn.className =
          'px-4 py-2 rounded-full text-xs font-medium uppercase tracking-wider bg-surface border border-white/10 text-gray-300 hover:border-gold-500/50 hover:text-white transition-all';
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
     8. Floating 24/7 Concierge / WhatsApp Menu
     ------------------------------------------------------------------------ */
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
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }
})();
