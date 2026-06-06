const TIMEZONE = "Europe/Madrid";

/** Fecha larga en español, hora peninsular. Ej: "lunes, 15 de junio de 2026" */
export function formatLongDate(iso: string): string {
  return new Intl.DateTimeFormat("es-ES", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: TIMEZONE,
  }).format(new Date(iso));
}

/** Fecha corta en español. Ej: "15 jun 2026" */
export function formatShortDate(iso: string): string {
  return new Intl.DateTimeFormat("es-ES", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: TIMEZONE,
  }).format(new Date(iso));
}

/** Hora peninsular española. Ej: "18:00" */
export function formatTime(iso: string): string {
  return new Intl.DateTimeFormat("es-ES", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: TIMEZONE,
  }).format(new Date(iso));
}

/** Día del mes (número). */
export function getDayNumber(iso: string): number {
  return Number(
    new Intl.DateTimeFormat("es-ES", {
      day: "numeric",
      timeZone: TIMEZONE,
    }).format(new Date(iso))
  );
}

/** Capitaliza la primera letra. */
export function capitalize(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1);
}
