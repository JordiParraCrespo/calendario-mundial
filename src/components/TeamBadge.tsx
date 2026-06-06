import type { Team } from "@/data/matches";
import { SPAIN } from "@/data/matches";

type Props = {
  team: Team;
  size?: "sm" | "md" | "lg";
  align?: "left" | "right";
};

const sizes = {
  sm: { flag: "text-2xl", name: "text-sm" },
  md: { flag: "text-4xl", name: "text-base sm:text-lg" },
  lg: { flag: "text-5xl sm:text-6xl", name: "text-lg sm:text-2xl" },
};

export default function TeamBadge({ team, size = "md", align = "left" }: Props) {
  const isSpain = team.code === SPAIN.code;
  const s = sizes[size];
  return (
    <div
      className={`flex flex-col items-center gap-2 ${
        align === "right" ? "sm:items-end" : "sm:items-start"
      }`}
    >
      <span className={`${s.flag} leading-none drop-shadow`} aria-hidden>
        {team.flag}
      </span>
      <span
        className={`${s.name} font-bold ${
          isSpain ? "text-oro" : "text-white"
        }`}
      >
        {team.name}
      </span>
    </div>
  );
}
