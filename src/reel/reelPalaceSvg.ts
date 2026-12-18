/**
 * Layered 2D Mughal Palace SVG assets for the 9:16 Reel Stage.
 * Includes the scalloped cusped arch, hanging brass lanterns,
 * magenta bougainvillea branches, palace domes/balustrade,
 * ceremonial elephants, and floral wreath.
 */

export const MUGHAL_ARCH_SVG = `
<svg class="reel-arch-svg" viewBox="0 0 540 960" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <defs>
    <linearGradient id="reelOuterTint" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#f7d5dc" stop-opacity="0.92"/>
      <stop offset="50%" stop-color="#f4dcd1" stop-opacity="0.72"/>
      <stop offset="100%" stop-color="#f5ced8" stop-opacity="0.92"/>
    </linearGradient>
    <filter id="archShadow" x="-5%" y="-5%" width="110%" height="110%">
      <feDropShadow dx="0" dy="2" stdDeviation="4" flood-color="#8e1b24" flood-opacity="0.14"/>
    </filter>
  </defs>

  <!-- Outer pastel blush-rose mat outside the scalloped arch -->
  <path
    d="M0 0 H540 V960 H0 Z
       M270 52
       C254 68 232 70 216 62
       C202 80 176 88 158 82
       C148 104 124 116 104 114
       C98 138 76 156 54 158
       C52 178 44 196 36 212
       V904 H504 V212
       C496 196 488 178 486 158
       C464 156 442 138 436 114
       C416 116 392 104 382 82
       C364 88 338 80 324 62
       C308 70 286 68 270 52 Z"
    fill="url(#reelOuterTint)"
    fill-rule="evenodd"
  />

  <!-- Crisp white double-line Mughal scalloped arch -->
  <path
    d="M36 904 V212
       C44 196 52 178 54 158
       C76 156 98 138 104 114
       C124 116 148 104 158 82
       C176 88 202 80 216 62
       C232 70 254 68 270 52
       C286 68 308 70 324 62
       C338 80 364 88 382 82
       C392 104 416 116 436 114
       C442 138 464 156 486 158
       C488 178 496 196 504 212
       V904 Z"
    stroke="#ffffff"
    stroke-width="4.5"
    stroke-linejoin="round"
    filter="url(#archShadow)"
  />

  <path
    d="M46 894 V216
       C54 202 60 184 63 166
       C83 163 104 146 111 124
       C130 126 152 114 162 94
       C179 99 203 91 217 75
       C233 82 254 80 270 65
       C286 80 307 82 323 75
       C337 91 361 99 378 94
       C388 114 410 126 429 124
       C436 146 457 163 477 166
       C480 184 486 202 494 216
       V894 Z"
    stroke="#ffffff"
    stroke-width="1.8"
    stroke-opacity="0.88"
    stroke-linejoin="round"
  />
</svg>
`;

