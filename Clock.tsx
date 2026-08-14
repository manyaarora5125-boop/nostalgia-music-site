"use client";

import { useEffect, useState } from "react";

export default function Clock() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const time = now
    ? now.toLocaleTimeString(undefined, {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      })
    : "--:--:--";

  return (
    <div className="flex flex-col leading-tight text-cream/90">
      <span className="tnum font-sans text-[13px] font-medium tracking-wide sm:text-sm">
        {time}
      </span>
      <span className="text-[9px] uppercase tracking-[0.18em] text-cream/50">
        local time
      </span>
    </div>
  );
}
