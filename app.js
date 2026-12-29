/* ==========================================================================
   Trading Arcade — Interactive UI, Live Mockup Renderers & Charts
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Theme Switcher (Dark Default + Light Mode with localStorage)
     ------------------------------------------------------------------------ */
  const root = document.documentElement;
  const themeButtons = document.querySelectorAll('[data-set-theme]');

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    localStorage.setItem('ta_theme', theme);
    themeButtons.forEach((btn) => {
      const active = btn.getAttribute('data-set-theme') === theme;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-checked', String(active));
    });
  }

  const savedTheme = localStorage.getItem('ta_theme');
  applyTheme(savedTheme === 'light' ? 'light' : 'dark');

  themeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      applyTheme(btn.getAttribute('data-set-theme'));
    });
  });

  /* ------------------------------------------------------------------------
     2. Sticky Header Scroll Border & Mobile Menu
     ------------------------------------------------------------------------ */
  const header = document.getElementById('siteHeader');
  window.addEventListener('scroll', () => {
    header.classList.toggle('is-scrolled', window.scrollY > 12);
  }, { passive: true });

  const mobileBtn = document.getElementById('mobileMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  if (mobileBtn && mobileMenu) {
    mobileBtn.addEventListener('click', () => {
      const open = !mobileMenu.hidden;
      mobileMenu.hidden = open;
      mobileBtn.setAttribute('aria-expanded', String(!open));
    });
    mobileMenu.querySelectorAll('a, button').forEach((el) => {
      el.addEventListener('click', () => {
        mobileMenu.hidden = true;
        mobileBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ------------------------------------------------------------------------
     3. Render Phone Mockups (Hero Front, Hero Back, Feature 01, 02, 03)
     ------------------------------------------------------------------------ */
  function createBarProfile(seed, count = 10) {
    let html = '';
    for (let i = 0; i < count; i++) {
      const w = 22 + ((seed * 17 + i * 29) % 74);
      html += `<i style="width:${w}%"></i>`;
    }
    return html;
  }

  function renderObTile(item, large = false) {
    const cls = item.dir === 'bull' ? 'bull' : 'bear';
    return `
      <div class="ob-tile ${cls} ${large ? 'lg' : ''}">
        <div class="ob-tile-top">
          <div>
            <div class="ob-sym">${item.sym}</div>
            <div class="ob-chg ${cls}">${item.chg}</div>
          </div>
          <span class="ob-rank">${item.rank}</span>
        </div>
        <div class="ob-bars">${createBarProfile(item.seed, large ? 13 : 9)}</div>
        <span class="ob-px">${item.px}</span>
      </div>
    `;
  }

  // Hero Front Phone (3-column dense heatmap: top Bullish, bottom Bearish)
  const heroFrontEl = document.getElementById('heroFrontScreen');
  if (heroFrontEl) {
    const bulls = [
      { sym: 'PERSISTENT', chg: '+2.89%', px: '5,412.00', rank: '04', dir: 'bull', seed: 3 },
      { sym: 'AXISBANK', chg: '+3.08%', px: '1,189.40', rank: '02', dir: 'bull', seed: 7 },
      { sym: 'IREDA', chg: '+2.92%', px: '214.60', rank: '01', dir: 'bull', seed: 11 },
      { sym: 'ASIANPAINT', chg: '+2.44%', px: '2,940.15', rank: '06', dir: 'bull', seed: 5 },
      { sym: 'JUBLFOOD', chg: '+2.74%', px: '642.80', rank: '05', dir: 'bull', seed: 9 },
      { sym: 'MAHABANK', chg: '+3.03%', px: '64.90', rank: '03', dir: 'bull', seed: 2 },
    ];
    const bears = [
      { sym: 'PNBHOUSING', chg: '-2.95%', px: '912.40', rank: '06', dir: 'bear', seed: 4 },
      { sym: 'MCX', chg: '-3.00%', px: '3,324.90', rank: '05', dir: 'bear', seed: 8 },
      { sym: 'FEDERALBNK', chg: '-2.28%', px: '322.00', rank: '03', dir: 'bear', seed: 12 },
      { sym: 'TRENT', chg: '-3.18%', px: '6,820.00', rank: '04', dir: 'bear', seed: 6 },
      { sym: 'PAYTM', chg: '-3.54%', px: '1,674.00', rank: '02', dir: 'bear', seed: 10 },
      { sym: 'FORTIS', chg: '-4.50%', px: '837.85', rank: '01', dir: 'bear', seed: 14 },
    ];
    heroFrontEl.innerHTML = `
      <div class="ob-grid">${bulls.map((b) => renderObTile(b)).join('')}</div>
      <div class="ob-sep"></div>
      <div class="ob-grid">${bears.map((b) => renderObTile(b)).join('')}</div>
    `;
  }

  // Mini Line/Candle Chart SVG helper
  function buildMiniChartSvg(dir = 'bull', seed = 1) {
    const color = dir === 'bull' ? '#19E58C' : '#FF4D67';
    const pts = [];
    let y = dir === 'bull' ? 54 : 16;
    for (let i = 0; i <= 18; i++) {
      const x = 6 + i * 12;
      const step = ((Math.sin(i * 1.1 + seed) * 6) + (dir === 'bull' ? -2.2 : 2.1));
      y = Math.max(10, Math.min(60, y + step));
      pts.push(`${x},${y.toFixed(1)}`);
    }
    const zoneY = dir === 'bull' ? 40 : 14;
    return `
      <svg viewBox="0 0 230 68" width="100%" height="68">
        <rect x="0" y="${zoneY}" width="230" height="14" fill="${color}" opacity="0.12" />
        <line x1="0" y1="${zoneY}" x2="230" y2="${zoneY}" stroke="${color}" stroke-dasharray="3 3" stroke-opacity="0.55" />
        <polyline fill="none" stroke="${color}" stroke-width="1.9" points="${pts.join(' ')}" />
      </svg>
    `;
  }

  // Hero Back Phone (Multi-Chart Liquidity Board)
  const heroBackEl = document.getElementById('heroBackScreen');
  if (heroBackEl) {
    const cards = [
      { sym: 'IREDA', chg: '+2.92%', dir: 'bull', pill: '#1 Bullish', rr: '1 : 2.7', seed: 2 },
      { sym: 'AXISBANK', chg: '+3.08%', dir: 'bull', pill: '#2 Bullish', rr: '1 : 4.3', seed: 5 },
      { sym: 'PAYTM', chg: '-3.54%', dir: 'bear', pill: '#2 Bearish', rr: '1 : 3.1', seed: 8 },
      { sym: 'FORTIS', chg: '-4.50%', dir: 'bear', pill: '#1 Bearish', rr: '1 : 2.8', seed: 11 },
    ];
    heroBackEl.innerHTML = cards.map((c) => `
      <div class="mini-card ${c.dir}">
        <div class="mini-head">
          <span>${c.sym} <span class="mono ${c.dir}">${c.chg}</span></span>
          <span class="mini-pill">${c.pill}</span>
        </div>
        ${buildMiniChartSvg(c.dir, c.seed)}
        <div class="mini-foot">
          <span>Liquidity Zone</span>
          <span>R:R ${c.rr}</span>
        </div>
      </div>
    `).join('');
  }

  // Feature 01 Phone: Large Order Block Tiles
  const fPhone1 = document.getElementById('featurePhone1');
  if (fPhone1) {
    const tiles = [
      { sym: 'BLUESTARCO', chg: '+2.62%', px: '1,565.00', rank: '03', dir: 'bull', seed: 3 },
      { sym: 'AXISBANK', chg: '+3.08%', px: '1,189.40', rank: '01', dir: 'bull', seed: 9 },
      { sym: 'MCX', chg: '-3.00%', px: '3,324.90', rank: '07', dir: 'bear', seed: 5 },
      { sym: 'FEDERALBNK', chg: '-2.28%', px: '322.00', rank: '03', dir: 'bear', seed: 11 },
      { sym: 'PAYTM', chg: '-3.54%', px: '1,674.00', rank: '02', dir: 'bear', seed: 7 },
      { sym: 'FORTIS', chg: '-4.50%', px: '837.85', rank: '01', dir: 'bear', seed: 13 },
    ];
    fPhone1.innerHTML = `<div class="ob-grid two-col">${tiles.map((t) => renderObTile(t, true)).join('')}</div>`;
  }

  // Feature 02 Phone: Split Bullish / Bearish Liquidity Board
  const fPhone2 = document.getElementById('featurePhone2');
  if (fPhone2) {
    fPhone2.innerHTML = `
      <div class="mini-card bull" style="padding:12px">
        <div class="mini-head">
          <span>IREDA <span class="mono bull">+2.92%</span></span>
          <span class="mini-pill">#1 Bullish</span>
        </div>
        ${buildMiniChartSvg('bull', 3)}
        <div class="mini-foot"><span>OB Support 209.40</span><span>VWAP 211.80</span></div>
      </div>
      <div class="mini-card bull" style="padding:12px">
        <div class="mini-head">
          <span>SBIN <span class="mono bull">+2.86%</span></span>
          <span class="mini-pill">#2 Bullish</span>
        </div>
        ${buildMiniChartSvg('bull', 7)}
        <div class="mini-foot"><span>OB Support 832.90</span><span>Liquidity 829.70</span></div>
      </div>
      <div class="mini-card bear" style="padding:12px">
        <div class="mini-head">
          <span>FORTIS <span class="mono bear">-4.50%</span></span>
          <span class="mini-pill">#1 Bearish</span>
        </div>
        ${buildMiniChartSvg('bear', 4)}
        <div class="mini-foot"><span>OB Supply 856.20</span><span>VWAP 848.10</span></div>
      </div>
    `;
  }

  // Feature 03 Phone: Landscape Market X-Ray
  const fPhone3 = document.getElementById('featurePhone3');
  if (fPhone3) {
    const sectors = [
      { name: 'REALTY', chg: '+1.12%', w: 92 },
      { name: 'CAP GOODS', chg: '+0.77%', w: 74 },
      { name: 'AUTO', chg: '+0.73%', w: 70 },
      { name: 'CEMENT', chg: '+0.59%', w: 62 },
      { name: 'POWER', chg: '+0.59%', w: 60 },
      { name: 'CONSUMER', chg: '+0.55%', w: 56 },
      { name: 'BANK', chg: '+0.49%', w: 51 },
    ];
    let wavePaths = '';
    for (let l = 0; l < 6; l++) {
      let d = `M 0 ${140 - l * 10}`;
      for (let x = 20; x <= 340; x += 20) {
        const y = 135 - (x * 0.28) + Math.sin(x * 0.04 + l * 0.8) * 14 - l * 4;
        d += ` L ${x} ${y.toFixed(1)}`;
      }
      wavePaths += `<path d="${d}" fill="none" stroke="#19E58C" stroke-width="1.3" opacity="${(0.28 + l * 0.11).toFixed(2)}" />`;
    }
    fPhone3.innerHTML = `
      <div class="xray-grid">
        <div class="xray-sectors">
          ${sectors.map((s) => `
            <div class="xray-sec">
              <div class="xray-sec-top"><span>${s.name}</span><span class="mono bull">${s.chg}</span></div>
              <div class="xray-bar"><i style="width:${s.w}%"></i></div>
            </div>
          `).join('')}
        </div>
        <div class="xray-wave">
          <div class="xray-head">
            <span class="bull">BULLISH 130</span>
            <span class="muted">MARKET X-RAY</span>
            <span class="bear">BEARISH 80</span>
          </div>
          <svg viewBox="0 0 340 165" width="100%" height="165">
            <rect x="250" y="16" width="76" height="58" rx="6" fill="rgba(25,229,140,0.12)" stroke="rgba(25,229,140,0.45)" />
            ${wavePaths}
          </svg>
          <div class="xray-head">
            <span class="muted">09:15</span>
            <span class="muted">11:30</span>
            <span class="bull">LIVE MOMENTUM</span>
          </div>
        </div>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     4. Video Carousel Background Charts & Controls
     ------------------------------------------------------------------------ */
  document.querySelectorAll('.hv-chart-bg').forEach((svg, idx) => {
    const isBear = idx === 3;
    const col = isBear ? '#FF4D67' : '#19E58C';
    let bars = '';
    for (let i = 0; i < 16; i++) {
      const x = 14 + i * 13;
      const h = 16 + ((i * 19 + idx * 13) % 44);
      const y = isBear ? (145 + i * 7) : (265 - i * 8);
      bars += `
        <line x1="${x}" y1="${y - 14}" x2="${x}" y2="${y + h + 10}" stroke="${col}" stroke-width="1.2" opacity="0.45" />
        <rect x="${x - 3.2}" y="${y}" width="6.4" height="${h * 0.55}" rx="1.5" fill="${col}" opacity="0.72" />
      `;
    }
    svg.innerHTML = bars;
  });

  const hvTrack = document.getElementById('hvTrack');
  const hvPrev = document.getElementById('hvPrev');
  const hvNext = document.getElementById('hvNext');
  if (hvTrack && hvPrev && hvNext) {
    hvPrev.addEventListener('click', () => hvTrack.scrollBy({ left: -300, behavior: 'smooth' }));
    hvNext.addEventListener('click', () => hvTrack.scrollBy({ left: 300, behavior: 'smooth' }));
  }

  /* ------------------------------------------------------------------------
     5. How It Works: Stage 1 Dot Matrix & Stage 3 SBIN Candlestick Chart
     ------------------------------------------------------------------------ */
  const dotSvg = document.getElementById('dotMatrixSvg');
  if (dotSvg) {
    let dots = `<line x1="20" y1="95" x2="440" y2="95" stroke="#1E2838" stroke-dasharray="3 3" />`;
    dots += `<line x1="230" y1="12" x2="230" y2="178" stroke="#1E2838" stroke-dasharray="3 3" />`;

    // Bearish left triangle distribution
    const bearHeights = [1, 1, 2, 2, 3, 4, 5, 6, 7, 8, 7, 6, 5, 3, 2, 1];
    bearHeights.forEach((h, c) => {
      const x = 90 + c * 8.5;
      for (let r = 0; r < h; r++) {
        const y = 104 + r * 8.5;
        const op = c < 4 ? 0.95 : 0.45 + (1 - c / bearHeights.length) * 0.4;
        dots += `<circle cx="${x}" cy="${y}" r="2.5" fill="#FF4D67" opacity="${op.toFixed(2)}" />`;
      }
    });

    // 3 Strongest Bearish ringed nodes on far left
    [34, 52, 70].forEach((x) => {
      dots += `<circle cx="${x}" cy="108" r="6.5" fill="none" stroke="#FF4D67" stroke-width="1.3" opacity="0.85" />`;
      dots += `<circle cx="${x}" cy="108" r="2.5" fill="#FF4D67" />`;
    });

    // Bullish right distribution
    const bullHeights = [1, 2, 4, 6, 8, 9, 8, 7, 6, 5, 4, 3, 2, 1, 1];
    bullHeights.forEach((h, c) => {
      const x = 238 + c * 8.5;
      for (let r = 0; r < h; r++) {
        const y = 86 - r * 8.5;
        const op = c > 10 ? 0.95 : 0.45 + (c / bullHeights.length) * 0.45;
        dots += `<circle cx="${x}" cy="${y}" r="2.5" fill="#19E58C" opacity="${op.toFixed(2)}" />`;
      }
    });

    // 3 Strongest Bullish ringed nodes on far right
    [388, 406, 424].forEach((x) => {
      dots += `<circle cx="${x}" cy="84" r="6.5" fill="none" stroke="#19E58C" stroke-width="1.3" opacity="0.85" />`;
      dots += `<circle cx="${x}" cy="84" r="2.5" fill="#19E58C" />`;
    });

    dotSvg.innerHTML = dots;
  }

  const funnelChartSvg = document.getElementById('funnelChartSvg');
  if (funnelChartSvg) {
    const candles = [
      { o: 158, c: 150, h: 145, l: 165 },
      { o: 150, c: 162, h: 148, l: 170 },
      { o: 162, c: 154, h: 150, l: 176 },
      { o: 154, c: 144, h: 140, l: 158 },
      { o: 144, c: 148, h: 141, l: 154 },
      { o: 148, c: 132, h: 128, l: 150 },
      { o: 132, c: 124, h: 118, l: 136 },
      { o: 124, c: 128, h: 120, l: 134 },
      { o: 128, c: 112, h: 106, l: 130 },
      { o: 112, c: 94, h: 90, l: 115 },
      { o: 94, c: 76, h: 72, l: 98 },
      { o: 76, c: 60, h: 55, l: 80 },
      { o: 60, c: 52, h: 46, l: 64 },
      { o: 52, c: 58, h: 49, l: 64 },
      { o: 58, c: 65, h: 55, l: 71 },
      { o: 65, c: 72, h: 62, l: 77 },
      { o: 72, c: 68, h: 63, l: 76 },
      { o: 68, c: 78, h: 66, l: 84 },
      { o: 78, c: 74, h: 70, l: 83 },
    ];
    let out = `
      <line x1="12" y1="42" x2="408" y2="42" stroke="#2D3748" stroke-dasharray="3 3" />
      <text x="14" y="34" fill="#9AA7BC" font-size="10" font-family="JetBrains Mono, monospace">Resistance 848.60</text>
      <rect x="78" y="122" width="48" height="22" rx="3" fill="rgba(25,229,140,0.16)" stroke="rgba(25,229,140,0.5)" />
      <line x1="12" y1="158" x2="408" y2="158" stroke="#2D3748" stroke-dasharray="3 3" />
      <text x="86" y="170" fill="#9AA7BC" font-size="10" font-family="JetBrains Mono, monospace">Support 832.90</text>
      <line x1="12" y1="184" x2="408" y2="184" stroke="#FFB020" stroke-width="1.4" stroke-dasharray="4 4" />
      <text x="14" y="198" fill="#FFB020" font-size="10" font-weight="700" font-family="JetBrains Mono, monospace">Liquidity 829.70</text>
    `;
    candles.forEach((d, i) => {
      const x = 22 + i * 18;
      const bull = d.c < d.o;
      const col = bull ? '#19E58C' : '#52627A';
      const top = Math.min(d.o, d.c);
      const height = Math.max(4, Math.abs(d.o - d.c));
      out += `
        <line x1="${x}" y1="${d.h}" x2="${x}" y2="${d.l}" stroke="${col}" stroke-width="1.4" />
        <rect x="${x - 3.6}" y="${top}" width="7.2" height="${height}" rx="1.2" fill="${col}" />
      `;
    });
    // Pulsing live price point
    out += `
      <line x1="364" y1="74" x2="406" y2="74" stroke="#19E58C" stroke-dasharray="2 3" opacity="0.7" />
      <circle cx="364" cy="74" r="7" fill="rgba(25,229,140,0.2)" stroke="#19E58C" stroke-width="1.2" />
      <circle cx="364" cy="74" r="3" fill="#19E58C" />
    `;
    funnelChartSvg.innerHTML = out;
  }

  /* ------------------------------------------------------------------------
     6. Testimonials Marquee Data & Duplication for Seamless Loop
     ------------------------------------------------------------------------ */
  const testimonials = [
    { init: 'RD', bg: '#45B8FF', name: 'Rohan Deshmukh', role: 'Intraday trader · Pune', text: 'Stopped scanning 25 charts at 9:20 AM. Trading Arcade puts the cleanest order-block setups right at the top of my screen.' },
    { init: 'SK', bg: '#19E58C', name: 'Sneha Kulkarni', role: 'F&O trader · Mumbai', text: 'The liquidity level markings saved me from at least three fake breakouts this week alone. Worth every rupee.' },
    { init: 'FS', bg: '#A78BFA', name: 'Farhan Sheikh', role: 'Options buyer · Bengaluru', text: 'Finally a clean dark board without 50 cluttered indicators. Open it at 9:15, pick #1 Bullish or Bearish, and focus on execution.' },
    { init: 'HK', bg: '#60A5FA', name: 'Harpreet Kaur', role: 'Intraday trader · Ludhiana', text: 'It works smoothly on mobile too. During market hours, that matters a lot because I can review setups without being stuck to my desk.' },
    { init: 'NB', bg: '#FB923C', name: 'Nitin Bhosale', role: 'Stock trader · Nashik', text: 'I used to open random charts and hope something looked good. Now the rankings give me a proper starting point every morning.' },
    { init: 'AT', bg: '#2DD4BF', name: 'Abhishek Tiwari', role: 'Stock trader · Lucknow', text: 'The combination of liquidity zones and order blocks saves me a lot of manual chart marking. My prep is much faster and cleaner now.' },
    { init: 'PS', bg: '#C084FC', name: 'Pooja Sethi', role: 'Options trader · Delhi', text: 'Market X-Ray instantly tells me which sector institutions are accumulating. No more trading against sector momentum.' },
    { init: 'VR', bg: '#34D399', name: 'Vikram Rathore', role: 'Swing & F&O · Jaipur', text: 'At ₹22 a day it is literally less than brokerage on a single trade. The trading journal and learning videos are a great bonus.' },
  ];

  const tTrack = document.getElementById('testimonialsTrack');
  if (tTrack) {
    const starRow = '<span class="stars">' + '<svg width="13" height="13"><use href="#icon-star" /></svg>'.repeat(5) + '</span>';
    const html = testimonials.map((t) => `
      <article class="tc">
        <div>
          ${starRow}
          <p class="tc-quote">${t.text}</p>
        </div>
        <div class="tc-user">
          <div class="tc-av" style="background:${t.bg}">${t.init}</div>
          <div>
            <div class="tc-name">${t.name}</div>
            <div class="tc-role">${t.role}</div>
          </div>
        </div>
      </article>
    `).join('');
    // Duplicate for infinite CSS marquee
    tTrack.innerHTML = html + html;
  }

  /* ------------------------------------------------------------------------
     7. FAQ Exclusive Accordion
     ------------------------------------------------------------------------ */
  const faqItems = document.querySelectorAll('#faqList .faq-item');
  faqItems.forEach((item) => {
    const btn = item.querySelector('.faq-q');
    btn.addEventListener('click', () => {
      const wasOpen = item.classList.contains('is-open');
      faqItems.forEach((other) => {
        other.classList.remove('is-open');
        other.querySelector('.faq-q').setAttribute('aria-expanded', 'false');
      });
      if (!wasOpen) {
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ------------------------------------------------------------------------
     8. Final CTA Decorative Candlestick Strip
     ------------------------------------------------------------------------ */
  const finalSvg = document.getElementById('finalCandlesSvg');
  if (finalSvg) {
    let cHtml = '';
    let y = 84;
    for (let i = 0; i < 64; i++) {
      const x = 14 + i * 17;
      const delta = (Math.sin(i * 0.45) * 6) - 1.1;
      const nextY = Math.max(20, Math.min(92, y + delta));
      const bull = nextY < y;
      const col = bull ? '#19E58C' : '#FF4D67';
      const top = Math.min(y, nextY);
      const h = Math.max(4, Math.abs(y - nextY));
      cHtml += `
        <line x1="${x}" y1="${top - 6}" x2="${x}" y2="${top + h + 6}" stroke="${col}" stroke-width="1.2" opacity="0.6" />
        <rect x="${x - 2.6}" y="${top}" width="5.2" height="${h}" rx="1" fill="${col}" opacity="0.85" />
      `;
      y = nextY;
    }
    finalSvg.innerHTML = cHtml;
  }

  /* ------------------------------------------------------------------------
     9. Interactive Modals (Sign In, Checkout, Video Walkthrough)
     ------------------------------------------------------------------------ */
  function openModal(id) {
    const m = document.getElementById(`modal-${id}`);
    if (m) {
      m.hidden = false;
      document.body.style.overflow = 'hidden';
    }
  }
  function closeAllModals() {
    document.querySelectorAll('.modal').forEach((m) => (m.hidden = true));
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-open-modal]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openModal(btn.getAttribute('data-open-modal'));
    });
  });

  document.querySelectorAll('[data-close-modal]').forEach((el) => {
    el.addEventListener('click', closeAllModals);
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllModals();
  });

  // Video card preview modal
  const videoPreviewSvg = document.getElementById('videoPreviewSvg');
  document.querySelectorAll('.hv-card').forEach((card, idx) => {
    card.addEventListener('click', () => {
      document.getElementById('videoModalTitle').textContent = card.dataset.videoTitle;
      document.getElementById('videoModalDesc').textContent = card.dataset.videoDesc;
      document.getElementById('videoModalTicker').textContent = card.dataset.videoTicker;
      if (videoPreviewSvg) {
        const isBear = idx === 3;
        const col = isBear ? '#FF4D67' : '#19E58C';
        let svgStr = `<rect x="30" y="${isBear ? 46 : 132}" width="300" height="28" rx="4" fill="${col}" opacity="0.14" stroke="${col}" stroke-opacity="0.45" />`;
        for (let i = 0; i < 18; i++) {
          const x = 24 + i * 18;
          const base = isBear ? (40 + i * 7.2) : (175 - i * 7.4);
          const h = 10 + ((i * 7 + idx * 5) % 18);
          svgStr += `
            <line x1="${x}" y1="${base - 8}" x2="${x}" y2="${base + h + 8}" stroke="${col}" stroke-width="1.5" />
            <rect x="${x - 3.5}" y="${base}" width="7" height="${h}" rx="1.2" fill="${col}" />
          `;
        }
        videoPreviewSvg.innerHTML = svgStr;
      }
      openModal('video');
    });
  });

  // Form submissions (friendly demo confirmation)
  const signinForm = document.getElementById('signinForm');
  const signinMsg = document.getElementById('signinMsg');
  const googleBtn = document.getElementById('googleSignInBtn');

  function showMsg(el, text) {
    el.textContent = text;
    el.hidden = false;
  }

  if (googleBtn && signinMsg) {
    googleBtn.addEventListener('click', () => {
      showMsg(signinMsg, 'Welcome to Trading Arcade! Redirecting to your live board...');
    });
  }
  if (signinForm && signinMsg) {
    signinForm.addEventListener('submit', (e) => {
      e.preventDefault();
      showMsg(signinMsg, 'Signed in! Your Trading Arcade board is ready.');
    });
  }

  const checkoutForm = document.getElementById('checkoutForm');
  const checkoutMsg = document.getElementById('checkoutMsg');
  if (checkoutForm && checkoutMsg) {
    checkoutForm.addEventListener('submit', (e) => {
      e.preventDefault();
      showMsg(checkoutMsg, 'Order reserved for ₹7,999 (12 Months Full Access). Payment gateway ready.');
    });
  }

  /* ------------------------------------------------------------------------
     10. Subtle Live Price Tick on Funnel SBIN Widget
     ------------------------------------------------------------------------ */
  const sbinPriceEl = document.getElementById('liveSbinPrice');
  if (sbinPriceEl) {
    let price = 842.51;
    setInterval(() => {
      const delta = (Math.random() - 0.46) * 0.35;
      price = Math.max(840.2, Math.min(846.8, price + delta));
      const pct = ((price - 819.1) / 819.1) * 100;
      sbinPriceEl.textContent = `${price.toFixed(2)} +${pct.toFixed(2)}%`;
    }, 2200);
  }
})();
