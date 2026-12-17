/**
 * Smart Map Launcher: opens Apple Maps on Apple devices (iPhone / iPad / Mac)
 * and Google Maps elsewhere, using exact venue and residence links.
 */

export type MapLocationKey = 'day1' | 'day2' | 'residence';

export interface SmartMapLinks {
  googleUrl: string;
  appleUrl: string;
  title: string;
}

export const VENUE_MAP_LINKS: Record<MapLocationKey, SmartMapLinks> = {
  day1: {
    googleUrl: 'https://maps.app.goo.gl/tEiiVKHUGUMnJ3oB7',
    appleUrl: 'https://maps.apple.com/?q=Matrushree+Sanskrutik+Kendra+Sarsa+Umreth+Road+Ode+Gujarat',
    title: 'Matrushree Sanskrutik Kendra, Ode',
  },
  day2: {
    googleUrl: 'https://maps.app.goo.gl/upXpwjCNZtTwhwiV9',
    appleUrl: 'https://maps.apple.com/?q=Umang+Party+Plot+Chikhodra+Chokdi+Anand+Gujarat',
    title: 'Umang Party Plot, Anand',
  },
  residence: {
    googleUrl: 'https://maps.app.goo.gl/Y262JwQ8y6KVUP7g8',
    appleUrl: 'https://maps.apple/p/T.KVGRZZDd51q-',
    title: '3254, Budheshwar Society, Ode',
  },
};

export function isAppleDevice(): boolean {
  if (typeof navigator === 'undefined') return false;
  const ua = navigator.userAgent || '';
  const platform = navigator.platform || '';
  const maxTouchPoints = navigator.maxTouchPoints || 0;
  const isIOS = /iPad|iPhone|iPod/i.test(ua) || (/Mac/i.test(platform) && maxTouchPoints > 1);
  const isMac = /Mac/i.test(platform) && maxTouchPoints <= 1;
  return isIOS || isMac;
}

export function getPreferredMapUrl(key: MapLocationKey): string {
  const pair = VENUE_MAP_LINKS[key];
  return isAppleDevice() ? pair.appleUrl : pair.googleUrl;
}

export function initSmartMapButtons(): void {
  const elements = document.querySelectorAll<HTMLAnchorElement>('[data-smart-map]');
  const preferApple = isAppleDevice();

  elements.forEach((el) => {
    const key = el.dataset.smartMap as MapLocationKey | undefined;
    if (!key || !(key in VENUE_MAP_LINKS)) return;

    const info = VENUE_MAP_LINKS[key];
    const targetUrl = getPreferredMapUrl(key);
    el.href = targetUrl;
    el.title = `${info.title} (${preferApple ? 'Apple Maps' : 'Google Maps'})`;
    el.setAttribute('aria-label', `Open ${info.title} in ${preferApple ? 'Apple Maps' : 'Google Maps'}`);

    const labelEl = el.querySelector<HTMLElement>('[data-map-label]');
    if (labelEl) {
      labelEl.textContent = 'Open with Map';
    }

    el.addEventListener('click', (event) => {
      const resolvedUrl = getPreferredMapUrl(key);
      el.href = resolvedUrl;
      if (isAppleDevice()) {
        event.preventDefault();
        window.open(resolvedUrl, '_blank', 'noopener,noreferrer');
      }
    });
  });
}
