/**
 * Smart Map Launcher: opens Apple Maps on Apple devices (iPhone / iPad / Mac)
 * and Google Maps elsewhere, using a compact label ("Open with Map") that never wraps awkwardly.
 */

export interface SmartMapLinks {
  googleUrl: string;
  appleUrl: string;
}

export const VENUE_MAP_LINKS: Record<'day1' | 'day2', SmartMapLinks> = {
  day1: {
    googleUrl: 'https://maps.app.goo.gl/tEiiVKHUGUMnJ3oB7',
    appleUrl: 'https://maps.apple.com/?q=Matrushree+Sanskrutik+Kendra+Sarsaa+Umreth+Road+Ode+Gujarat',
  },
  day2: {
    googleUrl: 'https://maps.app.goo.gl/upXpwjCNZtTwhwiV9',
    appleUrl: 'https://maps.apple.com/?q=Umang+Party+Plot+Chikhodra+Chokdi+Anand+Gujarat',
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

export function getPreferredMapUrl(venue: 'day1' | 'day2'): string {
  const pair = VENUE_MAP_LINKS[venue];
  return isAppleDevice() ? pair.appleUrl : pair.googleUrl;
}

export function initSmartMapButtons(): void {
  const buttons = document.querySelectorAll<HTMLAnchorElement>('[data-smart-map]');
  const preferApple = isAppleDevice();

  buttons.forEach((btn) => {
    const venue = btn.dataset.smartMap as 'day1' | 'day2' | undefined;
    if (!venue || !(venue in VENUE_MAP_LINKS)) return;

    const targetUrl = getPreferredMapUrl(venue);
    btn.href = targetUrl;
    btn.title = preferApple ? 'Open in Apple Maps' : 'Open in Google Maps';
    btn.setAttribute(
      'aria-label',
      preferApple ? 'Open location in Apple Maps' : 'Open location in Google Maps'
    );

    const labelEl = btn.querySelector<HTMLElement>('[data-map-label]');
    if (labelEl) {
      labelEl.textContent = 'Open with Map';
    }

    btn.addEventListener('click', (event) => {
      const resolvedUrl = getPreferredMapUrl(venue);
      btn.href = resolvedUrl;
      if (isAppleDevice()) {
        event.preventDefault();
        window.open(resolvedUrl, '_blank', 'noopener,noreferrer');
      }
    });
  });
}
