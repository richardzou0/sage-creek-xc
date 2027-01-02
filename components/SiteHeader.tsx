"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { nav } from "@/lib/content";

type Props = {
  current?: string;
  // See-through over the home hero until the page scrolls
  overlay?: boolean;
};

export function SiteHeader({ current, overlay = false }: Props) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  // Hide on scroll down, show on scroll up
  useEffect(() => {
    let lastY = window.scrollY;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      setScrolled(y > 8);
      if (y > 200 && y > lastY + 4) setHidden(true);
      else if (y < lastY - 4 || y <= 200) setHidden(false);
      lastY = y;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  const solid = open || scrolled || !overlay;
  const compact = scrolled && !open;

  return (
    <>
      {/* Holds the header's space on pages where it doesn't sit over a photo */}
      {!overlay && <div aria-hidden="true" className="h-[92px] bg-ink max-[820px]:h-[72px]" />}

      <div
        className={`fixed inset-x-0 top-0 z-40 text-white transition-transform duration-500 ease-(--ease-soft) ${
          hidden && !open ? "-translate-y-full" : "translate-y-0"
        }`}
      >
        <div
          aria-hidden="true"
          className={`absolute inset-0 bg-ink transition-opacity duration-500 ease-(--ease-soft) ${solid ? "opacity-100" : "opacity-0"}`}
        />
        <header
          className={`relative mx-auto box-border flex w-full max-w-[1360px] items-center justify-between gap-5 px-10 transition-[padding] duration-500 ease-(--ease-soft) max-[1100px]:gap-2 max-[820px]:px-5 max-[820px]:py-3 ${
            compact ? "py-3" : "py-6"
          }`}
        >
          <Link
            href="/"
            onClick={() => setOpen(false)}
            className="flex min-h-11 items-center gap-3 leading-[1.2] max-[1100px]:flex-1 max-[820px]:gap-2"
          >
            <Image
              src="/images/logo.png"
              alt=""
              width={351}
              height={400}
              priority
              className="-my-3 h-[68px] w-[60px] flex-none object-contain max-[820px]:-my-1 max-[820px]:h-12 max-[820px]:w-[42px]"
            />
            <span className="font-[family-name:var(--font-spartans)] text-[26px] leading-none whitespace-nowrap max-[820px]:text-[22px]">
              SAGE CREEK XC
            </span>
          </Link>
          <nav className="flex gap-7 text-base font-medium max-[1100px]:hidden">
            {nav.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                aria-current={current === item.label ? "page" : undefined}
                className="inline-flex min-h-11 items-center"
              >
                <span className="link-line [--line-gap:6px] [--line:2px]">{item.label}</span>
              </Link>
            ))}
          </nav>
          <a href="#join" onClick={() => setOpen(false)} className="pill min-h-11 px-6 text-base">
            Join
          </a>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Menu"}
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen(!open)}
            className="-mr-3 hidden h-12 w-12 cursor-pointer items-center justify-center border-0 bg-transparent text-white max-[1100px]:flex"
          >
            <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path
                d="M3 12h18"
                className={`origin-center transition-transform duration-500 ease-(--ease-soft) [transform-box:fill-box] ${
                  open ? "scale-x-[0.9] rotate-45" : "-translate-y-[5px]"
                }`}
              />
              <path
                d="M3 12h18"
                className={`origin-center transition-transform duration-500 ease-(--ease-soft) [transform-box:fill-box] ${
                  open ? "scale-x-[0.9] -rotate-45" : "translate-y-[5px]"
                }`}
              />
            </svg>
          </button>
        </header>

        {/* Menu unfolds from the same black block */}
        <div
          id="site-menu"
          className={`relative grid transition-[grid-template-rows] duration-500 ease-(--ease-soft) min-[1101px]:hidden ${
            open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
          }`}
        >
          <nav className="overflow-hidden" inert={!open}>
            <div className="px-5 pt-2 pb-7">
              {nav.map((item, i) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  style={{ transitionDelay: open ? `${100 + i * 50}ms` : "0ms" }}
                  className={`heading flex min-h-[60px] items-center text-[40px] transition-[opacity,transform] duration-500 ease-(--ease-soft) ${
                    open ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0"
                  }`}
                >
                  <span className="link-line [--line:3px]">{item.label}</span>
                </Link>
              ))}
            </div>
          </nav>
        </div>
      </div>
    </>
  );
}
