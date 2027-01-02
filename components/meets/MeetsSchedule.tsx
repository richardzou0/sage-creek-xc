"use client";

import Image from "next/image";
import { useState } from "react";
import type { Meet } from "@/lib/content";
import { reveal } from "@/lib/reveal";

const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const weekLetters = ["S", "M", "T", "W", "T", "F", "S"];

const pad = (n: number) => String(n).padStart(2, "0");
const parse = (s: string) => {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d);
};
const compact = (d: Date) => `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}`;

function calendarLink(m: Meet) {
  const start = parse(m.date);
  const end = new Date(start);
  end.setDate(end.getDate() + 1);
  return (
    "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" +
    encodeURIComponent("Sage Creek XC: " + m.name) +
    `&dates=${compact(start)}/${compact(end)}&location=` +
    encodeURIComponent(m.location)
  );
}

const calIcon = (
  <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 11V6a1.5 1.5 0 0 0-1.5-1.5h-13A1.5 1.5 0 0 0 4 6v12.5A1.5 1.5 0 0 0 5.5 20H11M4 9.5h16M8 2.5v4M16 2.5v4M17.5 14.5v6M14.5 17.5h6" />
  </svg>
);

type Season = { year: number; meets: Meet[] };
type Props = { seasons: Season[]; today: string };

