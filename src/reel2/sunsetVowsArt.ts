/**
 * Bespoke Sunset Vows SVG illustrations for Reel 2 (no reused Mughal Palace assets).
 */

export const SV_PALACE_HERO_SVG = `
<svg viewBox="0 0 540 960" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;">
  <defs>
    <linearGradient id="sv-sky" x1="270" y1="0" x2="270" y2="720" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#FCE8D5"/>
      <stop offset="35%" stop-color="#F8C79F"/>
      <stop offset="68%" stop-color="#EE9C7C"/>
      <stop offset="100%" stop-color="#D7766A"/>
    </linearGradient>
    <radialGradient id="sv-sun" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(270 505) rotate(90) scale(160)">
      <stop offset="0%" stop-color="#FFF7DF"/>
      <stop offset="38%" stop-color="#FFD28A" stop-opacity="0.88"/>
      <stop offset="100%" stop-color="#F28F6B" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="sv-sandstone" x1="270" y1="10" x2="270" y2="950" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#E5B990"/>
      <stop offset="50%" stop-color="#D29A6E"/>
      <stop offset="100%" stop-color="#B97B54"/>
    </linearGradient>
    <linearGradient id="sv-palace-grad" x1="270" y1="450" x2="270" y2="735" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#C87E62"/>
      <stop offset="55%" stop-color="#9E5248"/>
      <stop offset="100%" stop-color="#763036"/>
    </linearGradient>
    <linearGradient id="sv-water" x1="270" y1="730" x2="270" y2="960" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#EBA382"/>
      <stop offset="42%" stop-color="#CC7D74"/>
      <stop offset="100%" stop-color="#8B434E"/>
    </linearGradient>
  </defs>

  <!-- Sunset Sky & Sun Orb -->
  <rect width="540" height="960" fill="url(#sv-sky)"/>
  <circle cx="270" cy="505" r="165" fill="url(#sv-sun)"/>

  <!-- Distant Aravalli Hills -->
  <path d="M0 680 Q95 620 190 658 Q285 610 385 654 Q465 625 540 662 L540 740 L0 740 Z" fill="#C97F6B" opacity="0.45"/>

  <!-- Udaipur-Style Sunset Lake Palace -->
  <g id="sv-palace-silhouette">
    <!-- Left Pavilion -->
    <rect x="48" y="635" width="96" height="98" fill="url(#sv-palace-grad)"/>
    <path d="M62 635 Q80 606 98 635 Z" fill="#9E5248"/>
    <path d="M100 635 Q118 612 134 635 Z" fill="#9E5248"/>
    <rect x="76" y="608" width="4" height="10" fill="#763036"/>
    <!-- Central Grand Palace -->
    <rect x="148" y="592" width="244" height="141" fill="url(#sv-palace-grad)"/>
    <!-- Central Main Dome -->
    <path d="M222 592 C222 532 318 532 318 592 Z" fill="#8C4243"/>
    <path d="M270 518 L270 546" stroke="#D9A860" stroke-width="3" stroke-linecap="round"/>
    <circle cx="270" cy="533" r="4" fill="#F2C879"/>
    <!-- Flanking Chhatri Domes -->
    <path d="M162 592 C162 554 206 554 206 592 Z" fill="#9E5248"/>
    <path d="M334 592 C334 554 378 554 378 592 Z" fill="#9E5248"/>
    <path d="M184 548 L184 564 M356 548 L356 564" stroke="#D9A860" stroke-width="2.2" stroke-linecap="round"/>
    <!-- Right Pavilion -->
    <rect x="396" y="635" width="96" height="98" fill="url(#sv-palace-grad)"/>
    <path d="M406 635 Q424 612 440 635 Z" fill="#9E5248"/>
    <path d="M442 635 Q460 606 478 635 Z" fill="#9E5248"/>
    <!-- Glowing Jharokha Arches -->
    <g fill="#FFE4B5" opacity="0.82">
      <path d="M178 660 C178 644 198 644 198 660 L198 686 L178 686 Z"/>
      <path d="M218 656 C218 638 240 638 240 656 L240 686 L218 686 Z"/>
      <path d="M258 650 C258 630 282 630 282 650 L282 686 L258 686 Z"/>
      <path d="M300 656 C300 638 322 638 322 656 L322 686 L300 686 Z"/>
      <path d="M342 660 C342 644 362 644 362 660 L362 686 L342 686 Z"/>
      <path d="M74 676 C74 664 90 664 90 676 L90 700 L74 700 Z"/>
      <path d="M450 676 C450 664 466 664 466 676 L466 700 L450 700 Z"/>
    </g>
    <!-- Palace Waterline Terrace -->
    <rect x="34" y="726" width="472" height="10" rx="2" fill="#763036"/>
  </g>

  <!-- Calm Shimmering Lake Water -->
  <rect x="0" y="734" width="540" height="226" fill="url(#sv-water)"/>
  <!-- Palace Reflection -->
  <g opacity="0.24" transform="translate(0, 1468) scale(1, -1)">
    <rect x="148" y="610" width="244" height="118" fill="#5A1C24"/>
    <path d="M222 610 C222 558 318 558 318 610 Z" fill="#5A1C24"/>
  </g>
  <!-- Golden Water Ripples -->
  <g stroke="#FFE8C4" stroke-linecap="round" opacity="0.52">
    <line x1="76" y1="758" x2="188" y2="758" stroke-width="1.8"/>
    <line x1="342" y1="764" x2="466" y2="764" stroke-width="1.8"/>
    <line x1="168" y1="792" x2="372" y2="792" stroke-width="2"/>
    <line x1="92" y1="836" x2="210" y2="836" stroke-width="1.6"/>
    <line x1="320" y1="844" x2="448" y2="844" stroke-width="1.6"/>
    <line x1="150" y1="896" x2="390" y2="896" stroke-width="1.6"/>
  </g>

  <!-- Pink Lotuses Floating on Water -->
  <g transform="translate(96, 848)">
    <ellipse cx="0" cy="14" rx="28" ry="7" fill="#466940" opacity="0.82"/>
    <path d="M0 12 C-10 3 -12 -9 0 -14 C12 -9 10 3 0 12 Z" fill="#F8B0C0"/>
    <path d="M-2 12 C-16 8 -20 -4 -9 -9 C-3 -4 -2 5 -2 12 Z" fill="#E97E9A"/>
    <path d="M2 12 C16 8 20 -4 9 -9 C3 -4 2 5 2 12 Z" fill="#E97E9A"/>
  </g>
  <g transform="translate(444, 848)">
    <ellipse cx="0" cy="14" rx="28" ry="7" fill="#466940" opacity="0.82"/>
    <path d="M0 12 C-10 3 -12 -9 0 -14 C12 -9 10 3 0 12 Z" fill="#F8B0C0"/>
    <path d="M-2 12 C-16 8 -20 -4 -9 -9 C-3 -4 -2 5 -2 12 Z" fill="#E97E9A"/>
    <path d="M2 12 C16 8 20 -4 9 -9 C3 -4 2 5 2 12 Z" fill="#E97E9A"/>
  </g>

  <!-- Twin White Swans on Lake -->
  <g transform="translate(270, 834)">
    <!-- Left Swan -->
    <path d="M-20 18 C-38 18 -46 6 -40 -4 C-36 -10 -24 -12 -20 -2 C-18 4 -12 8 -6 8 C-12 16 -14 18 -20 18 Z" fill="#FFFAF2"/>
    <path d="M-38 -2 C-38 -18 -24 -24 -18 -12 C-16 -6 -18 2 -24 8" stroke="#FFFAF2" stroke-width="5.5" stroke-linecap="round"/>
    <!-- Right Swan -->
    <path d="M20 18 C38 18 46 6 40 -4 C36 -10 24 -12 20 -2 C18 4 12 8 6 8 C12 16 14 18 20 18 Z" fill="#FFFAF2"/>
    <path d="M38 -2 C38 -18 24 -24 18 -12 C16 -6 18 2 24 8" stroke="#FFFAF2" stroke-width="5.5" stroke-linecap="round"/>
    <line x1="-42" y1="21" x2="42" y2="21" stroke="#FFEAD2" stroke-width="1.6" stroke-linecap="round" opacity="0.72"/>
  </g>

  <!-- Ornate Sandstone Scalloped Arch Framing the Scene -->
  <path d="M0 0 H540 V960 H514 V255 C514 115 408 26 270 26 C132 26 26 115 26 255 V960 H0 Z" fill="url(#sv-sandstone)" opacity="0.92"/>
  <path d="M26 960 V255 C26 115 132 26 270 26 C408 26 514 115 514 255 V960" stroke="#9B603E" stroke-width="3"/>
  <path d="M34 948 V258 C34 125 138 35 270 35 C402 35 506 125 506 258 V948" stroke="#F4D7AE" stroke-width="1.6" stroke-dasharray="6 4"/>

  <!-- Cascading Pink Bougainvillea from Top Arch Corners -->
  <g id="sv-bougainvillea-left">
    <path d="M18 14 C64 42 106 88 128 156" stroke="#3B5D38" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M14 68 C50 90 78 122 92 178" stroke="#3B5D38" stroke-width="2.5" stroke-linecap="round"/>
    <g fill="#4E7847">
      <ellipse cx="48" cy="48" rx="14" ry="7" transform="rotate(-28 48 48)"/>
      <ellipse cx="88" cy="86" rx="13" ry="6.5" transform="rotate(20 88 86)"/>
      <ellipse cx="64" cy="116" rx="12" ry="6" transform="rotate(-35 64 116)"/>
    </g>
    <g fill="#D84A7A">
      <circle cx="34" cy="28" r="14"/><circle cx="56" cy="36" r="12"/><circle cx="24" cy="54" r="13"/>
      <circle cx="76" cy="64" r="14"/><circle cx="98" cy="96" r="12"/><circle cx="116" cy="128" r="10"/>
      <circle cx="48" cy="84" r="13"/><circle cx="72" cy="136" r="11"/><circle cx="86" cy="166" r="9"/>
    </g>
    <g fill="#F68CB0">
      <circle cx="38" cy="26" r="6"/><circle cx="78" cy="62" r="6"/><circle cx="50" cy="82" r="5.5"/><circle cx="100" cy="94" r="5"/>
    </g>
  </g>

  <g id="sv-bougainvillea-right" transform="translate(540,0) scale(-1,1)">
    <use href="#sv-bougainvillea-left"/>
  </g>
</svg>
`;

