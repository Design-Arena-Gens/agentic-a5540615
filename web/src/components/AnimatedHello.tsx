'use client';

import { useEffect, useMemo, useState } from "react";

type Greeting = {
  language: string;
  phrase: string;
  cue: string;
};

const GREETINGS: Greeting[] = [
  { language: "English", phrase: "Hello", cue: "Classic and universal." },
  { language: "Spanish", phrase: "¡Hola!", cue: "Bright and full of warmth." },
  { language: "Swahili", phrase: "Hujambo", cue: "Perfect for sparking curiosity." },
  { language: "Japanese", phrase: "こんにちは", cue: "Polite and gently energetic." },
  { language: "Hindi", phrase: "नमस्ते", cue: "Grounded in respect." },
  { language: "French", phrase: "Salut", cue: "Casual with a touch of charm." },
  { language: "Arabic", phrase: "مرحبا", cue: "Warm and welcoming." },
  { language: "Portuguese", phrase: "Olá", cue: "Smooth and melodic." },
  { language: "Icelandic", phrase: "Halló", cue: "Cool, crisp, and memorable." },
  { language: "Filipino", phrase: "Kamusta", cue: "Friendly with heart." },
];

const ROTATION_INTERVAL = 3200;

export default function AnimatedHello() {
  const [index, setIndex] = useState(0);

  const activeGreeting = useMemo(
    () => GREETINGS[index % GREETINGS.length],
    [index],
  );

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % GREETINGS.length);
    }, ROTATION_INTERVAL);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="relative overflow-hidden rounded-2xl bg-zinc-950/70 p-6 shadow-lg shadow-purple-500/20">
      <div className="flex flex-col gap-4 transition-opacity duration-500">
        <p className="text-sm uppercase tracking-[0.35em] text-white/40">
          Featured greeting
        </p>
        <p className="text-4xl font-semibold text-white sm:text-5xl">
          {activeGreeting.phrase}
        </p>
        <div className="flex flex-wrap items-center gap-3 text-sm text-white/60">
          <span className="rounded-full border border-white/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.2em]">
            {activeGreeting.language}
          </span>
          <span>{activeGreeting.cue}</span>
        </div>
      </div>
      <div className="mt-6 flex items-center justify-between text-xs text-white/40">
        <span>
          {String(index + 1).padStart(2, "0")}/{String(GREETINGS.length).padStart(2, "0")}
        </span>
        <div className="flex gap-1">
          {GREETINGS.map((greeting, itemIndex) => (
            <span
              key={greeting.language}
              className={`h-1.5 rounded-full transition-all ${
                itemIndex === index
                  ? "w-6 bg-white"
                  : "w-2 bg-white/30"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
