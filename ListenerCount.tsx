"use client";

import { useEffect, useState } from "react";

const BASE = 128;

export default function ListenerCount() {
  const [count, setCount] = useState(BASE);

  useEffect(() => {
    setCount(BASE + Math.floor(Math.random() * 14));
    const id = setInterval(() => {
      setCount((c) => {
        const drift = Math.floor(Math.random() * 5) - 2;
        const next = c + drift;
        return next < BASE - 10 ? BASE - 10 : next > BASE + 40 ? BASE + 40 : next;
      });
    }, 4000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="flex items-center gap-1.5 text-cream/85">
      <span
        aria-hidden
        className="h-1.5 w-1.5 shrink-0 animate-glow-pulse rounded-full bg-gold shadow-[0_0_6px_2px_rgba(232,177,104,0.6)]"
      />
      <span className="tnum text-[12px] font-medium sm:text-[13px]">
        {count.toLocaleString()}
      </span>
      <span className="hidden text-[10px] uppercase tracking-[0.16em] text-cream/50 sm:inline">
        listening now
      </span>
    </div>
  );
}
