"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Coach } from "@/lib/content";
import { reveal } from "@/lib/reveal";

export function CoachGrid({ coaches }: { coaches: Coach[] }) {
  const [openId, setOpenId] = useState<string | null>(null);
  const [closing, setClosing] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const coach = coaches.find((c) => c.id === openId);

  // Slide the panel out, then unmount it
  const close = () => setClosing(true);
  const onAnimationEnd = () => {
    if (closing) {
      setOpenId(null);
      setClosing(false);
    } else {
      // Focus after the slide so the browser doesn't jump to it mid-motion
      closeRef.current?.focus({ preventScroll: true });
    }
  };

  useEffect(() => {
    if (!coach) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setClosing(true);
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [coach]);

  return (
    <>
      <div className="mt-14 grid grid-cols-3 gap-4 max-[820px]:mt-8 max-[820px]:grid-cols-1 max-[820px]:gap-3.5">
        {coaches.map((c, i) => (
          <div key={c.id} {...reveal(i % 3)} className="group flex flex-col overflow-hidden rounded-lg bg-white">
            {c.photo ? (
              <div className="overflow-hidden">
                <Image
                  src={c.photo.src}
                  alt={c.photo.alt}
                  width={816}
                  height={816}
                  sizes="(max-width: 820px) 100vw, 33vw"
                  className="aspect-square w-full object-cover transition-transform duration-700 ease-(--ease-soft) group-hover:scale-[1.04]"
                  style={{ objectPosition: c.photo.position }}
                />
              </div>
            ) : (
              <div className="box-border flex aspect-square w-full items-end bg-line p-[18px] text-sm text-[#4D4D4D] max-[820px]:aspect-[4/3]">
                {c.name} portrait
              </div>
            )}
            <div className="flex flex-1 flex-col px-[26px] pt-[22px] pb-4">
              <p className="label text-slate">{c.role}</p>
              <h2 className="heading mt-2 text-4xl">{c.name}</h2>
              <p className="mt-2.5 mb-2 text-base leading-normal text-graphite">{c.summary}</p>
              <button
                type="button"
                onClick={() => setOpenId(c.id)}
                aria-label={`Read ${c.name} bio`}
                className="mt-auto min-h-11 cursor-pointer self-start border-0 bg-transparent py-2.5 text-base font-bold"
              >
                <span className="link-line link-line-full [--line-gap:4px]">Read bio</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {coach && (
        <div
          className={`fixed inset-0 z-50 flex justify-end bg-[rgba(10,10,10,.6)] ${closing ? "animate-overlay-out" : "animate-overlay-in"}`}
          onClick={close}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${coach.name} bio`}
            onClick={(e) => e.stopPropagation()}
            onAnimationEnd={(e) => e.target === e.currentTarget && onAnimationEnd()}
            className={`box-border h-full will-change-transform ${closing ? "animate-panel-out" : "animate-panel-in"} w-[min(720px,100%)] overflow-y-auto bg-white px-12 pt-10 pb-16 font-sans text-ink max-[820px]:px-5 max-[820px]:pt-5 max-[820px]:pb-12`}
          >
            <BioBody coach={coach} onClose={close} closeRef={closeRef} />
          </div>
        </div>
      )}
    </>
  );
}

function BioBody({
  coach,
  onClose,
  closeRef,
}: {
  coach: Coach;
  onClose: () => void;
  closeRef: React.RefObject<HTMLButtonElement | null>;
}) {
  const { bio } = coach;
  const heading = (title: string) => <p className="label mt-10 text-slate">{title}</p>;

  return (
    <>
      <div className="flex items-center justify-between">
        <p className="label text-slate">{coach.role}</p>
        <button
          ref={closeRef}
          onClick={onClose}
          aria-label="Close bio"
          className="h-11 w-11 cursor-pointer rounded-full border border-line bg-white text-[22px] transition-colors duration-300 ease-(--ease-soft) hover:border-ink"
        >
          ×
        </button>
      </div>
      <p className="heading mt-5 text-[56px]">{coach.name}</p>
      {bio.mantra && <p className="mt-2.5 mb-0 text-xl font-bold">{bio.mantra}</p>}
      {bio.intro.map((p, i) => (
        <p key={i} className={`mb-0 text-[17px] leading-[1.65] text-graphite ${i === 0 ? "mt-5" : "mt-4"}`}>
          {p}
        </p>
      ))}

      {bio.stats && (
        <div className="mt-7 grid grid-cols-3 gap-2">
          {bio.stats.map((s) => (
            <div key={s.label} className="rounded-md bg-fog p-[18px]">
              <p className="heading text-[30px]">{s.value}</p>
              <p className="mt-2 mb-0 text-sm leading-[1.4] text-graphite">{s.label}</p>
            </div>
          ))}
        </div>
      )}

      {bio.sections.map((s, si) => (
        <div key={s.title}>
          {s.style === "rows" ? (
            <>
              {heading(s.title)}
              <div className="mt-2.5 border-t border-[#E5E5E5]">
                {s.items.map((item, i) =>
                  typeof item === "string" ? (
                    <p key={item} className="m-0 border-b border-[#E5E5E5] py-[11px] text-base leading-[1.45]">
                      {i < (s.boldFirst ?? 0) ? <b>{item}</b> : item}
                    </p>
                  ) : (
                    <div key={item.title} className="border-b border-[#E5E5E5] py-[11px] text-base leading-[1.45]">
                      <p className="m-0">{item.title}</p>
                      {item.lines.map((line) => (
                        <p key={line} className="m-0 mt-1 pl-4 text-[15px] text-graphite">
                          {line}
                        </p>
                      ))}
                    </div>
                  ),
                )}
              </div>
            </>
          ) : (
            <>
              <p className="label mt-9 text-slate">{s.title}</p>
              <p className="mt-2.5 mb-0 text-base leading-[1.9]">
                {s.items.map((item, i) => (
                  <span key={typeof item === "string" ? item : item.title}>
                    {i > 0 && <br />}
                    {typeof item === "string" ? item : item.title}
                  </span>
                ))}
              </p>
            </>
          )}
          {bio.depth && bio.depthAfter === si && <DepthTable rows={bio.depth} />}
        </div>
      ))}

      {bio.link && (
        <a
          href={bio.link.href}
          target="_blank"
          rel="noopener"
          className="mt-8 box-border inline-flex min-h-11 items-center rounded-full border-[1.5px] border-ink bg-ink px-[26px] py-4 text-base font-bold text-white transition-colors duration-300 ease-(--ease-soft) hover:bg-transparent hover:text-ink"
        >
          {bio.link.label}
        </a>
      )}
    </>
  );
}

function DepthTable({ rows }: { rows: NonNullable<Coach["bio"]["depth"]> }) {
  const th = "label border-b border-ink py-2.5 text-left font-medium text-slate";
  const td = "border-b border-[#E5E5E5] py-[11px]";
  return (
    <>
      <p className="label mt-10 text-slate">Depth, Event by Event</p>
      <p className="mt-1.5 mb-0 text-sm text-slate">Number of athletes coached under each mark</p>
      <table className="mt-2.5 w-full border-collapse text-[15px] leading-[1.4]">
        <thead>
          <tr>
            <th scope="col" className={th}>Event</th>
            <th scope="col" className={th}>Boys</th>
            <th scope="col" className={th}>Girls</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.event}>
              <th scope="row" className={`${td} pr-3 text-left font-bold`}>{r.event}</th>
              <td className={`${td} pr-3`}>{r.boys}</td>
              <td className={td}>{r.girls}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
