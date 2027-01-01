import type { Metadata } from "next";
import Image from "next/image";
import { CoachGrid } from "@/components/coaches/CoachGrid";
import { JoinSection } from "@/components/JoinSection";
import { RoadLines } from "@/components/RoadLines";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { Stripe } from "@/components/Stripe";
import { coachQuote, coaches, colleges, press } from "@/lib/content";
import { reveal } from "@/lib/reveal";

export const metadata: Metadata = {
  title: "Coaches",
  description: "Coach J and the Sage Creek cross country coaching staff.",
};

export default function CoachesPage() {
  return (
    <>
      <SiteHeader current="Coaches" />
      <div className="relative bg-white text-lg leading-normal text-ink @container">
        <section className="bg-fog">
          <div className="wrap">
            <h1 className="heading animate-rise text-[clamp(60px,9.4cqw,136px)] [animation-delay:100ms]">
              <span className="text-silver">The team behind</span>
              <br />
              the team.
            </h1>
            <CoachGrid coaches={coaches} />
          </div>
        </section>

        <section className="relative overflow-hidden bg-ink text-white">
          <RoadLines variant="quote" />
          <div className="relative mx-auto box-border max-w-[1360px] px-[clamp(20px,2.8cqw,40px)] py-[clamp(72px,9cqw,130px)]">
            <p {...reveal()} className="heading text-[clamp(54px,8.7cqw,125.6px)] leading-[1.04]">{coachQuote.text}</p>
            <p className="label mt-8 text-[13px] text-silver">{coachQuote.by}</p>
          </div>
        </section>

        <Stripe last="#0A0A0A" />

        <section className="wrap">
          <h2 {...reveal()} className="heading text-[clamp(54px,7.6cqw,110px)]">
            From here <br className="hidden max-[820px]:inline" />
            to college.
          </h2>
          <ul className="mt-[clamp(36px,4.6cqw,64px)] grid list-none grid-cols-4 gap-x-10 gap-y-[clamp(28px,4cqw,56px)] p-0 max-[820px]:grid-cols-2 max-[820px]:gap-x-5 max-[820px]:gap-y-6">
            {colleges.map((c, i) => (
              <li key={c.name} {...reveal(i % 4)} className="flex min-h-[clamp(64px,7cqw,100px)] items-center justify-center">
                <Image src={c.src} alt={c.name} width={c.w} height={c.h} className="block h-auto max-w-full" style={{ width: c.width }} />
              </li>
            ))}
          </ul>
        </section>

        <section className="bg-fog">
          <div className="wrap grid grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-16 max-[820px]:grid-cols-1 max-[820px]:gap-6">
            <h2 {...reveal()} className="heading text-[clamp(54px,6.6cqw,96px)]">In the press</h2>
            <div>
              {press.map((p, i) => (
                <a key={p.href} {...reveal(i)} href={p.href} target="_blank" rel="noopener" className="block border-b border-line py-5">
                  <span className="label block text-slate">{p.source}</span>
                  <span className="mt-2 block text-xl leading-[1.3] font-bold tracking-[-0.01em]">
                    <span className="link-line">{p.title}</span>
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <Stripe />
        <JoinSection />
        <SiteFooter />
      </div>
    </>
  );
}
