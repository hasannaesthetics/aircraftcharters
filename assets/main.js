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

  // Hydrate Canonical Header Across All 6 Pages (Fixes 768px-1023px Tablet Gap & Subpage Drift!)
  const header = document.getElementById('siteHeader');
  if (header) {
    const emptyLegsHref = isHome ? '#emptylegs' : 'index.htm#emptylegs';
    const matcherHref = isHome ? '#estimator' : 'index.htm#estimator';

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

        '<nav class="hidden xl:flex items-center space-x-6 2xl:space-x-8 text-[11px] uppercase tracking-[0.18em] font-medium text-gray-300 shrink-0">' +
          '<a href="index.htm" class="' + navClass('index.htm') + ' whitespace-nowrap">Home</a>' +
          '<a href="fleet.htm" class="' + navClass('fleet.htm') + ' whitespace-nowrap">Fleet</a>' +
          '<a href="ourservices.htm" class="' + navClass('ourservices.htm') + ' whitespace-nowrap">Services</a>' +
          '<a href="' + emptyLegsHref + '" class="hover:text-gold-400 transition-colors whitespace-nowrap">Empty Legs</a>' +
          '<a href="aboutus.htm" class="' + navClass('aboutus.htm') + ' whitespace-nowrap">About</a>' +
          '<a href="contactus.htm" class="' + navClass('contactus.htm') + ' whitespace-nowrap">Contact</a>' +
        '</nav>' +

        '<div class="hidden xl:flex items-center space-x-5 shrink-0">' +
          '<a href="tel:+6565420800" class="flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] font-medium text-gray-300 hover:text-gold-400 transition-colors whitespace-nowrap" title="Call Changi Charter Desk">' +
            '<svg class="w-3.5 h-3.5 text-gold-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>' +
            '<span>+65 6542 0800</span>' +
          '</a>' +
          '<button type="button" onclick="openModal()" class="px-5 py-2.5 rounded-full text-[11px] font-semibold uppercase tracking-[0.15em] gold-btn whitespace-nowrap">' +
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

      // Canonical 7-Item Drawer Below 1280px Across All 6 Pages
      '<div id="mobileMenu" class="hidden xl:hidden glass-card border-b border-gold-500/25 px-5 pt-3 pb-6 max-h-[calc(100dvh-4rem)] overflow-y-auto">' +
        '<div class="pb-3 mb-2 border-b border-white/10 flex items-center justify-between">' +
          '<span class="text-[11px] uppercase tracking-[0.2em] text-gold-400 font-semibold">Changi Charter Desk</span>' +
          '<span class="text-[11px] text-gray-300">Direct Broker Desk</span>' +
        '</div>' +
        '<nav class="flex flex-col divide-y divide-white/5 text-xs uppercase tracking-[0.18em] font-medium">' +
          mobileNavRow('index.htm', 'Home', 'index.htm') +
          mobileNavRow('ourservices.htm', 'Aviation Divisions (7)', 'ourservices.htm') +
          mobileNavRow('fleet.htm', 'Fleet & Aircraft Guide', 'fleet.htm') +
          mobileNavRow(matcherHref, 'Range & Aircraft Matcher', '') +
          mobileNavRow(emptyLegsHref, 'Empty Leg Sectors', '') +
          mobileNavRow('aboutus.htm', 'About Our Heritage', 'aboutus.htm') +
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
              '<li><a href="aboutus.htm" class="hover:text-gold-400 transition-colors">About Heritage</a></li>' +
              '<li><a href="fleet.htm" class="hover:text-gold-400 transition-colors">Fleet Guide</a></li>' +
              '<li><a href="ourservices.htm" class="hover:text-gold-400 transition-colors">All 7 Divisions</a></li>' +
              '<li><a href="contactus.htm" class="hover:text-gold-400 transition-colors">Contact &amp; Map</a></li>' +
              '<li><a href="legal.htm" class="hover:text-gold-400 transition-colors">Legal &amp; PDPA</a></li>' +
            '</ul>' +
          '</div>' +

          '<div class="col-span-1 lg:col-span-3">' +
            '<h4 class="text-[11px] uppercase tracking-[0.2em] text-white font-semibold mb-3.5">Aviation Divisions</h4>' +
            '<ul class="space-y-2.5 text-sm text-gray-300">' +
              '<li><a href="ourservices.htm#private-jet" class="hover:text-gold-400 transition-colors">Private Jet Charter</a></li>' +
              '<li><a href="ourservices.htm#group-charter" class="hover:text-gold-400 transition-colors">Group &amp; Event Airliners</a></li>' +
              '<li><a href="ourservices.htm#cargo-aog" class="hover:text-gold-400 transition-colors">Heavy Cargo &amp; Urgent AOG</a></li>' +
              '<li><a href="ourservices.htm#sales-leasing" class="hover:text-gold-400 transition-colors">Aircraft Sales &amp; ACMI</a></li>' +
              '<li><a href="ourservices.htm#medevac" class="hover:text-gold-400 transition-colors">Medevac &amp; Relief</a></li>' +
              '<li><a href="ourservices.htm#diplomatic" class="hover:text-gold-400 transition-colors">Diplomatic &amp; Government</a></li>' +
              '<li><a href="ourservices.htm#gsa-ops" class="hover:text-gold-400 transition-colors">Airline GSA &amp; Permits</a></li>' +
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
    private: 'Private Jet Charter',
    group: 'Group & Event Airliner Charter',
    cargo: 'Heavy Cargo & Urgent AOG',
    acmi: 'Aircraft Sales, ACMI Leasing & GSA'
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
              '<option value="Private Jet Charter">Private Jet &amp; Executive Charter</option>' +
              '<option value="Empty Leg Enquiry">Empty Leg Enquiry</option>' +
              '<option value="Group & Event Airliner">Group &amp; Event Airliner Charter (20–400+ Pax)</option>' +
              '<option value="Heavy Cargo & Urgent AOG">Heavy Cargo &amp; Urgent AOG</option>' +
              '<option value="Aircraft Sales & ACMI Leasing">Aircraft Sales, ACMI / Dry Leasing &amp; GSA</option>' +
              '<option value="Emergency Medevac / Relief">Emergency Medevac / Humanitarian</option>' +
            '</select>' +
          '</div>' +

          '<div class="grid grid-cols-1 sm:grid-cols-2 gap-3">' +
            '<div>' +
              '<label for="modalOrigin" class="block text-[11px] uppercase tracking-wider text-gray-300 mb-1">Origin Airport / City</label>' +
              '<input id="modalOrigin" name="origin" type="text" placeholder="Singapore Seletar / Changi (XSP / SIN)" class="w-full min-h-[48px] bg-obsidian/90 border border-white/15 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-gold-500" />' +
            '</div>' +
            '<div>' +
              '<label for="modalDest" class="block text-[11px] uppercase tracking-wider text-gray-300 mb-1">Destination Airport / City</label>' +
              '<input id="modalDest" name="destination" type="text" placeholder="Tokyo Haneda / Dubai DWC / London Farnborough" class="w-full min-h-[48px] bg-obsidian/90 border border-white/15 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-gold-500" />' +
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

    // Map division shortcuts cleanly
    if (mDiv && subject) {
      const s = subject.toLowerCase();
      if (s.includes('empty leg')) mDiv.value = 'Empty Leg Enquiry';
      else if (s.includes('cargo') || s.includes('aog') || s.includes('freighter')) mDiv.value = 'Heavy Cargo & Urgent AOG';
      else if (s.includes('group') || s.includes('bbj') || s.includes('airliner')) mDiv.value = 'Group & Event Airliner';
      else if (s.includes('acmi') || s.includes('lease') || s.includes('sales') || s.includes('gsa')) mDiv.value = 'Aircraft Sales & ACMI Leasing';
      else if (s.includes('medevac') || s.includes('relief')) mDiv.value = 'Emergency Medevac / Relief';
      else mDiv.value = 'Private Jet Charter';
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
     8. Interactive Range & Aircraft Mission Matcher (ZERO Fake Prices!)
     ------------------------------------------------------------------------ */
  const estRoute = document.getElementById('estRoute');
  const estPax = document.getElementById('estPax');
  const estDistanceSlider = document.getElementById('estDistanceSlider');
  const estDistanceLabel = document.getElementById('estDistanceLabel');

  const routePresets = {
    'sin-dps': { label: 'Singapore (XSP/SIN) ↔ Bali (DPS)', nm: 910 },
    'sin-bkk': { label: 'Singapore (XSP/SIN) ↔ Bangkok (DMK)', nm: 780 },
    'sin-hkg': { label: 'Singapore (XSP/SIN) ↔ Hong Kong (HKG)', nm: 1390 },
    'sin-hnd': { label: 'Singapore (XSP/SIN) ↔ Tokyo Haneda (HND)', nm: 2880 },
    'sin-dxb': { label: 'Singapore (XSP/SIN) ↔ Dubai Al Maktoum (DWC)', nm: 3160 },
    'sin-lhr': { label: 'Singapore (XSP/SIN) ↔ London Farnborough (FAB)', nm: 5870 },
    'custom': { label: 'Custom Global Sector', nm: 1800 }
  };

  function updateMissionMatcher() {
    if (!estRoute || !estPax || !estDistanceSlider) return;

    const nm = parseInt(estDistanceSlider.value, 10) || 1390;
    const paxMode = estPax.value;

    if (estDistanceLabel) {
      estDistanceLabel.textContent = nm.toLocaleString() + ' nm';
    }

    let category = 'Super Midsize Business Jet';
    let aircraft = 'Bombardier Challenger 350 · Dassault Falcon 2000LXS';
    let speedKtas = 470;
    let cabinSpec = '8–10 Pax · 1.83m Stand-Up Cabin · 9–10 Suitcases';
    let rationale = 'Well-suited for trans-regional missions with flat-floor double-club seating, hot galley service, and non-stop Asia-Pacific reach.';

    if (paxMode === 'cargo') {
      category = 'Dedicated Cargo & AOG Freighter';
      aircraft = 'Boeing 737-800F · B767-300F · B747-400F Nose-Load';
      speedKtas = 455;
      cabinSpec = '22t – 112t Main-Deck Payload · Priority AOG Ramp';
      rationale = 'Engineered for aircraft turbines, outsize industrial machinery, pharmaceutical cold-chain, and humanitarian airlifts.';
    } else if (paxMode === '20-400+') {
      category = 'Group Commercial Airliner Charter';
      aircraft = 'Airbus A320 / Boeing 737 · Widebody Commercial Airliner';
      speedKtas = 470;
      cabinSpec = '20–400+ Seats · Group & Delegation Configurations';
      rationale = 'Tailored schedules, dedicated terminal check-in, and high-capacity baggage hold for delegations, summits, and tours.';
    } else if (paxMode === '19+') {
      category = 'VIP Airliner / Boeing Business Jet';
      aircraft = 'Boeing BBJ · Airbus ACJ320';
      speedKtas = 470;
      cabinSpec = '19+ Seats · Private Staterooms & Conference Suites';
      rationale = 'Executive wide-cabin configuration for senior delegations requiring private suites, lounge seating, and intercontinental endurance.';
    } else if (nm > 3600 || paxMode === '13-16') {
      category = 'Ultra-Long Range Flagship';
      aircraft = 'Gulfstream G650ER · Bombardier Global 7500';
      speedKtas = 510;
      cabinSpec = '13–16 Pax · 1.88m–1.91m Stand-Up Cabin & Berthing Beds';
      rationale = 'Intercontinental non-stop reach connecting Singapore directly with London Farnborough (FAB), Geneva (GVA), or Zurich (ZRH).';
    } else if (nm <= 1850 && paxMode === '6-7') {
      category = 'Light Executive Jet';
      aircraft = 'Cessna Citation CJ4 · Embraer Phenom 300E';
      speedKtas = 445;
      cabinSpec = '6–7 Pax · Short-Runway Island & Regional Access';
      rationale = 'Convenient Seletar (XSP) private terminal boarding and agile access to regional business hubs across Southeast Asia.';
    }

    const flightHours = Math.max(1.1, nm / speedKtas + 0.35);
    const hrs = Math.floor(flightHours);
    const mins = Math.round((flightHours - hrs) * 60);

    const elCat = document.getElementById('estOutCategory');
    const elAir = document.getElementById('estOutAircraft');
    const elTime = document.getElementById('estOutTime');
    const elCabin = document.getElementById('estOutCabin');
    const elNote = document.getElementById('estOutRationale');

    if (elCat) elCat.textContent = category;
    if (elAir) elAir.textContent = aircraft;
    if (elTime) elTime.textContent = '~' + hrs + 'h ' + String(mins).padStart(2, '0') + 'm Non-Stop';
    if (elCabin) elCabin.textContent = cabinSpec;
    if (elNote) elNote.textContent = rationale;

    window._lastMatch = {
      route: (routePresets[estRoute.value] || routePresets.custom).label,
      nm,
      category,
      aircraft,
      duration: '~' + hrs + 'h ' + String(mins).padStart(2, '0') + 'm'
    };
  }

  if (estRoute && estDistanceSlider) {
    estRoute.addEventListener('change', () => {
      const preset = routePresets[estRoute.value];
      if (preset && estRoute.value !== 'custom') {
        estDistanceSlider.value = preset.nm;
      }
      updateMissionMatcher();
    });
    estDistanceSlider.addEventListener('input', () => {
      estRoute.value = 'custom';
      updateMissionMatcher();
    });
    if (estPax) estPax.addEventListener('change', updateMissionMatcher);
    updateMissionMatcher();
  }

  window.requestMatchedAircraftQuote = function () {
    const m = window._lastMatch;
    if (!m) {
      window.openModal('Custom Mission Brief');
      return;
    }
    const summary =
      m.category + ' (' + m.aircraft + ') · Sector: ' + m.route + ' (~' + m.nm.toLocaleString() + ' nm, Est. ' + m.duration + ')';
    window.openModal('Request Official Quote', m.route, '', summary, true);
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

  // Inject Universal Desktop Floating Quote Button Across All 6 Pages
  let desktopConcierge = document.getElementById('desktopConciergeRoot');
  const legacyConcierge = document.getElementById('conciergeToggle');
  if (legacyConcierge && legacyConcierge.parentElement) {
    legacyConcierge.parentElement.remove();
  }
  if (!desktopConcierge) {
    desktopConcierge = document.createElement('div');
    desktopConcierge.id = 'desktopConciergeRoot';
    desktopConcierge.className = 'hidden md:block fixed bottom-5 right-5 z-40';
    desktopConcierge.innerHTML =
      '<button id="conciergeToggle" type="button" onclick="openModal()" aria-label="Request a Quote" class="flex items-center gap-2.5 px-5 py-3 rounded-full glass-card border border-gold-500/50 hover:border-gold-400 shadow-2xl text-xs font-semibold tracking-wider text-white transition-all hover:scale-105">' +
        '<span class="uppercase text-[11px] tracking-[0.18em] text-gold-300">Request a Quote</span>' +
      '</button>';
    document.body.appendChild(desktopConcierge);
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
})();