export const LANTERNS_SVG = `
<svg class="reel-lanterns-svg" viewBox="0 0 540 280" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <defs>
    <radialGradient id="reelLanternGlow" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0%" stop-color="#ffe082" stop-opacity="0.72"/>
      <stop offset="55%" stop-color="#ffb300" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#ffb300" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="reelBrass" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#d49b38"/>
      <stop offset="50%" stop-color="#9e6c1d"/>
      <stop offset="100%" stop-color="#6b440e"/>
    </linearGradient>
    <linearGradient id="reelGlass" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#fff8dc"/>
      <stop offset="100%" stop-color="#ffd573"/>
    </linearGradient>
  </defs>

  <!-- Top-left staggered 3 hanging lanterns -->
  <g class="reel-lantern reel-lantern-1" style="transform-origin: 62px 0px;">
    <line x1="62" y1="0" x2="62" y2="96" stroke="#8a5a19" stroke-width="1.8"/>
    <circle cx="62" cy="126" r="24" fill="url(#reelLanternGlow)"/>
    <path d="M51 108 L62 96 L73 108 Z" fill="url(#reelBrass)"/>
    <rect x="52" y="108" width="20" height="28" rx="3" fill="url(#reelGlass)" stroke="#8a5a19" stroke-width="1.6"/>
    <line x1="62" y1="108" x2="62" y2="136" stroke="#8a5a19" stroke-width="1.2"/>
    <path d="M50 136 H74 L62 146 Z" fill="url(#reelBrass)"/>
  </g>

  <g class="reel-lantern reel-lantern-2" style="transform-origin: 96px 0px;">
    <line x1="96" y1="0" x2="96" y2="54" stroke="#8a5a19" stroke-width="1.6"/>
    <circle cx="96" cy="80" r="20" fill="url(#reelLanternGlow)"/>
    <path d="M87 64 L96 54 L105 64 Z" fill="url(#reelBrass)"/>
    <rect x="88" y="64" width="16" height="23" rx="2.5" fill="url(#reelGlass)" stroke="#8a5a19" stroke-width="1.5"/>
    <line x1="96" y1="64" x2="96" y2="87" stroke="#8a5a19" stroke-width="1.1"/>
    <path d="M86 87 H106 L96 95 Z" fill="url(#reelBrass)"/>
  </g>

  <g class="reel-lantern reel-lantern-3" style="transform-origin: 132px 0px;">
    <line x1="132" y1="0" x2="132" y2="122" stroke="#8a5a19" stroke-width="1.6"/>
    <circle cx="132" cy="148" r="22" fill="url(#reelLanternGlow)"/>
    <path d="M122 132 L132 122 L142 132 Z" fill="url(#reelBrass)"/>
    <rect x="123" y="132" width="18" height="25" rx="3" fill="url(#reelGlass)" stroke="#8a5a19" stroke-width="1.5"/>
    <line x1="132" y1="132" x2="132" y2="157" stroke="#8a5a19" stroke-width="1.1"/>
    <path d="M121 157 H143 L132 166 Z" fill="url(#reelBrass)"/>
  </g>

  <!-- Right-side hanging lantern -->
  <g class="reel-lantern reel-lantern-4" style="transform-origin: 472px 0px;">
    <line x1="472" y1="0" x2="472" y2="156" stroke="#8a5a19" stroke-width="1.8"/>
    <circle cx="472" cy="184" r="24" fill="url(#reelLanternGlow)"/>
    <path d="M461 167 L472 156 L483 167 Z" fill="url(#reelBrass)"/>
    <rect x="462" y="167" width="20" height="28" rx="3" fill="url(#reelGlass)" stroke="#8a5a19" stroke-width="1.6"/>
    <line x1="472" y1="167" x2="472" y2="195" stroke="#8a5a19" stroke-width="1.2"/>
    <path d="M460 195 H484 L472 205 Z" fill="url(#reelBrass)"/>
  </g>
</svg>
`;

export const BOUGAINVILLEA_SVG = `
<svg class="reel-foliage-svg" viewBox="0 0 540 520" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <!-- Top-right overhanging magenta bougainvillea -->
  <g class="reel-branch-right">
    <path d="M540 12 C492 22 454 52 418 92" stroke="#5b6d33" stroke-width="3.2" stroke-linecap="round"/>
    <path d="M490 28 C472 62 458 90 442 122" stroke="#5b6d33" stroke-width="2.2" stroke-linecap="round"/>
    <!-- Leaves -->
    <ellipse cx="484" cy="24" rx="14" ry="7" transform="rotate(-24 484 24)" fill="#627b38"/>
    <ellipse cx="452" cy="48" rx="13" ry="6.5" transform="rotate(18 452 48)" fill="#4d672a"/>
    <ellipse cx="436" cy="84" rx="14" ry="6.5" transform="rotate(-38 436 84)" fill="#6b843e"/>
    <ellipse cx="474" cy="82" rx="12" ry="6" transform="rotate(28 474 82)" fill="#4d672a"/>
    <ellipse cx="516" cy="54" rx="14" ry="7" transform="rotate(-12 516 54)" fill="#627b38"/>
    <!-- Blossom clusters -->
    <g fill="#b5175d">
      <circle cx="518" cy="28" r="11"/><circle cx="502" cy="40" r="10"/><circle cx="526" cy="44" r="9"/>
      <circle cx="468" cy="58" r="11"/><circle cx="452" cy="70" r="9.5"/><circle cx="482" cy="68" r="8.5"/>
      <circle cx="424" cy="96" r="10.5"/><circle cx="442" cy="108" r="9.5"/><circle cx="412" cy="108" r="8"/>
      <circle cx="454" cy="126" r="8.5"/>
    </g>
    <g fill="#e04388" opacity="0.88">
      <circle cx="514" cy="25" r="5.5"/><circle cx="500" cy="38" r="5"/><circle cx="466" cy="55" r="5.5"/>
      <circle cx="422" cy="94" r="5"/><circle cx="440" cy="106" r="4.5"/>
    </g>
    <g fill="#fff5f9">
      <circle cx="516" cy="28" r="2"/><circle cx="468" cy="58" r="2"/><circle cx="424" cy="96" r="2"/>
    </g>
  </g>

  <!-- Mid-left magenta bougainvillea branch -->
  <g class="reel-branch-left">
    <path d="M0 300 C46 312 88 336 122 372" stroke="#5b6d33" stroke-width="3.2" stroke-linecap="round"/>
    <path d="M46 318 C72 302 98 296 124 298" stroke="#5b6d33" stroke-width="2.2" stroke-linecap="round"/>
    <ellipse cx="38" cy="296" rx="14" ry="7" transform="rotate(24 38 296)" fill="#627b38"/>
    <ellipse cx="82" cy="306" rx="13" ry="6.5" transform="rotate(-14 82 306)" fill="#4d672a"/>
    <ellipse cx="64" cy="348" rx="14" ry="6.5" transform="rotate(34 64 348)" fill="#6b843e"/>
    <ellipse cx="106" cy="350" rx="13" ry="6" transform="rotate(-22 106 350)" fill="#4d672a"/>
    <g fill="#b5175d">
      <circle cx="22" cy="316" r="11"/><circle cx="40" cy="330" r="10.5"/><circle cx="18" cy="338" r="9"/>
      <circle cx="72" cy="328" r="11.5"/><circle cx="90" cy="340" r="10"/><circle cx="58" cy="356" r="9"/>
      <circle cx="112" cy="368" r="10.5"/><circle cx="128" cy="302" r="9"/><circle cx="108" cy="296" r="8.5"/>
    </g>
    <g fill="#e04388" opacity="0.88">
      <circle cx="20" cy="314" r="5.5"/><circle cx="70" cy="326" r="5.5"/><circle cx="110" cy="366" r="5"/>
      <circle cx="126" cy="300" r="4.5"/>
    </g>
    <g fill="#fff5f9">
      <circle cx="22" cy="316" r="2"/><circle cx="72" cy="328" r="2"/><circle cx="112" cy="368" r="2"/>
    </g>
  </g>
</svg>
`;

