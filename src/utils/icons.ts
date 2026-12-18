import {
  createIcons,
  MapPin,
  CalendarPlus,
  Phone,
  Sun,
  Calendar,
  X,
  ExternalLink,
} from 'lucide';

/**
 * Initializes tree-shaken Lucide UI icons across all [data-lucide] placeholders.
 */
export function initLucideIcons(): void {
  createIcons({
    icons: {
      MapPin,
      CalendarPlus,
      Phone,
      Sun,
      Calendar,
      X,
      ExternalLink,
    },
    attrs: {
      'stroke-width': '2',
      'aria-hidden': 'true',
    },
  });
}
