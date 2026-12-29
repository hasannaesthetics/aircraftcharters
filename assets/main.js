/* ==========================================================================
   Aircraft Charters International Pte Ltd — Canonical Shell & UX Engine v2
   - Unified 6-Page Header, Mobile Drawer, World-Clocks Footer & Concierge
   - Division-Smart Flight Brief Builder (Private / Group / Cargo / ACMI)
   - Working Round-Trip Return Date & Multi-City Leg Builder (Zero Fake Prices)
   - Custom Dark-Luxury Airport & FBO Autocomplete Combobox
   - 1-Tap WhatsApp Flight Brief Serialization + Email Handoff
   ========================================================================== */

(function () {
  'use strict';

  const TODAY_ISO = new Date().toISOString().split('T')[0];

  /* ------------------------------------------------------------------------
     0. Bespoke ACI Swept-Tail Monogram SVG & Canonical Shell Hydrator
     ------------------------------------------------------------------------ */
  const ACI_CREST_SVG =
    '<svg class="w-5 h-5 text-gold-400 transition-transform duration-500 group-hover:scale-105" viewBox="0 0 32 32" fill="none" aria-hidden="true">' +
    '<path d="M5 24.5L23.5 7.5H27L16.5 20.5H26.5L24.5 24.5H5Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>' +
    '<path d="M9.5 24.5L18.5 15.5" stroke="#F5E7B2" stroke-width="1.2" stroke-linecap="round"/>' +
    '</svg>';

  const currentPage = (window.location.pathname.split('/').pop() || 'index.htm').toLowerCase();
  const isHome = currentPage === '' || currentPage === 'index.htm' || currentPage === 'index.html';

  function navClass(target) {
    const active =
      (target === 'index.htm' && isHome) ||
      (target !== 'index.htm' && currentPage === target);
    return active
      ? 'text-gold-400 border-b border-gold-500 pb-1'
      : 'hover:text-gold-400 transition-colors';
  }

  function mobileNavRow(href, label, targetKey) {
    const active =
      (targetKey === 'index.htm' && isHome) ||
      (targetKey && currentPage === targetKey);
    return (
      '<a href="' + href + '" onclick="toggleMenu(true)" class="min-h-[48px] flex items-center justify-between ' +
      (active ? 'text-gold-400 font-semibold' : 'text-gray-200 hover:text-gold-400') + '">' +
      '<span>' + label + '</span>' +
      '<span class="' + (active ? 'text-gold-400' : 'text-gray-500') + '">&rarr;</span>' +
      '</a>'
    );
  }

  // Hydrate Canonical Corporate Header Across All Pages (Zero Tailwind-CDN race conditions!)
  const header = document.getElementById('siteHeader');
  if (header) {
    const emptyLegsHref = isHome ? '#emptylegs' : 'index.htm#emptylegs';
    const matcherHref = isHome ? '#estimator' : 'index.htm#estimator';
    const solutionPages = [
      'ourservices.htm',
      'private-aviation.htm',
      'group-charters.htm',
      'cargo-special-missions.htm',
      'aircraft-sales.htm',
      'aircraft-leasing-acmi.htm',
      'airline-representation.htm'
    ];
    const aboutPages = ['aboutus.htm', 'trust.htm'];
    const solutionsActive = solutionPages.includes(currentPage);
    const aboutActive = aboutPages.includes(currentPage);

    function dropRow(href, title, subtitle) {
      const active = currentPage === href;
      return (
        '<a href="' + href + '" class="block px-3.5 py-2.5 rounded-xl transition-colors ' +
        (active ? 'bg-gold-500/15 text-gold-300' : 'text-gray-200 hover:bg-white/5 hover:text-gold-300') + '">' +
        '<span class="block text-[11px] font-semibold uppercase tracking-[0.14em] leading-snug">' + title + '</span>' +
        '<span class="block text-[11px] normal-case tracking-normal text-gray-400 mt-0.5">' + subtitle + '</span>' +
        '</a>'
      );
    }

    header.innerHTML =
      '<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-20 flex items-center justify-between gap-3">' +
        '<a href="index.htm" class="flex items-center gap-2.5 sm:gap-3 group shrink-0">' +
          '<div class="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-gold-500/45 flex items-center justify-center bg-surface group-hover:border-gold-400 transition-colors shrink-0">' +
            ACI_CREST_SVG +
          '</div>' +
          '<div>' +
            '<span class="block text-[11px] sm:text-[15px] font-bold tracking-[0.14em] sm:tracking-[0.23em] text-white uppercase leading-tight whitespace-nowrap">Aircraft Charters</span>' +
            '<span class="block text-[9px] sm:text-[10px] tracking-[0.28em] sm:tracking-[0.42em] text-gold-400 uppercase mt-0.5 whitespace-nowrap">International</span>' +
          '</div>' +
        '</a>' +

        '<nav aria-label="Primary" class="hidden xl:flex items-center space-x-6 2xl:space-x-7 text-[11px] uppercase tracking-[0.18em] font-medium text-gray-300 shrink-0">' +
          '<a href="index.htm" class="' + navClass('index.htm') + ' whitespace-nowrap">Home</a>' +

          '<div class="aci-nav-group">' +
            '<a href="ourservices.htm" class="inline-flex items-center gap-1 whitespace-nowrap ' +
              (solutionsActive ? 'text-gold-400 border-b border-gold-500 pb-1' : 'hover:text-gold-400 transition-colors') + '">' +
              '<span>Solutions</span>' +
              '<svg class="w-3 h-3 opacity-80" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>' +
            '</a>' +
            '<div class="aci-nav-dropdown">' +
              dropRow('ourservices.htm', 'All 6 Solutions Overview', 'Compare every aviation division') +
              '<div class="my-1 border-t border-white/10"></div>' +
              dropRow('private-aviation.htm', 'Private Aviation', 'Executive jets, VIP & diplomatic') +
              dropRow('group-charters.htm', 'Group & Passenger Charters', '20–400+ pax teams & delegations') +
              dropRow('cargo-special-missions.htm', 'Cargo & Special Missions', 'Heavy lift, AOG & medevac') +
              dropRow('aircraft-sales.htm', 'Aircraft Sales & Acquisition', 'Sourcing, surveys & transactions') +
              dropRow('aircraft-leasing-acmi.htm', 'Aircraft Leasing & ACMI', 'Dry, damp & wet lease capacity') +
              dropRow('airline-representation.htm', 'Airline Representation & GSA', 'GSA, station ops & flight support') +
            '</div>' +
          '</div>' +

          '<a href="fleet.htm" class="' + navClass('fleet.htm') + ' whitespace-nowrap">Aircraft Guide</a>' +

          '<div class="aci-nav-group">' +
            '<a href="aboutus.htm" class="inline-flex items-center gap-1 whitespace-nowrap ' +
              (aboutActive ? 'text-gold-400 border-b border-gold-500 pb-1' : 'hover:text-gold-400 transition-colors') + '">' +
              '<span>About</span>' +
              '<svg class="w-3 h-3 opacity-80" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>' +
            '</a>' +
            '<div class="aci-nav-dropdown">' +
              dropRow('aboutus.htm', 'Our Heritage & Story', 'Independent since 2005 · Singapore') +
              dropRow('trust.htm', 'Trust, Safety & Governance', 'Broker role, AOCs & PDPA') +
              dropRow(matcherHref, 'ACI Mission Planner', 'Interactive aircraft suitability tool') +
            '</div>' +
          '</div>' +

          '<a href="' + emptyLegsHref + '" class="hover:text-gold-400 transition-colors whitespace-nowrap">Empty Legs</a>' +
          '<a href="contactus.htm" class="' + navClass('contactus.htm') + ' whitespace-nowrap">Contact</a>' +
        '</nav>' +

        '<div class="hidden xl:flex aci-header-actions">' +
          '<a href="tel:+6565420800" class="flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] font-medium text-gray-300 hover:text-gold-400 transition-colors whitespace-nowrap" title="Call Changi Charter Desk">' +
            '<svg class="w-3.5 h-3.5 text-gold-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>' +
            '<span>+65 6542 0800</span>' +
          '</a>' +
          '<button type="button" onclick="openModal()" class="aci-header-cta gold-btn">' +
            'Inquire Now' +
          '</button>' +
        '</div>' +

        // Below-1280px Header Right: Round Phone Icon Button + Matching 44x44 Hamburger
        '<div class="flex items-center gap-2 xl:hidden shrink-0">' +
          '<a href="tel:+6565420800" aria-label="Call +65 6542 0800" class="w-11 h-11 rounded-full bg-white/[0.04] border border-white/15 flex items-center justify-center text-gold-400 hover:border-gold-500/50 active:bg-white/10 transition-colors">' +
            '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>' +
          '</a>' +
          '<button id="mobileMenuBtn" type="button" aria-expanded="false" aria-label="Toggle Navigation Menu" class="w-11 h-11 rounded-xl bg-white/[0.04] border border-white/15 flex items-center justify-center text-gray-200 hover:text-gold-400 active:bg-white/10">' +
            '<svg id="hamburgerIcon" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M4 6h16M4 12h16M4 18h16" /></svg>' +
            '<svg id="closeIcon" class="w-5 h-5 hidden" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M6 18L18 6M6 6l12 12" /></svg>' +
          '</button>' +
        '</div>' +
      '</div>' +

      // Canonical Drawer Below 1280px Across All Pages
      '<div id="mobileMenu" class="hidden xl:hidden glass-card border-b border-gold-500/25 px-5 pt-3 pb-6 max-h-[calc(100dvh-4rem)] overflow-y-auto">' +
        '<div class="pb-3 mb-2 border-b border-white/10 flex items-center justify-between">' +
          '<span class="text-[11px] uppercase tracking-[0.2em] text-gold-400 font-semibold">Changi Charter Desk</span>' +
          '<span class="text-[11px] text-gray-300">Singapore HQ</span>' +
        '</div>' +
        '<nav class="flex flex-col divide-y divide-white/5 text-xs uppercase tracking-[0.18em] font-medium">' +
          mobileNavRow('index.htm', 'Home', 'index.htm') +
          mobileNavRow('ourservices.htm', 'Solutions (6 Divisions)', 'ourservices.htm') +
          mobileNavRow('fleet.htm', 'Aircraft Guide & Compare', 'fleet.htm') +
          mobileNavRow(matcherHref, 'ACI Mission Planner', '') +
          mobileNavRow(emptyLegsHref, 'Empty Leg Opportunities', '') +
          mobileNavRow('aboutus.htm', 'About ACI', 'aboutus.htm') +
          mobileNavRow('trust.htm', 'Trust, Safety & Governance', 'trust.htm') +
          mobileNavRow('contactus.htm', 'Contact & Changi HQ', 'contactus.htm') +
        '</nav>' +
        '<div class="mt-4 pt-4 border-t border-white/10 space-y-3">' +
          '<a href="tel:+6565420800" class="w-full min-h-[46px] rounded-xl bg-obsidian/90 border border-white/15 flex items-center justify-center gap-2 text-xs text-gray-200 font-medium">' +
            '<span>Call +65 6542 0800</span>' +
          '</a>' +
          '<button type="button" onclick="toggleMenu(true); openModal();" class="w-full min-h-[48px] rounded-xl text-xs font-semibold uppercase tracking-widest gold-btn">' +
            'Request a Quote' +
          '</button>' +
        '</div>' +
      '</div>';

    const progressBar = document.createElement('div');
    progressBar.id = 'scrollProgressBar';
    progressBar.className = 'aci-scroll-progress';
    progressBar.setAttribute('aria-hidden', 'true');
    header.appendChild(progressBar);

    const onScroll = () => {
      if (window.scrollY > 18) header.classList.add('scrolled');
      else header.classList.remove('scrolled');
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // Hydrate Canonical Flagship Footer (World Clocks + 5-Col Changi HQ) Across All 6 Pages!
  const footer = document.querySelector('footer');
  if (footer) {
    footer.className = 'mt-auto bg-surface border-t border-white/10 pt-12 sm:pt-16 pb-24 md:pb-12';
    footer.innerHTML =
      '<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">' +
        '<div class="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 pb-10 sm:pb-12 border-b border-white/10 text-center">' +
          '<div class="p-3.5 sm:p-4 rounded-xl bg-obsidian/75 border border-gold-500/30">' +
            '<span class="text-[11px] tracking-[0.18em] uppercase text-gold-300 block mb-1">Singapore (HQ)</span>' +
            '<span id="tz-sg" class="font-mono text-xs sm:text-sm text-white font-semibold">--:-- SGT</span>' +
          '</div>' +
          '<div class="p-3.5 sm:p-4 rounded-xl bg-obsidian/75 border border-white/10">' +
            '<span class="text-[11px] tracking-[0.18em] uppercase text-gray-300 block mb-1">Dubai</span>' +
            '<span id="tz-dxb" class="font-mono text-xs sm:text-sm text-gold-400 font-semibold">--:-- GST</span>' +
          '</div>' +
          '<div class="p-3.5 sm:p-4 rounded-xl bg-obsidian/75 border border-white/10">' +
            '<span class="text-[11px] tracking-[0.18em] uppercase text-gray-300 block mb-1">London</span>' +
            '<span id="tz-lon" class="font-mono text-xs sm:text-sm text-gold-400 font-semibold">--:-- LON</span>' +
          '</div>' +
          '<div class="p-3.5 sm:p-4 rounded-xl bg-obsidian/75 border border-white/10">' +
            '<span class="text-[11px] tracking-[0.18em] uppercase text-gray-300 block mb-1">New York</span>' +
            '<span id="tz-ny" class="font-mono text-xs sm:text-sm text-gold-400 font-semibold">--:-- NYC</span>' +
          '</div>' +
        '</div>' +

        '<div class="grid grid-cols-2 lg:grid-cols-12 gap-8 sm:gap-10 py-10 sm:py-12">' +
          '<div class="col-span-2 lg:col-span-4 space-y-3.5">' +
            '<div class="flex items-center gap-2.5">' +
              '<span class="text-sm font-bold tracking-[0.22em] text-white uppercase">Aircraft Charters</span>' +
              '<span class="text-xs tracking-[0.3em] text-gold-400 uppercase">Intl</span>' +
            '</div>' +
            '<p class="font-serif italic text-gold-300 text-lg">&ldquo;We Pride Our Sales on Our Service.&rdquo;</p>' +
            '<p class="text-sm text-gray-300 leading-relaxed max-w-sm">' +
              'Independent global aviation charter brokerage, ACMI leasing advisor, and airline General Sales Agent established in 2005.' +
            '</p>' +
            '<div class="text-xs text-gray-300 pt-1 leading-relaxed">' +
              '<span class="text-white font-semibold block mb-0.5">Global Headquarters:</span>' +
              '80 Airport Boulevard #04-67, Passenger Terminal Building 1<br />' +
              'Singapore Changi International Airport, Singapore 918642' +
            '</div>' +
          '</div>' +

          '<div class="col-span-1 lg:col-span-2">' +
            '<h4 class="text-[11px] uppercase tracking-[0.2em] text-white font-semibold mb-3.5">Company</h4>' +
            '<ul class="space-y-2.5 text-sm text-gray-300">' +
              '<li><a href="index.htm" class="hover:text-gold-400 transition-colors">Home</a></li>' +
              '<li><a href="aboutus.htm" class="hover:text-gold-400 transition-colors">About ACI</a></li>' +
              '<li><a href="trust.htm" class="hover:text-gold-400 transition-colors">Trust &amp; Governance</a></li>' +
              '<li><a href="fleet.htm" class="hover:text-gold-400 transition-colors">Aircraft Guide</a></li>' +
              '<li><a href="contactus.htm" class="hover:text-gold-400 transition-colors">Contact &amp; Map</a></li>' +
              '<li><a href="legal.htm" class="hover:text-gold-400 transition-colors">Legal &amp; PDPA</a></li>' +
            '</ul>' +
          '</div>' +

          '<div class="col-span-1 lg:col-span-3">' +
            '<h4 class="text-[11px] uppercase tracking-[0.2em] text-white font-semibold mb-3.5">Aviation Divisions</h4>' +
            '<ul class="space-y-2.5 text-sm text-gray-300">' +
              '<li><a href="private-aviation.htm" class="hover:text-gold-400 transition-colors">Private Aviation</a></li>' +
              '<li><a href="group-charters.htm" class="hover:text-gold-400 transition-colors">Group &amp; Passenger Charters</a></li>' +
              '<li><a href="cargo-special-missions.htm" class="hover:text-gold-400 transition-colors">Cargo &amp; Special Missions</a></li>' +
              '<li><a href="aircraft-sales.htm" class="hover:text-gold-400 transition-colors">Aircraft Sales &amp; Acquisition</a></li>' +
              '<li><a href="aircraft-leasing-acmi.htm" class="hover:text-gold-400 transition-colors">Aircraft Leasing &amp; ACMI</a></li>' +
              '<li><a href="airline-representation.htm" class="hover:text-gold-400 transition-colors">Airline Representation &amp; GSA</a></li>' +
            '</ul>' +
          '</div>' +

          '<div class="col-span-2 lg:col-span-3">' +
            '<h4 class="text-[11px] uppercase tracking-[0.2em] text-white font-semibold mb-3.5">Changi Charter Desk</h4>' +
            '<p class="text-sm text-gray-300 mb-1.5">Tel: <a href="tel:+6565420800" class="text-white hover:text-gold-400 font-mono">+65 6542 0800</a></p>' +
            '<p class="text-sm text-gray-300 mb-3">Fax: <span class="text-gray-300 font-mono">+65 6542 6238</span></p>' +
            '<a href="mailto:sales@aircraftchartersintl.com" class="text-xs text-gold-400 hover:underline block mb-4 font-mono whitespace-nowrap">' +
              'sales@aircraftchartersintl.com' +
            '</a>' +
            '<button type="button" onclick="openModal()" class="w-full min-h-[44px] py-2.5 px-4 rounded-xl text-[11px] font-semibold uppercase tracking-widest gold-btn">' +
              'Contact the Desk' +
            '</button>' +
          '</div>' +
        '</div>' +

        // pr-0 md:pr-44 gives clean clearance so the bottom-right Desktop Broker pill NEVER covers disclaimer copy!
        '<div class="pt-7 border-t border-white/10 md:pr-44 flex flex-col md:flex-row justify-between items-center text-xs text-gray-400 gap-4 text-center md:text-left">' +
          '<div>' +
            '&copy; 2005&ndash;2026 Aircraft Charters International Pte Ltd. All rights reserved.' +
            '<span class="mx-2 text-white/20">|</span>' +
            '<a href="legal.htm" class="hover:text-gold-400 transition-colors">Terms &amp; PDPA</a>' +
          '</div>' +
          '<div class="md:text-right text-[11px] leading-relaxed max-w-xl text-gray-400">' +
            'ACI acts as an independent charter broker and airline agent; flights are operated by licensed third-party AOC air carriers.' +
            '<span class="block mt-1">' +
              'Crafted by <a href="https://valennedigital.com" target="_blank" rel="noopener" class="text-gold-400 hover:text-gold-300 transition-colors">Valenne Digital</a>' +
            '</span>' +
          '</div>' +
        '</div>' +
      '</div>';
  }

  /* ------------------------------------------------------------------------
     1. Mobile Drawer Toggle & Backdrop
     ------------------------------------------------------------------------ */
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  const hamburgerIcon = document.getElementById('hamburgerIcon');
  const closeIcon = document.getElementById('closeIcon');

  let menuBackdrop = document.getElementById('mobileMenuBackdrop');
  if (mobileMenu && !menuBackdrop) {
    menuBackdrop = document.createElement('div');
    menuBackdrop.id = 'mobileMenuBackdrop';
    menuBackdrop.className = 'fixed inset-0 z-40 bg-black/70 backdrop-blur-sm hidden xl:hidden';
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

  window.addEventListener('resize', () => {
    if (window.innerWidth >= 1280 && mobileMenu && !mobileMenu.classList.contains('hidden')) {
      window.toggleMenu(true);
    }
  });

  /* ------------------------------------------------------------------------
     2. Custom Dark-Luxury Airport & FBO Autocomplete Combobox
     ------------------------------------------------------------------------ */
  const AIRPORTS = [
    // Southeast Asia (Singapore, Malaysia, Indonesia, Thailand, Vietnam, Philippines, Cambodia, Brunei, Myanmar, Laos)
    { code: 'XSP', icao: 'WSSL', city: 'Singapore Seletar Executive FBO', region: 'Singapore' },
    { code: 'SIN', icao: 'WSSS', city: 'Singapore Changi (JetQuay CIP / Cargo)', region: 'Singapore' },
    { code: 'SZB', icao: 'WMSA', city: 'Kuala Lumpur Subang Skypark', region: 'Malaysia' },
    { code: 'KUL', icao: 'WMKK', city: 'Kuala Lumpur International', region: 'Malaysia' },
    { code: 'PEN', icao: 'WMKP', city: 'Penang International', region: 'Malaysia' },
    { code: 'LGK', icao: 'WMKL', city: 'Langkawi International', region: 'Malaysia' },
    { code: 'JHB', icao: 'WMKJ', city: 'Johor Bahru Senai', region: 'Malaysia' },
    { code: 'BKI', icao: 'WBKK', city: 'Kota Kinabalu International', region: 'Malaysia' },
    { code: 'KCH', icao: 'WBGG', city: 'Kuching International', region: 'Malaysia' },
    { code: 'MYY', icao: 'WBGR', city: 'Miri Airport', region: 'Malaysia' },
    { code: 'IPH', icao: 'WMKI', city: 'Ipoh Sultan Azlan Shah', region: 'Malaysia' },
    { code: 'HLP', icao: 'WIHH', city: 'Jakarta Halim Perdanakusuma', region: 'Indonesia' },
    { code: 'CGK', icao: 'WIII', city: 'Jakarta Soekarno-Hatta', region: 'Indonesia' },
    { code: 'DPS', icao: 'WADD', city: 'Bali Ngurah Rai VIP', region: 'Indonesia' },
    { code: 'SUB', icao: 'WARR', city: 'Surabaya Juanda', region: 'Indonesia' },
    { code: 'KNO', icao: 'WIMM', city: 'Medan Kualanamu', region: 'Indonesia' },
    { code: 'BTH', icao: 'WIDD', city: 'Batam Hang Nadim', region: 'Indonesia' },
    { code: 'UPG', icao: 'WAAA', city: 'Makassar Sultan Hasanuddin', region: 'Indonesia' },
    { code: 'BPN', icao: 'WALL', city: 'Balikpapan Sepinggan', region: 'Indonesia' },
    { code: 'MDC', icao: 'WAMM', city: 'Manado Sam Ratulangi', region: 'Indonesia' },
    { code: 'LOP', icao: 'WADL', city: 'Lombok Zainuddin Abdul Madjid', region: 'Indonesia' },
    { code: 'DMK', icao: 'VTBD', city: 'Bangkok Don Mueang MJets FBO', region: 'Thailand' },
    { code: 'BKK', icao: 'VTBS', city: 'Bangkok Suvarnabhumi', region: 'Thailand' },
    { code: 'HKT', icao: 'VTSP', city: 'Phuket International', region: 'Thailand' },
    { code: 'USM', icao: 'VTSM', city: 'Koh Samui Airport', region: 'Thailand' },
    { code: 'CNX', icao: 'VTCC', city: 'Chiang Mai International', region: 'Thailand' },
    { code: 'KBV', icao: 'VTSG', city: 'Krabi International', region: 'Thailand' },
    { code: 'UTP', icao: 'VTBU', city: 'U-Tapao Pattaya International', region: 'Thailand' },
    { code: 'SGN', icao: 'VVTS', city: 'Ho Chi Minh City Tan Son Nhat', region: 'Vietnam' },
    { code: 'HAN', icao: 'VVNB', city: 'Hanoi Noi Bai International', region: 'Vietnam' },
    { code: 'DAD', icao: 'VVDN', city: 'Da Nang International', region: 'Vietnam' },
    { code: 'PQC', icao: 'VVPQ', city: 'Phu Quoc International', region: 'Vietnam' },
    { code: 'CXR', icao: 'VVCR', city: 'Nha Trang Cam Ranh', region: 'Vietnam' },
    { code: 'HPH', icao: 'VVCI', city: 'Haiphong Cat Bi', region: 'Vietnam' },
    { code: 'MNL', icao: 'RPLL', city: 'Manila Ninoy Aquino General Aviation', region: 'Philippines' },
    { code: 'CRK', icao: 'RPLC', city: 'Clark International', region: 'Philippines' },
    { code: 'CEB', icao: 'RPVM', city: 'Mactan-Cebu International', region: 'Philippines' },
    { code: 'DVO', icao: 'RPMD', city: 'Davao Francisco Bangoy', region: 'Philippines' },
    { code: 'MPH', icao: 'RPVE', city: 'Caticlan Boracay Godofredo P. Ramos', region: 'Philippines' },
    { code: 'PNH', icao: 'VDPP', city: 'Phnom Penh International', region: 'Cambodia' },
    { code: 'SAI', icao: 'VDSA', city: 'Siem Reap-Angkor International', region: 'Cambodia' },
    { code: 'KOS', icao: 'VDSV', city: 'Sihanoukville International', region: 'Cambodia' },
    { code: 'BWN', icao: 'WBSB', city: 'Bandar Seri Begawan Brunei International', region: 'Brunei' },
    { code: 'RGN', icao: 'VYYY', city: 'Yangon International', region: 'Myanmar' },
    { code: 'MDL', icao: 'VYMD', city: 'Mandalay International', region: 'Myanmar' },
    { code: 'VTE', icao: 'VLVT', city: 'Vientiane Wattay International', region: 'Laos' },
    { code: 'LPQ', icao: 'VLLB', city: 'Luang Prabang International', region: 'Laos' },

    // Rest of Asia-Pacific (Hong Kong, Macau, China, Taiwan, Japan, South Korea, India, Maldives, Sri Lanka, Australia, New Zealand)
    { code: 'HKG', icao: 'VHHH', city: 'Hong Kong Business Aviation Centre', region: 'Hong Kong' },
    { code: 'MFM', icao: 'VMMC', city: 'Macau International', region: 'Macau' },
    { code: 'PEK', icao: 'ZBAA', city: 'Beijing Capital VIP Terminal', region: 'China' },
    { code: 'PKX', icao: 'ZBAD', city: 'Beijing Daxing International', region: 'China' },
    { code: 'SHA', icao: 'ZSSS', city: 'Shanghai Hongqiao FBO', region: 'China' },
    { code: 'PVG', icao: 'ZSPD', city: 'Shanghai Pudong International', region: 'China' },
    { code: 'CAN', icao: 'ZGGG', city: 'Guangzhou Baiyun', region: 'China' },
    { code: 'SZX', icao: 'ZGSZ', city: 'Shenzhen Bao\'an Business Aviation', region: 'China' },
    { code: 'CTU', icao: 'ZUUU', city: 'Chengdu Shuangliu', region: 'China' },
    { code: 'SYX', icao: 'ZJSY', city: 'Sanya Phoenix International', region: 'China' },
    { code: 'HGH', icao: 'ZSHC', city: 'Hangzhou Xiaoshan', region: 'China' },
    { code: 'XMN', icao: 'ZSAM', city: 'Xiamen Gaoqi', region: 'China' },
    { code: 'TSA', icao: 'RCSS', city: 'Taipei Songshan Executive FBO', region: 'Taiwan' },
    { code: 'TPE', icao: 'RCTP', city: 'Taipei Taoyuan International', region: 'Taiwan' },
    { code: 'KHH', icao: 'RCKH', city: 'Kaohsiung International', region: 'Taiwan' },
    { code: 'HND', icao: 'RJTT', city: 'Tokyo Haneda Premier Gate', region: 'Japan' },
    { code: 'NRT', icao: 'RJAA', city: 'Tokyo Narita Premier Gate', region: 'Japan' },
    { code: 'KIX', icao: 'RJBB', city: 'Osaka Kansai International', region: 'Japan' },
    { code: 'NGO', icao: 'RJGG', city: 'Nagoya Chubu Centrair', region: 'Japan' },
    { code: 'FUK', icao: 'RJFF', city: 'Fukuoka International', region: 'Japan' },
    { code: 'CTS', icao: 'RJCC', city: 'Sapporo New Chitose', region: 'Japan' },
    { code: 'OKA', icao: 'ROAH', city: 'Okinawa Naha Airport', region: 'Japan' },
    { code: 'GMP', icao: 'RKSS', city: 'Seoul Gimpo Business Aviation (SGBAC)', region: 'South Korea' },
    { code: 'ICN', icao: 'RKSI', city: 'Seoul Incheon International', region: 'South Korea' },
    { code: 'PUS', icao: 'RKPK', city: 'Busan Gimhae International', region: 'South Korea' },
    { code: 'CJU', icao: 'RKPC', city: 'Jeju International', region: 'South Korea' },
    { code: 'BOM', icao: 'VABB', city: 'Mumbai Kalina General Aviation', region: 'India' },
    { code: 'DEL', icao: 'VIDP', city: 'New Delhi General Aviation Terminal', region: 'India' },
    { code: 'BLR', icao: 'VOBL', city: 'Bengaluru Kempegowda', region: 'India' },
    { code: 'HYD', icao: 'VOHS', city: 'Hyderabad Rajiv Gandhi', region: 'India' },
    { code: 'MAA', icao: 'VOMM', city: 'Chennai International', region: 'India' },
    { code: 'CCU', icao: 'VECC', city: 'Kolkata Netaji Subhas Chandra Bose', region: 'India' },
    { code: 'GOI', icao: 'VOGO', city: 'Goa Dabolim International', region: 'India' },
    { code: 'AMD', icao: 'VAAH', city: 'Ahmedabad Sardar Vallabhbhai Patel', region: 'India' },
    { code: 'MLE', icao: 'VRMM', city: 'Male Velana International', region: 'Maldives' },
    { code: 'CMB', icao: 'VCBI', city: 'Colombo Bandaranaike', region: 'Sri Lanka' },
    { code: 'RML', icao: 'VCCC', city: 'Colombo Ratmalana Executive', region: 'Sri Lanka' },
    { code: 'SYD', icao: 'YSSY', city: 'Sydney Kingsford Smith VIP', region: 'Australia' },
    { code: 'MEB', icao: 'YMEN', city: 'Melbourne Essendon Fields Exec', region: 'Australia' },
    { code: 'MEL', icao: 'YMML', city: 'Melbourne Tullamarine', region: 'Australia' },
    { code: 'BNE', icao: 'YBBN', city: 'Brisbane International', region: 'Australia' },
    { code: 'PER', icao: 'YPPH', city: 'Perth Executive Terminal', region: 'Australia' },
    { code: 'ADL', icao: 'YPAD', city: 'Adelaide Airport', region: 'Australia' },
    { code: 'OOL', icao: 'YBCG', city: 'Gold Coast Coolangatta', region: 'Australia' },
    { code: 'CNS', icao: 'YBCS', city: 'Cairns International', region: 'Australia' },
    { code: 'AKL', icao: 'NZAA', city: 'Auckland International Exec Jet', region: 'New Zealand' },
    { code: 'WLG', icao: 'NZWN', city: 'Wellington International', region: 'New Zealand' },
    { code: 'ZQN', icao: 'NZQN', city: 'Queenstown Airport', region: 'New Zealand' },
    { code: 'CHC', icao: 'NZCH', city: 'Christchurch International', region: 'New Zealand' },

    // Middle East (UAE, Saudi Arabia, Qatar, Oman, Bahrain, Kuwait)
    { code: 'DWC', icao: 'OMDW', city: 'Dubai Al Maktoum VIP Terminal', region: 'UAE' },
    { code: 'DXB', icao: 'OMDB', city: 'Dubai International JetOps', region: 'UAE' },
    { code: 'AZI', icao: 'OMAD', city: 'Abu Dhabi Al Bateen Executive', region: 'UAE' },
    { code: 'AUH', icao: 'OMAA', city: 'Abu Dhabi Zayed International', region: 'UAE' },
    { code: 'SHJ', icao: 'OMSJ', city: 'Sharjah International Exec', region: 'UAE' },
    { code: 'RUH', icao: 'OERK', city: 'Riyadh King Khalid Royal / Private', region: 'Saudi Arabia' },
    { code: 'JED', icao: 'OEJN', city: 'Jeddah King Abdulaziz Exec', region: 'Saudi Arabia' },
    { code: 'DMM', icao: 'OEDF', city: 'Dammam King Fahd International', region: 'Saudi Arabia' },
    { code: 'MED', icao: 'OEMA', city: 'Madinah Prince Mohammad Bin Abdulaziz', region: 'Saudi Arabia' },
    { code: 'DIA', icao: 'OTBD', city: 'Doha International Executive', region: 'Qatar' },
    { code: 'DOH', icao: 'OTHH', city: 'Doha Hamad Amiri / Emiri', region: 'Qatar' },
    { code: 'MCT', icao: 'OOMS', city: 'Muscat International', region: 'Oman' },
    { code: 'SLL', icao: 'OOSA', city: 'Salalah International', region: 'Oman' },
    { code: 'BAH', icao: 'OBBI', city: 'Bahrain International Exec', region: 'Bahrain' },
    { code: 'KWI', icao: 'OKKK', city: 'Kuwait International Royal / Exec', region: 'Kuwait' },

    // Europe — Main Business Aviation Hubs
    { code: 'FAB', icao: 'EGLF', city: 'London Farnborough Airport', region: 'United Kingdom' },
    { code: 'LTN', icao: 'EGGW', city: 'London Luton Signature / Harrods', region: 'United Kingdom' },
    { code: 'BQH', icao: 'EGKB', city: 'London Biggin Hill Executive', region: 'United Kingdom' },
    { code: 'STN', icao: 'EGSS', city: 'London Stansted Private Jet', region: 'United Kingdom' },
    { code: 'LBG', icao: 'LFPB', city: 'Paris Le Bourget', region: 'France' },
    { code: 'NCE', icao: 'LFMN', city: 'Nice Cote d\'Azur', region: 'France' },
    { code: 'GVA', icao: 'LSGG', city: 'Geneva Cointrin VIP', region: 'Switzerland' },
    { code: 'ZRH', icao: 'LSZH', city: 'Zurich General Aviation', region: 'Switzerland' },
    { code: 'SMV', icao: 'LSZS', city: 'St. Moritz Samedan Engadin', region: 'Switzerland' },
    { code: 'LIN', icao: 'LIML', city: 'Milan Linate Prime FBO', region: 'Italy' },
    { code: 'CIA', icao: 'LIRA', city: 'Rome Ciampino General Aviation', region: 'Italy' },
    { code: 'OLB', icao: 'LIEO', city: 'Olbia Costa Smeralda Eccelsa', region: 'Italy' },
    { code: 'IBZ', icao: 'LEIB', city: 'Ibiza Private Aviation Terminal', region: 'Spain' },
    { code: 'PMI', icao: 'LEPA', city: 'Palma de Mallorca General Aviation', region: 'Spain' },
    { code: 'AMS', icao: 'EHAM', city: 'Amsterdam Schiphol Oost Exec', region: 'Netherlands' },
    { code: 'MUC', icao: 'EDDM', city: 'Munich General Aviation Terminal', region: 'Germany' },
    { code: 'VIE', icao: 'LOWW', city: 'Vienna VIP & General Aviation', region: 'Austria' },
    { code: 'ATH', icao: 'LGAV', city: 'Athens Eleftherios Venizelos', region: 'Greece' },

    // United States — Main Business Aviation Hubs
    { code: 'TEB', icao: 'KTEB', city: 'New York Teterboro', region: 'United States' },
    { code: 'HPN', icao: 'KHPN', city: 'New York Westchester County', region: 'United States' },
    { code: 'VNY', icao: 'KVNY', city: 'Los Angeles Van Nuys', region: 'United States' },
    { code: 'OPF', icao: 'KOPF', city: 'Miami Opa-locka Executive', region: 'United States' },
    { code: 'PBI', icao: 'KPBI', city: 'Palm Beach International Jet', region: 'United States' },
    { code: 'LAS', icao: 'KLAS', city: 'Las Vegas Harry Reid Exec FBO', region: 'United States' },
    { code: 'ASE', icao: 'KASE', city: 'Aspen Pitkin County', region: 'United States' },
    { code: 'SDL', icao: 'KSDL', city: 'Scottsdale Executive Airport', region: 'United States' },
    { code: 'PWK', icao: 'KPWK', city: 'Chicago Executive Airport', region: 'United States' },
    { code: 'IAD', icao: 'KIAD', city: 'Washington Dulles FBO', region: 'United States' },
    { code: 'DAL', icao: 'KDAL', city: 'Dallas Love Field Exec', region: 'United States' },
    { code: 'SJC', icao: 'KSJC', city: 'San Jose Mineta Signature FBO', region: 'United States' }
  ];

  function attachAirportAutocomplete(input) {
    if (!input || input.dataset.acBound) return;
    input.dataset.acBound = '1';
    input.setAttribute('autocomplete', 'off');

    const wrapper = input.parentElement;
    if (wrapper) wrapper.classList.add('relative');

    const dropdown = document.createElement('div');
    dropdown.className = 'airport-dropdown hidden';
    wrapper.appendChild(dropdown);

    let suppressNextRender = false;
    const rowClass =
      'w-full px-3.5 py-2.5 text-left hover:bg-gold-500/15 flex items-center justify-between gap-2 border-b border-white/5 last:border-0 transition-colors';

    function commitSelection(value) {
      suppressNextRender = true;
      input.value = value;
      dropdown.classList.add('hidden');
      input.dispatchEvent(new Event('input', { bubbles: true }));
    }

    function scoreAirport(a, q, tokens) {
      const code = a.code.toLowerCase();
      const icao = a.icao.toLowerCase();
      const city = a.city.toLowerCase();
      const region = a.region.toLowerCase();
      const combined = code + ' ' + icao + ' ' + city + ' ' + region;

      if (!tokens.every((t) => combined.includes(t))) return -1;
      if (code === q || icao === q) return 0;
      if (code.startsWith(q) || icao.startsWith(q)) return 1;
      if (city.startsWith(q)) return 2;
      if (region.startsWith(q)) return 3;
      return 4;
    }

    function renderMatches(query) {
      const raw = (query || '').trim();
      const q = raw.toLowerCase();
      dropdown.innerHTML = '';

      let matches;
      if (!q) {
        matches = AIRPORTS.slice(0, 8);
      } else {
        const tokens = q.split(/\s+/).filter(Boolean);
        const scored = [];
        AIRPORTS.forEach((a, idx) => {
          const tier = scoreAirport(a, q, tokens);
          if (tier >= 0) scored.push({ a, tier, idx });
        });
        scored.sort((x, y) => (x.tier !== y.tier ? x.tier - y.tier : x.idx - y.idx));
        matches = scored.slice(0, 8).map((item) => item.a);
      }

      if (!matches.length) {
        if (!raw) {
          dropdown.classList.add('hidden');
          return;
        }
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = rowClass;
        const left = document.createElement('span');
        left.className = 'text-xs text-white truncate';
        left.textContent = 'Use "' + raw + '"';
        const right = document.createElement('span');
        right.className = 'font-mono text-[11px] text-gold-400 shrink-0';
        right.textContent = '\u2192';
        btn.appendChild(left);
        btn.appendChild(right);
        btn.addEventListener('mousedown', (e) => {
          e.preventDefault();
          commitSelection(raw);
        });
        dropdown.appendChild(btn);
        dropdown.classList.remove('hidden');
        return;
      }

      matches.forEach((a) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = rowClass;
        const left = document.createElement('span');
        left.className = 'text-xs text-white truncate';
        left.textContent = a.city;
        const right = document.createElement('span');
        right.className = 'font-mono text-[11px] text-gold-400 shrink-0';
        right.textContent = a.code + ' / ' + a.icao;
        btn.appendChild(left);
        btn.appendChild(right);
        btn.addEventListener('mousedown', (e) => {
          e.preventDefault();
          commitSelection(a.city + ' (' + a.code + ')');
        });
        dropdown.appendChild(btn);
      });

      dropdown.classList.remove('hidden');
    }

    input.addEventListener('focus', () => renderMatches(input.value));
    input.addEventListener('input', () => {
      if (suppressNextRender) {
        suppressNextRender = false;
        return;
      }
      renderMatches(input.value);
    });
    input.addEventListener('blur', () => {
      setTimeout(() => dropdown.classList.add('hidden'), 150);
    });
  }

  /* ------------------------------------------------------------------------
     3. Division-Smart Hero Brief Bar (Desktop) & Mobile Trigger (ACS Hybrid)
     ------------------------------------------------------------------------ */
  let activeDivision = 'private'; // private | group | cargo | acmi
  let activeTripType = 'oneway';  // oneway | roundtrip | multicity

  const divisionLabels = {
    private: 'Private Aviation',
    group: 'Group & Passenger Charters',
    cargo: 'Cargo & Special Missions',
    acmi: 'Aircraft Leasing & ACMI'
  };

  window.setHeroDivision = function (div) {
    activeDivision = div || 'private';
    ['private', 'group', 'cargo', 'acmi'].forEach((d) => {
      ['heroDiv-' + d, 'mobDiv-' + d].forEach((id) => {
        const btn = document.getElementById(id);
        if (!btn) return;
        if (d === activeDivision) {
          btn.className = btn.dataset.baseClass + ' gold-btn font-semibold';
        } else {
          btn.className = btn.dataset.baseClass + ' bg-obsidian/80 text-gray-300 border border-white/15 hover:text-white hover:border-gold-500/40 font-medium';
        }
      });
    });

    const tripRow = document.getElementById('heroTripModeRow');
    const paxWrap = document.getElementById('heroPaxWrap');
    const cargoWrap = document.getElementById('heroCargoWrap');
    const acmiWrap = document.getElementById('heroAcmiWrap');
    const routeFields = document.getElementById('heroRouteFields');

    if (tripRow) tripRow.classList.toggle('hidden', activeDivision === 'cargo' || activeDivision === 'acmi');
    if (activeDivision === 'cargo' || activeDivision === 'acmi') {
      window.setTripType('oneway');
    }
    if (paxWrap) paxWrap.classList.toggle('hidden', activeDivision !== 'private' && activeDivision !== 'group');
    if (cargoWrap) cargoWrap.classList.toggle('hidden', activeDivision !== 'cargo');
    if (acmiWrap) acmiWrap.classList.toggle('hidden', activeDivision !== 'acmi');
    if (routeFields) routeFields.classList.toggle('hidden', activeDivision === 'acmi');

    // Adjust passenger dropdown options for Private vs Group
    const paxSelect = document.getElementById('heroPax');
    if (paxSelect) {
      if (activeDivision === 'group') {
        paxSelect.innerHTML =
          '<option value="20-400+ Pax" selected>20–400+ Pax (Group Airliners)</option>' +
          '<option value="20-50 Pax">20–50 Pax (Regional Group)</option>' +
          '<option value="50-120 Pax">50–120 Pax (Narrowbody Jet)</option>' +
          '<option value="120-400+ Pax">120–400+ Pax (Widebody Airliner)</option>';
      } else if (activeDivision === 'private') {
        paxSelect.innerHTML =
          '<option value="6-7 Pax">6–7 Pax (Light Jet)</option>' +
          '<option value="8-10 Pax" selected>8–10 Pax (Super Midsize)</option>' +
          '<option value="13-16 Pax">13–16 Pax (Ultra-Long Range)</option>' +
          '<option value="19+ VIP">19+ Pax (VIP Airliner / BBJ)</option>' +
          '<option value="20-400+ Pax">20–400+ Pax (Group Airliners)</option>';
      }
    }
  };

  // Real Dynamic Trip Type Switching: Reveals Return Date on Round Trip & Leg 2 Row on Multi-City!
  window.setTripType = function (type) {
    activeTripType = type || 'oneway';
    ['oneway', 'roundtrip', 'multicity'].forEach((t) => {
      const btn = document.getElementById('tab-' + t);
      if (!btn) return;
      if (t === activeTripType) {
        btn.className = 'px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wider transition-all gold-btn';
      } else {
        btn.className = 'px-3.5 py-1.5 rounded-full text-xs font-medium tracking-wider text-gray-300 hover:text-white transition-all';
      }
    });

    const returnWrap = document.getElementById('heroReturnDateWrap');
    const multiWrap = document.getElementById('heroMultiLegWrap');
    const returnInput = document.getElementById('heroReturnDate');

    if (returnWrap) {
      const showReturn = activeTripType === 'roundtrip';
      returnWrap.classList.toggle('hidden', !showReturn);
      if (returnInput) returnInput.required = showReturn;
    }
    if (multiWrap) {
      multiWrap.classList.toggle('hidden', activeTripType !== 'multicity');
    }
  };

  // Enforce today minimum on all date inputs
  document.querySelectorAll('input[type="date"]').forEach((inp) => {
    if (!inp.min) inp.min = TODAY_ISO;
  });

  /* ------------------------------------------------------------------------
     4. Accessible Single-Pass Charter & Mission Brief Modal (All 6 Pages)
        - Zero double-entry when arriving from Hero Brief Bar!
        - Includes 1-Tap WhatsApp Flight Brief + Email Submission!
     ------------------------------------------------------------------------ */
  let charterModal = document.getElementById('charterModal');
  if (charterModal) charterModal.remove(); // Replace with canonical accessible modal

  charterModal = document.createElement('div');
  charterModal.id = 'charterModal';
  charterModal.setAttribute('role', 'dialog');
  charterModal.setAttribute('aria-modal', 'true');
  charterModal.setAttribute('aria-labelledby', 'modalTitle');
  charterModal.className =
    'fixed inset-0 z-[60] hidden flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/80 backdrop-blur-md';

  charterModal.innerHTML =
    '<div class="glass-card w-full sm:max-w-lg rounded-t-3xl sm:rounded-3xl p-5 sm:p-7 safe-bottom-sheet border-t sm:border border-gold-500/35 relative max-h-[92dvh] overflow-y-auto">' +
      '<div class="w-10 h-1 rounded-full bg-white/25 mx-auto mb-3.5 sm:hidden"></div>' +
      '<button type="button" onclick="closeModal()" class="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-gray-300 hover:text-white" aria-label="Close Inquiry Modal">' +
        '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M6 18L18 6M6 6l12 12"/></svg>' +
      '</button>' +

      '<div class="mb-4 pr-8">' +
        '<span class="text-[11px] uppercase tracking-[0.24em] text-gold-400 font-semibold block mb-1">Changi Charter Desk</span>' +
        '<h3 id="modalTitle" class="font-serif text-2xl sm:text-3xl text-white font-light">Build Your Flight Brief</h3>' +
      '</div>' +

      // Carry-Over Summary Pill (Shown when pre-filled from Hero or Matcher so user NEVER re-types!)
      '<div id="modalCarrySummary" class="hidden mb-4 p-3.5 rounded-2xl bg-gold-500/10 border border-gold-500/35 text-xs text-gray-200 space-y-1">' +
        '<div class="flex items-center justify-between">' +
          '<span class="text-[10px] uppercase tracking-widest text-gold-300 font-semibold">Captured Mission Parameters</span>' +
          '<button type="button" onclick="expandModalRouteFields()" class="text-[11px] text-gold-400 underline">Edit Route</button>' +
        '</div>' +
        '<p id="modalCarryText" class="text-xs text-white font-medium leading-relaxed"></p>' +
      '</div>' +

      '<form id="globalCharterForm" onsubmit="handleInquirySubmit(event, \'modal\')" class="space-y-3.5">' +
        '<input type="hidden" id="modalSubject" name="subject" value="[ACI Charter Desk] Private Jet Charter" />' +
        // Division Selector inside Modal (for mobile 1-tap entry!)
        '<div id="modalRouteBlock" class="space-y-3.5">' +
          '<div>' +
            '<label for="modalDivision" class="block text-[11px] uppercase tracking-wider text-gray-300 mb-1">Mission Division</label>' +
            '<select id="modalDivision" name="division" class="w-full min-h-[48px] bg-obsidian/90 border border-white/15 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-gold-500">' +
              '<option value="Private Aviation">Private Aviation</option>' +
              '<option value="Empty Leg Enquiry">Empty Leg Enquiry</option>' +
              '<option value="Group & Passenger Charters">Group &amp; Passenger Charters</option>' +
              '<option value="Cargo & Special Missions">Cargo &amp; Special Missions</option>' +
              '<option value="Aircraft Sales & Acquisition">Aircraft Sales &amp; Acquisition</option>' +
              '<option value="Aircraft Leasing & ACMI">Aircraft Leasing &amp; ACMI</option>' +
              '<option value="Airline Representation & GSA">Airline Representation &amp; GSA</option>' +
            '</select>' +
          '</div>' +

          '<div class="grid grid-cols-1 sm:grid-cols-2 gap-3">' +
            '<div>' +
              '<label for="modalOrigin" class="block text-[11px] uppercase tracking-wider text-gray-300 mb-1">Origin Airport / City</label>' +
              '<input id="modalOrigin" name="origin" type="text" placeholder="e.g. Singapore Seletar" class="w-full min-h-[48px] bg-obsidian/90 border border-white/15 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-gold-500" />' +
            '</div>' +
            '<div>' +
              '<label for="modalDest" class="block text-[11px] uppercase tracking-wider text-gray-300 mb-1">Destination Airport / City</label>' +
              '<input id="modalDest" name="destination" type="text" placeholder="e.g. Tokyo Haneda" class="w-full min-h-[48px] bg-obsidian/90 border border-white/15 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-gold-500" />' +
            '</div>' +
          '</div>' +

          '<div class="grid grid-cols-1 sm:grid-cols-2 gap-3">' +
            '<div>' +
              '<label for="modalDate" class="block text-[11px] uppercase tracking-wider text-gray-300 mb-1">Target Departure Date</label>' +
              '<input id="modalDate" name="departure_date" type="date" min="' + TODAY_ISO + '" class="w-full min-h-[48px] bg-obsidian/90 border border-white/15 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-gold-500" />' +
            '</div>' +
            '<div>' +
              '<label for="modalPaxPayload" class="block text-[11px] uppercase tracking-wider text-gray-300 mb-1">Passengers or Payload</label>' +
              '<input id="modalPaxPayload" name="pax_or_payload" type="text" placeholder="e.g. 6 Pax / 18t Cargo" class="w-full min-h-[48px] bg-obsidian/90 border border-white/15 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-gold-500" />' +
            '</div>' +
          '</div>' +
        '</div>' +

        '<div class="grid grid-cols-1 sm:grid-cols-2 gap-3">' +
          '<div>' +
            '<label for="modalName" class="block text-[11px] uppercase tracking-wider text-gray-300 mb-1">Your Name *</label>' +
            '<input id="modalName" name="full_name" type="text" required placeholder="Full Name / Executive PA" class="w-full min-h-[48px] bg-obsidian/90 border border-white/15 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-gold-500" />' +
          '</div>' +
          '<div>' +
            '<label for="modalPhone" class="block text-[11px] uppercase tracking-wider text-gray-300 mb-1">Direct Phone *</label>' +
            '<input id="modalPhone" name="phone" type="tel" required placeholder="+65 / International" class="w-full min-h-[48px] bg-obsidian/90 border border-white/15 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-gold-500" />' +
          '</div>' +
        '</div>' +

        '<div>' +
          '<label for="modalEmail" class="block text-[11px] uppercase tracking-wider text-gray-300 mb-1">Corporate or Personal Email *</label>' +
          '<input id="modalEmail" name="email" type="email" required placeholder="name@company.com" class="w-full min-h-[48px] bg-obsidian/90 border border-white/15 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-gold-500" />' +
        '</div>' +

        '<div>' +
          '<label for="modalNotes" class="block text-[11px] uppercase tracking-wider text-gray-300 mb-1">Additional Notes / Schedule</label>' +
          '<textarea id="modalNotes" name="mission_notes" rows="2" placeholder="Return date, preferred aircraft, catering, medevac, or lease terms..." class="w-full bg-obsidian/90 border border-white/15 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-gold-500"></textarea>' +
        '</div>' +

        '<div class="pt-1">' +
          '<button type="submit" class="w-full min-h-[48px] py-3 px-4 rounded-xl text-xs font-semibold uppercase tracking-wider gold-btn">' +
            'Send Charter Inquiry' +
          '</button>' +
        '</div>' +
      '</form>' +
    '</div>';

  document.body.appendChild(charterModal);

  // Bind custom dark airport autocomplete to Hero, Modal, and Contact inputs
  ['heroDeparture', 'heroDestination', 'heroLeg2Origin', 'heroLeg2Dest', 'modalOrigin', 'modalDest', 'contactOrigin', 'contactDest'].forEach((id) => {
    attachAirportAutocomplete(document.getElementById(id));
  });

  window.expandModalRouteFields = function () {
    const rb = document.getElementById('modalRouteBlock');
    const cs = document.getElementById('modalCarrySummary');
    if (rb) rb.classList.remove('hidden');
    if (cs) cs.classList.add('hidden');
  };

  function syncModalSubject(origVal, destVal) {
    const mSub = document.getElementById('modalSubject');
    const mDiv = document.getElementById('modalDivision');
    if (!mSub) return;
    const divVal = (mDiv && mDiv.value) || 'Charter Inquiry';
    const orig = (origVal !== undefined ? origVal : ((document.getElementById('modalOrigin') || {}).value || '')).trim();
    const dest = (destVal !== undefined ? destVal : ((document.getElementById('modalDest') || {}).value || '')).trim();
    let subj = '[ACI Charter Desk] ' + divVal;
    if (divVal === 'Empty Leg Enquiry' && (orig || dest)) {
      subj += ': ' + (orig || 'TBD') + ' -> ' + (dest || 'TBD');
    }
    mSub.value = subj;
  }

  ['modalDivision', 'modalOrigin', 'modalDest'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener(id === 'modalDivision' ? 'change' : 'input', () => syncModalSubject());
  });

  window.openModal = function (subject, originVal, destVal, extraNote, prefilledMode) {
    if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
      window.toggleMenu(true);
    }
    const mTitle = document.getElementById('modalTitle');
    const mDiv = document.getElementById('modalDivision');
    const mOrig = document.getElementById('modalOrigin');
    const mDest = document.getElementById('modalDest');
    const mDate = document.getElementById('modalDate');
    const mPax = document.getElementById('modalPaxPayload');
    const mNotes = document.getElementById('modalNotes');
    const mRouteBlock = document.getElementById('modalRouteBlock');
    const mCarry = document.getElementById('modalCarrySummary');
    const mCarryText = document.getElementById('modalCarryText');

    if (mTitle) mTitle.textContent = subject || 'Build Your Flight Brief';

    // Map division shortcuts cleanly to the 6 core pillars + Empty Leg Enquiry
    if (mDiv && subject) {
      const s = subject.toLowerCase();
      if (s.includes('empty leg')) mDiv.value = 'Empty Leg Enquiry';
      else if (s.includes('cargo') || s.includes('aog') || s.includes('freighter') || s.includes('medevac') || s.includes('relief')) mDiv.value = 'Cargo & Special Missions';
      else if (s.includes('group') || s.includes('sports') || s.includes('event') || s.includes('commercial airliner')) mDiv.value = 'Group & Passenger Charters';
      else if (s.includes('acmi') || s.includes('lease') || s.includes('damp') || s.includes('wet') || s.includes('dry')) mDiv.value = 'Aircraft Leasing & ACMI';
      else if (s.includes('sales') || s.includes('acquis') || s.includes('purchase')) mDiv.value = 'Aircraft Sales & Acquisition';
      else if (s.includes('gsa') || s.includes('station') || s.includes('airline representation') || s.includes('permit')) mDiv.value = 'Airline Representation & GSA';
      else mDiv.value = 'Private Aviation';
    }

    if (mOrig) mOrig.value = originVal || '';
    if (mDest) mDest.value = destVal || '';
    syncModalSubject(originVal || '', destVal || '');

    if (prefilledMode && mCarry && mCarryText && mRouteBlock) {
      mRouteBlock.classList.add('hidden');
      mCarry.classList.remove('hidden');
      mCarryText.textContent = extraNote || '';
      if (mNotes) mNotes.value = '';
    } else {
      if (mRouteBlock) mRouteBlock.classList.remove('hidden');
      if (mCarry) mCarry.classList.add('hidden');
      if (mNotes) {
        mNotes.value = extraNote || (subject && subject !== 'Empty Leg Enquiry' ? 'Inquiry regarding: ' + subject : '');
      }
      if (mDate) mDate.value = '';
      if (mPax) mPax.value = '';
    }

    charterModal.querySelectorAll('.airport-dropdown').forEach((d) => d.classList.add('hidden'));
    charterModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';

    if (window.innerWidth >= 768) {
      setTimeout(() => {
        const focusTarget = prefilledMode ? document.getElementById('modalName') : mOrig;
        if (focusTarget) focusTarget.focus();
      }, 60);
    }
  };

  window.openMobileDivisionBrief = function (divKey) {
    const key = divKey || activeDivision || 'private';
    window.setHeroDivision(key);
    window.openModal(divisionLabels[key] || 'Build Your Flight Brief');
  };

  window.closeModal = function () {
    charterModal.classList.add('hidden');
    document.body.style.overflow = '';
  };

  charterModal.addEventListener('click', (e) => {
    if (e.target === charterModal) window.closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !charterModal.classList.contains('hidden')) {
      window.closeModal();
    }
  });

  /* ------------------------------------------------------------------------
     5. Desktop Hero Brief Submit -> Single-Step Contact Completion
     ------------------------------------------------------------------------ */
  window.handleHeroSearch = function (e) {
    e.preventDefault();
    const divLabel = divisionLabels[activeDivision] || 'Private Jet Charter';
    const dep = (document.getElementById('heroDeparture') || {}).value || '';
    const arr = (document.getElementById('heroDestination') || {}).value || '';
    const date = (document.getElementById('heroDate') || {}).value || '';
    const retDate = (document.getElementById('heroReturnDate') || {}).value || '';
    const leg2Orig = (document.getElementById('heroLeg2Origin') || {}).value || '';
    const leg2Dest = (document.getElementById('heroLeg2Dest') || {}).value || '';

    let specSummary = divLabel;
    if (activeDivision === 'acmi') {
      const acmiType = (document.getElementById('heroAcmiType') || {}).value || 'ACMI Lease';
      const acmiClass = (document.getElementById('heroAcmiClass') || {}).value || 'Commercial Airliner';
      specSummary += ' · ' + acmiType + ' (' + acmiClass + ')' + (date ? ' · Target Start: ' + date : '');
    } else if (activeDivision === 'cargo') {
      const payload = (document.getElementById('heroCargoPayload') || {}).value || 'Cargo Payload';
      specSummary += ' · ' + (dep || 'TBD') + ' → ' + (arr || 'TBD') + (date ? ' on ' + date : '') + ' · Payload: ' + payload;
    } else {
      const pax = (document.getElementById('heroPax') || {}).value || '';
      const modeMap = { oneway: 'One Way', roundtrip: 'Round Trip', multicity: 'Multi-City' };
      specSummary +=
        ' (' + (modeMap[activeTripType] || 'One Way') + ') · ' +
        (dep || 'TBD') + ' → ' + (arr || 'TBD') +
        (date ? ' · Depart: ' + date : '') +
        (activeTripType === 'roundtrip' && retDate ? ' · Return: ' + retDate : '') +
        (activeTripType === 'multicity' && (leg2Orig || leg2Dest) ? ' · Sector 2: ' + leg2Orig + ' → ' + leg2Dest : '') +
        (pax ? ' · ' + pax : '');
    }

    // Store structured brief for WhatsApp / Mailto serialization
    window._capturedBrief = specSummary;
    const mDate = document.getElementById('modalDate');
    if (mDate && date) mDate.value = date;

    window.openModal('Complete Dispatch Contact', dep, arr, specSummary, true);
  };

  /* ------------------------------------------------------------------------
     6. Real Lead Delivery: Formatted Mailto + 1-Tap WhatsApp Serialization
     ------------------------------------------------------------------------ */
  function collectModalBriefLines() {
    const carryVisible = !document.getElementById('modalCarrySummary').classList.contains('hidden');
    const carryText = (document.getElementById('modalCarryText') || {}).textContent || '';
    const div = (document.getElementById('modalDivision') || {}).value || 'Charter Inquiry';
    const orig = (document.getElementById('modalOrigin') || {}).value || '';
    const dest = (document.getElementById('modalDest') || {}).value || '';
    const date = (document.getElementById('modalDate') || {}).value || '';
    const pax = (document.getElementById('modalPaxPayload') || {}).value || '';
    const name = (document.getElementById('modalName') || {}).value || '';
    const phone = (document.getElementById('modalPhone') || {}).value || '';
    const email = (document.getElementById('modalEmail') || {}).value || '';
    const notes = (document.getElementById('modalNotes') || {}).value || '';

    const lines = ['AIRCRAFT CHARTERS INTERNATIONAL — FLIGHT BRIEF'];
    if (carryVisible && carryText) {
      lines.push('Mission: ' + carryText);
    } else {
      lines.push('Division: ' + div);
      if (orig || dest) lines.push('Route: ' + (orig || 'TBD') + ' -> ' + (dest || 'TBD'));
      if (date) lines.push('Target Date: ' + date);
      if (pax) lines.push('Pax / Payload: ' + pax);
    }
    if (name) lines.push('Client: ' + name);
    if (phone) lines.push('Phone/WhatsApp: ' + phone);
    if (email) lines.push('Email: ' + email);
    if (notes) lines.push('Notes: ' + notes);
    return { lines, div: carryVisible ? 'Flight Brief' : div };
  }

  window.transmitWhatsAppBrief = function () {
    const { lines } = collectModalBriefLines();
    const url = 'https://wa.me/6565420800?text=' + encodeURIComponent(lines.join('\n'));
    window.open(url, '_blank', 'noopener');
    window.closeModal();
  };

  window.handleInquirySubmit = function (e, formType) {
    e.preventDefault();
    const form = e.target;

    if (formType === 'modal') {
      const { lines, div } = collectModalBriefLines();
      const subj = (document.getElementById('modalSubject') || {}).value || ('[ACI Charter Desk] ' + div);
      const mailto =
        'mailto:sales@aircraftchartersintl.com?subject=' +
        encodeURIComponent(subj) +
        '&body=' +
        encodeURIComponent(lines.join('\n'));
      window.location.href = mailto;
      window.closeModal();
    } else {
      const fd = new FormData(form);
      const lines = ['AIRCRAFT CHARTERS INTERNATIONAL — WEB DISPATCH INQUIRY'];
      fd.forEach((val, key) => {
        if (val) lines.push(key.replace(/_/g, ' ').toUpperCase() + ': ' + val);
      });
      const mailto =
        'mailto:sales@aircraftchartersintl.com?subject=' +
        encodeURIComponent('[ACI Website Inquiry] Flight Operations Desk') +
        '&body=' +
        encodeURIComponent(lines.join('\n'));
      window.location.href = mailto;
    }

    form.reset();
    window.showToast(
      'Flight Brief Prepared for Dispatch',
      'Your email client has been opened for sales@aircraftchartersintl.com. Our charter desk will follow up with available options.'
    );
  };

  /* ------------------------------------------------------------------------
     7. Mobile-Safe Toast Notification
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
          '<p class="text-xs text-gray-200 leading-relaxed">' + message + '</p>' +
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
    }, 6000);
  };

  /* ------------------------------------------------------------------------
     8. ACI Mission Planner v2 — 3 Pathways (Passenger / Cargo / Leasing)
     ------------------------------------------------------------------------ */
  let activePlannerMode = 'passenger';
  const estRoute = document.getElementById('estRoute');
  const estPax = document.getElementById('estPax');
  const estRunway = document.getElementById('estRunway');
  const estDistanceSlider = document.getElementById('estDistanceSlider');
  const estDistanceLabel = document.getElementById('estDistanceLabel');
  const estCargoPayload = document.getElementById('estCargoPayload');
  const estCargoProfile = document.getElementById('estCargoProfile');
  const estLeaseType = document.getElementById('estLeaseType');
  const estLeaseFleet = document.getElementById('estLeaseFleet');
  const estLeaseTerm = document.getElementById('estLeaseTerm');

  const routePresets = {
    'sin-dps': { label: 'Singapore (XSP/SIN) ↔ Bali (DPS)', nm: 910 },
    'sin-bkk': { label: 'Singapore (XSP/SIN) ↔ Bangkok (DMK)', nm: 780 },
    'sin-hkg': { label: 'Singapore (XSP/SIN) ↔ Hong Kong (HKG)', nm: 1390 },
    'sin-hnd': { label: 'Singapore (XSP/SIN) ↔ Tokyo Haneda (HND)', nm: 2880 },
    'sin-dxb': { label: 'Singapore (XSP/SIN) ↔ Dubai Al Maktoum (DWC)', nm: 3160 },
    'sin-lhr': { label: 'Singapore (XSP/SIN) ↔ London Farnborough (FAB)', nm: 5870 },
    'custom': { label: 'Custom Global Sector', nm: 1800 }
  };

  window.setPlannerMode = function (mode) {
    activePlannerMode = mode || 'passenger';
    ['passenger', 'cargo', 'leasing'].forEach((m) => {
      const btn = document.getElementById('plannerTab-' + m);
      const panel = document.getElementById('plannerPanel-' + m);
      if (btn) {
        btn.className = m === activePlannerMode
          ? 'px-4 py-2 rounded-full text-xs font-semibold tracking-wider transition-all gold-btn whitespace-nowrap'
          : 'px-4 py-2 rounded-full text-xs font-medium tracking-wider text-gray-300 border border-white/15 bg-obsidian/80 hover:text-white hover:border-gold-500/40 transition-all whitespace-nowrap';
      }
      if (panel) panel.classList.toggle('hidden', m !== activePlannerMode);
    });
    const distWrap = document.getElementById('plannerDistanceWrap');
    if (distWrap) distWrap.classList.toggle('hidden', activePlannerMode === 'leasing');
    updateMissionMatcher();
  };

  function updateMissionMatcher() {
    const outCat = document.getElementById('estOutCategory');
    const outAir = document.getElementById('estOutAircraft');
    const outTime = document.getElementById('estOutTime');
    const outCabin = document.getElementById('estOutCabin');
    const outNote = document.getElementById('estOutRationale');
    const outBadge = document.getElementById('estOutBadge');
    const outTimeLabel = document.getElementById('estOutTimeLabel');
    const outCabinLabel = document.getElementById('estOutCabinLabel');
    if (!outCat) return;

    const nm = estDistanceSlider ? (parseInt(estDistanceSlider.value, 10) || 1390) : 1390;
    if (estDistanceLabel) estDistanceLabel.textContent = nm.toLocaleString() + ' nm';
    const routeLabel = estRoute ? (routePresets[estRoute.value] || routePresets.custom).label : 'Custom Global Sector';

    let division = 'Private Aviation';
    let category = 'Super Midsize Business Jet';
    let aircraft = 'Bombardier Challenger 350 · Dassault Falcon 2000LXS';
    let timeText = '';
    let cabinSpec = '';
    let rationale = '';
    let badgeText = 'Indicative Match';
    let timeLabel = 'Est. Flight Time / Routing';
    let cabinLabel = 'Cabin / Runway Profile';

    if (activePlannerMode === 'cargo') {
      division = 'Cargo & Special Missions';
      const payload = estCargoPayload ? estCargoPayload.value : 'narrowbody';
      const profile = estCargoProfile ? estCargoProfile.value : 'palletised';
      let speedKtas = 450;
      let maxNm = 3200;

      if (payload === 'aog-light') {
        category = 'Priority AOG / Light Cargo Aircraft';
        aircraft = 'Executive Freighter / Turboprop · Regional Cargo Jet';
        maxNm = 2000;
        cabinSpec = 'Up to ~5t · Rapid Spare Parts & AOG Components';
        rationale = 'Suited for time-sensitive avionics, spare components, and urgent courier freight into secondary or constrained runways.';
      } else if (payload === 'narrowbody') {
        category = 'Narrowbody Freighter';
        aircraft = 'Boeing 737-800F · Airbus A321F';
        maxNm = 2400;
        cabinSpec = 'Up to ~22t Main-Deck · Side Cargo Door';
        rationale = 'Commonly selected for regional palletised freight, industrial parts, and scheduled relief lifts across Asia-Pacific.';
      } else if (payload === 'mid-widebody') {
        category = 'Mid-Widebody Freighter';
        aircraft = 'Boeing 767-300F · Airbus A330-200F';
        maxNm = 3600;
        cabinSpec = 'Up to ~55–65t Main-Deck · Long-Range Freight';
        rationale = 'Balances substantial main-deck volume with intercontinental range for machinery, cold-chain, and humanitarian airlifts.';
      } else {
        category = 'Heavy-Lift Widebody Freighter';
        aircraft = 'Boeing 747-400F Nose-Load · Heavy Freighter Class';
        maxNm = 4400;
        cabinSpec = 'Up to ~112t · Nose & Side Door Outsize Access';
        rationale = 'Engineered for jet engines, energy infrastructure, oversized cargo, and high-tonnage intercontinental airlifts.';
      }
      if (profile === 'outsize-noseload') {
        cabinSpec += ' · Nose/Ramp Loading Required';
        rationale += ' Dimensions and weight require engineering load-sheet checks before aircraft assignment.';
      } else if (profile === 'cold-chain-relief') {
        cabinSpec += ' · Temperature / Relief Handling';
      }
      const hrsFull = Math.max(1.2, nm / speedKtas + 0.45);
      const stopNote = nm > maxNm ? ' (1+ Tech Stop Likely)' : ' (Non-Stop Capable)';
      timeText = '~' + Math.floor(hrsFull) + 'h ' + String(Math.round((hrsFull - Math.floor(hrsFull)) * 60)).padStart(2, '0') + 'm' + stopNote;
      badgeText = 'Cargo Indicative';
      cabinLabel = 'Payload / Loading Profile';
      window._lastMatch = { division, summary: category + ' (' + aircraft + ') · Route: ' + routeLabel + ' (~' + nm.toLocaleString() + ' nm, ' + cabinSpec + ')' };
    } else if (activePlannerMode === 'leasing') {
      const lType = estLeaseType ? estLeaseType.value : 'acmi';
      const lFleet = estLeaseFleet ? estLeaseFleet.value : 'narrowbody';
      const lTerm = estLeaseTerm ? estLeaseTerm.value : 'seasonal';
      const fleetMap = {
        narrowbody: 'Narrowbody Airliner (e.g. A320 / B737 Family)',
        widebody: 'Widebody Passenger Airliner (e.g. A330 / B777 Class)',
        freighter: 'Dedicated Cargo Freighter (Narrowbody / Widebody)',
        bizjet: 'Executive Business Jet Fleet'
      };
      const termMap = {
        short: 'Ad-Hoc / Short-Term Cover (Weeks–3 Months)',
        seasonal: 'Seasonal / Peak Program (3–12 Months)',
        long: 'Long-Term Commitment (12+ Months)'
      };
      if (lType === 'acquisition') {
        division = 'Aircraft Sales & Acquisition';
        category = 'Aircraft Acquisition & Sale Advisory';
        aircraft = fleetMap[lFleet];
        timeLabel = 'Engagement Scope';
        cabinLabel = 'Advisory Deliverables';
        timeText = 'Sourcing to Delivery Closing';
        cabinSpec = 'Market Search · Pre-Purchase Survey · Transaction Support';
        rationale = 'Independent buyer/seller representation coordinating technical inspections, records review, and contract negotiation with specialist advisors.';
        badgeText = 'Sales Advisory';
      } else {
        division = 'Aircraft Leasing & ACMI';
        const modeMap = {
          acmi: { title: 'Turnkey ACMI (Wet Lease)', spec: 'Aircraft + Crew + Maintenance + Insurance' },
          damp: { title: 'Damp Lease Structure', spec: 'Aircraft + Cockpit Crew + Mx + Ins (Cabin by Lessee)' },
          dry: { title: 'Long-Term Dry Lease', spec: 'Aircraft Only (Operated on Lessee AOC)' }
        };
        const chosen = modeMap[lType] || modeMap.acmi;
        category = chosen.title;
        aircraft = fleetMap[lFleet];
        timeLabel = 'Typical Term Horizon';
        cabinLabel = 'Included Responsibility';
        timeText = termMap[lTerm];
        cabinSpec = chosen.spec;
        rationale = 'Structured to add airline capacity, cover maintenance events, or launch new routes while clarifying operational and regulatory responsibilities upfront.';
        badgeText = 'Leasing Structure';
      }
      window._lastMatch = { division, summary: category + ' · ' + aircraft + ' · ' + timeText + ' (' + cabinSpec + ')' };
    } else {
      const paxMode = estPax ? estPax.value : '8-10';
      const rwyMode = estRunway ? estRunway.value : 'standard';
      let speedKtas = 470;
      let maxNm = 3200;

      if (paxMode === '20-400+') {
        division = 'Group & Passenger Charters';
        category = 'Group Commercial Airliner Charter';
        aircraft = 'Regional Jet · Airbus A320 / Boeing 737 · Widebody Airliner';
        maxNm = 3600;
        cabinSpec = '20–400+ Seats · Group & Delegation Hold';
        rationale = 'Suited for corporate summits, sports teams, touring groups, and delegations requiring dedicated schedules and baggage capacity.';
      } else if (paxMode === '19+') {
        division = 'Private Aviation';
        category = 'VIP Airliner / Boeing Business Jet';
        aircraft = 'Boeing BBJ · Airbus ACJ320';
        maxNm = 6200;
        cabinSpec = '19+ Pax · Private Suites & Conference Zones';
        rationale = 'Wide-cabin executive layout suited for senior leadership and diplomatic delegations flying intercontinental sectors.';
      } else if (nm > 3600 || paxMode === '13-16') {
        category = 'Ultra-Long Range Business Jet';
        aircraft = 'Gulfstream G650ER · Bombardier Global 7500';
        speedKtas = 510;
        maxNm = 7500;
        cabinSpec = '13–16 Pax · Stand-Up Cabin & Berthing Beds';
        rationale = 'Designed for intercontinental non-stop sectors connecting Asia-Pacific directly with Europe or the Middle East.';
      } else if (nm <= 1850 && paxMode === '6-7' && rwyMode !== 'high-baggage') {
        category = 'Light Executive Jet';
        aircraft = 'Cessna Citation CJ4 · Embraer Phenom 300E';
        speedKtas = 445;
        maxNm = 2165;
        cabinSpec = '6–7 Pax · Regional & Short-Runway Access';
        rationale = 'Agile regional performance convenient for private FBO departures and shorter regional or island runways.';
      } else {
        category = 'Super Midsize Business Jet';
        aircraft = 'Bombardier Challenger 350 · Dassault Falcon 2000LXS';
        maxNm = 3200;
        cabinSpec = '8–10 Pax · 1.83m Stand-Up Cabin · 9–10 Suitcases';
        rationale = 'Strong balance of cabin height, baggage volume, and regional-to-transcontinental non-stop reach.';
      }

      if (rwyMode === 'short-runway') {
        cabinSpec += ' · Short-Field Check Advised';
        rationale += ' Actual runway length, elevation, and weather must be verified against operator performance charts.';
      } else if (rwyMode === 'high-baggage') {
        cabinSpec += ' · Extended Baggage Allowance';
        rationale += ' Sized up where needed to accommodate additional luggage or equipment volumes.';
      }

      const hrsFull = Math.max(1.1, nm / speedKtas + 0.35);
      const stopNote = nm > maxNm ? ' (1+ Tech Stop Likely)' : ' (Indicative Non-Stop)';
      timeText = '~' + Math.floor(hrsFull) + 'h ' + String(Math.round((hrsFull - Math.floor(hrsFull)) * 60)).padStart(2, '0') + 'm' + stopNote;
      badgeText = 'Indicative Match';
      window._lastMatch = { division, summary: category + ' (' + aircraft + ') · Sector: ' + routeLabel + ' (~' + nm.toLocaleString() + ' nm, ' + cabinSpec + ')' };
    }

    outCat.textContent = category;
    if (outAir) outAir.textContent = aircraft;
    if (outTime) outTime.textContent = timeText;
    if (outCabin) outCabin.textContent = cabinSpec;
    if (outNote) outNote.textContent = rationale;
    if (outBadge) outBadge.textContent = badgeText;
    if (outTimeLabel) outTimeLabel.textContent = timeLabel;
    if (outCabinLabel) outCabinLabel.textContent = cabinLabel;
  }

  if (document.getElementById('estOutCategory')) {
    if (estRoute && estDistanceSlider) {
      estRoute.addEventListener('change', () => {
        const preset = routePresets[estRoute.value];
        if (preset && estRoute.value !== 'custom') estDistanceSlider.value = preset.nm;
        updateMissionMatcher();
      });
      estDistanceSlider.addEventListener('input', () => {
        if (estRoute) estRoute.value = 'custom';
        updateMissionMatcher();
      });
    }
    [estPax, estRunway, estCargoPayload, estCargoProfile, estLeaseType, estLeaseFleet, estLeaseTerm].forEach((el) => {
      if (el) el.addEventListener('change', updateMissionMatcher);
    });
    updateMissionMatcher();
  }

  window.requestMatchedAircraftQuote = function () {
    const m = window._lastMatch;
    if (!m) {
      window.openModal('Custom Mission Brief');
      return;
    }
    window.openModal(m.division, '', '', m.summary, true);
  };

  /* ------------------------------------------------------------------------
     9. Fleet Category Filter (fleet.htm)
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
          'whitespace-nowrap shrink-0 min-h-[42px] px-4 py-2 rounded-full text-xs font-medium uppercase tracking-wider bg-obsidian border border-white/15 text-gray-200 hover:border-gold-500/50 hover:text-white transition-all';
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
     10. FAQ Accordions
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
     11. Scroll-Aware Mobile Bottom Dock (< md) + Universal Desktop Concierge (md+)
         - On homepage, dock stays hidden until user scrolls past Hero CTA (scrollY > 300)
           so TWO gold buttons NEVER appear on screen simultaneously!
     ------------------------------------------------------------------------ */
  let dock = document.getElementById('mobileBottomDock');
  if (!dock) {
    dock = document.createElement('div');
    dock.id = 'mobileBottomDock';
    dock.className =
      'md:hidden fixed bottom-0 left-0 right-0 z-40 glass-nav border-t border-white/15 px-3 pt-2.5 safe-bottom-dock transition-all duration-300 ' +
      (isHome ? 'mobile-dock-hidden' : 'mobile-dock-visible');
    dock.innerHTML =
      '<div class="grid grid-cols-12 gap-2.5 items-center max-w-md mx-auto">' +
        '<a href="tel:+6565420800" class="col-span-5 min-h-[44px] rounded-xl bg-surface border border-white/15 flex items-center justify-center gap-1.5 text-[11px] font-medium text-gray-200 active:bg-white/10">' +
          '<svg class="w-3.5 h-3.5 text-gold-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>' +
          '<span>Call Desk</span>' +
        '</a>' +
        '<button type="button" onclick="openModal()" class="col-span-7 min-h-[44px] rounded-xl text-[11px] font-semibold uppercase tracking-wider gold-btn flex items-center justify-center">' +
          'Request a Quote' +
        '</button>' +
      '</div>';
    document.body.appendChild(dock);
  }

  if (isHome && dock) {
    const toggleDockOnScroll = () => {
      if (window.scrollY > 300) {
        dock.classList.remove('mobile-dock-hidden');
        dock.classList.add('mobile-dock-visible');
      } else {
        dock.classList.add('mobile-dock-hidden');
        dock.classList.remove('mobile-dock-visible');
      }
    };
    window.addEventListener('scroll', toggleDockOnScroll, { passive: true });
    toggleDockOnScroll();
  }

  // Inject Universal Desktop Floating Quote Button (Scroll-aware on homepage & contact page to avoid overlap!)
  const isScrollAwareFloat = isHome || currentPage === 'contactus.htm';
  let desktopConcierge = document.getElementById('desktopConciergeRoot');
  const legacyConcierge = document.getElementById('conciergeToggle');
  if (legacyConcierge && legacyConcierge.parentElement) {
    legacyConcierge.parentElement.remove();
  }
  if (!desktopConcierge) {
    desktopConcierge = document.createElement('div');
    desktopConcierge.id = 'desktopConciergeRoot';
    desktopConcierge.className =
      'hidden md:block fixed bottom-5 right-5 z-40 transition-all duration-300 ' +
      (isScrollAwareFloat ? 'mobile-dock-hidden' : 'mobile-dock-visible');
    desktopConcierge.innerHTML =
      '<button id="conciergeToggle" type="button" onclick="openModal()" aria-label="Request a Quote" class="flex items-center gap-2.5 px-5 py-3 rounded-full glass-card border border-gold-500/50 hover:border-gold-400 shadow-2xl text-xs font-semibold tracking-wider text-white transition-all hover:scale-105">' +
        '<span class="uppercase text-[11px] tracking-[0.18em] text-gold-300">Request a Quote</span>' +
      '</button>';
    document.body.appendChild(desktopConcierge);
  }
  if (isScrollAwareFloat && desktopConcierge) {
    const toggleFloatOnScroll = () => {
      if (window.scrollY > 420) {
        desktopConcierge.classList.remove('mobile-dock-hidden');
        desktopConcierge.classList.add('mobile-dock-visible');
      } else {
        desktopConcierge.classList.add('mobile-dock-hidden');
        desktopConcierge.classList.remove('mobile-dock-visible');
      }
    };
    window.addEventListener('scroll', toggleFloatOnScroll, { passive: true });
    toggleFloatOnScroll();
  }

  /* ------------------------------------------------------------------------
     11b. 4-Scene Cinematic Hero Reel Controller (index.htm)
     ------------------------------------------------------------------------ */
  const reelSlides = Array.from(document.querySelectorAll('.hero-reel-slide'));
  const reelButtons = Array.from(document.querySelectorAll('[data-reel-btn]'));
  const prefersReducedMotionReel = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let activeSlideIdx = 0;
  let reelTimer = null;

  function showHeroSlide(index) {
    if (!reelSlides.length) return;
    activeSlideIdx = ((index % reelSlides.length) + reelSlides.length) % reelSlides.length;
    reelSlides.forEach((s, i) => s.classList.toggle('is-active', i === activeSlideIdx));
    reelButtons.forEach((b, i) => {
      const on = i === activeSlideIdx;
      b.classList.toggle('text-gold-300', on);
      b.classList.toggle('border-gold-500/60', on);
      b.classList.toggle('bg-gold-500/15', on);
      b.classList.toggle('text-gray-300', !on);
      b.classList.toggle('border-white/15', !on);
      b.classList.toggle('bg-obsidian/65', !on);
    });
  }

  function startHeroReel() {
    if (prefersReducedMotionReel || reelSlides.length <= 1) return;
    clearInterval(reelTimer);
    reelTimer = setInterval(() => showHeroSlide(activeSlideIdx + 1), 6500);
  }

  window.setHeroSlide = function (index) {
    showHeroSlide(index);
    startHeroReel();
  };

  if (reelSlides.length) {
    showHeroSlide(0);
    startHeroReel();
  }

  /* ------------------------------------------------------------------------
     11c. Interactive ACI Global Mission Network Map (index.htm)
     ------------------------------------------------------------------------ */
  const networkRegions = {
    apac: {
      title: 'Asia-Pacific Core',
      desc: 'Coordinated directly from Singapore Changi Terminal 1 HQ, connecting business aviation terminals, commercial gateways, and cargo aprons across Southeast Asia, East Asia, South Asia, and Australasia.',
      hubs: 'Singapore (XSP / SIN), Kuala Lumpur Subang (SZB), Jakarta Halim (HLP), Bangkok Don Mueang (DMK), Hong Kong (HKG), Tokyo Haneda (HND), Sydney (SYD)',
      missions: 'Regional executive hops, group airliners, urgent AOG spares & ACMI programs'
    },
    me: {
      title: 'Middle East Corridor',
      desc: 'Key intercontinental positioning hub linking Asia-Pacific with Europe and Africa across VIP executive terminals and widebody cargo gateways.',
      hubs: 'Dubai Al Maktoum (DWC), Abu Dhabi Al Bateen (AZI), Riyadh (RUH), Doha (DIA / DOH), Muscat (MCT)',
      missions: 'Ultra-long-range charters, diplomatic movements & heavy freight tech-stops'
    },
    eu: {
      title: 'European Business Hubs',
      desc: 'Sourcing third-party licensed operators serving major dedicated private jet airports, financial capitals, and seasonal Mediterranean gateways.',
      hubs: 'London Farnborough / Luton (FAB / LTN), Paris Le Bourget (LBG), Geneva (GVA), Zurich (ZRH), Nice (NCE), Milan Linate (LIN)',
      missions: 'Multi-city executive roadshows, corporate groups & seasonal repatriation'
    },
    us: {
      title: 'North America Gateways',
      desc: 'Coordinating long-range transatlantic and transpacific aircraft sourcing alongside domestic partner operators across key business aviation hubs.',
      hubs: 'New York Teterboro (TEB), Los Angeles Van Nuys (VNY), Miami Opa-locka (OPF), Aspen (ASE), Chicago Executive (PWK)',
      missions: 'Intercontinental corporate charters, roadshows & outsize freight links'
    }
  };

  window.selectNetworkRegion = function (key) {
    const data = networkRegions[key] || networkRegions.apac;
    ['apac', 'me', 'eu', 'us'].forEach((k) => {
      const btn = document.getElementById('netBtn-' + k);
      if (btn) {
        btn.className = k === key
          ? 'px-3.5 py-2 rounded-full text-[11px] font-semibold uppercase tracking-wider gold-btn whitespace-nowrap'
          : 'px-3.5 py-2 rounded-full text-[11px] font-medium uppercase tracking-wider bg-obsidian border border-white/15 text-gray-300 hover:border-gold-500/45 hover:text-white whitespace-nowrap transition-all';
      }
    });

    document.querySelectorAll('[data-net-arc]').forEach((el) => {
      const active = el.getAttribute('data-net-arc') === key;
      el.classList.toggle('is-active', active);
      el.setAttribute('stroke-opacity', active ? '0.95' : '0.28');
      el.setAttribute('stroke-width', active ? '2.2' : '1.2');
    });

    document.querySelectorAll('[data-net-node]').forEach((el) => {
      const active = el.getAttribute('data-net-node') === key;
      el.setAttribute('opacity', active ? '1' : '0.5');
    });

    const t = document.getElementById('networkRegionTitle');
    const d = document.getElementById('networkRegionDesc');
    const h = document.getElementById('networkRegionHubs');
    const m = document.getElementById('networkRegionMissions');
    if (t) t.textContent = data.title;
    if (d) d.textContent = data.desc;
    if (h) h.textContent = data.hubs;
    if (m) m.textContent = data.missions;
    window._activeNetRegion = data.title;
  };

  if (document.getElementById('globalNetworkSvg')) {
    window.selectNetworkRegion('apac');
  }

  /* ------------------------------------------------------------------------
     11d. Side-by-Side Aircraft Comparator (fleet.htm#compare)
     ------------------------------------------------------------------------ */
  const compareSpecs = {
    cj4: {
      name: 'Cessna Citation CJ4',
      cat: 'Light Jet · Textron Aviation',
      pax: '6–7 Pax',
      range: '~2,165 nm (typical pax, IFR reserves)',
      speed: '~451 kts cruise',
      cabin: '1.45m H × 1.47m W',
      baggage: '~6 standard suitcases',
      runway: 'Short-field capable (~3,410 ft est.)',
      routes: 'Singapore to Bali, Bangkok, Phuket, Manila',
      action: 'Private Aviation'
    },
    challenger350: {
      name: 'Bombardier Challenger 350',
      cat: 'Super Midsize · Bombardier',
      pax: '8–10 Pax',
      range: '~3,200 nm (typical pax, IFR reserves)',
      speed: '~470 kts cruise',
      cabin: '1.83m H × 2.18m W (Flat floor)',
      baggage: '~9–10 suitcases (in-flight access)',
      runway: 'Moderate regional strips (~4,835 ft est.)',
      routes: 'Singapore to Hong Kong, Perth, Mumbai, Tokyo',
      action: 'Private Aviation'
    },
    falcon2000lxs: {
      name: 'Dassault Falcon 2000LXS',
      cat: 'Super Midsize / Widebody · Dassault',
      pax: '8–10 Pax',
      range: '~4,000 nm (typical pax, IFR reserves)',
      speed: '~482 kts cruise',
      cabin: '1.88m H × 2.34m W',
      baggage: '~12 suitcases',
      runway: 'Strong short-field slat performance',
      routes: 'Singapore to Dubai (DWC), Sydney, Tokyo (HND)',
      action: 'Private Aviation'
    },
    g650er: {
      name: 'Gulfstream G650ER',
      cat: 'Ultra-Long Range · Gulfstream',
      pax: '13–16 Pax',
      range: '~7,500 nm (typical pax, NBAA IFR)',
      speed: '~M 0.85–0.90',
      cabin: '1.91m H × 2.49m W (Multi-zone)',
      baggage: '~16+ suitcases (in-flight access)',
      runway: 'Major & executive jet airports (~6,299 ft est.)',
      routes: 'Singapore to London (FAB), Geneva, Paris (LBG)',
      action: 'Private Aviation'
    },
    bbj: {
      name: 'Boeing BBJ / Airbus ACJ',
      cat: 'VIP Airliner · Boeing / Airbus',
      pax: '19+ Pax',
      range: '~6,200 nm (aux tank config dependent)',
      speed: '~M 0.82',
      cabin: '2.16m H × 3.53m W (Suites & boardroom)',
      baggage: 'Lower cargo hold (large delegation volume)',
      runway: 'International commercial airports',
      routes: 'Intercontinental state & delegation missions',
      action: 'Private Aviation'
    },
    'group-airliner': {
      name: 'Regional / Widebody Airliners',
      cat: 'Group Airliners · Airbus / Boeing / Regional',
      pax: '20–400+ Pax',
      range: 'Mission-specific (narrowbody / widebody)',
      speed: '~450–490 kts cruise',
      cabin: 'Custom single- or dual-class seating',
      baggage: 'High-capacity belly cargo hold',
      runway: 'Commercial airport runways',
      routes: 'Corporate summits, sports tours & repatriations',
      action: 'Group & Passenger Charters'
    },
    freighter: {
      name: 'B737F / B767F / B747-400F',
      cat: 'Cargo & AOG Freighters · Boeing',
      pax: 'Cargo only (22t–112t payload)',
      range: 'Global reach (tech-stop dependent)',
      speed: '~455 kts cruise',
      cabin: 'Main-deck side / nose cargo doors',
      baggage: 'Palletised, outsize & turbine loads',
      runway: 'Heavy commercial / cargo aprons',
      routes: 'Urgent AOG spares, heavy machinery & relief',
      action: 'Cargo & Special Missions'
    }
  };

  function renderFleetComparison() {
    const selA = document.getElementById('compareA');
    const selB = document.getElementById('compareB');
    const out = document.getElementById('compareOutput');
    if (!selA || !selB || !out) return;
    const a = compareSpecs[selA.value] || compareSpecs.challenger350;
    const b = compareSpecs[selB.value] || compareSpecs.g650er;

    const rows = [
      ['Category & Manufacturer', a.cat, b.cat],
      ['Typical Capacity', a.pax, b.pax],
      ['Indicative Max Range', a.range, b.range],
      ['Cruise Speed', a.speed, b.speed],
      ['Cabin / Deck Profile', a.cabin, b.cabin],
      ['Baggage / Payload', a.baggage, b.baggage],
      ['Runway Suitability', a.runway, b.runway],
      ['Typical Mission Examples', a.routes, b.routes]
    ];

    out.innerHTML =
      '<div class="overflow-x-auto">' +
        '<table class="w-full text-left border-collapse min-w-[560px]">' +
          '<thead>' +
            '<tr class="border-b border-white/15 bg-obsidian/90">' +
              '<th class="py-3.5 px-4 text-[11px] uppercase tracking-[0.18em] text-gray-400 w-1/4">Specification</th>' +
              '<th class="py-3.5 px-4 font-serif text-xl text-gold-300 font-medium w-[37.5%]">' + a.name + '</th>' +
              '<th class="py-3.5 px-4 font-serif text-xl text-white font-medium w-[37.5%]">' + b.name + '</th>' +
            '</tr>' +
          '</thead>' +
          '<tbody class="divide-y divide-white/10 text-xs sm:text-sm">' +
            rows.map((r) =>
              '<tr class="hover:bg-white/[0.02]">' +
                '<td class="py-3 px-4 text-[11px] uppercase tracking-wider text-gray-400 font-medium">' + r[0] + '</td>' +
                '<td class="py-3 px-4 text-gray-100">' + r[1] + '</td>' +
                '<td class="py-3 px-4 text-gray-200">' + r[2] + '</td>' +
              '</tr>'
            ).join('') +
            '<tr class="bg-obsidian/60">' +
              '<td class="py-4 px-4 text-[11px] uppercase tracking-wider text-gray-400">Next Step</td>' +
              '<td class="py-4 px-4"><button type="button" onclick="openModal(\'' + a.action + '\', \'\', \'\', \'Aircraft interest: ' + a.name + '\')" class="px-4 py-2 rounded-full text-[11px] font-semibold uppercase tracking-wider gold-btn">Inquire ' + a.name.split(' ')[0] + '</button></td>' +
              '<td class="py-4 px-4"><button type="button" onclick="openModal(\'' + b.action + '\', \'\', \'\', \'Aircraft interest: ' + b.name + '\')" class="px-4 py-2 rounded-full text-[11px] font-semibold uppercase tracking-wider border border-gold-500/50 text-gold-300 hover:bg-gold-500 hover:text-obsidian transition-colors">Inquire ' + b.name.split(' ')[0] + '</button></td>' +
            '</tr>' +
          '</tbody>' +
        '</table>' +
      '</div>';
  }

  const compareA = document.getElementById('compareA');
  const compareB = document.getElementById('compareB');
  if (compareA && compareB) {
    compareA.addEventListener('change', renderFleetComparison);
    compareB.addEventListener('change', renderFleetComparison);
    renderFleetComparison();
  }

  /* ------------------------------------------------------------------------
     12. Live Global Flight Desk Clocks (Singapore HQ + Key Hubs)
     ------------------------------------------------------------------------ */
  function updateClocks() {
    const opts = { hour: '2-digit', minute: '2-digit', hour12: false };
    [
      { id: 'tz-sg', tz: 'Asia/Singapore', suffix: 'SGT' },
      { id: 'tz-dxb', tz: 'Asia/Dubai', suffix: 'GST' },
      { id: 'tz-lon', tz: 'Europe/London', suffix: 'LON' },
      { id: 'tz-ny', tz: 'America/New_York', suffix: 'NYC' }
    ].forEach((z) => {
      const el = document.getElementById(z.id);
      if (!el) return;
      try {
        el.textContent = new Date().toLocaleTimeString('en-GB', { ...opts, timeZone: z.tz }) + ' ' + z.suffix;
      } catch (_) {}
    });
  }
  updateClocks();
  setInterval(updateClocks, 30000);

  /* ------------------------------------------------------------------------
     13. Progressive-Enhancement Scroll & Hash-Jump Reveal Observer
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll('.reveal');
  const isMobileViewport = window.matchMedia && window.matchMedia('(max-width: 767px)').matches;
  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function showAllReveals() {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  function revealHashTarget() {
    if (!window.location.hash) return;
    try {
      const target = document.querySelector(window.location.hash);
      if (target) {
        target.classList.add('is-visible');
        const parentReveal = target.closest('.reveal');
        if (parentReveal) parentReveal.classList.add('is-visible');
      }
    } catch (_) {}
  }
  window.addEventListener('hashchange', revealHashTarget);
  revealHashTarget();

  if (isMobileViewport || prefersReducedMotion || !('IntersectionObserver' in window)) {
    showAllReveals();
  } else if (revealEls.length) {
    document.documentElement.classList.add('js-reveal-ready');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.02, rootMargin: '0px 0px 100px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------------
     14. Higgsfield-Inspired Scroll Choreography, Spotlights & Arc Draw-In
     ------------------------------------------------------------------------ */
  const finePointer = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (finePointer) {
    document.querySelectorAll('.spotlight-card').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', (e.clientX - rect.left) + 'px');
        card.style.setProperty('--my', (e.clientY - rect.top) + 'px');
      });
    });
  }

  const scrollProgressEl = document.getElementById('scrollProgressBar');
  const heroSectionEl = document.getElementById('heroSection');
  const heroBackdropEl = document.getElementById('heroBackdrop');
  const heroHeadlineEl = document.getElementById('heroHeadlineGroup');
  const parallaxImgs = Array.from(document.querySelectorAll('[data-parallax-img]'));
  const journeySection = document.getElementById('journey');
  const journeyFill = document.getElementById('journeyFill');
  const journeyPlane = document.getElementById('journeyPlane');
  const journeyCards = Array.from(document.querySelectorAll('[data-journey-step]'));
  const journeyDots = Array.from(document.querySelectorAll('[data-journey-dot]'));

  let rafPending = false;
  function updateScrollChoreography() {
    rafPending = false;
    const scrollY = window.scrollY || window.pageYOffset || 0;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (scrollProgressEl) {
      const pct = docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;
      scrollProgressEl.style.transform = 'scaleX(' + pct.toFixed(4) + ')';
    }

    if (prefersReducedMotion || window.innerWidth < 768) return;

    // Hero parallax depth
    if (heroSectionEl && heroBackdropEl && heroHeadlineEl) {
      const heroH = heroSectionEl.offsetHeight || 760;
      if (scrollY <= heroH * 1.15) {
        const ratio = Math.min(1, Math.max(0, scrollY / heroH));
        heroBackdropEl.style.transform = 'translate3d(0,' + (scrollY * 0.16).toFixed(1) + 'px,0) scale(' + (1 + ratio * 0.08).toFixed(4) + ')';
        heroHeadlineEl.style.transform = 'translate3d(0,' + (-scrollY * 0.12).toFixed(1) + 'px,0)';
        heroHeadlineEl.style.opacity = Math.max(0.35, 1 - ratio * 0.65).toFixed(3);
      }
    }

    // Warm Stone editorial framed parallax
    const vh = window.innerHeight || 900;
    parallaxImgs.forEach((img) => {
      const wrap = img.parentElement;
      if (!wrap) return;
      const r = wrap.getBoundingClientRect();
      if (r.bottom < -60 || r.top > vh + 60) return;
      const progress = (r.top + r.height * 0.5 - vh * 0.5) / (vh * 0.5 + r.height * 0.5);
      const offset = Math.max(-22, Math.min(22, progress * 22));
      img.style.transform = 'translate3d(0,' + offset.toFixed(1) + 'px,0) scale(1.1)';
    });

    // Scroll-scrubbed "Every Mission Has a Story" flight path
    if (journeySection && journeyFill && journeyPlane) {
      const jr = journeySection.getBoundingClientRect();
      const start = vh * 0.82;
      const end = vh * 0.25;
      const raw = (start - jr.top) / Math.max(180, jr.height * 0.6 + (start - end));
      const p = Math.min(1, Math.max(0, raw));
      journeyFill.style.transform = 'scaleX(' + p.toFixed(4) + ')';
      journeyPlane.style.left = (p * 100).toFixed(2) + '%';

      journeyCards.forEach((card, idx) => {
        const lit = idx / Math.max(1, journeyCards.length - 1) <= p + 0.08;
        card.classList.toggle('is-lit', lit);
      });
      journeyDots.forEach((dot, idx) => {
        const lit = idx / Math.max(1, journeyDots.length - 1) <= p + 0.05;
        dot.classList.toggle('is-lit', lit);
      });
    }
  }

  function requestChoreoFrame() {
    if (rafPending) return;
    rafPending = true;
    requestAnimationFrame(updateScrollChoreography);
  }
  window.addEventListener('scroll', requestChoreoFrame, { passive: true });
  window.addEventListener('resize', requestChoreoFrame, { passive: true });
  updateScrollChoreography();

  // Global Network SVG Arc Draw-In on First Viewport Entry
  const netSvg = document.getElementById('globalNetworkSvg');
  if (netSvg && !prefersReducedMotion && !isMobileViewport && 'IntersectionObserver' in window) {
    const netObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const arcs = Array.from(netSvg.querySelectorAll('[data-net-arc]'));
          arcs.forEach((path, i) => {
            try {
              const len = path.getTotalLength();
              path.style.transition = 'none';
              path.style.strokeDasharray = String(len);
              path.style.strokeDashoffset = String(len);
              requestAnimationFrame(() => {
                setTimeout(() => {
                  path.style.transition = 'stroke-dashoffset 0.95s cubic-bezier(0.22, 1, 0.36, 1)';
                  path.style.strokeDashoffset = '0';
                }, i * 90);
              });
              setTimeout(() => {
                path.style.transition = '';
                path.style.strokeDasharray = '';
                path.style.strokeDashoffset = '';
              }, 1200 + i * 90);
            } catch (_) {}
          });
          netObs.unobserve(netSvg);
        });
      },
      { threshold: 0.25 }
    );
    netObs.observe(netSvg);
  }

  /* ------------------------------------------------------------------------
     15. Code-Generated Cinematic Hero Motion (Canvas Flight Network)
         - Gold flight arcs, glowing aircraft heads, fading trails, arrival
           ripples, drifting gold dust and a slow light sweep.
         - Pauses off-screen / hidden tab; static frame for reduced motion.
     ------------------------------------------------------------------------ */
  (function initHeroMotion() {
    const canvas = document.getElementById('heroMotionCanvas');
    const host = document.getElementById('heroSection');
    if (!canvas || !host || !canvas.getContext) return;
    const ctx = canvas.getContext('2d');
    const small = window.innerWidth < 768;
    const dprCap = small ? 1.5 : 2;
    let W = 1;
    let H = 1;

    // Normalised hub positions (abstract world layout, Singapore first)
    const hubs = [
      { x: 0.70, y: 0.60 }, // Singapore
      { x: 0.76, y: 0.42 }, // Hong Kong
      { x: 0.84, y: 0.34 }, // Tokyo
      { x: 0.86, y: 0.80 }, // Sydney
      { x: 0.62, y: 0.46 }, // South Asia
      { x: 0.54, y: 0.40 }, // Gulf
      { x: 0.40, y: 0.26 }, // Europe
      { x: 0.20, y: 0.34 }, // US East
      { x: 0.10, y: 0.42 }  // US West
    ];

    function pickFlight(respawn) {
      const a = Math.random() < 0.6 ? 0 : Math.floor(Math.random() * hubs.length);
      let b = Math.floor(Math.random() * hubs.length);
      while (b === a) b = Math.floor(Math.random() * hubs.length);
      return { a: a, b: b, t: respawn ? -Math.random() * 0.4 : Math.random() * 1.2, dur: 9000 + Math.random() * 7000 };
    }

    const flightCount = small ? 5 : 9;
    const flights = [];
    for (let i = 0; i < flightCount; i++) flights.push(pickFlight(false));

    const dustCount = small ? 26 : 60;
    const dust = [];
    for (let i = 0; i < dustCount; i++) {
      dust.push({
        x: Math.random(),
        y: Math.random(),
        r: 0.6 + Math.random() * 1.4,
        vx: (Math.random() - 0.5) * 0.00002,
        vy: -(0.00001 + Math.random() * 0.00003),
        tw: Math.random() * Math.PI * 2
      });
    }

    function resize() {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, dprCap);
      W = Math.max(1, r.width);
      H = Math.max(1, r.height);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function arcPoint(f, t) {
      const a = hubs[f.a];
      const b = hubs[f.b];
      const ax = a.x * W, ay = a.y * H, bx = b.x * W, by = b.y * H;
      const mx = (ax + bx) / 2;
      const my = (ay + by) / 2 - Math.hypot(bx - ax, by - ay) * 0.32;
      const u = 1 - t;
      return { x: u * u * ax + 2 * u * t * mx + t * t * bx, y: u * u * ay + 2 * u * t * my + t * t * by };
    }

    function drawFrame(time, dt) {
      ctx.clearRect(0, 0, W, H);

      // Slow diagonal light sweep
      const sx = (((time * 0.000035) % 1.5) - 0.25) * W;
      const sweep = ctx.createLinearGradient(sx - 260, 0, sx + 260, 0);
      sweep.addColorStop(0, 'rgba(212,175,55,0)');
      sweep.addColorStop(0.5, 'rgba(212,175,55,0.07)');
      sweep.addColorStop(1, 'rgba(212,175,55,0)');
      ctx.fillStyle = sweep;
      ctx.fillRect(0, 0, W, H);

      // Hub nodes
      hubs.forEach((h, i) => {
        const pulse = 0.5 + 0.5 * Math.sin(time * 0.0016 + i);
        const x = h.x * W, y = h.y * H;
        const g = ctx.createRadialGradient(x, y, 0, x, y, i === 0 ? 20 : 12);
        g.addColorStop(0, 'rgba(212,175,55,' + (0.35 + pulse * 0.2).toFixed(3) + ')');
        g.addColorStop(1, 'rgba(212,175,55,0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x, y, i === 0 ? 20 : 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = 'rgba(245,231,178,0.85)';
        ctx.beginPath();
        ctx.arc(x, y, i === 0 ? 2.6 : 1.8, 0, Math.PI * 2);
        ctx.fill();
      });

      // Flights
      flights.forEach((f) => {
        if (dt) f.t += dt / f.dur;
        if (f.t >= 1.35) Object.assign(f, pickFlight(true));

        const a = hubs[f.a], b = hubs[f.b];
        const ax = a.x * W, ay = a.y * H, bx = b.x * W, by = b.y * H;
        const mx = (ax + bx) / 2;
        const my = (ay + by) / 2 - Math.hypot(bx - ax, by - ay) * 0.32;

        // Faint route line
        if (f.t > 0 && f.t < 1.2) {
          ctx.strokeStyle = 'rgba(212,175,55,0.08)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(ax, ay);
          ctx.quadraticCurveTo(mx, my, bx, by);
          ctx.stroke();
        }

        // Fading comet trail
        const steps = 34;
        const gap = 0.012;
        for (let i = 0; i < steps; i++) {
          const t1 = f.t - i * gap;
          const t0 = t1 - gap;
          if (t1 < 0 || t0 > 1) continue;
          const p1 = arcPoint(f, Math.min(1, Math.max(0, t1)));
          const p0 = arcPoint(f, Math.min(1, Math.max(0, t0)));
          const k = 1 - i / steps;
          ctx.strokeStyle = 'rgba(245,231,178,' + (k * k * 0.85).toFixed(3) + ')';
          ctx.lineWidth = 0.5 + k * 1.7;
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.stroke();
        }

        // Aircraft head glow
        if (f.t > 0 && f.t <= 1) {
          const h = arcPoint(f, f.t);
          const g = ctx.createRadialGradient(h.x, h.y, 0, h.x, h.y, 15);
          g.addColorStop(0, 'rgba(255,240,200,0.95)');
          g.addColorStop(0.35, 'rgba(212,175,55,0.45)');
          g.addColorStop(1, 'rgba(212,175,55,0)');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(h.x, h.y, 15, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#FFF6DC';
          ctx.beginPath();
          ctx.arc(h.x, h.y, 2, 0, Math.PI * 2);
          ctx.fill();
        }

        // Arrival ripple
        if (f.t > 1 && f.t < 1.35) {
          const p = (f.t - 1) / 0.35;
          ctx.strokeStyle = 'rgba(212,175,55,' + ((1 - p) * 0.6).toFixed(3) + ')';
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.arc(bx, by, 6 + p * 34, 0, Math.PI * 2);
          ctx.stroke();
        }
      });

      // Drifting gold dust
      dust.forEach((d) => {
        if (dt) {
          d.x += d.vx * dt;
          d.y += d.vy * dt;
          if (d.y < -0.02) { d.y = 1.02; d.x = Math.random(); }
          if (d.x < -0.02) d.x = 1.02;
          if (d.x > 1.02) d.x = -0.02;
        }
        const tw = 0.3 + 0.3 * Math.sin(time * 0.0012 + d.tw);
        ctx.fillStyle = 'rgba(245,231,178,' + tw.toFixed(3) + ')';
        ctx.beginPath();
        ctx.arc(d.x * W, d.y * H, d.r, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    resize();
    window.addEventListener('resize', resize, { passive: true });

    if (prefersReducedMotion) {
      flights.forEach((f) => { f.t = 0.55; });
      drawFrame(0, 0);
      return;
    }

    let running = false;
    let visible = true;
    let last = 0;
    function loop(ts) {
      if (!running) return;
      const dt = last ? Math.min(50, ts - last) : 16;
      last = ts;
      drawFrame(ts, dt);
      requestAnimationFrame(loop);
    }
    function sync() {
      const shouldRun = visible && !document.hidden;
      if (shouldRun && !running) {
        running = true;
        last = 0;
        requestAnimationFrame(loop);
      } else if (!shouldRun) {
        running = false;
      }
    }
    if ('IntersectionObserver' in window) {
      new IntersectionObserver((entries) => {
        visible = entries[0].isIntersecting;
        sync();
      }, { threshold: 0 }).observe(host);
    }
    document.addEventListener('visibilitychange', sync);
    sync();
  })();
})();
