import type { Match } from "@/data/matches";
import { capitalize, formatLongDate, formatTime } from "@/lib/format";
import AddToCalendar from "./AddToCalendar";
import Countdown from "./Countdown";
import TeamBadge from "./TeamBadge";

export default function Hero({ nextMatch }: { nextMatch: Match | null }) {
  return (
    <header className="relative overflow-hidden">
      {/* Franja roja superior estilo bandera */}
      <div className="h-1.5 w-full bg-gradient-to-r from-rojo via-oro to-rojo" />

      <div className="mx-auto max-w-5xl px-4 pb-16 pt-12 sm:pt-16 text-center">
        <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-white/80">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-rojo" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-rojo" />
          </span>
          Copa Mundial de la FIFA 2026™
        </p>

        <h1 className="mt-6 text-4xl font-black leading-tight sm:text-6xl">
          <span className="bg-gradient-to-r from-oro via-white to-oro bg-clip-text text-transparent">
            La Roja
          </span>
          <br />
          rumbo al Mundial
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-white/70">
          Cuenta atrás en directo, calendario completo y todos los partidos de
          la Selección Española listos para añadir a tu calendario.
        </p>

        {nextMatch ? (
          <div className="mx-auto mt-10 max-w-3xl">
            <div className="glass rounded-3xl p-6 sm:p-10">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-rojo-light">
                Próximo partido · {nextMatch.stage}
              </p>

              <div className="mt-6 grid grid-cols-[1fr_auto_1fr] items-center gap-4">
                <TeamBadge team={nextMatch.home} size="lg" align="right" />
                <span className="text-xl font-black text-white/40 sm:text-2xl">
                  VS
                </span>
                <TeamBadge team={nextMatch.away} size="lg" align="left" />
              </div>

              <p className="mt-6 text-white/80">
                {capitalize(formatLongDate(nextMatch.kickoffUTC))}
              </p>
              <p className="text-sm text-white/60">
                {formatTime(nextMatch.kickoffUTC)} h · {nextMatch.venue},{" "}
                {nextMatch.city}
              </p>

              <div className="mt-8">
                <Countdown targetISO={nextMatch.kickoffUTC} />
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <AddToCalendar match={nextMatch} variant="solid" />
                <a
                  href="#calendario"
                  className="rounded-full border border-white/20 px-6 py-3 font-bold text-white transition-colors hover:bg-white/10"
                >
                  Ver calendario
                </a>
              </div>
            </div>
          </div>
        ) : (
          <div className="mx-auto mt-10 max-w-xl glass rounded-3xl p-10">
            <p className="text-2xl font-bold">¡Mundial finalizado! 🏆</p>
            <p className="mt-2 text-white/70">
              No hay más partidos programados para la Selección.
            </p>
          </div>
        )}
      </div>
    </header>
  );
}