export const PALACE_STAGE_SVG = `
<svg class="reel-palace-svg" viewBox="0 0 540 270" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <defs>
    <linearGradient id="groundOlive" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#9a904c"/>
      <stop offset="100%" stop-color="#766d34"/>
    </linearGradient>
    <linearGradient id="marbleWhite" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="100%" stop-color="#e9e3dc"/>
    </linearGradient>
  </defs>

  <!-- Olive-gold palace terrace ground -->
  <rect x="0" y="218" width="540" height="52" fill="url(#groundOlive)"/>
  <line x1="0" y1="218" x2="540" y2="218" stroke="#c89b3c" stroke-width="2"/>

  <!-- White palace balustrade -->
  <g fill="url(#marbleWhite)" stroke="#d8cfc4" stroke-width="1">
    <rect x="0" y="196" width="540" height="6" rx="2"/>
    <rect x="0" y="213" width="540" height="5"/>
    <rect x="26" y="202" width="12" height="11"/><rect x="54" y="202" width="12" height="11"/>
    <rect x="82" y="202" width="12" height="11"/><rect x="110" y="202" width="12" height="11"/>
    <rect x="418" y="202" width="12" height="11"/><rect x="446" y="202" width="12" height="11"/>
    <rect x="474" y="202" width="12" height="11"/><rect x="502" y="202" width="12" height="11"/>
  </g>

  <!-- Left flanking chhatri dome -->
  <g class="reel-side-domes">
    <path d="M98 118 C98 92 128 74 128 62 C128 74 158 92 158 118 Z" fill="url(#marbleWhite)" stroke="#d8cfc4" stroke-width="1.2"/>
    <line x1="128" y1="54" x2="128" y2="62" stroke="#c89b3c" stroke-width="2"/>
    <circle cx="128" cy="53" r="2.5" fill="#c89b3c"/>
    <rect x="94" y="118" width="68" height="7" rx="2" fill="#ffffff" stroke="#d8cfc4"/>
    <rect x="102" y="125" width="7" height="71" fill="#f7f4ef" stroke="#d8cfc4"/>
    <rect x="147" y="125" width="7" height="71" fill="#f7f4ef" stroke="#d8cfc4"/>
    <path d="M109 140 C116 128 140 128 147 140" stroke="#d49b38" stroke-width="1.4" fill="none"/>

    <!-- Right flanking chhatri dome -->
    <path d="M382 118 C382 92 412 74 412 62 C412 74 442 92 442 118 Z" fill="url(#marbleWhite)" stroke="#d8cfc4" stroke-width="1.2"/>
    <line x1="412" y1="54" x2="412" y2="62" stroke="#c89b3c" stroke-width="2"/>
    <circle cx="412" cy="53" r="2.5" fill="#c89b3c"/>
    <rect x="378" y="118" width="68" height="7" rx="2" fill="#ffffff" stroke="#d8cfc4"/>
    <rect x="386" y="125" width="7" height="71" fill="#f7f4ef" stroke="#d8cfc4"/>
    <rect x="431" y="125" width="7" height="71" fill="#f7f4ef" stroke="#d8cfc4"/>
    <path d="M393 140 C400 128 424 128 431 140" stroke="#d49b38" stroke-width="1.4" fill="none"/>
  </g>

  <!-- Central Royal Mandap Dome -->
  <g class="reel-central-dome">
    <path d="M188 86 C188 46 270 22 270 8 C270 22 352 46 352 86 Z" fill="url(#marbleWhite)" stroke="#d4c9bc" stroke-width="1.5"/>
    <line x1="270" y1="0" x2="270" y2="9" stroke="#c89b3c" stroke-width="2.4"/>
    <circle cx="270" cy="4" r="3" fill="#c89b3c"/>
    <rect x="180" y="86" width="180" height="10" rx="3" fill="#ffffff" stroke="#d4c9bc" stroke-width="1.2"/>
    <!-- Mandap pillars -->
    <rect x="192" y="96" width="10" height="122" fill="#fbf8f3" stroke="#d8cfc4"/>
    <rect x="338" y="96" width="10" height="122" fill="#fbf8f3" stroke="#d8cfc4"/>
    <!-- Inner scalloped arch inside mandap -->
    <path d="M202 126 C214 106 244 104 270 118 C296 104 326 106 338 126" stroke="#c89b3c" stroke-width="2" fill="none"/>
    <!-- Mandap base steps -->
    <rect x="176" y="208" width="188" height="10" rx="2" fill="#f8f4ed" stroke="#d4c9bc"/>
  </g>

  <!-- Left Ceremonial Elephant -->
  <g class="reel-elephant-left">
    <ellipse cx="64" cy="212" rx="38" ry="26" fill="#ebe5de" stroke="#9e958d" stroke-width="1.4"/>
    <circle cx="96" cy="198" r="18" fill="#ebe5de" stroke="#9e958d" stroke-width="1.4"/>
    <!-- Trunk -->
    <path d="M111 200 C120 206 122 222 114 232 C110 237 104 236 104 232" stroke="#9e958d" stroke-width="6.5" stroke-linecap="round" fill="none"/>
    <path d="M111 200 C120 206 122 222 114 232 C110 237 104 236 104 232" stroke="#ebe5de" stroke-width="4.5" stroke-linecap="round" fill="none"/>
    <!-- Tusk -->
    <path d="M105 212 Q115 217 119 211" stroke="#fffdf5" stroke-width="2.6" stroke-linecap="round"/>
    <!-- Legs -->
    <rect x="38" y="226" width="12" height="24" rx="4" fill="#e2dbd2" stroke="#9e958d" stroke-width="1.2"/>
    <rect x="56" y="228" width="12" height="22" rx="4" fill="#e2dbd2" stroke="#9e958d" stroke-width="1.2"/>
    <rect x="76" y="226" width="12" height="24" rx="4" fill="#e2dbd2" stroke="#9e958d" stroke-width="1.2"/>
    <!-- Royal crimson & gold saddle blanket -->
    <path d="M40 190 Q64 184 84 192 L82 216 Q64 222 40 214 Z" fill="#8e1b24" stroke="#c89b3c" stroke-width="1.6"/>
    <path d="M88 182 Q98 179 106 186 L96 196 Z" fill="#8e1b24" stroke="#c89b3c" stroke-width="1.2"/>
    <circle cx="101" cy="195" r="1.8" fill="#3a2d28"/>
  </g>

  <!-- Right Ceremonial Elephant (mirrored) -->
  <g class="reel-elephant-right" transform="translate(540, 0) scale(-1, 1)">
    <ellipse cx="64" cy="212" rx="38" ry="26" fill="#ebe5de" stroke="#9e958d" stroke-width="1.4"/>
    <circle cx="96" cy="198" r="18" fill="#ebe5de" stroke="#9e958d" stroke-width="1.4"/>
    <path d="M111 200 C120 206 122 222 114 232 C110 237 104 236 104 232" stroke="#9e958d" stroke-width="6.5" stroke-linecap="round" fill="none"/>
    <path d="M111 200 C120 206 122 222 114 232 C110 237 104 236 104 232" stroke="#ebe5de" stroke-width="4.5" stroke-linecap="round" fill="none"/>
    <path d="M105 212 Q115 217 119 211" stroke="#fffdf5" stroke-width="2.6" stroke-linecap="round"/>
    <rect x="38" y="226" width="12" height="24" rx="4" fill="#e2dbd2" stroke="#9e958d" stroke-width="1.2"/>
    <rect x="56" y="228" width="12" height="22" rx="4" fill="#e2dbd2" stroke="#9e958d" stroke-width="1.2"/>
    <rect x="76" y="226" width="12" height="24" rx="4" fill="#e2dbd2" stroke="#9e958d" stroke-width="1.2"/>
    <path d="M40 190 Q64 184 84 192 L82 216 Q64 222 40 214 Z" fill="#8e1b24" stroke="#c89b3c" stroke-width="1.6"/>
    <path d="M88 182 Q98 179 106 186 L96 196 Z" fill="#8e1b24" stroke="#c89b3c" stroke-width="1.2"/>
    <circle cx="101" cy="195" r="1.8" fill="#3a2d28"/>
  </g>
</svg>
`;

