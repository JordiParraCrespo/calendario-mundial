import CalendarView from "@/components/CalendarView";
import DownloadAllButton from "@/components/DownloadAllButton";
import GroupTable from "@/components/GroupTable";
import Hero from "@/components/Hero";
import MatchCard from "@/components/MatchCard";
import { GROUP_H, MATCHES, getNextMatch } from "@/data/matches";

export default function Home() {
  const nextMatch = getNextMatch();

  return (
    <main className="min-h-screen">
      <Hero nextMatch={nextMatch} />

      {/* Partidos */}
      <section
        id="partidos"
        className="mx-auto max-w-6xl px-4 py-12 sm:py-16"
      >
        <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-2xl font-black sm:text-3xl">
              Partidos de España
            </h2>
            <p className="mt-1 text-white/60">
              Fase de grupos · {MATCHES.length} encuentros · horas peninsulares
            </p>
          </div>
          <DownloadAllButton matches={MATCHES} />
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {MATCHES.map((match, i) => (
            <MatchCard
              key={match.id}
              match={match}
              index={i}
              isNext={nextMatch?.id === match.id}
            />
          ))}
        </div>
      </section>

      {/* Calendario + Grupo */}
      <section
        id="calendario"
        className="mx-auto max-w-6xl px-4 py-12 sm:py-16"
      >
        <h2 className="mb-8 text-2xl font-black sm:text-3xl">
          Vista de calendario
        </h2>
        <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
          <CalendarView matches={MATCHES} />
          <GroupTable teams={GROUP_H} />
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-navy-dark/60">
        <div className="mx-auto max-w-6xl px-4 py-10 text-center text-sm text-white/50">
          <div className="mb-3 h-1 w-24 mx-auto rounded-full bg-gradient-to-r from-rojo via-oro to-rojo" />
          <p className="font-semibold text-white/80">
            ¡Vamos España! 🇪🇸 Calendario Mundial 2026
          </p>
          <p className="mt-2">
            Web no oficial creada por aficionados. Horarios sujetos a cambios
            por parte de la FIFA. Las horas se muestran en hora peninsular
            española (CEST).
          </p>
          <p className="mt-2 text-white/40">
            Datos: FIFA · Copa Mundial de la FIFA 2026™
          </p>
        </div>
      </footer>
    </main>
  );
}
