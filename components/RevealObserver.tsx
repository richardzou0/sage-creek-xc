"use client";

import { usePathname } from "next/navigation";
import { useLayoutEffect } from "react";

// Marks [data-reveal] elements as shown when they scroll into view.
// The fade-up itself lives in globals.css.
export function RevealObserver() {
  const pathname = usePathname();

  useLayoutEffect(() => {
    const els = document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-shown])");
    const show = (el: Element) => el.setAttribute("data-shown", "");

    if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      els.forEach(show);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            show(e.target);
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  return null;
}
