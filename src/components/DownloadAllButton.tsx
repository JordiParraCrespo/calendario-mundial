"use client";

import type { Match } from "@/data/matches";
import { buildICSCollection, downloadICS } from "@/lib/calendar";

export default function DownloadAllButton({ matches }: { matches: Match[] }) {
  function handleClick() {
    downloadICS("espana-mundial-2026.ics", buildICSCollection(matches));
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className="inline-flex items-center gap-2 rounded-full bg-oro px-6 py-3 font-bold text-navy-dark transition-colors hover:bg-oro-dark"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5"
        aria-hidden
      >
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />
      </svg>
      Descargar todos los partidos (.ics)
    </button>
  );
}