export const FLORAL_WREATH_SVG = `
<svg class="reel-wreath-svg" viewBox="0 0 220 220" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <circle cx="110" cy="110" r="88" stroke="#c89b3c" stroke-width="1.5" stroke-dasharray="4 4" stroke-opacity="0.7"/>
  <circle cx="110" cy="110" r="82" stroke="#b5175d" stroke-width="1.2" stroke-opacity="0.4"/>
  <!-- Accent blossoms around the wreath -->
  <g fill="#c2185b">
    <circle cx="110" cy="22" r="7"/><circle cx="122" cy="25" r="5.5"/><circle cx="98" cy="25" r="5.5"/>
    <circle cx="110" cy="198" r="7"/><circle cx="122" cy="195" r="5.5"/><circle cx="98" cy="195" r="5.5"/>
    <circle cx="24" cy="110" r="6.5"/><circle cx="196" cy="110" r="6.5"/>
    <circle cx="48" cy="48" r="6"/><circle cx="172" cy="48" r="6"/>
    <circle cx="48" cy="172" r="6"/><circle cx="172" cy="172" r="6"/>
  </g>
  <g fill="#f48fb1">
    <circle cx="110" cy="22" r="3"/><circle cx="110" cy="198" r="3"/>
    <circle cx="24" cy="110" r="3"/><circle cx="196" cy="110" r="3"/>
  </g>
</svg>
`;

