/* ===========================================================
   ICON INJECTOR v2 — Unified 40×40 viewBox, 3D glassy badges
   All feature icons share:
     - viewBox="0 0 40 40"
     - A layered 3D pill background (gradient fill + highlight rim + inner glow)
     - Stroke-width 2.2, round caps/joins, currentColor paths
     - Chevrons / x-mark remain flat (used as UI controls, not badges)
   =========================================================== */
(function () {
  "use strict";

  /* Reusable 3D badge shell — injects defs + background layers.
     accent = pill body colour (hex), glow = inner glow colour */
  function badge(accent, glow, pathsHTML) {
    return `<svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bg_${accent.slice(1)}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"  stop-color="${accent}" stop-opacity="0.22"/>
          <stop offset="100%" stop-color="${accent}" stop-opacity="0.06"/>
        </linearGradient>
        <linearGradient id="rim_${accent.slice(1)}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stop-color="#ffffff" stop-opacity="0.55"/>
          <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
        </linearGradient>
        <filter id="glow_${accent.slice(1)}" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="2.5" result="blur"/>
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>
      <!-- pill body -->
      <rect x="2" y="2" width="36" height="36" rx="11"
            fill="url(#bg_${accent.slice(1)})" stroke="${accent}" stroke-opacity="0.35" stroke-width="1"/>
      <!-- top-edge highlight (3D lift) -->
      <rect x="3" y="3" width="34" height="16" rx="10"
            fill="url(#rim_${accent.slice(1)})"/>
      <!-- icon paths with glow filter -->
      <g filter="url(#glow_${accent.slice(1)})" stroke="${glow}" stroke-width="2.2"
         stroke-linecap="round" stroke-linejoin="round" fill="none">
        ${pathsHTML}
      </g>
    </svg>`;
  }

  const ICONS = {

    /* ── Brand logo mark ───────────────────────────────────────── */
    "logo-mark": `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="lm_grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#FFC801"/>
          <stop offset="100%" stop-color="#FF9932"/>
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="9" fill="url(#lm_grad)"/>
      <rect x="1" y="1" width="30" height="14" rx="8" fill="white" fill-opacity="0.18"/>
      <path d="M8 22V10h4l3.5 7.5L19 10h5v12" stroke="#172B36" stroke-width="2"
            stroke-linecap="round" stroke-linejoin="round" fill="none"/>
    </svg>`,

    /* ── Hero fallback illustration ─────────────────────────────── */
    "hero-illustration": `<svg viewBox="0 0 260 220" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="hi_card" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#1E6878"/>
          <stop offset="100%" stop-color="#114C5A"/>
        </linearGradient>
      </defs>
      <rect x="18" y="18" width="224" height="158" rx="16" fill="url(#hi_card)"/>
      <rect x="18" y="18" width="224" height="40" rx="16" fill="white" fill-opacity="0.07"/>
      <rect x="34" y="42" width="90" height="11" rx="4" fill="#FFC801"/>
      <rect x="34" y="62" width="150" height="7" rx="3" fill="#F1F6F4" opacity="0.45"/>
      <rect x="34" y="76" width="120" height="7" rx="3" fill="#F1F6F4" opacity="0.28"/>
      <rect x="34" y="102" width="56" height="56" rx="10" fill="#FF9932" opacity="0.9"/>
      <rect x="100" y="122" width="56" height="36" rx="10" fill="#F1F6F4" opacity="0.88"/>
      <rect x="166" y="92" width="50" height="66" rx="10" fill="#D9E8E2" opacity="0.65"/>
      <g transform="translate(170,100)">
        <path d="M0 26L10 14L18 19L30 2" stroke="#172B36" stroke-width="3.5"
              stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M22 2L30 2L30 10" stroke="#172B36" stroke-width="3.5"
              stroke-linecap="round" stroke-linejoin="round"/>
      </g>
    </svg>`,

    /* ── Feature icons — all viewBox 0 0 40 40 ─────────────────── */

    "icon-search": badge("#FFC801","#FFC801",`
      <circle cx="17" cy="17" r="7.5"/>
      <path d="M22.5 22.5L28.5 28.5"/>
    `),

    "icon-arrow-path": badge("#114C5A","#D9E8E2",`
      <path d="M10 15a9 9 0 0115-5"/>
      <path d="M22 7l4 1-1 4"/>
      <path d="M30 25a9 9 0 01-15 5"/>
      <path d="M18 33l-4-1 1-4"/>
    `),

    "icon-chart-pie": badge("#FF9932","#FF9932",`
      <path d="M20 8a12 12 0 1112 12"/>
      <path d="M20 8v10l7 7"/>
    `),

    "icon-cube": badge("#114C5A","#D9E8E2",`
      <path d="M20 6L32 13V27L20 34L8 27V13L20 6Z"/>
      <path d="M20 20V34M8 13L20 20L32 13"/>
    `),

    "icon-link": badge("#FFC801","#FFC801",`
      <path d="M16 23l-3 3a4.5 4.5 0 01-6.4-6.4L9 17"/>
      <path d="M24 17l3-3a4.5 4.5 0 016.4 6.4L31 23"/>
      <path d="M15.5 24.5l9-9"/>
    `),

    "icon-trending-up": badge("#FF9932","#FF9932",`
      <path d="M7 27L15 18L20 23L30 10"/>
      <path d="M23 10L30 10L30 17"/>
    `),

    /* ── UI control icons — flat, no badge bg ───────────────────── */
    "icon-chevron-down": `<svg viewBox="0 0 20 14" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M2 2.5l8 8 8-8" stroke="currentColor" stroke-width="2.5"
            stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,

    "icon-chevron-up": `<svg viewBox="0 0 20 14" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M2 11.5l8-8 8 8" stroke="currentColor" stroke-width="2.5"
            stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,

    "icon-chevron-left": `<svg viewBox="0 0 14 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M11 2L3 10l8 8" stroke="currentColor" stroke-width="2.5"
            stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,

    "icon-x-mark": `<svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M3 3l14 14M17 3L3 17" stroke="currentColor" stroke-width="2.5"
            stroke-linecap="round"/>
    </svg>`,

    /* ── Customer logos ─────────────────────────────────────────── */
    "logo-1": `<svg viewBox="0 0 110 32" xmlns="http://www.w3.org/2000/svg">
      <text x="0" y="22" font-family="JetBrains Mono,monospace" font-size="15"
            font-weight="700" letter-spacing="1" fill="#172B36">FINLYTICS</text></svg>`,
    "logo-2": `<svg viewBox="0 0 110 32" xmlns="http://www.w3.org/2000/svg">
      <text x="0" y="22" font-family="JetBrains Mono,monospace" font-size="15"
            font-weight="700" letter-spacing="1" fill="#172B36">CARTLOOP</text></svg>`,
    "logo-3": `<svg viewBox="0 0 60 32" xmlns="http://www.w3.org/2000/svg">
      <text x="0" y="22" font-family="JetBrains Mono,monospace" font-size="15"
            font-weight="700" letter-spacing="1" fill="#172B36">VERGE</text></svg>`,
    "logo-4": `<svg viewBox="0 0 80 32" xmlns="http://www.w3.org/2000/svg">
      <text x="0" y="22" font-family="JetBrains Mono,monospace" font-size="15"
            font-weight="700" letter-spacing="1" fill="#172B36">NIMBUS</text></svg>`,
    "logo-5": `<svg viewBox="0 0 90 32" xmlns="http://www.w3.org/2000/svg">
      <text x="0" y="22" font-family="JetBrains Mono,monospace" font-size="15"
            font-weight="700" letter-spacing="1" fill="#172B36">ORBITAL</text></svg>`,
  };

  document.querySelectorAll("[data-svg]").forEach((el) => {
    const key = el.dataset.svg;
    if (ICONS[key]) el.innerHTML = ICONS[key];
  });
})();
