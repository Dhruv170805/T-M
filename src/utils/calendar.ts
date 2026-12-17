export type WeddingDay = 'day1' | 'day2';

interface CalendarEvent {
  title: string;
  start: string;
  end: string;
  loc: string;
  desc: string;
}

const WEDDING_EVENTS: Record<WeddingDay, CalendarEvent> = {
  day1: {
    title: 'Tejas & Mouli - Pre-Wedding Ceremonies',
    start: '20270201T093000Z',
    end: '20270201T153000Z',
    loc: 'Matrushree Sanskrutik Kendra, Sarsa-Umreth Road, Ode, Gujarat',
    desc: 'Ganesh Sthapana, Mandap Muhurat, Matli Vadhavna, Pithi (Haldi), Grahashanti & Bhojan Samarambh.',
  },
  day2: {
    title: 'Tejas & Mouli - Shubh Vivah',
    start: '20270202T093000Z',
    end: '20270202T163000Z',
    loc: 'Umang Party Plot, near Chikhodra Chokdi, Anand, Gujarat',
    desc: 'Jaan Prasthan at 3:00 PM & Hast Melap at 6:00 PM.',
  },
};

export function showToast(message: string): void {
  const toast = document.getElementById('toast-msg');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.remove('invisible', 'opacity-0', '-translate-y-3');
  toast.classList.add('opacity-100', 'translate-y-0');
  window.setTimeout(() => {
    toast.classList.add('opacity-0', '-translate-y-3');
    toast.classList.remove('opacity-100', 'translate-y-0');
    window.setTimeout(() => {
      toast.classList.add('invisible');
    }, 350);
  }, 2600);
}

export function getGoogleCalendarUrl(day: WeddingDay): string {
  const event = WEDDING_EVENTS[day];
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: event.title,
    dates: `${event.start}/${event.end}`,
    location: event.loc,
    details: event.desc,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function initCalendarModal(): void {
  const modal = document.getElementById('calendar-modal');
  const openBtn = document.getElementById('open-calendar-modal-btn');
  const closeBtn = document.getElementById('close-calendar-modal-btn');
  const googleDay1 = document.getElementById('gcal-day1-link') as HTMLAnchorElement | null;
  const googleDay2 = document.getElementById('gcal-day2-link') as HTMLAnchorElement | null;

  if (googleDay1) googleDay1.href = getGoogleCalendarUrl('day1');
  if (googleDay2) googleDay2.href = getGoogleCalendarUrl('day2');

  const openModal = (): void => {
    if (!modal) return;
    modal.style.display = 'flex';
    modal.classList.remove('invisible', 'is-hidden');
    modal.setAttribute('aria-hidden', 'false');
  };

  const closeModal = (): void => {
    if (!modal) return;
    modal.classList.add('is-hidden');
    modal.setAttribute('aria-hidden', 'true');
    window.setTimeout(() => {
      if (modal.classList.contains('is-hidden')) {
        modal.classList.add('invisible');
        modal.style.display = 'none';
      }
    }, 260);
  };

  openBtn?.addEventListener('click', openModal);
  closeBtn?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });
}

export function downloadICS(day: WeddingDay): void {
  try {
    const event = WEDDING_EVENTS[day];
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Tejas & Mouli Wedding//EN',
      'BEGIN:VEVENT',
      `DTSTART:${event.start}`,
      `DTEND:${event.end}`,
      `SUMMARY:${event.title}`,
      `LOCATION:${event.loc}`,
      `DESCRIPTION:${event.desc}`,
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `Tejas_Mouli_${day}.ics`;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(url);
    showToast('Event saved to your calendar file!');
  } catch {
    showToast('Could not generate calendar file.');
  }
}
