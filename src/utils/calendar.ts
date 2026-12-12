import { weddingConfig } from '../config/weddingConfig';

function toIcsUtcDate(isoString: string): string {
  const date = new Date(isoString);
  const pad = (n: number) => String(n).padStart(2, '0');
  return (
    date.getUTCFullYear().toString() +
    pad(date.getUTCMonth() + 1) +
    pad(date.getUTCDate()) +
    'T' +
    pad(date.getUTCHours()) +
    pad(date.getUTCMinutes()) +
    pad(date.getUTCSeconds()) +
    'Z'
  );
}

function escapeIcsText(text: string): string {
  return text
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\n/g, '\\n');
}

export function downloadWeddingCalendarIcs(): void {
  const { date, venue, couple } = weddingConfig;
  const startUtc = toIcsUtcDate(date.isoDate);
  const endUtc = toIcsUtcDate(date.endIsoDate);
  const stampUtc = toIcsUtcDate(new Date().toISOString());
  const fullLocation = [venue.name, ...venue.addressLines, venue.cityPostal].join(', ');

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Royal Indian Wedding Invitation//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:wedding-${couple.groomFirstName.toLowerCase()}-${couple.brideFirstName.toLowerCase()}-${startUtc}@wedding-invite`,
    `DTSTAMP:${stampUtc}`,
    `DTSTART:${startUtc}`,
    `DTEND:${endUtc}`,
    `SUMMARY:${escapeIcsText(date.calendarTitle)}`,
    `DESCRIPTION:${escapeIcsText(date.calendarDescription)}`,
    `LOCATION:${escapeIcsText(fullLocation)}`,
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  const blob = new Blob([lines.join('\r\n')], {
    type: 'text/calendar;charset=utf-8',
  });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `${couple.groomFirstName}-${couple.brideFirstName}-Wedding.ics`;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function getGoogleCalendarUrl(): string {
  const { date, venue } = weddingConfig;
  const startUtc = toIcsUtcDate(date.isoDate);
  const endUtc = toIcsUtcDate(date.endIsoDate);
  const fullLocation = [venue.name, ...venue.addressLines, venue.cityPostal].join(', ');

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: date.calendarTitle,
    dates: `${startUtc}/${endUtc}`,
    details: date.calendarDescription,
    location: fullLocation,
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
