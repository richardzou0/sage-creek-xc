"use client";

import { useState } from "react";
import { warmups } from "@/lib/content";
import { reveal } from "@/lib/reveal";

export function Warmup() {
  const days = Object.keys(warmups);
  const [day, setDay] = useState("Quality day");

  return (
    <section
      id="warmup"
      className="wrap !pt-0 grid grid-cols-[minmax(0,5fr)_minmax(0,6fr)] items-start gap-[clamp(48px,6.6vw,96px)] max-[860px]:grid-cols-1 max-[860px]:gap-0"
    >
      <h2 {...reveal()} className="heading mb-6 text-[clamp(54px,5.6vw,80px)]">Warm-up</h2>
      <div {...reveal(1)}>
        <div className="mb-3 grid grid-cols-3 rounded-full bg-fog p-1">
          {days.map((d) => (
            <button
              key={d}
              type="button"
              aria-pressed={d === day}
              onClick={() => setDay(d)}
              className={`min-h-[46px] cursor-pointer rounded-full border-0 px-1.5 text-base font-bold transition-colors duration-300 ease-(--ease-soft) max-[860px]:text-[15px] ${
                d === day ? "bg-green text-white" : "bg-transparent text-[#0F1011] hover:bg-white"
              }`}
            >
              {d}
            </button>
          ))}
        </div>
        <div key={day} className="min-h-[440px]">
          {warmups[day].map(([step, detail], i) => (
            <div
              key={step}
              style={{ animationDelay: `${i * 40}ms` }}
              className="grid animate-fade-up grid-cols-[170px_minmax(0,1fr)] gap-4 border-b border-line py-[15px] text-lg leading-normal max-[860px]:grid-cols-[116px_minmax(0,1fr)]"
            >
              <b>{step}</b>
              <span className="text-graphite">{detail}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
