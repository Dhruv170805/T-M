import './reelStage.css';
import { ORNAMENTAL_DIVIDER_HTML } from './reelPalaceSvg';

export const REEL_DURATION_MS = 44000;

export const REEL_SCENE_RANGES = [
  { index: 0, label: '1', name: 'Welcome', start: 0, end: 8500, snapshotMs: 6800 },
  { index: 1, label: '2', name: 'Couple & Date', start: 8500, end: 16500, snapshotMs: 15000 },
  { index: 2, label: '3', name: 'Day 1', start: 16500, end: 23500, snapshotMs: 22200 },
  { index: 3, label: '4', name: 'Day 2', start: 23500, end: 30000, snapshotMs: 28800 },
  { index: 4, label: '5', name: 'Family & Blessings', start: 30000, end: 37500, snapshotMs: 36200 },
  { index: 5, label: '6', name: 'Tahuko & Closing', start: 37500, end: 44000, snapshotMs: 43200 },
] as const;

export interface ReelController {
  open: (autoPlay?: boolean) => void;
  close: () => void;
  play: () => void;
  pause: () => void;
  restart: () => void;
  seek: (ms: number) => void;
  goToScene: (sceneIndex: number) => void;
  isOpen: () => boolean;
  getDurationMs: () => number;
}

declare global {
  interface Window {
    __REEL_CONTROLLER__?: ReelController;
  }
}

function clamp01(val: number): number {
  return Math.max(0, Math.min(1, val));
}

function easeOutCubic(t: number): number {
  const x = clamp01(t);
  return 1 - Math.pow(1 - x, 3);
}

function fadeWindow(timeMs: number, inStart: number, inEnd: number, outStart: number, outEnd: number): number {
  if (timeMs < inStart || timeMs > outEnd) return 0;
  if (timeMs < inEnd) return easeOutCubic((timeMs - inStart) / (inEnd - inStart));
  if (timeMs > outStart) return 1 - easeOutCubic((timeMs - outStart) / (outEnd - outStart));
  return 1;
}

function typeProgress(text: string, timeMs: number, startMs: number, durationMs: number): string {
  if (timeMs <= startMs) return '';
  const p = clamp01((timeMs - startMs) / durationMs);
  const count = Math.floor(text.length * p);
  return text.slice(0, count);
}