export const SV_GANESH_SVG = `
<svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Shri Ganesh">
  <circle cx="40" cy="40" r="36" fill="rgba(255,252,247,0.88)" stroke="#C6923A" stroke-width="1.5"/>
  <path d="M40 16 C35 16 32 20 32 24 C24 26 22 36 26 42 C28 45 31 44 33 41 C34 48 36 56 42 58 C47 59 50 55 48 51 C46 48 43 49 42 51 C40 47 41 40 43 36 C46 39 51 42 54 38 C58 33 54 25 48 24 C48 20 45 16 40 16 Z" stroke="#781B24" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" fill="rgba(217,107,67,0.14)"/>
  <path d="M35 28 H45" stroke="#C6923A" stroke-width="2" stroke-linecap="round"/>
  <circle cx="40" cy="22" r="2" fill="#D96B43"/>
</svg>
`;

export const SV_SWAN_CREST_SVG = `
<svg viewBox="0 0 84 84" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <circle cx="42" cy="42" r="38" fill="rgba(255,252,247,0.94)" stroke="#C6923A" stroke-width="1.8"/>
  <circle cx="42" cy="42" r="33" stroke="#C6923A" stroke-width="0.9" stroke-dasharray="3 2"/>
  <path d="M42 58 C31 51 22 43 22 32 C22 25 27 21 33 21 C37 21 40 24 42 28 C44 24 47 21 51 21 C57 21 62 25 62 32 C62 43 53 51 42 58 Z" fill="rgba(217,107,67,0.12)" stroke="#781B24" stroke-width="1.8"/>
  <path d="M27 49 C33 53 51 53 57 49" stroke="#C6923A" stroke-width="1.5" stroke-linecap="round"/>
</svg>
`;

