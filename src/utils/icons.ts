import {
  createIcons,
  MapPin,
  CalendarPlus,
  Phone,
  Flower2,
  Sun,
  Calendar,
  X,
  ExternalLink,
  FileDown,
  Volume2,
  VolumeX,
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
      Flower2,
      Sun,
      Calendar,
      X,
      ExternalLink,
      FileDown,
      Volume2,
      VolumeX,
    },
    attrs: {
      'stroke-width': '2',
      'aria-hidden': 'true',
    },
  });
}
