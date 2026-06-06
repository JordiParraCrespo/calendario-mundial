"use client";

import { useMemo, useState } from "react";
import type { Match } from "@/data/matches";
import { opponentOf } from "@/data/matches";
import { formatTime, getDayNumber } from "@/lib/format";

const WEEKDAYS = ["L", "M", "X", "J", "V", "S", "D"];
const MONTHS = [
  "Enero",
  "Febrero",
  "Marzo",
  "Abril",
  "Mayo",
  "Junio",
  "Julio",
  "Agosto",
  "Septiembre",
  "Octubre",
  "Noviembre",
  "Diciembre",
];

/** Índice de día de la semana con lunes = 0. */
function mondayFirst(jsDay: number): number {
  return (jsDay + 6) % 7;
}

type Props = {
  matches: Match[];
  /** Mes inicial (0-11) y año por defecto. */
  initialYear?: number;
  initialMonth?: number;
};

export default function CalendarView({
  matches,
  initialYear = 2026,
  initialMonth = 5, // Junio
}: Props) {
  const [year, setYear] = useState(initialYear);
  const [month, setMonth] = useState(initialMonth);
  const [selected, setSelected] = useState<Match | null>(null);

  // Mapa: "YYYY-M-D" (en hora española) -> partido
  const matchesByDay = useMemo(() => {
    const map = new Map<string, Match>();
    for (const m of matches) {
      const d = new Date(m.kickoffUTC);
      // Construimos la clave usando la fecha en zona Europe/Madrid
      const parts = new Intl.DateTimeFormat("es-ES", {
        timeZone: "Europe/Madrid",
        year: "numeric",
        month: "numeric",
        day: "numeric",
      }).formatToParts(d);
      const y = parts.find((p) => p.type === "year")!.value;
      const mo = Number(parts.find((p) => p.type === "month")!.value) - 1;
      const day = parts.find((p) => p.type === "day")!.value;
      map.set(`${y}-${mo}-${day}`, m);
    }
    return map;
  }, [matches]);

  const grid = useMemo(() => {
    const firstDay = new Date(year, month, 1);
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const lead = mondayFirst(firstDay.getDay());
    const cells: (number | null)[] = [];
    for (let i = 0; i < lead; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) cells.push(d);
    while (cells.length % 7 !== 0) cells.push(null);
    return cells;
  }, [year, month]);

  function changeMonth(delta: number) {
    let m = month + delta;
    let y = year;
    if (m < 0) {
      m = 11;
      y -= 1;
    } else if (m > 11) {
      m = 0;
      y += 1;
    }
    setMonth(m);
    setYear(y);
    setSelected(null);
  }

  const todayKey = useMemo(() => {
    const now = new Date();
    return `${now.getFullYear()}-${now.getMonth()}-${now.getDate()}`;
  }, []);

  return (
    <div className="glass rounded-3xl p-5 sm:p-6">
      <div className="mb-4 flex items-center justify-between">
        <button
          type="button"
          onClick={() => changeMonth(-1)}
          aria-label="Mes anterior"
          className="rounded-full p-2 text-white/70 transition-colors hover:bg-white/10 hover:text-white"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="m15 18-6-6 6-6" />
          </svg>
        </button>
        <h3 className="text-lg font-bold">
          {MONTHS[month]} {year}
        </h3>
        <button
          type="button"
          onClick={() => changeMonth(1)}
          aria-label="Mes siguiente"
          className="rounded-full p-2 text-white/70 transition-colors hover:bg-white/10 hover:text-white"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="m9 18 6-6-6-6" />
          </svg>
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1 sm:gap-2">
        {WEEKDAYS.map((d) => (
          <div
            key={d}
            className="py-2 text-center text-xs font-bold uppercase text-white/40"
          >
            {d}
          </div>
        ))}

        {grid.map((day, i) => {
          if (day === null) {
            return <div key={`empty-${i}`} className="aspect-square" />;
          }
          const key = `${year}-${month}-${day}`;
          const match = matchesByDay.get(key);
          const isToday = key === todayKey;
          const isSelected = selected && match && selected.id === match.id;

          return (
            <button
              key={key}
              type="button"
              disabled={!match}
              onClick={() => match && setSelected(match)}
              className={`relative flex aspect-square flex-col items-center justify-center rounded-xl text-sm transition-all
                ${
                  match
                    ? "cursor-pointer bg-rojo/90 font-bold text-white hover:bg-rojo shadow-lg shadow-rojo/30"
                    : "text-white/60"
                }
                ${isSelected ? "ring-2 ring-oro" : ""}
                ${isToday && !match ? "ring-1 ring-white/40" : ""}
              `}
            >
              {day}
              {match && (
                <span className="mt-0.5 text-[9px] leading-none sm:text-[10px]" aria-hidden>
                  {opponentOf(match).flag}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Detalle del partido seleccionado */}
      {selected ? (
        <div className="mt-5 rounded-2xl border border-white/10 bg-white/5 p-4 animate-fade-up">
          <p className="text-xs font-semibold uppercase tracking-wider text-rojo-light">
            {selected.stage}
          </p>
          <p className="mt-1 text-lg font-bold">
            {selected.home.flag} {selected.home.name} {selected.home.code}
            <span className="mx-2 text-white/40">vs</span>
            {selected.away.flag} {selected.away.name} {selected.away.code}
          </p>
          <p className="mt-1 text-sm text-white/70">
            {formatTime(selected.kickoffUTC)} h · {selected.venue}, {selected.city}
          </p>
        </div>
      ) : (
        <p className="mt-5 text-center text-xs text-white/40">
          Toca un día marcado en{" "}
          <span className="font-semibold text-rojo-light">rojo</span> para ver el
          partido.
        </p>
      )}
    </div>
  );
}
