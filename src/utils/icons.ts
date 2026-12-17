import {
  createIcons,
  MapPin,
  CalendarPlus,
  Phone,
  Sparkles,
  Flower2,
  Sun,
  Calendar,
  ChevronLeft,
  ChevronRight,
  X,
  ExternalLink,
  Share2,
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
      Sparkles,
      Flower2,
      Sun,
      Calendar,
      ChevronLeft,
      ChevronRight,
      X,
      ExternalLink,
      Share2,
    },
    attrs: {
      'stroke-width': '2',
      'aria-hidden': 'true',
    },
  });
}
