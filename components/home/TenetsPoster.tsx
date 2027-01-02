"use client";

import { useLayoutEffect, useRef } from "react";
import { reveal } from "@/lib/reveal";

// Every line is sized to fill the full width, like a type poster.
// The cqw estimate is close enough before fonts load; the measurement makes it exact.
export function TenetsPoster({ title, lines }: { title: string; lines: string[] }) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const box = ref.current;
    if (!box) return;
    const fit = () => {
      const width = box.clientWidth;
      box.querySelectorAll<HTMLElement>("[data-fit]").forEach((el) => {
        el.style.fontSize = "100px";
        el.style.fontSize = `${(100 * width) / el.getBoundingClientRect().width}px`;
      });
    };
    fit();
    document.fonts.ready.then(fit);
    const ro = new ResizeObserver(fit);
    ro.observe(box);
    return () => ro.disconnect();
  }, []);

  const all = [title, ...lines];

  return (
    <div ref={ref} className="@container">
      {all.map((line, i) => (
        <p key={line} {...reveal()} className="m-0">
          <span
            data-fit
            className={`heading inline-block leading-[0.9] tracking-normal whitespace-nowrap ${
              i % 2 && i < all.length - 1 ? "text-silver" : "text-ink"
            }`}
            style={{ fontSize: `${(100 / (line.length * 0.43)).toFixed(2)}cqw` }}
          >
            {line}
          </span>
        </p>
      ))}
    </div>
  );
}
