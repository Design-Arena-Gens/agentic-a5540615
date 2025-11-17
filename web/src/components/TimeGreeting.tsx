'use client';

import { useEffect, useState } from "react";

const formatter = new Intl.DateTimeFormat("en", {
  hour: "numeric",
  minute: "2-digit",
});

function resolveGreeting(hours: number) {
  if (hours >= 5 && hours < 12) return "Good morning";
  if (hours >= 12 && hours < 17) return "Good afternoon";
  if (hours >= 17 && hours < 22) return "Good evening";
  return "Night owl mode";
}

export default function TimeGreeting() {
  const [timestamp, setTimestamp] = useState(new Date());

  useEffect(() => {
    const tick = window.setInterval(() => setTimestamp(new Date()), 60_000);
    return () => window.clearInterval(tick);
  }, []);

  const greeting = resolveGreeting(timestamp.getHours());

  return (
    <div className="flex flex-col gap-2 text-white">
      <span className="text-sm uppercase tracking-[0.4em] text-white/50">
        {formatter.format(timestamp)} · {greeting}
      </span>
      <p className="text-lg text-white/70">
        Let&apos;s start with a hello that matches the moment.
      </p>
    </div>
  );
}
