export type Team = {
  name: string;
  /** Código de bandera (emoji) */
  flag: string;
  /** Código FIFA de 3 letras */
  code: string;
};

export type Match = {
  id: string;
  /** Equipo local */
  home: Team;
  /** Equipo visitante */
  away: Team;
  /** Fecha y hora de inicio en UTC (ISO 8601) */
  kickoffUTC: string;
  /** Duración estimada en minutos (para el evento de calendario) */
  durationMinutes: number;
  venue: string;
  city: string;
  country: string;
  competition: string;
  stage: string;
  group?: string;
};

export const SPAIN: Team = { name: "España", flag: "🇪🇸", code: "ESP" };

const CABO_VERDE: Team = { name: "Cabo Verde", flag: "🇨🇻", code: "CPV" };
const ARABIA_SAUDI: Team = { name: "Arabia Saudí", flag: "🇸🇦", code: "KSA" };
const URUGUAY: Team = { name: "Uruguay", flag: "🇺🇾", code: "URU" };

/**
 * Calendario de la Selección Española en la Copa Mundial de la FIFA 2026™.
 * Grupo H. Horas almacenadas en UTC.
 *
 * Fuentes: FIFA, Sky Sports, FOX Sports, Mercedes-Benz Stadium (jun. 2026).
 *  - España vs Cabo Verde:  15 jun 2026, 12:00 ET  -> 16:00 UTC
 *  - España vs Arabia Saudí: 21 jun 2026, 12:00 ET -> 16:00 UTC
 *  - Uruguay vs España:      26 jun 2026, 20:00 ET -> 00:00 UTC (27 jun)
 */
export const MATCHES: Match[] = [
  {
    id: "esp-cpv-2026",
    home: SPAIN,
    away: CABO_VERDE,
    kickoffUTC: "2026-06-15T16:00:00Z",
    durationMinutes: 120,
    venue: "Mercedes-Benz Stadium",
    city: "Atlanta",
    country: "Estados Unidos",
    competition: "Copa Mundial de la FIFA 2026™",
    stage: "Fase de grupos · Jornada 1",
    group: "Grupo H",
  },
  {
    id: "esp-ksa-2026",
    home: SPAIN,
    away: ARABIA_SAUDI,
    kickoffUTC: "2026-06-21T16:00:00Z",
    durationMinutes: 120,
    venue: "Mercedes-Benz Stadium",
    city: "Atlanta",
    country: "Estados Unidos",
    competition: "Copa Mundial de la FIFA 2026™",
    stage: "Fase de grupos · Jornada 2",
    group: "Grupo H",
  },
  {
    id: "uru-esp-2026",
    home: URUGUAY,
    away: SPAIN,
    kickoffUTC: "2026-06-27T00:00:00Z",
    durationMinutes: 120,
    venue: "Estadio Akron",
    city: "Guadalajara",
    country: "México",
    competition: "Copa Mundial de la FIFA 2026™",
    stage: "Fase de grupos · Jornada 3",
    group: "Grupo H",
  },
];

/** Clasificación / equipos del Grupo H */
export const GROUP_H: Team[] = [SPAIN, URUGUAY, CABO_VERDE, ARABIA_SAUDI];

/** Devuelve true si el partido involucra a España */
export function isSpainMatch(match: Match): boolean {
  return match.home.code === SPAIN.code || match.away.code === SPAIN.code;
}

/** El rival de España en un partido dado */
export function opponentOf(match: Match): Team {
  return match.home.code === SPAIN.code ? match.away : match.home;
}

/**
 * Devuelve el próximo partido a partir de una fecha de referencia.
 * Si todos han terminado, devuelve null.
 */
export function getNextMatch(reference: Date = new Date()): Match | null {
  const upcoming = MATCHES.filter(
    (m) => new Date(m.kickoffUTC).getTime() > reference.getTime()
  ).sort(
    (a, b) =>
      new Date(a.kickoffUTC).getTime() - new Date(b.kickoffUTC).getTime()
  );
  return upcoming[0] ?? null;
}