export const ORNAMENTAL_DIVIDER_HTML = `
<div class="reel-divider" aria-hidden="true">
  <span class="reel-divider-line"></span>
  <img src="./sunflower.webp" alt="" class="reel-divider-flower" />
  <span class="reel-divider-line"></span>
</div>
`;

export const TM_MONOGRAM_SVG = `
<svg class="reel-tm-logo" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="T & M Royal Monogram">
  <defs>
    <linearGradient id="tmGold" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#f4d06f"/>
      <stop offset="50%" stop-color="#c89b3c"/>
      <stop offset="100%" stop-color="#9c6d1b"/>
    </linearGradient>
    <linearGradient id="tmCrimson" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#a81f2b"/>
      <stop offset="100%" stop-color="#6e1118"/>
    </linearGradient>
  </defs>
  <circle cx="60" cy="60" r="52" fill="#fffdf8" fill-opacity="0.72" stroke="url(#tmGold)" stroke-width="2.4"/>
  <circle cx="60" cy="60" r="46" stroke="url(#tmGold)" stroke-width="1" stroke-dasharray="3 3"/>
  <path d="M60 6 L64 14 L60 18 L56 14 Z" fill="url(#tmGold)"/>
  <path d="M60 114 L64 106 L60 102 L56 106 Z" fill="url(#tmGold)"/>
  <text x="41" y="68" text-anchor="middle" font-family="'Cinzel Decorative', Georgia, serif" font-size="34" font-weight="700" fill="url(#tmCrimson)">T</text>
  <text x="60" y="75" text-anchor="middle" font-family="'Great Vibes', Georgia, serif" font-size="22" fill="url(#tmGold)">&amp;</text>
  <text x="79" y="68" text-anchor="middle" font-family="'Cinzel Decorative', Georgia, serif" font-size="34" font-weight="700" fill="url(#tmCrimson)">M</text>
</svg>
`;
