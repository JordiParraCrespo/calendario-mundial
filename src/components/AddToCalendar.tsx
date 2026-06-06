"use client";

import { useEffect, useRef, useState } from "react";
import type { Match } from "@/data/matches";
import { buildICS, downloadICS, googleCalendarUrl } from "@/lib/calendar";

type Props = {
  match: Match;
  /** Estilo del botón principal */
  variant?: "solid" | "ghost";
};

export default function AddToCalendar({ match, variant = "solid" }: Props) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  function handleDownload() {
    downloadICS(`${match.id}.ics`, buildICS(match));
    setOpen(false);
  }

  const triggerClasses =
    variant === "solid"
      ? "bg-oro text-navy-dark hover:bg-oro-dark"
      : "glass text-white hover:bg-white/10";

  return (
    <div className="relative inline-block text-left" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="menu"
        aria-expanded={open}
        className={`inline-flex items-center gap-2 rounded-full px-6 py-3 font-bold transition-colors ${triggerClasses}`}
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
          <rect x="3" y="4" width="18" height="18" rx="2" />
          <path d="M16 2v4M8 2v4M3 10h18M12 14v4M10 16h4" />
        </svg>
        Añadir al calendario
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`}
          aria-hidden
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>

      {open && (
        <div
          role="menu"
          className="absolute left-0 z-20 mt-2 w-60 origin-top-left rounded-2xl border border-white/10 bg-navy-light/95 p-2 shadow-2xl backdrop-blur-md animate-fade-up"
        >
          <a
            href={googleCalendarUrl(match)}
            target="_blank"
            rel="noopener noreferrer"
            role="menuitem"
            onClick={() => setOpen(false)}
            className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-white hover:bg-white/10"
          >
            <span className="text-lg">📅</span>
            Google Calendar
          </a>
          <button
            type="button"
            role="menuitem"
            onClick={handleDownload}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-white hover:bg-white/10"
          >
            <span className="text-lg">🍎</span>
            Apple Calendar (.ics)
          </button>
          <button
            type="button"
            role="menuitem"
            onClick={handleDownload}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-white hover:bg-white/10"
          >
            <span className="text-lg">🪟</span>
            Outlook / Otros (.ics)
          </button>
        </div>
      )}
    </div>
  );
}
