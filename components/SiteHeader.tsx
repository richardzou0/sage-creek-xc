"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { nav } from "@/lib/content";

type Props = {
  current?: string;
};

export function SiteHeader({ current }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="relative z-[3] mx-auto box-border flex w-full max-w-[1360px] items-center justify-between gap-5 px-10 py-6 text-white max-[1100px]:gap-2 max-[820px]:px-5 max-[820px]:py-3">
        <Link
          href="/"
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
          <span className="text-[22px] font-black tracking-[-0.03em] whitespace-nowrap max-[820px]:text-xl">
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
        <a href="#join" className="pill min-h-11 px-6 text-base">
          Join
        </a>
        <button
          type="button"
          aria-label="Menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="-mr-3 hidden h-12 w-12 cursor-pointer items-center justify-center border-0 bg-transparent text-white max-[1100px]:flex"
        >
          <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 7h18M3 17h18" />
          </svg>
        </button>
      </header>
      {open && (
        <nav className="absolute top-[68px] right-0 left-0 z-[4] animate-menu-in bg-ink px-5 pt-2 pb-7 text-white">
          {nav.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setOpen(false)}
              className="heading flex min-h-[60px] items-center text-[40px]"
            >
              <span className="link-line [--line:3px]">{item.label}</span>
            </Link>
          ))}
        </nav>
      )}
    </>
  );
}
