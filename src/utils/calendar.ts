import { eventConfig } from '../config/event.config';

function formatIcsUtc(isoString: string): string {
  const date = new Date(isoString);
  return date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
}

function escapeIcs(text: string): string {
  return text
    .replace(/\\/g, '\\\\')
    .replace(/\n/g, '\\n')
    .replace(/,/g, '\\,')
    .replace(/;/g, '\\;');
}

export function downloadIcsFile(): void {
  const { eventName, tagline, invitation, dateTime } = eventConfig;
  const dtStart = formatIcsUtc(dateTime.startIso);
  const dtEnd = formatIcsUtc(dateTime.endIso);
  const dtStamp = formatIcsUtc(new Date().toISOString());

  const title = `${eventName} — ${tagline}`;
  const location = `${invitation.venueName}, ${invitation.venueAddress}`;
  const description = `${invitation.message}\nDress code: ${invitation.dressCode}\nBản đồ: ${invitation.googleMapsUrl}`;

  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Four Of Us//Birthday Invitation//VI',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:four-of-us-${dtStart}@invitation.local`,
    `DTSTAMP:${dtStamp}`,
    `DTSTART:${dtStart}`,
    `DTEND:${dtEnd}`,
    `SUMMARY:${escapeIcs(title)}`,
    `DESCRIPTION:${escapeIcs(description)}`,
    `LOCATION:${escapeIcs(location)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'four-of-us-birthday-invitation.ics';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function getGoogleCalendarUrl(): string {
  const { eventName, tagline, invitation, dateTime } = eventConfig;
  const dates = `${formatIcsUtc(dateTime.startIso)}/${formatIcsUtc(dateTime.endIso)}`;
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `${eventName} — ${tagline}`,
    dates,
    details: `${invitation.message}\nDress code: ${invitation.dressCode}`,
    location: `${invitation.venueName}, ${invitation.venueAddress}`,
    ctz: dateTime.timezone,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