export const SV_COUPLE_PORTRAIT_SVG = `
<svg viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Tejas &amp; Mouli">
  <defs>
    <radialGradient id="sv-portrait-bg" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(90 90) scale(90)">
      <stop offset="0%" stop-color="#FFE6C2"/>
      <stop offset="100%" stop-color="#F6CAA6"/>
    </radialGradient>
  </defs>
  <circle cx="90" cy="90" r="88" fill="url(#sv-portrait-bg)"/>
  <!-- Groom (Tejas) -->
  <g transform="translate(56, 48)">
    <ellipse cx="0" cy="84" rx="34" ry="42" fill="#FFFDF8" stroke="#C6923A" stroke-width="1.6"/>
    <path d="M-12 52 Q0 68 12 52" stroke="#D96B43" stroke-width="4" stroke-linecap="round" fill="none"/>
    <circle cx="0" cy="24" r="17" fill="#E8B896"/>
    <!-- Safa (Turban) -->
    <path d="M-19 20 C-20 4 20 4 19 20 C14 14 -14 14 -19 20 Z" fill="#781B24"/>
    <path d="M-4 6 L4 14" stroke="#E7C888" stroke-width="2.2" stroke-linecap="round"/>
    <circle cx="0" cy="7" r="3" fill="#E7C888"/>
  </g>
  <!-- Bride (Mouli) -->
  <g transform="translate(122, 54)">
    <path d="M-28 118 L-20 48 Q0 42 20 48 L28 118 Z" fill="#D96B84" stroke="#C6923A" stroke-width="1.5"/>
    <path d="M-14 48 Q0 64 14 48" stroke="#F8C87A" stroke-width="4" stroke-linecap="round" fill="none"/>
    <circle cx="0" cy="22" r="16" fill="#ECC09F"/>
    <!-- Dupatta Veil & Maang Tikka -->
    <path d="M-18 22 C-18 4 18 4 18 22 L24 62 L-24 62 Z" fill="#F29CB0" opacity="0.55"/>
    <circle cx="0" cy="11" r="2.5" fill="#E7C888"/>
  </g>
</svg>
`;

