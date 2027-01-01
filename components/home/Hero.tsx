import Image from "next/image";
import Link from "next/link";
import { heroSlides } from "@/lib/content";
import { SiteHeader } from "../SiteHeader";

// The three wins fade into each other, 4.5 seconds each
const fade = ["", "animate-slide-2 motion-pause opacity-0", "animate-slide-3 motion-pause opacity-0"];

export function Hero() {
  return (
    <section className="relative flex h-[900px] flex-col overflow-hidden bg-ink text-white @container max-[820px]:h-[700px]">
      {heroSlides.map((s, i) => (
        <div key={s.src} className={fade[i]}>
          <Image
            src={s.src}
            alt={s.alt}
            width={2200}
            height={1314}
            sizes="100vw"
            priority={i === 0}
            className={`absolute top-0 left-0 h-auto w-full max-[820px]:hidden ${i === 0 ? "animate-hero-zoom" : ""}`}
          />
          <Image
            src={s.phone}
            alt={s.alt}
            width={1100}
            height={1049}
            sizes="100vw"
            priority={i === 0}
            className={`absolute top-0 left-0 hidden h-[372px] w-full object-cover max-[820px]:block ${i === 0 ? "animate-hero-zoom" : ""}`}
          />
        </div>
      ))}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,10,10,.55)_0,rgba(10,10,10,0)_200px,rgba(10,10,10,0)_38%,#0A0A0A_77%)] max-[820px]:bg-[linear-gradient(180deg,rgba(10,10,10,.5)_0,rgba(10,10,10,0)_120px,rgba(10,10,10,0)_210px,#0A0A0A_370px)]" />
      <SiteHeader />
      <div className="relative mx-auto mt-auto box-border w-full max-w-[1360px] px-[clamp(20px,2.8cqw,40px)] pb-[clamp(32px,4cqw,56px)]">
        <h1 className="heading text-[clamp(57px,9cqw,134px)] leading-[1.04]">
          <span className="block animate-rise [animation-delay:150ms]">The best in</span>
          <span className="block animate-rise [animation-delay:270ms]">
            <span className="text-steel">San Diego</span> history.
          </span>
        </h1>
        <div className="mt-6 flex animate-rise flex-wrap items-center justify-between gap-x-8 gap-y-5 [animation-delay:420ms]">
          <div>
            <p className="label text-[clamp(12px,1cqw,14px)] font-bold text-gold">
              Carlsbad, CA · 2026 CIF D-IV Boys &amp; Girls State Champions
            </p>
            <p className="mt-2 mb-0 text-[clamp(18px,1.5cqw,21px)] leading-[1.45] text-[#E5E5E5]">
              Girls 18th in the nation at Nike Cross Nationals.
            </p>
          </div>
          <div className="flex min-w-[min(100%,350px)] flex-[0_1_auto] flex-wrap justify-end gap-3">
            <a href="#join" className="pill min-h-[58px] px-[30px] text-[17px] max-[820px]:flex-auto">
              Join the team
            </a>
            <Link href="/meets" className="pill-outline min-h-[58px] px-7 text-[17px] max-[820px]:flex-auto">
              2026 meets
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
