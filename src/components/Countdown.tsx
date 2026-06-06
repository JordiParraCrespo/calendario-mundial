"use client";

import { useEffect, useState } from "react";

type TimeLeft = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  finished: boolean;
};

function getTimeLeft(target: number): TimeLeft {
  const diff = target - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, finished: true };
  }
  const seconds = Math.floor(diff / 1000);
  return {
    days: Math.floor(seconds / 86400),
    hours: Math.floor((seconds % 86400) / 3600),
    minutes: Math.floor((seconds % 3600) / 60),
    seconds: seconds % 60,
    finished: false,
  };
}

function Unit({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex min-w-0 flex-col items-center">
      <div className="glass flex h-16 w-[52px] items-center justify-center rounded-2xl shadow-lg sm:h-28 sm:w-24">
        <span className="text-2xl font-black tabular-nums text-white sm:text-5xl">
          {String(value).padStart(2, "0")}
        </span>
      </div>
      <span className="mt-2 text-[9px] uppercase tracking-[0.15em] text-white/60 sm:text-xs sm:tracking-[0.2em]">
        {label}
      </span>
    </div>
  );
}

export default function Countdown({ targetISO }: { targetISO: string }) {
  const target = new Date(targetISO).getTime();
  const [time, setTime] = useState<TimeLeft | null>(null);

  useEffect(() => {
    setTime(getTimeLeft(target));
    const interval = setInterval(() => setTime(getTimeLeft(target)), 1000);
    return () => clearInterval(interval);
  }, [target]);

  // Evita el desajuste de hidratación: nada hasta que monta en cliente.
  if (!time) {
    return <div className="h-[92px] sm:h-[140px]" aria-hidden />;
  }

  if (time.finished) {
    return (
      <div className="text-center">
        <span className="inline-block rounded-full bg-rojo px-6 py-3 text-lg font-bold animate-pulse">
          ¡El partido está en juego! 🔴
        </span>
      </div>
    );
  }

  return (
    <div
      className="flex items-start justify-center gap-1.5 sm:gap-4"
      role="timer"
      aria-label="Cuenta atrás para el próximo partido"
    >
      <Unit value={time.days} label="Días" />
      <span className="pt-3 text-xl font-black text-oro sm:pt-7 sm:text-3xl">:</span>
      <Unit value={time.hours} label="Horas" />
      <span className="pt-3 text-xl font-black text-oro sm:pt-7 sm:text-3xl">:</span>
      <Unit value={time.minutes} label="Min" />
      <span className="pt-3 text-xl font-black text-oro sm:pt-7 sm:text-3xl">:</span>
      <Unit value={time.seconds} label="Seg" />
    </div>
  );
}