export function MeetsSchedule({ seasons, today }: Props) {
  const all = seasons.flatMap((s) => s.meets).sort((a, b) => a.date.localeCompare(b.date));
  const next = all.find((m) => m.date >= today) ?? all[all.length - 1];
  const [sel, setSel] = useState(next.date);
  const selected = all.find((m) => m.date === sel) ?? next;
  // Two seasons can both have an October, so calendars carry the year
  const withYear = seasons.length > 1;

  const groups = seasons.map(({ year, meets }) => ({
    year,
    months: [...new Set(meets.map((m) => Number(m.date.slice(5, 7))))].map((month) => {
      const lead = new Date(year, month - 1, 1).getDay();
      const len = new Date(year, month, 0).getDate();
      const cells = Array.from({ length: Math.ceil((lead + len) / 7) * 7 }, (_, i) => {
        const n = i - lead + 1;
        const inside = n >= 1 && n <= len;
        const date = `${year}-${pad(month)}-${pad(n)}`;
        return { n: inside ? n : null, date, meet: inside ? meets.find((m) => m.date === date) : undefined };
      });
      const name = monthNames[month - 1];
      return { month, name, label: withYear ? `${name} ${year}` : name, cells, meets: meets.filter((m) => Number(m.date.slice(5, 7)) === month) };
    }),
  }));

  const pick = (date: string) => {
    setSel(date);
    // Each meet appears in both layouts; scroll to whichever is showing
    const rows = document.querySelectorAll<HTMLElement>(`[data-meet="${date}"]`);
    rows.forEach((el) => el.offsetParent && el.scrollIntoView({ behavior: "smooth", block: "center" }));
  };

  const rowColors = (m: Meet) => {
    const on = m.date === sel;
    const past = m.date < today;
    return {
      on,
      past,
      bg: on ? "#154734" : "transparent",
      fg: on ? "#FFFFFF" : past ? "#646B70" : "#0A0A0A",
      sub: on ? "#FFFFFF" : "#5B6267",
    };
  };

  const action = (m: Meet) =>
    m.date < today ? (
      <a href={m.url} target="_blank" rel="noopener" aria-label={`${m.name} results`} className="inline-flex min-h-11 items-center text-base font-bold">
        <span className="link-line link-line-full">Results</span>
      </a>
    ) : (
      <a href={calendarLink(m)} target="_blank" rel="noopener" aria-label={`Add ${m.name} to calendar`} title="Add to calendar" className="-mr-2.5 inline-flex h-11 w-11 items-center justify-center transition-transform duration-300 ease-(--ease-soft) hover:scale-110">
        {calIcon}
      </a>
    );

  const standards = (m: Meet) =>
    m.standards && (
      <>
        <span>
          {m.standards.label ? `${m.standards.label} boys` : "Boys"} under {m.standards.boys}
        </span>
        <span>
          {m.standards.label ? `${m.standards.label} girls` : "Girls"} under {m.standards.girls}
        </span>
      </>
    );

  const calendars = (months: (typeof groups)[number]["months"], big: boolean) =>
    months.map((mo) => (
      <div key={mo.label} className={big ? "" : "flex-[0_0_308px] snap-start"}>
        <div className={`heading leading-[1.2] ${big ? "mb-1 ml-3 text-[22px]" : "mb-1 ml-3.5 text-2xl"}`}>{mo.label}</div>
        <div className={`grid grid-cols-7 ${big ? "auto-rows-[30px] gap-[3px]" : "auto-rows-[40px] gap-1"}`}>
          {weekLetters.map((l, i) => (
            <div key={i} className="flex items-center justify-center text-[13px] font-semibold text-steel">
              {l}
            </div>
          ))}
          {mo.cells.map((c, i) => {
            if (c.meet) {
              const on = c.date === sel;
              const past = c.date < today;
              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => pick(c.date)}
                  aria-label={`${c.meet.name}, ${mo.name} ${c.n}, ${c.date.slice(0, 4)}`}
                  className="flex cursor-pointer items-center justify-center rounded-md border-0 text-[15px] font-extrabold transition-[background-color,color,transform] duration-300 ease-(--ease-soft) hover:scale-110"
                  style={{ background: on ? "#FFFFFF" : past ? "#50575C" : "#2A8453", color: on ? "#0A0A0A" : "#FFFFFF" }}
                >
                  {c.n}
                </button>
              );
            }
            const now = c.n !== null && c.date === today;
            return (
              <div
                key={i}
                className="flex items-center justify-center rounded-md border-[1.5px] text-[15px] font-medium"
                style={{ borderColor: now ? "#FFFFFF" : "transparent", color: now ? "#FFFFFF" : "#A9B0B5" }}
              >
                {c.n}
              </div>
            );
          })}
        </div>
      </div>
    ));

  return (
    <>
      {/* Desktop: every season in one list beside the photo and calendars */}
      <main className="flex flex-wrap items-stretch max-[820px]:hidden">
        <section className="box-border min-w-0 flex-[999_1_640px] pt-11 pr-10 pb-14 pl-16">
          {groups.map(({ year, months }, g) => {
            const Heading = g ? "h2" : "h1";
            return (
              <div key={year} className={g ? "mt-20" : ""}>
                <Heading className="heading m-0 mb-6 animate-rise text-[84px] leading-[1.05] [animation-delay:100ms]">{year} season</Heading>
                <div className="overflow-x-auto">
                  <div className="min-w-[520px]">
                    {months.map((mo, i) => (
                      <div key={mo.month} {...reveal(i)} className="grid grid-cols-[clamp(124px,20%,172px)_minmax(0,1fr)] border-t-2 border-ink pb-5">
                        <h3 className="heading m-0 pt-3.5 text-[28px] leading-[1.2]">{mo.name}</h3>
                        <div>
                          {mo.meets.map((m) => {
                            const c = rowColors(m);
                            const d = parse(m.date);
                            return (
                              <div
                                key={m.date}
                                data-meet={m.date}
                                className="box-border grid min-h-[68px] grid-cols-[92px_minmax(0,1fr)_clamp(134px,24.8%,176px)_60px] items-center border-b border-line px-4 py-1.5 transition-colors duration-500 ease-(--ease-soft)"
                                style={{ background: c.bg, color: c.fg }}
                              >
                                <div className="flex items-baseline gap-2">
                                  <span className="heading min-w-8 text-[30px] leading-[1.1]">{d.getDate()}</span>
                                  <span className="text-[15px] font-semibold" style={{ color: c.sub }}>{dayNames[d.getDay()]}</span>
                                </div>
                                <div className="flex flex-col gap-0.5 pr-2">
                                  <span className="text-[19px] leading-[1.25] font-bold">{m.name}</span>
                                  <span className="text-[15px] leading-[1.4]" style={{ color: c.sub }}>{m.location}</span>
                                  {m.start && <span className="text-[15px] leading-[1.4]" style={{ color: c.sub }}>{m.start}</span>}
                                </div>
                                <div className="flex flex-col gap-0.5 text-[15px]" style={{ color: c.sub }}>
                                  {m.who && <span>{m.who}</span>}
                                  {standards(m)}
                                </div>
                                <div className="flex justify-end">{action(m)}</div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </section>
        <aside className="flex max-w-full min-w-0 flex-[1_0_min(100%,420px)] flex-col bg-ink text-white">
          <div className="relative min-h-0 flex-[1_1_280px]">
            <Image key={selected.date} src={selected.photo} alt="" fill sizes="420px" className="animate-fade-in object-cover" style={{ objectPosition: selected.position }} />
          </div>
          <div className="flex flex-col gap-7 px-10 pt-8 pb-10">{groups.map((g) => calendars(g.months, true))}</div>
        </aside>
      </main>

      {/* Phone: each season's calendars swipe above its list */}
      <main className="hidden max-[820px]:block">
        {groups.map(({ year, months }, g) => {
          const Heading = g ? "h2" : "h1";
          return (
            <div key={year}>
              <Heading className="heading m-0 animate-rise px-5 pt-7 pb-5 text-[52px] leading-[1.1]">{year} season</Heading>
              <div
                tabIndex={0}
                role="group"
                aria-label={`${year} calendar`}
                className="flex snap-x snap-mandatory scroll-pl-5 gap-8 overflow-x-auto bg-ink px-5 pt-5 pb-6 text-white [scrollbar-width:none]"
              >
                {calendars(months, false)}
              </div>
              <div className="pt-7 pb-8">
                {months.map((mo) => (
                  <section key={mo.month} {...reveal()} className="pb-7">
                    <h3 className="heading mx-5 border-b-2 border-ink pb-2 text-[28px] leading-[1.2]">{mo.name}</h3>
                    {mo.meets.map((m) => {
                      const c = rowColors(m);
                      const d = parse(m.date);
                      return (
                        <div key={m.date} data-meet={m.date} className="px-5 transition-colors duration-500 ease-(--ease-soft)" style={{ background: c.bg, color: c.fg }}>
                          <div className="grid grid-cols-[56px_minmax(0,1fr)_auto] items-center gap-x-2 border-b border-line py-3.5">
                            <div className="flex flex-col self-start">
                              <span className="heading text-[30px] leading-[1.1]">{d.getDate()}</span>
                              <span className="text-sm font-semibold" style={{ color: c.sub }}>{dayNames[d.getDay()]}</span>
                            </div>
                            <div className="flex flex-col gap-[3px] self-start text-[15px] leading-[1.4]" style={{ color: c.sub }}>
                              <span className="text-lg leading-[1.25] font-bold" style={{ color: c.fg }}>{m.name}</span>
                              <span>{m.location}</span>
                              {m.start && <span>{m.start}</span>}
                              {m.who && <span>{m.who}</span>}
                              {standards(m)}
                            </div>
                            <div>{action(m)}</div>
                          </div>
                        </div>
                      );
                    })}
                  </section>
                ))}
              </div>
            </div>
          );
        })}
      </main>
    </>
  );
}