function buildReelHtml(): string {
  return `
    <div class="reel-top-bar">
      <button id="reel-back-btn" type="button" class="reel-pill-btn">
        <span aria-hidden="true">&larr;</span>
        <span>Scroll Invite</span>
      </button>
      <span class="text-xs font-semibold tracking-wider uppercase text-amber-200/90">
        Tejas &amp; Mouli &bull; 9:16 Reel
      </span>
      <button id="reel-audio-btn" type="button" class="reel-pill-btn" aria-label="Toggle music">
        <span id="reel-audio-label">Music</span>
      </button>
    </div>

    <div class="reel-stage" id="reel-stage" style="container-type: inline-size;">
      <img src="./reel-backdrop.webp" alt="" aria-hidden="true" class="reel-backdrop-img" />

      <img src="./reel-lantern.webp" alt="" aria-hidden="true" class="reel-lantern-img reel-lantern-1" />
      <img src="./reel-lantern.webp" alt="" aria-hidden="true" class="reel-lantern-img reel-lantern-2" />
      <img src="./reel-lantern.webp" alt="" aria-hidden="true" class="reel-lantern-img reel-lantern-3" />
      <img src="./reel-lantern.webp" alt="" aria-hidden="true" class="reel-lantern-img reel-lantern-4" />

      <img src="./reel-bougainvillea-tr.webp" alt="" aria-hidden="true" class="reel-foliage-tr" />
      <img src="./reel-bougainvillea-tl.webp" alt="" aria-hidden="true" class="reel-foliage-ml" />

      <img src="./reel-palace.webp" alt="" aria-hidden="true" class="reel-palace-img" id="reel-palace" />
      <img src="./reel-elephant.webp" alt="" aria-hidden="true" class="reel-elephant-img reel-elephant-left" id="reel-elephant-left" />
      <img src="./reel-elephant.webp" alt="" aria-hidden="true" class="reel-elephant-img reel-elephant-right" id="reel-elephant-right" />

      <!-- Ganesha Motif at Arch Apex -->
      <div class="reel-ganesha-wrap" id="reel-ganesha">
        <img src="./ganpati-lineart.webp" alt="Lord Ganesha" class="reel-ganesha-img" />
      </div>

      <!-- Couple inside Central Mandap -->
      <div class="reel-couple-wrap" id="reel-couple">
        <img src="./couple-reel.webp" alt="Tejas &amp; Mouli" class="reel-couple-img" />
      </div>

      <!-- 5 Animated Scenes -->
      <div class="reel-content-layer">
        <!-- SCENE 1: Welcome & Couple Intro -->
        <section class="reel-scene" data-reel-scene="0">
          <div data-anim="s1-logo" style="width: 13cqw; height: 16cqw; margin-bottom: 0.8cqw; display: flex; align-items: center; justify-content: center;">
            <img src="./reel-tm-logo.webp" alt="Tejas &amp; Mouli Monogram" class="reel-tm-animated" style="width: 100%; height: 100%; object-fit: contain;" />
          </div>
          <p data-anim="s1-invocation" class="reel-script" style="font-size: 4.5cqw;">|| Shri Ganeshaya Namah ||</p>
          <p data-anim="s1-kicker" class="reel-sans-caps" style="font-size: 2.05cqw; color: #b5175d; margin-top: 1.1cqw;">
            Shubh Vivah Invitation
          </p>
          <p data-anim="s1-grace" class="reel-serif-caps" style="font-size: 1.95cqw; margin-top: 0.9cqw; line-height: 1.45; max-width: 94%;">
            With the boundless grace of<br />Shri Vihod Mataji, join us to celebrate
          </p>

          <div data-anim="s1-wreath" class="reel-wreath-box">
            <img src="./reel-wreath.webp" alt="" aria-hidden="true" class="reel-wreath-img" />
            <span data-anim="s1-name1" class="reel-script" style="font-size: 7.2cqw; position: relative; z-index: 2;">Tejas</span>
            <span data-anim="s1-amp" class="reel-script" style="font-size: 4.6cqw; color: #b5175d; position: relative; z-index: 2; margin: -0.8cqw 0;">&amp;</span>
            <span data-anim="s1-name2" class="reel-script" style="font-size: 7.2cqw; position: relative; z-index: 2;">Mouli</span>
          </div>
        </section>

        <!-- SCENE 2: Lineage & Wedding Date -->
        <section class="reel-scene" data-reel-scene="1">
          <p class="reel-script" style="font-size: 7.4cqw;" data-type-target="s2-groom" data-full="Tejas"></p>
          <p class="reel-sans-caps" style="font-size: 2.05cqw; color: #8e1b24; margin-top: 0.6cqw;" data-type-target="s2-groom-rel1" data-full="S/O SMT. JIGISHABEN &amp;"></p>
          <p class="reel-sans-caps" style="font-size: 1.95cqw; color: #8e1b24; margin-top: 0.25cqw; white-space: nowrap;" data-type-target="s2-groom-rel2" data-full="DR. RAJESHKUMAR PRABHUDAS PATEL"></p>
          <p class="reel-serif-caps" style="font-size: 2cqw; color: #5a443e; margin-top: 0.4cqw;" data-type-target="s2-groom-city" data-full="KANBHAIPURA (CURRENTLY IN ODE)"></p>

          <p data-anim="s2-amp" class="reel-script" style="font-size: 5.4cqw; color: #b5175d; margin: 1.2cqw 0;">&amp;</p>

          <p class="reel-script" style="font-size: 7.4cqw;" data-type-target="s2-bride" data-full="Mouli"></p>
          <p class="reel-sans-caps" style="font-size: 2.05cqw; color: #8e1b24; margin-top: 0.6cqw;" data-type-target="s2-bride-rel1" data-full="D/O SMT. HEENABEN &amp;"></p>
          <p class="reel-sans-caps" style="font-size: 1.95cqw; color: #8e1b24; margin-top: 0.25cqw; white-space: nowrap;" data-type-target="s2-bride-rel2" data-full="SHRI CHIRAGBHAI VITTHALBHAI PATEL"></p>
          <p class="reel-serif-caps" style="font-size: 2cqw; color: #5a443e; margin-top: 0.4cqw;" data-type-target="s2-bride-city" data-full="SAYAMA (CURRENTLY IN ANAND)"></p>

          <div data-anim="s2-date" class="reel-date-lockup" style="margin-top: 3.5cqw;">
            <span class="reel-serif-caps" style="font-size: 3.4cqw; color: #8e1b24;">FEBRUARY</span>
            <div class="reel-date-middle">
              <span class="reel-date-rule"></span>
              <span class="reel-sans-caps" style="font-size: 2.5cqw;">TUESDAY &bull; 02 &bull; 6:00 PM</span>
              <span class="reel-date-rule"></span>
            </div>
            <span class="reel-display" style="font-size: 4.5cqw;">2027</span>
          </div>
        </section>

        <!-- SCENE 3: Day 1 - Manglik Prasango -->
        <section class="reel-scene" data-reel-scene="2">
          <p data-anim="s3-day" class="reel-sans-caps" style="font-size: 2.3cqw; color: #b5175d;">
            Day 1 &bull; Monday, 1st Feb 2027
          </p>
          <h2 data-anim="s3-title" class="reel-display" style="font-size: 5.1cqw; margin-top: 0.8cqw;">
            Manglik Prasango
          </h2>
          <p data-anim="s3-samvat" class="reel-serif-caps" style="font-size: 2.1cqw; color: #5a443e; margin-top: 0.4cqw;">
            Samvat 2083, Paush Vad-10
          </p>
          ${ORNAMENTAL_DIVIDER_HTML}

          <div class="reel-ceremony-list">
            <div data-anim="s3-c1" class="reel-ceremony-item">
              <span class="reel-serif-caps" style="font-size: 2.55cqw; color: #8e1b24;">Ganesh Sthapana</span>
              <span class="reel-sans-caps" style="font-size: 2.2cqw;">3:00 PM</span>
            </div>
            <div data-anim="s3-c2" class="reel-ceremony-item">
              <span class="reel-serif-caps" style="font-size: 2.55cqw; color: #8e1b24;">Mandap Muhurat</span>
              <span class="reel-sans-caps" style="font-size: 2.2cqw;">3:00 PM</span>
            </div>
            <div data-anim="s3-c3" class="reel-ceremony-item">
              <span class="reel-serif-caps" style="font-size: 2.55cqw; color: #8e1b24;">Matli Vadhavna</span>
              <span class="reel-sans-caps" style="font-size: 2.2cqw;">3:30 PM</span>
            </div>
            <div data-anim="s3-c4" class="reel-ceremony-item">
              <span class="reel-serif-caps" style="font-size: 2.55cqw; color: #8e1b24;">Pithi / Haldi</span>
              <span class="reel-sans-caps" style="font-size: 2.2cqw;">4:00 PM</span>
            </div>
            <div data-anim="s3-c5" class="reel-ceremony-item">
              <span class="reel-serif-caps" style="font-size: 2.55cqw; color: #8e1b24;">Grahashanti</span>
              <span class="reel-sans-caps" style="font-size: 2.2cqw;">4:30 PM</span>
            </div>
            <div data-anim="s3-c6" class="reel-ceremony-item">
              <span class="reel-serif-caps" style="font-size: 2.55cqw; color: #8e1b24;">Bhojan Samarambh</span>
              <span class="reel-sans-caps" style="font-size: 2.2cqw;">6:30 PM</span>
            </div>
          </div>

          <p data-anim="s3-venue" class="reel-sans-caps" style="font-size: 2.05cqw; margin-top: 2.2cqw; line-height: 1.45;">
            Venue: Matrushree Sanskrutik Kendra, Ode
          </p>
        </section>

        <!-- SCENE 4: Day 2 - Shubh Vivah -->
        <section class="reel-scene" data-reel-scene="3">
          <p data-anim="s4-day" class="reel-sans-caps" style="font-size: 2.4cqw; color: #b5175d;">
            Day 2 &bull; Tuesday, 2nd Feb 2027
          </p>
          <h2 data-anim="s4-title" class="reel-display" style="font-size: 5.8cqw; margin-top: 1cqw;">
            Shubh Vivah
          </h2>
          <p data-anim="s4-samvat" class="reel-serif-caps" style="font-size: 2.2cqw; color: #5a443e; margin-top: 0.5cqw;">
            Samvat 2083, Paush Vad-11
          </p>
          ${ORNAMENTAL_DIVIDER_HTML}

          <div data-anim="s4-b1" style="margin-top: 2.2cqw;">
            <p class="reel-script" style="font-size: 6.2cqw;">Jaan Prasthan / Baraat</p>
            <p class="reel-serif-caps" style="font-size: 2.6cqw; margin-top: 0.4cqw;">3:00 PM &bull; From Residence, Ode</p>
          </div>

          <div data-anim="s4-div">${ORNAMENTAL_DIVIDER_HTML}</div>

          <div data-anim="s4-b2" style="margin-top: 1.4cqw;">
            <p class="reel-script" style="font-size: 6.6cqw;">Hast Melap</p>
            <p class="reel-serif-caps" style="font-size: 2.6cqw; margin-top: 0.4cqw;">6:00 PM &bull; The Sacred Union</p>
          </div>

          <p data-anim="s4-venue" class="reel-sans-caps" style="font-size: 2.15cqw; margin-top: 3.6cqw; line-height: 1.5; max-width: 92%;">
            Venue: Umang Party Plot, near Chikhodra Chokdi, Anand
          </p>
        </section>

        <!-- SCENE 5: Aashirvachan, Nimantrak & Mosalu (All in One Page) -->
        <section class="reel-scene" data-reel-scene="4">
          <p data-anim="s5-aashirvad-lbl" class="reel-sans-caps" style="font-size: 1.8cqw; color: #b5175d; width: 100%; text-align: center;">
            Aashirvachan
          </p>
          <p data-anim="s5-aashirvad" class="reel-serif-caps" style="font-size: 1.85cqw; color: #8e1b24; margin-top: 0.2cqw; line-height: 1.25; width: 100%; text-align: center;">
            Late Jasuben &amp;<br />Late Dr. Prabhudas Bakorbhai Patel
          </p>
          <p data-anim="s5-aashirvad-msg" class="reel-serif-caps" style="font-size: 1.68cqw; font-style: italic; text-transform: none; letter-spacing: 0.02em; color: #5a443e; margin-top: 0.2cqw; line-height: 1.28; width: 100%; text-align: center;">
            Forever guiding and showering blessings upon this sacred union.
          </p>

          <div data-anim="s5-div1" style="width: 100%; margin: 0.2cqw 0;">${ORNAMENTAL_DIVIDER_HTML}</div>

          <p data-anim="s5-nim-lbl" class="reel-sans-caps" style="font-size: 1.85cqw; color: #b5175d;">
            Nimantrak
          </p>
          <p data-anim="s5-nim-fam" class="reel-serif-caps" style="font-size: 1.95cqw; color: #8e1b24; margin-top: 0.2cqw;">
            Family of Late Dr. Prabhudas Bakorbhai Patel
          </p>
          <div data-anim="s5-nim-list" class="reel-serif-caps" style="font-size: 1.85cqw; line-height: 1.32; margin-top: 0.3cqw; color: #3a2d28; text-transform: none; letter-spacing: 0.02em;">
            <p>Dr. Rajeshkumar Prabhudas Patel</p>
            <p>Jigishaben Rajeshkumar Patel</p>
            <p>Dr. Mihirkumar Rajeshkumar Patel</p>
            <p>Kajalben Mihirkumar Patel</p>
            <p style="font-size: 1.75cqw; color: #8e1b24; margin-top: 0.25cqw;">Residence: 3254, Budheshwar Society, Ode</p>
          </div>

          <div data-anim="s5-div2" style="width: 100%; margin: 0.2cqw 0;">${ORNAMENTAL_DIVIDER_HTML}</div>

          <p data-anim="s5-mos-lbl" class="reel-sans-caps" style="font-size: 1.85cqw; color: #b5175d;">
            Mosalu
          </p>
          <p data-anim="s5-mos-fam" class="reel-serif-caps" style="font-size: 1.95cqw; color: #8e1b24; margin-top: 0.2cqw;">
            Family of Late Fulabhai Mathurbhai Patel
          </p>
          <div data-anim="s5-mos-list" class="reel-serif-caps" style="font-size: 1.85cqw; line-height: 1.32; margin-top: 0.3cqw; color: #3a2d28; text-transform: none; letter-spacing: 0.02em;">
            <p>Shri Ishwarbhai Motibhai Patel</p>
            <p>Smt. Sonalben &amp; Shri Keturbhai Ishwarbhai Patel</p>
            <p>Charvi &amp; Jeet Keturbhai Patel</p>
            <p style="font-size: 1.7cqw; color: #6a524c;">(Piplav, currently in Surat)</p>
          </div>
        </section>

        <!-- SCENE 6: Tahuko & No-Gifts Blessings -->
        <section class="reel-scene" data-reel-scene="5">
          <p data-anim="s6-tahuko-lbl" class="reel-sans-caps" style="font-size: 2.15cqw; color: #b5175d;">
            Tahuko
          </p>
          <p data-anim="s6-tahuko" class="reel-serif-caps" style="font-size: 2.2cqw; font-style: italic; text-transform: none; letter-spacing: 0.03em; line-height: 1.48; max-width: 94%; color: #4a2a2a; margin-top: 1cqw;">
            &ldquo;Our beloved Uncle&rsquo;s wedding has arrived, bringing a treasure of joy! Come, all dear ones, grace this auspicious celebration and bless our dear Uncle &amp; Aunt.&rdquo;
          </p>
          <p data-anim="s6-kids" class="reel-sans-caps" style="font-size: 2cqw; color: #8e1b24; margin-top: 1.1cqw;">
            &mdash; Pranika, Shrivi &amp; Siya &mdash;
          </p>

          <div data-anim="s6-div" style="width: 100%; margin: 1.5cqw 0;">${ORNAMENTAL_DIVIDER_HTML}</div>

          <p data-anim="s6-nogifts" class="reel-serif-caps" style="font-size: 2.25cqw; color: #8e1b24; text-transform: none; letter-spacing: 0.02em; line-height: 1.4; max-width: 92%;">
            &ldquo;Chandlo and gifts are not accepted; please forgive us.&rdquo;
          </p>
          <p class="reel-script" style="font-size: 4.8cqw; margin-top: 1.6cqw;" data-type-target="s6-closing" data-full="Your presence is our most precious gift"></p>
          <div data-anim="s6-logo" style="width: 11.5cqw; height: 14cqw; margin-top: 1.2cqw; display: flex; align-items: center; justify-content: center;">
            <img src="./reel-tm-logo.webp" alt="Tejas &amp; Mouli Monogram" class="reel-tm-animated" style="width: 100%; height: 100%; object-fit: contain;" />
          </div>
        </section>
      </div>
    </div>

    <!-- Interactive Player Chrome -->
    <div class="reel-chrome">
      <div id="reel-progress-track" class="reel-progress-track" role="slider" aria-label="Reel progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
        <div id="reel-progress-fill" class="reel-progress-fill"></div>
      </div>
      <div class="reel-controls-row">
        <div class="flex items-center gap-2">
          <button id="reel-play-btn" type="button" class="reel-pill-btn">Pause</button>
          <button id="reel-restart-btn" type="button" class="reel-pill-btn">Restart</button>
        </div>
        <div class="reel-scene-dots" id="reel-scene-dots">
          ${REEL_SCENE_RANGES.map(
            (s) =>
              `<button type="button" class="reel-scene-dot" data-jump-scene="${s.index}" title="${s.name}">${s.label}</button>`
          ).join('')}
        </div>
      </div>
    </div>
  `;
}

