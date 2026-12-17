/**
 * Curated Royal Gujarati Wedding SVG Vector Collection (v6).
 * Ornate 64x64 editorial illustrations with metallic brass/gold gradients
 * and live animated multi-layer flames & glowing embers for Diya and Havan Kund.
 */

export const INDIAN_SVG_COLLECTION = {
  /** Ornate Royal Brass Hanging Lantern with Filigree & Live Flame */
  lantern: `<svg viewBox="0 0 48 68" fill="none" xmlns="http://www.w3.org/2000/svg" class="live-fire-svg">
    <defs>
      <radialGradient id="lanternHalo" cx="50%" cy="54%" r="48%">
        <stop offset="0%" stop-color="#ffd54f" stop-opacity="0.82"/>
        <stop offset="60%" stop-color="#ff9800" stop-opacity="0.28"/>
        <stop offset="100%" stop-color="#ff6b00" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="lanternGold" x1="8" y1="6" x2="40" y2="62" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#faebb2"/>
        <stop offset="35%" stop-color="#d4a43e"/>
        <stop offset="72%" stop-color="#8f5f14"/>
        <stop offset="100%" stop-color="#593707"/>
      </linearGradient>
      <linearGradient id="lanternMaroon" x1="12" y1="12" x2="36" y2="58" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#a62121"/>
        <stop offset="60%" stop-color="#7a1919"/>
        <stop offset="100%" stop-color="#4d0d0d"/>
      </linearGradient>
      <linearGradient id="lanternGlass" x1="24" y1="22" x2="24" y2="48" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#fffdf2"/>
        <stop offset="60%" stop-color="#fff3c4"/>
        <stop offset="100%" stop-color="#ffe082"/>
      </linearGradient>
      <linearGradient id="lanternFlame" x1="24" y1="25" x2="24" y2="45" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#ffffff"/>
        <stop offset="35%" stop-color="#ffe082"/>
        <stop offset="75%" stop-color="#ff8f00"/>
        <stop offset="100%" stop-color="#d84315"/>
      </linearGradient>
    </defs>

    <!-- Suspension Ring & Chain -->
    <circle cx="24" cy="5.5" r="2.6" fill="none" stroke="url(#lanternGold)" stroke-width="1.6"/>
    <line x1="24" y1="8.1" x2="24" y2="14" stroke="url(#lanternGold)" stroke-width="1.8" stroke-linecap="round"/>

    <!-- Ornate Mughal Dome Cap -->
    <path d="M12 20 C14 14.5 19 12.5 24 11 C29 12.5 34 14.5 36 20 Z" fill="url(#lanternMaroon)" stroke="url(#lanternGold)" stroke-width="1.4" stroke-linejoin="round"/>
    <path d="M15.5 18.5 Q24 14 32.5 18.5" stroke="#faebb2" stroke-width="0.9" stroke-dasharray="1.8 2.2" opacity="0.85"/>
    <circle cx="24" cy="10.2" r="1.6" fill="#f4b41a"/>

    <!-- Warm Ambient Glow -->
    <circle cx="24" cy="35" r="16" fill="url(#lanternHalo)" class="live-fire-glow"/>

    <!-- Lantern Body Frame & Glass Window -->
    <path d="M14 20 H34 L31.5 49.5 H16.5 L14 20 Z" fill="url(#lanternGlass)" stroke="url(#lanternGold)" stroke-width="1.5" stroke-linejoin="round"/>
    <line x1="14.6" y1="20.5" x2="17" y2="49" stroke="url(#lanternGold)" stroke-width="1.8"/>
    <line x1="33.4" y1="20.5" x2="31" y2="49" stroke="url(#lanternGold)" stroke-width="1.8"/>
    <line x1="24" y1="20.5" x2="24" y2="25" stroke="#c89b3c" stroke-width="1" opacity="0.6"/>

    <!-- Live Flickering Flame Inside Lantern -->
    <g class="live-flame-outer" style="transform-origin: 24px 44px;">
      <path d="M24 25.5 C27.2 30.5 29.5 35.5 28.5 41 C27.8 44 26 45 24 45 C22 45 20.2 44 19.5 41 C18.5 35.5 20.8 30.5 24 25.5 Z" fill="url(#lanternFlame)"/>
    </g>
    <g class="live-flame-inner" style="transform-origin: 24px 44px;">
      <ellipse cx="24" cy="39.5" rx="2.6" ry="4.5" fill="#fffde7" class="live-flame-core"/>
    </g>

    <!-- Ornate Base & Finial Drop -->
    <path d="M15.5 49.5 H32.5 L24 57.5 L15.5 49.5 Z" fill="url(#lanternMaroon)" stroke="url(#lanternGold)" stroke-width="1.4" stroke-linejoin="round"/>
    <path d="M24 57.5 V62.5" stroke="url(#lanternGold)" stroke-width="1.5" stroke-linecap="round"/>
    <circle cx="24" cy="63.8" r="1.8" fill="#f4b41a"/>
  </svg>`,

  /** Ornate Brass Diya with Live Flickering Flame (Ganesh Sthapana) */
  diya: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" class="live-fire-svg">
    <defs>
      <radialGradient id="diyaGlow" cx="50%" cy="42%" r="50%">
        <stop offset="0%" stop-color="#ffd54f" stop-opacity="0.78"/>
        <stop offset="55%" stop-color="#ff8c1a" stop-opacity="0.28"/>
        <stop offset="100%" stop-color="#ff6b00" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="diyaFlameOuter" x1="32" y1="6" x2="32" y2="31" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#fff176"/>
        <stop offset="45%" stop-color="#ff9800"/>
        <stop offset="100%" stop-color="#d84315"/>
      </linearGradient>
      <linearGradient id="diyaFlameInner" x1="32" y1="13" x2="32" y2="30" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#ffffff"/>
        <stop offset="55%" stop-color="#fff59d"/>
        <stop offset="100%" stop-color="#ffb300"/>
      </linearGradient>
      <linearGradient id="brassBowl" x1="10" y1="34" x2="54" y2="52" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#f7dc88"/>
        <stop offset="42%" stop-color="#c89b3c"/>
        <stop offset="85%" stop-color="#8c5e14"/>
        <stop offset="100%" stop-color="#5e3b09"/>
      </linearGradient>
      <linearGradient id="oilPool" x1="16" y1="35" x2="48" y2="35" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#7a1919"/>
        <stop offset="50%" stop-color="#b73d18"/>
        <stop offset="100%" stop-color="#7a1919"/>
      </linearGradient>
    </defs>

    <!-- Warm Pulsing Ambient Firelight Halo -->
    <circle cx="32" cy="22" r="21" fill="url(#diyaGlow)" class="live-fire-glow"/>

    <!-- Tiny Rising Golden Spark -->
    <circle cx="31" cy="12" r="1.2" fill="#ffe082" class="live-ember live-ember-1"/>
    <circle cx="34" cy="14" r="0.9" fill="#ffab40" class="live-ember live-ember-2"/>

    <!-- Multi-Layer Live Flickering Flame -->
    <g class="live-flame-outer" style="transform-origin: 32px 32px;">
      <path d="M32 6 C32 6 41.5 16.5 41.5 23.5 C41.5 28.8 37.3 32.5 32 32.5 C26.7 32.5 22.5 28.8 22.5 23.5 C22.5 16.5 32 6 32 6 Z" fill="url(#diyaFlameOuter)"/>
    </g>
    <g class="live-flame-inner" style="transform-origin: 32px 32px;">
      <path d="M32 13 C32 13 37.4 20 37.4 24.5 C37.4 27.8 35 30.4 32 30.4 C29 30.4 26.6 27.8 26.6 24.5 C26.6 20 32 13 32 13 Z" fill="url(#diyaFlameInner)"/>
    </g>
    <ellipse cx="32" cy="27.2" rx="2.3" ry="3.4" fill="#ffffff" class="live-flame-core" style="transform-origin: 32px 30px;"/>

    <!-- Cotton Wick -->
    <path d="M32 30.5 V35" stroke="#4a2810" stroke-width="2" stroke-linecap="round"/>

    <!-- Oil Surface -->
    <ellipse cx="32" cy="36" rx="19" ry="4.2" fill="url(#oilPool)" stroke="#e6be5a" stroke-width="1"/>

    <!-- Ornate Carved Brass Diya Body -->
    <path d="M10 36 C12 46.5 20.5 52 32 52 C43.5 52 52 46.5 54 36 C47 39.5 39.5 40.5 32 40.5 C24.5 40.5 17 39.5 10 36 Z" fill="url(#brassBowl)" stroke="#6e3f0d" stroke-width="1.4" stroke-linejoin="round"/>
    <!-- Decorative Filigree Scallops -->
    <path d="M16 41.5 Q24 46 32 46 Q40 46 48 41.5" stroke="#fff4cc" stroke-width="1.2" stroke-linecap="round" opacity="0.8"/>
    <circle cx="23" cy="46.2" r="1.1" fill="#fff4cc"/>
    <circle cx="32" cy="48" r="1.3" fill="#fff4cc"/>
    <circle cx="41" cy="46.2" r="1.1" fill="#fff4cc"/>

    <!-- Pedestal Foot -->
    <path d="M25 52 L21.5 57.5 H42.5 L39 52 Z" fill="url(#brassBowl)" stroke="#6e3f0d" stroke-width="1.3" stroke-linejoin="round"/>
    <line x1="19" y1="58" x2="45" y2="58" stroke="#8c5e14" stroke-width="1.6" stroke-linecap="round"/>
  </svg>`,

  /** Ornate Four-Pillar Gujarati Mandap with Marigold Toran (Mandap Muhurat) */
  mandap: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="mandapRoof" x1="32" y1="8" x2="32" y2="24" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#b82323"/>
        <stop offset="55%" stop-color="#8b1818"/>
        <stop offset="100%" stop-color="#5e0e0e"/>
      </linearGradient>
      <linearGradient id="mandapGold" x1="10" y1="22" x2="54" y2="56" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#f7df8d"/>
        <stop offset="50%" stop-color="#c89b3c"/>
        <stop offset="100%" stop-color="#875d15"/>
      </linearGradient>
    </defs>
    <!-- Kalash Finial at Peak -->
    <circle cx="32" cy="7.5" r="2.6" fill="#f4b41a" stroke="#7a1919" stroke-width="1"/>
    <path d="M32 5 V3.2" stroke="#c89b3c" stroke-width="1.4" stroke-linecap="round"/>
    <!-- Curved Royal Canopy Roof -->
    <path d="M8 23 Q20 18 32 9.5 Q44 18 56 23 Z" fill="url(#mandapRoof)" stroke="#c89b3c" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M16 20 Q24 16 32 11.5 Q40 16 48 20" stroke="#f7df8d" stroke-width="0.9" stroke-dasharray="2 2.5" opacity="0.8"/>
    <!-- Marigold & Mango-Leaf Toran Swags -->
    <path d="M11 23 Q18 30 25 23 Q32 31 39 23 Q46 30 53 23" stroke="#2d5a3c" stroke-width="3.2" stroke-linecap="round"/>
    <path d="M11 23.5 Q18 30.5 25 23.5 Q32 31.5 39 23.5 Q46 30.5 53 23.5" stroke="#f4b41a" stroke-width="2.2" stroke-dasharray="1.5 4.2" stroke-linecap="round"/>
    <!-- Carved Pillars -->
    <rect x="13" y="23" width="3.8" height="29" rx="1" fill="url(#mandapGold)" stroke="#7a1919" stroke-width="1"/>
    <rect x="47.2" y="23" width="3.8" height="29" rx="1" fill="url(#mandapGold)" stroke="#7a1919" stroke-width="1"/>
    <line x1="22" y1="24" x2="22" y2="51" stroke="#c89b3c" stroke-width="1.4" opacity="0.7"/>
    <line x1="42" y1="24" x2="42" y2="51" stroke="#c89b3c" stroke-width="1.4" opacity="0.7"/>
    <!-- Sacred Center Arch & Hanging Bell -->
    <path d="M22 36 Q32 28 42 36" stroke="#c89b3c" stroke-width="1.2" fill="none"/>
    <circle cx="32" cy="34.5" r="2.4" fill="#f4b41a" stroke="#7a1919" stroke-width="0.9"/>
    <!-- Stepped Platform -->
    <rect x="9" y="51" width="46" height="4.2" rx="1.5" fill="url(#mandapGold)" stroke="#7a1919" stroke-width="1.2"/>
    <rect x="6" y="55.2" width="52" height="3.5" rx="1.5" fill="#7a1919" stroke="#c89b3c" stroke-width="1"/>
  </svg>`,

  /** Decorated Mangal Kalash / Matli with Coconut & Mango Leaves (Matli Vadhavna) */
  matli: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="matliPot" cx="42%" cy="38%" r="60%">
        <stop offset="0%" stop-color="#f06a43"/>
        <stop offset="55%" stop-color="#c9361e"/>
        <stop offset="100%" stop-color="#7a1919"/>
      </radialGradient>
      <linearGradient id="mangoLeaf" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#4e8c57"/>
        <stop offset="100%" stop-color="#1f4a2b"/>
      </linearGradient>
    </defs>
    <!-- 5 Auspicious Mango Leaves -->
    <path d="M24 23 C14 14 9 18 14 25 C18 27 22 26 24 23 Z" fill="url(#mangoLeaf)"/>
    <path d="M40 23 C50 14 55 18 50 25 C46 27 42 26 40 23 Z" fill="url(#mangoLeaf)"/>
    <path d="M26 20 C19 9 15 10 19 19 C22 22 25 22 26 20 Z" fill="#3a7346"/>
    <path d="M38 20 C45 9 49 10 45 19 C42 22 39 22 38 20 Z" fill="#3a7346"/>
    <!-- Sacred Coconut -->
    <ellipse cx="32" cy="18.5" rx="7.2" ry="8.5" fill="#8b4e24" stroke="#5c2e12" stroke-width="1.3"/>
    <path d="M28.5 14 Q32 16 35.5 14" stroke="#d49b6a" stroke-width="1" opacity="0.7" stroke-linecap="round"/>
    <!-- Gold Rim & Neck -->
    <path d="M22 24.5 H42 L39.5 29 H24.5 L22 24.5 Z" fill="#f4c542" stroke="#7a1919" stroke-width="1.3" stroke-linejoin="round"/>
    <!-- Rich Terracotta / Kumkum Kalash Body -->
    <path d="M24.5 29 C17 33 14.5 43.5 19.5 51 C22.5 55.2 27 57 32 57 C37 57 41.5 55.2 44.5 51 C49.5 43.5 47 33 39.5 29 H24.5 Z" fill="url(#matliPot)" stroke="#6e1414" stroke-width="1.5"/>
    <!-- Ornamental Gold Mouli Thread & Swastika / Diamond Filigree -->
    <path d="M18.2 39.5 Q32 43 45.8 39.5" stroke="#f7dc88" stroke-width="2" stroke-dasharray="2.5 2.5" stroke-linecap="round"/>
    <path d="M32 43.5 L35.5 47.5 L32 51.5 L28.5 47.5 Z" fill="#f4b41a" stroke="#fff7e1" stroke-width="1"/>
    <circle cx="24" cy="46.5" r="1.3" fill="#fff7e1"/>
    <circle cx="40" cy="46.5" r="1.3" fill="#fff7e1"/>
  </svg>`,

  /** Brass Haldi Urli Bowl with Turmeric Mound & Marigold Petals (Pithi / Haldi) */
  haldi: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="haldiMound" cx="45%" cy="35%" r="60%">
        <stop offset="0%" stop-color="#fff176"/>
        <stop offset="55%" stop-color="#f4b41a"/>
        <stop offset="100%" stop-color="#c97a08"/>
      </radialGradient>
      <linearGradient id="urliBrass" x1="12" y1="28" x2="52" y2="54" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#f8e192"/>
        <stop offset="45%" stop-color="#c89b3c"/>
        <stop offset="100%" stop-color="#7c5210"/>
      </linearGradient>
    </defs>
    <!-- Floating Marigold & Saffron Sparkles -->
    <circle cx="32" cy="11" r="3" fill="#f4b41a" stroke="#d94e32" stroke-width="0.9"/>
    <circle cx="21" cy="15" r="2.1" fill="#ff9800"/>
    <circle cx="43" cy="15" r="2.1" fill="#ff9800"/>
    <circle cx="26" cy="9" r="1.3" fill="#ffd54f"/>
    <circle cx="38" cy="9" r="1.3" fill="#ffd54f"/>
    <!-- Turmeric Paste Mound -->
    <path d="M18 29 C21 19 43 19 46 29 Z" fill="url(#haldiMound)" stroke="#b86b08" stroke-width="1.1"/>
    <!-- Mango Leaf Dipper -->
    <path d="M36 22 C41 15 49 14 48 21 C45 24 40 24 36 22 Z" fill="#2d5a3c" stroke="#1b3b26" stroke-width="0.9"/>
    <!-- Urli Rim -->
    <ellipse cx="32" cy="29.5" rx="20" ry="5.5" fill="#ffd24c" stroke="#7a1919" stroke-width="1.4"/>
    <!-- Brass Urli Bowl -->
    <path d="M12 29.5 C12 44.5 20.5 52 32 52 C43.5 52 52 44.5 52 29.5 C46 33.5 39 35 32 35 C25 35 18 33.5 12 29.5 Z" fill="url(#urliBrass)" stroke="#6e3f0d" stroke-width="1.5"/>
    <path d="M18 39 Q32 44 46 39" stroke="#fff4cc" stroke-width="1.2" stroke-dasharray="2.5 2.5" stroke-linecap="round"/>
    <!-- Urli Base -->
    <path d="M24 52 L21 57 H43 L40 52 Z" fill="url(#urliBrass)" stroke="#6e3f0d" stroke-width="1.3" stroke-linejoin="round"/>
  </svg>`,

  /** Sacred Havan Kund with Live Dancing Multi-Flame Fire & Rising Embers (Grahashanti) */
  havankund: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" class="live-fire-svg">
    <defs>
      <radialGradient id="havanGlow" cx="50%" cy="40%" r="52%">
        <stop offset="0%" stop-color="#ffd54f" stop-opacity="0.82"/>
        <stop offset="55%" stop-color="#ff6f00" stop-opacity="0.34"/>
        <stop offset="100%" stop-color="#d84315" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="havanFlameMain" x1="32" y1="6" x2="32" y2="35" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#fff59d"/>
        <stop offset="38%" stop-color="#ff9800"/>
        <stop offset="82%" stop-color="#e64a19"/>
        <stop offset="100%" stop-color="#b71c1c"/>
      </linearGradient>
      <linearGradient id="havanFlameCore" x1="32" y1="15" x2="32" y2="34" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#ffffff"/>
        <stop offset="55%" stop-color="#ffee58"/>
        <stop offset="100%" stop-color="#ff9100"/>
      </linearGradient>
      <linearGradient id="copperStep1" x1="10" y1="35" x2="54" y2="44" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#f2c46d"/>
        <stop offset="50%" stop-color="#c8832b"/>
        <stop offset="100%" stop-color="#874810"/>
      </linearGradient>
      <linearGradient id="copperStep2" x1="15" y1="44" x2="49" y2="55" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#b33926"/>
        <stop offset="50%" stop-color="#7a1919"/>
        <stop offset="100%" stop-color="#4d0d0d"/>
      </linearGradient>
    </defs>

    <!-- Warm Pulsing Sacred Fire Glow -->
    <circle cx="32" cy="24" r="23" fill="url(#havanGlow)" class="live-fire-glow"/>

    <!-- Rising Glowing Embers / Sparks -->
    <circle cx="25" cy="14" r="1.2" fill="#ffe082" class="live-ember live-ember-1"/>
    <circle cx="33" cy="10" r="1.3" fill="#fff59d" class="live-ember live-ember-2"/>
    <circle cx="40" cy="15" r="1.1" fill="#ffab40" class="live-ember live-ember-3"/>

    <!-- Left Dancing Flame Tongue -->
    <g class="live-flame-left" style="transform-origin: 23px 35px;">
      <path d="M23 16 C27 21 29 26 27.5 32.5 C26.5 35 20.5 35 19.5 32 C18 27 20 21 23 16 Z" fill="url(#havanFlameMain)" opacity="0.92"/>
    </g>

    <!-- Right Dancing Flame Tongue -->
    <g class="live-flame-right" style="transform-origin: 41px 35px;">
      <path d="M41 17 C44.5 22 46 27 44.5 32.5 C43.5 35 37.5 35 36.5 32 C35.5 26.5 37.5 21.5 41 17 Z" fill="url(#havanFlameMain)" opacity="0.92"/>
    </g>

    <!-- Center Tall Sacred Agni Flame -->
    <g class="live-flame-outer" style="transform-origin: 32px 35px;">
      <path d="M32 6.5 C36.5 13 42.5 19.5 41 28 C40 33 36.5 35.5 32 35.5 C27.5 35.5 24 33 23 28 C21.5 19.5 27.5 13 32 6.5 Z" fill="url(#havanFlameMain)"/>
    </g>
    <g class="live-flame-inner" style="transform-origin: 32px 35px;">
      <path d="M32 15.5 C35 20 37.8 24 36.8 29.5 C36 32.5 34.2 34.2 32 34.2 C29.8 34.2 28 32.5 27.2 29.5 C26.2 24 29 20 32 15.5 Z" fill="url(#havanFlameCore)"/>
    </g>
    <ellipse cx="32" cy="31.2" rx="3.2" ry="3.8" fill="#ffffff" class="live-flame-core" style="transform-origin: 32px 34px;"/>

    <!-- Crossed Sacred Samidha Wood Logs -->
    <line x1="17" y1="35" x2="47" y2="33" stroke="#5e2c0e" stroke-width="3.2" stroke-linecap="round"/>
    <line x1="17" y1="33" x2="47" y2="35" stroke="#7c3b14" stroke-width="3" stroke-linecap="round"/>

    <!-- Stepped Copper & Maroon Havan Kund Altar -->
    <path d="M9 35.5 H55 L50.5 44 H13.5 L9 35.5 Z" fill="url(#copperStep1)" stroke="#6e3f0d" stroke-width="1.4" stroke-linejoin="round"/>
    <path d="M14.5 44 H49.5 L45.5 52.5 H18.5 L14.5 44 Z" fill="url(#copperStep2)" stroke="#c89b3c" stroke-width="1.3" stroke-linejoin="round"/>
    <rect x="19" y="52.5" width="26" height="4.5" rx="1.5" fill="url(#copperStep1)" stroke="#6e3f0d" stroke-width="1.3"/>
    <!-- Gold Center Emblem on Altar -->
    <path d="M32 45.8 L34.5 48.3 L32 50.8 L29.5 48.3 Z" fill="#f4b41a"/>
  </svg>`,

  /** Royal Gujarati Festive Brass Thali (Bhojan Samarambh) */
  thali: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="thaliPlate" cx="45%" cy="40%" r="55%">
        <stop offset="0%" stop-color="#fffdf5"/>
        <stop offset="70%" stop-color="#f7e5b4"/>
        <stop offset="100%" stop-color="#c89b3c"/>
      </radialGradient>
    </defs>
    <!-- Ornate Outer Brass Thali -->
    <circle cx="32" cy="32" r="24" fill="url(#thaliPlate)" stroke="#8c5e14" stroke-width="1.8"/>
    <circle cx="32" cy="32" r="20.2" stroke="#7a1919" stroke-width="1" stroke-dasharray="2.5 2.5" opacity="0.65"/>
    <!-- 3 Katori Bowls (Dal, Kadhi, Sabzi) -->
    <circle cx="23" cy="22.5" r="5.2" fill="#f4b41a" stroke="#7a1919" stroke-width="1.3"/>
    <circle cx="23" cy="22.5" r="2.2" fill="#fff7e1" opacity="0.5"/>
    <circle cx="32" cy="19" r="4.6" fill="#d94e32" stroke="#7a1919" stroke-width="1.3"/>
    <circle cx="41" cy="22.5" r="5.2" fill="#2d5a3c" stroke="#7a1919" stroke-width="1.3"/>
    <!-- Golden Puris / Rotli & Sweet Ladoo -->
    <circle cx="24.5" cy="37" r="6.8" fill="#f7d386" stroke="#b37b24" stroke-width="1.3"/>
    <circle cx="24.5" cy="37" r="4.2" fill="#fce4a8"/>
    <circle cx="39.5" cy="37.5" r="4.8" fill="#ff9800" stroke="#a64b00" stroke-width="1.2"/>
    <circle cx="39.5" cy="37.5" r="1.4" fill="#fff3c4"/>
    <!-- Saffron Rice Center -->
    <ellipse cx="32" cy="45.5" rx="6.5" ry="3.5" fill="#fffdf8" stroke="#c89b3c" stroke-width="1.1"/>
  </svg>`,

  /** Royal Shehnai & Festive Musical Notes (Jaan Prasthan / Baraat) */
  shehnai: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="shehnaiBody" x1="12" y1="50" x2="48" y2="16" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#8c1e1e"/>
        <stop offset="50%" stop-color="#c89b3c"/>
        <stop offset="100%" stop-color="#fae08c"/>
      </linearGradient>
    </defs>
    <!-- Festive Sparkles & Sound Waves -->
    <path d="M46 12 Q52 14 53 20" stroke="#f4b41a" stroke-width="2" stroke-linecap="round"/>
    <path d="M49 8 Q57 11 58 19" stroke="#d94e32" stroke-width="1.6" stroke-linecap="round" opacity="0.8"/>
    <circle cx="43" cy="10" r="1.8" fill="#f4b41a"/>
    <!-- Shehnai Horn Tube -->
    <path d="M13 48 L36 20 L44 28 L17 52 L13 48 Z" fill="url(#shehnaiBody)" stroke="#6e1414" stroke-width="1.6" stroke-linejoin="round"/>
    <!-- Flared Brass Bell -->
    <path d="M35 19 C40 15 49 24 45 29" fill="#f4b41a" stroke="#7a1919" stroke-width="1.6" stroke-linecap="round"/>
    <!-- Finger Holes -->
    <circle cx="24" cy="38.5" r="1.6" fill="#5e0e0e"/>
    <circle cx="28.5" cy="33.5" r="1.6" fill="#5e0e0e"/>
    <circle cx="33" cy="28.5" r="1.6" fill="#5e0e0e"/>
    <!-- Reed Mouthpiece -->
    <path d="M9 53 L14.5 48.5" stroke="#7a1919" stroke-width="2.6" stroke-linecap="round"/>
    <!-- Festive Silk Tassel -->
    <path d="M29 39 Q34 45 31 51" stroke="#d94e32" stroke-width="2" stroke-linecap="round"/>
    <circle cx="31" cy="52" r="2.2" fill="#f4b41a" stroke="#7a1919" stroke-width="0.8"/>
  </svg>`,

  /** Sacred Varmala Floral Garlands & Hast Melap Knot (Hast Melap) */
  hastmelap: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <!-- Intertwined Royal Rose & Marigold Varmala Rings -->
    <circle cx="25" cy="34" r="13.5" stroke="#c9361e" stroke-width="3.6" stroke-dasharray="4 2.5"/>
    <circle cx="39" cy="34" r="13.5" stroke="#f4b41a" stroke-width="3.6" stroke-dasharray="4 2.5"/>
    <circle cx="25" cy="34" r="9.5" stroke="#7a1919" stroke-width="1.2" opacity="0.7"/>
    <circle cx="39" cy="34" r="9.5" stroke="#c89b3c" stroke-width="1.2" opacity="0.8"/>
    <!-- Sacred Central Gathbandhan Knot -->
    <circle cx="32" cy="34" r="4.5" fill="#7a1919" stroke="#f7dc88" stroke-width="1.5"/>
    <circle cx="32" cy="34" r="1.8" fill="#f4b41a"/>
    <!-- Auspicious Golden Star Above -->
    <path d="M32 9 L34.2 14.5 L39.8 16.5 L34.2 18.5 L32 24 L29.8 18.5 L24.2 16.5 L29.8 14.5 Z" fill="#f4b41a" stroke="#c89b3c" stroke-width="0.9"/>
    <circle cx="22" cy="14" r="1.3" fill="#d94e32"/>
    <circle cx="42" cy="14" r="1.3" fill="#d94e32"/>
  </svg>`,
} as const;

export type IndianSvgKey = keyof typeof INDIAN_SVG_COLLECTION;
