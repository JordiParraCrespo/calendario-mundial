import type { Match } from "@/data/matches";

/** Convierte una fecha a formato ICS/Google: YYYYMMDDTHHMMSSZ (UTC) */
function toICSDate(date: Date): string {
  return date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
}

function matchTitle(match: Match): string {
  return `${match.home.name} vs ${match.away.name}`;
}

function matchDescription(match: Match): string {
  return [
    `${match.competition}`,
    `${match.stage}${match.group ? ` · ${match.group}` : ""}`,
    `${match.venue}, ${match.city} (${match.country})`,
  ].join("\\n");
}

function matchLocation(match: Match): string {
  return `${match.venue}, ${match.city}, ${match.country}`;
}

/** Genera el contenido de un archivo .ics para un partido. */
export function buildICS(match: Match): string {
  const start = new Date(match.kickoffUTC);
  const end = new Date(start.getTime() + match.durationMinutes * 60_000);

  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Calendario Mundial//Seleccion Espanola//ES",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${match.id}@calendario-mundial`,
    `DTSTAMP:${toICSDate(new Date())}`,
    `DTSTART:${toICSDate(start)}`,
    `DTEND:${toICSDate(end)}`,
    `SUMMARY:${matchTitle(match)} · Mundial 2026`,
    `DESCRIPTION:${matchDescription(match)}`,
    `LOCATION:${matchLocation(match)}`,
    "BEGIN:VALARM",
    "TRIGGER:-PT1H",
    "ACTION:DISPLAY",
    `DESCRIPTION:Empieza pronto: ${matchTitle(match)}`,
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ];

  // Las líneas ICS se separan con CRLF
  return lines.join("\r\n");
}

/** Genera el contenido .ics con todos los partidos pasados. */
export function buildICSCollection(matches: Match[]): string {
  const header = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Calendario Mundial//Seleccion Espanola//ES",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "X-WR-CALNAME:España · Mundial 2026",
  ];
  const events = matches.flatMap((match) => {
    const start = new Date(match.kickoffUTC);
    const end = new Date(start.getTime() + match.durationMinutes * 60_000);
    return [
      "BEGIN:VEVENT",
      `UID:${match.id}@calendario-mundial`,
      `DTSTAMP:${toICSDate(new Date())}`,
      `DTSTART:${toICSDate(start)}`,
      `DTEND:${toICSDate(end)}`,
      `SUMMARY:${matchTitle(match)} · Mundial 2026`,
      `DESCRIPTION:${matchDescription(match)}`,
      `LOCATION:${matchLocation(match)}`,
      "BEGIN:VALARM",
      "TRIGGER:-PT1H",
      "ACTION:DISPLAY",
      `DESCRIPTION:Empieza pronto: ${matchTitle(match)}`,
      "END:VALARM",
      "END:VEVENT",
    ];
  });
  return [...header, ...events, "END:VCALENDAR"].join("\r\n");
}

/** Dispara la descarga de un archivo .ics en el navegador. */
export function downloadICS(filename: string, content: string): void {
  const blob = new Blob([content], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/** Construye el enlace para añadir el evento a Google Calendar. */
export function googleCalendarUrl(match: Match): string {
  const start = new Date(match.kickoffUTC);
  const end = new Date(start.getTime() + match.durationMinutes * 60_000);
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: `${matchTitle(match)} · Mundial 2026`,
    dates: `${toICSDate(start)}/${toICSDate(end)}`,
    details: matchDescription(match).replace(/\\n/g, "\n"),
    location: matchLocation(match),
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
