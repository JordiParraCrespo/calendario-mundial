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
    <div className="flex flex-col items-center">
      <div className="glass rounded-2xl w-16 h-20 sm:w-24 sm:h-28 flex items-center justify-center shadow-lg">
        <span className="text-3xl sm:text-5xl font-black tabular-nums text-white">
          {String(value).padStart(2, "0")}
        </span>
      </div>
      <span className="mt-2 text-[10px] sm:text-xs uppercase tracking-[0.2em] text-white/60">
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
    return (
      <div className="flex items-end justify-center gap-3 sm:gap-5 h-[112px]" aria-hidden />
    );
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
      className="flex items-end justify-center gap-3 sm:gap-5"
      role="timer"
      aria-label="Cuenta atrás para el próximo partido"
    >
      <Unit value={time.days} label="Días" />
      <span className="pb-8 text-3xl font-black text-oro">:</span>
      <Unit value={time.hours} label="Horas" />
      <span className="pb-8 text-3xl font-black text-oro">:</span>
      <Unit value={time.minutes} label="Min" />
      <span className="pb-8 text-3xl font-black text-oro">:</span>
      <Unit value={time.seconds} label="Seg" />
    </div>
  );
}
