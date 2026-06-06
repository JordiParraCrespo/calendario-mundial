import type { Match } from "@/data/matches";
import { capitalize, formatLongDate, formatTime } from "@/lib/format";
import AddToCalendar from "./AddToCalendar";
import TeamBadge from "./TeamBadge";

type Props = {
  match: Match;
  index: number;
  isNext?: boolean;
};

export default function MatchCard({ match, index, isNext = false }: Props) {
  return (
    <article
      className={`glass relative overflow-hidden rounded-3xl p-5 sm:p-6 animate-fade-up ${
        isNext ? "ring-2 ring-oro/70" : ""
      }`}
      style={{ animationDelay: `${index * 80}ms` }}
    >
      {isNext && (
        <span className="absolute right-4 top-4 rounded-full bg-oro px-3 py-1 text-xs font-bold uppercase tracking-wider text-navy-dark">
          Próximo
        </span>
      )}

      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-rojo-light">
        {match.stage}
      </p>

      <div className="mt-4 grid grid-cols-[1fr_auto_1fr] items-center gap-3">
        <TeamBadge team={match.home} align="right" />
        <div className="flex flex-col items-center">
          <span className="text-xs font-bold text-white/50">VS</span>
        </div>
        <TeamBadge team={match.away} align="left" />
      </div>

      <div className="mt-5 space-y-1 border-t border-white/10 pt-4 text-sm text-white/80">
        <p className="flex items-center gap-2">
          <span aria-hidden>📅</span>
          {capitalize(formatLongDate(match.kickoffUTC))}
        </p>
        <p className="flex items-center gap-2">
          <span aria-hidden>🕗</span>
          {formatTime(match.kickoffUTC)}{" "}
          <span className="text-white/50">(hora peninsular española)</span>
        </p>
        <p className="flex items-center gap-2">
          <span aria-hidden>📍</span>
          {match.venue} · {match.city}, {match.country}
        </p>
      </div>

      <div className="mt-5">
        <AddToCalendar match={match} variant="ghost" />
      </div>
    </article>
  );
}