export function initReelMode(options?: {
  onToggleAudio?: () => void;
  isAudioPlaying?: () => boolean;
  classicUrl?: string;
}): ReelController {
  const root = document.getElementById('reel-mode-root');
  if (!root) {
    throw new Error('#reel-mode-root element not found in index.html');
  }

  root.innerHTML = buildReelHtml();

  const stage = root.querySelector<HTMLElement>('#reel-stage')!;
  const coupleEl = root.querySelector<HTMLElement>('#reel-couple')!;
  const ganeshaEl = root.querySelector<HTMLElement>('#reel-ganesha')!;
  const palaceImg = root.querySelector<HTMLElement>('#reel-palace');
  const leftElephant = root.querySelector<HTMLElement>('#reel-elephant-left');
  const rightElephant = root.querySelector<HTMLElement>('#reel-elephant-right');
  const foliageTr = root.querySelector<HTMLElement>('.reel-foliage-tr');
  const foliageMl = root.querySelector<HTMLElement>('.reel-foliage-ml');
  const lanterns = Array.from(root.querySelectorAll<HTMLElement>('.reel-lantern-img'));

  const sceneEls = Array.from(root.querySelectorAll<HTMLElement>('[data-reel-scene]'));
  const animEls = new Map<string, HTMLElement>();
  root.querySelectorAll<HTMLElement>('[data-anim]').forEach((el) => {
    if (el.dataset.anim) animEls.set(el.dataset.anim, el);
  });

  const typeEls = Array.from(root.querySelectorAll<HTMLElement>('[data-type-target]'));

  const progressTrack = root.querySelector<HTMLElement>('#reel-progress-track')!;
  const progressFill = root.querySelector<HTMLElement>('#reel-progress-fill')!;
  const playBtn = root.querySelector<HTMLButtonElement>('#reel-play-btn')!;
  const restartBtn = root.querySelector<HTMLButtonElement>('#reel-restart-btn')!;
  const backBtn = root.querySelector<HTMLButtonElement>('#reel-back-btn')!;
  const audioBtn = root.querySelector<HTMLButtonElement>('#reel-audio-btn')!;
  const audioLabel = root.querySelector<HTMLElement>('#reel-audio-label')!;
  const sceneDots = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-jump-scene]'));

  let currentTimeMs = 0;
  let playing = false;
  let rafId = 0;
  let lastFrameTs = 0;

  const setAnim = (key: string, opacity: number, translateY = 0, scale = 1): void => {
    const el = animEls.get(key);
    if (!el) return;
    el.style.opacity = String(clamp01(opacity));
    el.style.transform = `translate3d(0, ${translateY}px, 0) scale(${scale})`;
  };

  const renderAtTime = (timeMs: number): void => {
    currentTimeMs = Math.max(0, Math.min(REEL_DURATION_MS, timeMs));

    // Progress bar & scene indicator
    const pct = (currentTimeMs / REEL_DURATION_MS) * 100;
    progressFill.style.width = `${pct.toFixed(2)}%`;
    progressTrack.setAttribute('aria-valuenow', String(Math.round(pct)));

    const activeScene =
      REEL_SCENE_RANGES.find((s) => currentTimeMs >= s.start && currentTimeMs < s.end) ??
      REEL_SCENE_RANGES[REEL_SCENE_RANGES.length - 1];

    sceneEls.forEach((el, idx) => {
      el.classList.toggle('is-active', idx === activeScene.index);
    });

    sceneDots.forEach((dot, idx) => {
      dot.classList.toggle('is-current', idx === activeScene.index);
    });

    // Architectural build-in (0 - 1800ms) + subtle scene transition breathing
    const stageBuild = easeOutCubic(currentTimeMs / 1600);
    const coupleOpacity = stageBuild;
    const coupleLift = (1 - stageBuild) * 26;
    coupleEl.style.opacity = String(coupleOpacity);
    coupleEl.style.transform = `translate3d(-50%, ${coupleLift}px, 0)`;

    if (palaceImg) {
      palaceImg.style.opacity = String(easeOutCubic((currentTimeMs - 150) / 1400));
    }
    if (leftElephant) {
      const e1 = easeOutCubic((currentTimeMs - 400) / 1400);
      const bob1 = Math.sin(currentTimeMs * 0.0024) * 2.5 * e1;
      const nod1 = Math.sin(currentTimeMs * 0.0019) * 1.6 * e1;
      leftElephant.style.opacity = String(e1);
      leftElephant.style.transformOrigin = 'bottom center';
      leftElephant.style.transform = `translate3d(${(1 - e1) * -36}px, ${bob1}px, 0) rotate(${nod1}deg)`;
    }
    if (rightElephant) {
      const e2 = easeOutCubic((currentTimeMs - 400) / 1400);
      const bob2 = Math.sin(currentTimeMs * 0.0024 + 1.4) * 2.5 * e2;
      const nod2 = Math.sin(currentTimeMs * 0.0019 + 1.4) * 1.6 * e2;
      rightElephant.style.opacity = String(e2);
      rightElephant.style.transformOrigin = 'bottom center';
      rightElephant.style.transform = `scaleX(-1) translate3d(${(1 - e2) * -36}px, ${bob2}px, 0) rotate(${nod2}deg)`;
    }

    // Gentle breeze sway on side bougainvillea branches & hanging brass lanterns
    if (foliageTr) {
      const swayTr = Math.sin(currentTimeMs * 0.0018) * 2.4;
      const bobTr = Math.cos(currentTimeMs * 0.0014) * 2;
      foliageTr.style.transformOrigin = 'top right';
      foliageTr.style.transform = `translate3d(0, ${bobTr}px, 0) rotate(${swayTr}deg)`;
    }
    if (foliageMl) {
      const swayMl = Math.sin(currentTimeMs * 0.0016 + 1.1) * 2.2;
      const bobMl = Math.cos(currentTimeMs * 0.0013 + 0.7) * 2;
      foliageMl.style.transformOrigin = 'center left';
      foliageMl.style.transform = `translate3d(0, ${bobMl}px, 0) rotate(${swayMl}deg)`;
    }
    lanterns.forEach((lantern, idx) => {
      const swayL = Math.sin(currentTimeMs * 0.0015 + idx * 0.85) * 1.8;
      lantern.style.transform = `rotate(${swayL}deg)`;
    });

    // Ganesha apex motif appears from Scene 2 onward (8500ms -> 38000ms)
    const ganeshaIn = currentTimeMs >= 8500 ? easeOutCubic((currentTimeMs - 8500) / 700) : 0;
    const ganeshaFloat = Math.sin(currentTimeMs * 0.0022) * 3;
    ganeshaEl.style.opacity = String(ganeshaIn);
    ganeshaEl.style.transform = `translate3d(-50%, ${(1 - ganeshaIn) * -14 + ganeshaFloat}px, 0)`;

    // Scene 1 animations (0 - 8500ms)
    const s1OutStart = 7800;
    const s1OutEnd = 8500;
    const s1Logo = fadeWindow(currentTimeMs, 350, 1200, s1OutStart, s1OutEnd);
    const s1LogoPulse = 1 + 0.04 * Math.sin(currentTimeMs * 0.0035);
    const s1LogoTilt = Math.sin(currentTimeMs * 0.0022) * 2.8;
    const s1LogoEl = animEls.get('s1-logo');
    if (s1LogoEl) {
      s1LogoEl.style.opacity = String(clamp01(s1Logo));
      s1LogoEl.style.transform = `translate3d(0, ${(1 - s1Logo) * -10}px, 0) scale(${(0.7 + 0.3 * s1Logo) * s1LogoPulse}) rotate(${(1 - s1Logo) * -12 + s1LogoTilt}deg)`;
      s1LogoEl.style.filter = `drop-shadow(0 3px ${8 + 6 * Math.sin(currentTimeMs * 0.004)}px rgba(200, 155, 60, 0.45))`;
    }
    const s1Inv = fadeWindow(currentTimeMs, 700, 1400, s1OutStart, s1OutEnd);
    setAnim('s1-invocation', s1Inv, (1 - s1Inv) * 12);
    const s1Kick = fadeWindow(currentTimeMs, 1100, 1800, s1OutStart, s1OutEnd);
    setAnim('s1-kicker', s1Kick, (1 - s1Kick) * 10);
    const s1Grace = fadeWindow(currentTimeMs, 1500, 2200, s1OutStart, s1OutEnd);
    setAnim('s1-grace', s1Grace, (1 - s1Grace) * 10);
    const s1Wreath = fadeWindow(currentTimeMs, 2000, 2900, s1OutStart, s1OutEnd);
    setAnim('s1-wreath', s1Wreath, 0, 0.86 + 0.14 * s1Wreath);
    const s1N1 = fadeWindow(currentTimeMs, 2600, 3300, s1OutStart, s1OutEnd);
    setAnim('s1-name1', s1N1, (1 - s1N1) * 8);
    const s1Amp = fadeWindow(currentTimeMs, 3000, 3600, s1OutStart, s1OutEnd);
    setAnim('s1-amp', s1Amp, 0, 0.8 + 0.2 * s1Amp);
    const s1N2 = fadeWindow(currentTimeMs, 3300, 4000, s1OutStart, s1OutEnd);
    setAnim('s1-name2', s1N2, (1 - s1N2) * 8);

    // Scene 2 animations (8500 - 16500ms)
    const s2Fade = fadeWindow(currentTimeMs, 8600, 9100, 15800, 16500);
    sceneEls[1].style.opacity = activeScene.index === 1 ? String(s2Fade) : '0';
    setAnim('s2-amp', fadeWindow(currentTimeMs, 11100, 11600, 15800, 16500));
    setAnim('s2-date', fadeWindow(currentTimeMs, 13600, 14400, 15800, 16500), (1 - fadeWindow(currentTimeMs, 13600, 14400, 15800, 16500)) * 12);

    // Typewriter lines (Scene 2 & Scene 6)
    typeEls.forEach((el) => {
      const target = el.dataset.typeTarget;
      const full = el.dataset.full || '';
      if (!target) return;
      if (target === 's2-groom') el.textContent = typeProgress(full, currentTimeMs, 9100, 450);
      else if (target === 's2-groom-rel1') el.textContent = typeProgress(full, currentTimeMs, 9450, 450);
      else if (target === 's2-groom-rel2') el.textContent = typeProgress(full, currentTimeMs, 9850, 650);
      else if (target === 's2-groom-city') el.textContent = typeProgress(full, currentTimeMs, 10450, 650);
      else if (target === 's2-bride') el.textContent = typeProgress(full, currentTimeMs, 11500, 450);
      else if (target === 's2-bride-rel1') el.textContent = typeProgress(full, currentTimeMs, 11850, 450);
      else if (target === 's2-bride-rel2') el.textContent = typeProgress(full, currentTimeMs, 12250, 650);
      else if (target === 's2-bride-city') el.textContent = typeProgress(full, currentTimeMs, 12850, 650);
      else if (target === 's6-closing') el.textContent = typeProgress(full, currentTimeMs, 40800, 1800);
    });

    // Scene 3 animations (16500 - 23500ms)
    const s3OutStart = 22800;
    const s3OutEnd = 23500;
    const s3Head = fadeWindow(currentTimeMs, 16700, 17300, s3OutStart, s3OutEnd);
    setAnim('s3-day', s3Head, (1 - s3Head) * 10);
    setAnim('s3-title', s3Head, (1 - s3Head) * 10);
    setAnim('s3-samvat', s3Head, (1 - s3Head) * 10);
    ['s3-c1', 's3-c2', 's3-c3', 's3-c4', 's3-c5', 's3-c6'].forEach((key, i) => {
      const start = 17500 + i * 480;
      const v = fadeWindow(currentTimeMs, start, start + 500, s3OutStart, s3OutEnd);
      setAnim(key, v, (1 - v) * 10);
    });
    const s3Ven = fadeWindow(currentTimeMs, 20600, 21300, s3OutStart, s3OutEnd);
    setAnim('s3-venue', s3Ven, (1 - s3Ven) * 8);

    // Scene 4 animations (23500 - 30000ms)
    const s4OutStart = 29300;
    const s4OutEnd = 30000;
    const s4Head = fadeWindow(currentTimeMs, 23700, 24300, s4OutStart, s4OutEnd);
    setAnim('s4-day', s4Head, (1 - s4Head) * 10);
    setAnim('s4-title', s4Head, (1 - s4Head) * 10);
    setAnim('s4-samvat', s4Head, (1 - s4Head) * 10);
    const s4B1 = fadeWindow(currentTimeMs, 24700, 25400, s4OutStart, s4OutEnd);
    setAnim('s4-b1', s4B1, (1 - s4B1) * 12);
    setAnim('s4-div', fadeWindow(currentTimeMs, 25400, 26000, s4OutStart, s4OutEnd));
    const s4B2 = fadeWindow(currentTimeMs, 25900, 26600, s4OutStart, s4OutEnd);
    setAnim('s4-b2', s4B2, (1 - s4B2) * 12);
    const s4Ven = fadeWindow(currentTimeMs, 27000, 27800, s4OutStart, s4OutEnd);
    setAnim('s4-venue', s4Ven, (1 - s4Ven) * 8);

    // Scene 5 animations: Aashirvachan, Nimantrak & Mosalu (30000 - 37500ms)
    const s5OutStart = 36800;
    const s5OutEnd = 37500;
    const s5A = fadeWindow(currentTimeMs, 30200, 30900, s5OutStart, s5OutEnd);
    setAnim('s5-aashirvad-lbl', s5A, (1 - s5A) * 8);
    setAnim('s5-aashirvad', s5A, (1 - s5A) * 8);
    setAnim('s5-aashirvad-msg', s5A, (1 - s5A) * 8);
    const s5Nim = fadeWindow(currentTimeMs, 31100, 31800, s5OutStart, s5OutEnd);
    setAnim('s5-div1', s5Nim);
    setAnim('s5-nim-lbl', s5Nim, (1 - s5Nim) * 8);
    setAnim('s5-nim-fam', s5Nim, (1 - s5Nim) * 8);
    const s5NimL = fadeWindow(currentTimeMs, 31800, 32600, s5OutStart, s5OutEnd);
    setAnim('s5-nim-list', s5NimL, (1 - s5NimL) * 8);
    const s5Mos = fadeWindow(currentTimeMs, 32800, 33600, s5OutStart, s5OutEnd);
    setAnim('s5-div2', s5Mos);
    setAnim('s5-mos-lbl', s5Mos, (1 - s5Mos) * 8);
    setAnim('s5-mos-fam', s5Mos, (1 - s5Mos) * 8);
    const s5MosL = fadeWindow(currentTimeMs, 33600, 34400, s5OutStart, s5OutEnd);
    setAnim('s5-mos-list', s5MosL, (1 - s5MosL) * 8);

    // Scene 6 animations: Tahuko & No-Gifts (37500 - 44000ms)
    const s6T = fadeWindow(currentTimeMs, 37700, 38500, 44500, 45000);
    setAnim('s6-tahuko-lbl', s6T, (1 - s6T) * 8);
    setAnim('s6-tahuko', s6T, (1 - s6T) * 10);
    setAnim('s6-kids', fadeWindow(currentTimeMs, 38500, 39200, 44500, 45000));
    const s6G = fadeWindow(currentTimeMs, 39400, 40300, 44500, 45000);
    setAnim('s6-div', s6G);
    setAnim('s6-nogifts', s6G, (1 - s6G) * 10);
    const s6Logo = fadeWindow(currentTimeMs, 41800, 42800, 44500, 45000);
    const s6LogoPulse = 1 + 0.04 * Math.sin(currentTimeMs * 0.0035);
    const s6LogoTilt = Math.sin(currentTimeMs * 0.0022) * 2.8;
    const s6LogoEl = animEls.get('s6-logo');
    if (s6LogoEl) {
      s6LogoEl.style.opacity = String(clamp01(s6Logo));
      s6LogoEl.style.transform = `translate3d(0, ${(1 - s6Logo) * 10}px, 0) scale(${(0.7 + 0.3 * s6Logo) * s6LogoPulse}) rotate(${(1 - s6Logo) * -12 + s6LogoTilt}deg)`;
      s6LogoEl.style.filter = `drop-shadow(0 3px ${8 + 6 * Math.sin(currentTimeMs * 0.004)}px rgba(200, 155, 60, 0.45))`;
    }
  };

  const syncAudioLabel = (): void => {
    if (options?.isAudioPlaying) {
      audioLabel.textContent = options.isAudioPlaying() ? 'Music: On' : 'Music: Off';
    }
  };

  const tick = (now: number): void => {
    if (!playing) return;
    if (lastFrameTs === 0) lastFrameTs = now;
    const dt = Math.min(100, Math.max(0, now - lastFrameTs));
    lastFrameTs = now;
    const nextMs = currentTimeMs + dt;
    if (nextMs >= REEL_DURATION_MS) {
      renderAtTime(REEL_DURATION_MS);
      playing = false;
      playBtn.textContent = 'Replay';
      rafId = 0;
      return;
    }
    renderAtTime(nextMs);
    rafId = window.requestAnimationFrame(tick);
  };

  const play = (): void => {
    if (currentTimeMs >= REEL_DURATION_MS - 50) {
      currentTimeMs = 0;
    }
    playing = true;
    lastFrameTs = 0;
    playBtn.textContent = 'Pause';
    if (!rafId) {
      rafId = window.requestAnimationFrame(tick);
    }
  };

  const pause = (): void => {
    playing = false;
    lastFrameTs = 0;
    playBtn.textContent = 'Play';
    if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    }
  };

  const restart = (): void => {
    renderAtTime(0);
    play();
  };

  const seek = (ms: number): void => {
    renderAtTime(ms);
  };

  const goToScene = (sceneIndex: number): void => {
    const target = REEL_SCENE_RANGES[sceneIndex];
    if (!target) return;
    renderAtTime(target.start + 50);
  };

  const open = (autoPlay = true): void => {
    root.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    syncAudioLabel();
    if (autoPlay) {
      restart();
    } else {
      renderAtTime(0);
    }
  };

  const close = (): void => {
    pause();
    root.classList.add('hidden');
    document.body.style.overflow = '';
  };

  const isOpen = (): boolean => !root.classList.contains('hidden');

  // Wire UI interactions
  playBtn.addEventListener('click', () => {
    if (playing) pause();
    else play();
  });

  restartBtn.addEventListener('click', () => restart());
  backBtn.addEventListener('click', () => {
    if (options?.classicUrl) {
      window.location.href = options.classicUrl;
    } else {
      close();
    }
  });

  audioBtn.addEventListener('click', () => {
    options?.onToggleAudio?.();
    syncAudioLabel();
  });

  progressTrack.addEventListener('click', (e) => {
    const rect = progressTrack.getBoundingClientRect();
    const ratio = clamp01((e.clientX - rect.left) / rect.width);
    seek(ratio * REEL_DURATION_MS);
  });

  sceneDots.forEach((dot) => {
    dot.addEventListener('click', () => {
      const idx = Number(dot.dataset.jumpScene || '0');
      goToScene(idx);
    });
  });

  stage.addEventListener('click', () => {
    if (playing) pause();
    else play();
  });

  const controller: ReelController = {
    open,
    close,
    play,
    pause,
    restart,
    seek,
    goToScene,
    isOpen,
    getDurationMs: () => REEL_DURATION_MS,
  };

  window.__REEL_CONTROLLER__ = controller;
  renderAtTime(0);
  return controller;
}