export const SV_MANDALA_SVG = `
<svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <circle cx="100" cy="100" r="94" stroke="#E7C888" stroke-width="1.2" stroke-dasharray="4 4"/>
  <circle cx="100" cy="100" r="74" stroke="#E7C888" stroke-width="1.4"/>
  <circle cx="100" cy="100" r="52" stroke="#E7C888" stroke-width="1"/>
  <g stroke="#E7C888" stroke-width="1.2" opacity="0.85">
    <path d="M100 10 C114 40 114 60 100 90 C86 60 86 40 100 10 Z"/>
    <path d="M100 190 C114 160 114 140 100 110 C86 140 86 160 100 190 Z"/>
    <path d="M10 100 C40 86 60 86 90 100 C60 114 40 114 10 100 Z"/>
    <path d="M190 100 C160 86 140 86 110 100 C140 114 160 114 190 100 Z"/>
    <path d="M36 36 C64 48 78 62 90 90 C62 78 48 64 36 36 Z"/>
    <path d="M164 164 C136 152 122 138 110 110 C138 122 152 136 164 164 Z"/>
    <path d="M164 36 C152 64 138 78 110 90 C122 62 136 48 164 36 Z"/>
    <path d="M36 164 C48 136 62 122 90 110 C78 138 64 152 36 164 Z"/>
  </g>
</svg>
`;
