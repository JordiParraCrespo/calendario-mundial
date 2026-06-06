import type { Team } from "@/data/matches";
import { SPAIN } from "@/data/matches";

export default function GroupTable({ teams }: { teams: Team[] }) {
  return (
    <div className="glass rounded-3xl p-5 sm:p-6">
      <div className="mb-4 flex items-baseline justify-between">
        <h3 className="text-lg font-bold">Grupo H</h3>
        <span className="text-xs uppercase tracking-wider text-white/40">
          Mundial 2026
        </span>
      </div>
      <ul className="space-y-2">
        {teams.map((team, i) => {
          const isSpain = team.code === SPAIN.code;
          return (
            <li
              key={team.code}
              className={`flex items-center gap-3 rounded-xl px-3 py-2.5 ${
                isSpain ? "bg-rojo/20 ring-1 ring-rojo/40" : "bg-white/5"
              }`}
            >
              <span className="w-5 text-center text-sm font-bold text-white/40">
                {i + 1}
              </span>
              <span className="text-2xl" aria-hidden>
                {team.flag}
              </span>
              <span
                className={`flex-1 font-semibold ${
                  isSpain ? "text-oro" : "text-white"
                }`}
              >
                {team.name}
              </span>
              <span className="text-xs font-mono text-white/40">
                {team.code}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
