import Image from "next/image";
import Link from "next/link";
import { Hero } from "@/components/home/Hero";
import { Warmup } from "@/components/home/Warmup";
import { Yichala } from "@/components/home/Yichala";
import { JoinSection } from "@/components/JoinSection";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { Stripe } from "@/components/Stripe";
import { reveal } from "@/lib/reveal";
import { keyItems, pillars, races, teamPhotos, tenets, ticker, wholeAthlete } from "@/lib/content";

const arrow = (
  <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-none transition-transform duration-300 ease-(--ease-soft) group-hover:translate-x-0.5 group-hover:-translate-y-0.5 max-[860px]:h-5 max-[860px]:w-5">
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

export default function Home() {
  const tickerText = ticker.join(" · ") + " · ";

  return (
    <div className="relative overflow-x-clip bg-white text-lg leading-normal text-ink">
      <SiteHeader overlay />
      <Hero />

      <div className="overflow-hidden bg-green py-4 text-white">
        <div aria-hidden="true" className="motion-pause flex w-max animate-ticker">
          {[0, 1].map((i) => (
            <span key={i} className="label pr-12 text-sm whitespace-nowrap">
              {tickerText}
            </span>
          ))}
        </div>
      </div>

      <section id="who" className="wrap">
        <h2 {...reveal()} className="heading text-[clamp(62px,8.1vw,117px)]">
          <span className="text-silver">Good runners.</span>
          <br />
          Made great.
        </h2>
        <div className="mt-[clamp(36px,4.5vw,64px)] grid grid-cols-3 gap-10 max-[820px]:grid-cols-1 max-[820px]:gap-6">
          {pillars.map((p, i) => (
            <div key={p.title} {...reveal(i)} className="group max-[820px]:grid max-[820px]:grid-cols-[132px_minmax(0,1fr)] max-[820px]:items-center max-[820px]:gap-[18px]">
              <div className="overflow-hidden rounded-md">
                <Image
                  src={p.src}
                  alt={p.alt}
                  width={800}
                  height={800}
                  sizes="(max-width: 820px) 132px, 33vw"
                  className="aspect-square w-full object-cover transition-transform duration-700 ease-(--ease-soft) group-hover:scale-[1.04]"
                  style={{ objectPosition: p.position }}
                />
              </div>
              <div>
                <h3 className="heading mt-6 text-[clamp(38px,4vw,60px)] max-[820px]:mt-0">{p.title}</h3>
                <p className="mt-3 mb-0 text-lg leading-normal text-graphite max-[820px]:mt-1.5 max-[820px]:text-base">{p.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Stripe last="#0A0A0A" />

      <section id="path" className="wrap">
        <div {...reveal()} className="overflow-hidden rounded-lg bg-ink text-white">
          <h2 className="heading px-[clamp(20px,3.4vw,48px)] py-[clamp(28px,3.4vw,48px)] text-[clamp(58px,9vw,130px)]">
            The whole athlete.
          </h2>
          <div className="grid grid-cols-4 gap-0.5 max-[820px]:grid-cols-2">
            {wholeAthlete.map((t) => (
              <div key={t.title} className="group relative box-border flex h-[340px] items-end overflow-hidden px-7 pt-6 pb-[22px] max-[820px]:h-[190px] max-[820px]:px-[18px] max-[820px]:py-4">
                <Image src={t.src} alt={t.alt} fill sizes="(max-width: 820px) 50vw, 25vw" className="object-cover transition-transform duration-700 ease-(--ease-soft) group-hover:scale-[1.05]" style={{ objectPosition: t.position }} />
                <i className="absolute inset-0 bg-[rgba(10,10,10,.42)]" />
                <p className="heading relative text-[clamp(38px,4.9vw,70px)]">{t.title}</p>
              </div>
            ))}
          </div>
          <div className="mt-0.5 grid grid-cols-2 gap-0.5 max-[820px]:grid-cols-1">
            <div className="bg-green px-[clamp(20px,3.4vw,48px)] py-[clamp(24px,2.6vw,36px)]">
              <p className="heading text-[clamp(32px,3.2vw,46px)]">Built on science.</p>
            </div>
            <Link href="/coaches" className="group block bg-gold px-[clamp(20px,3.4vw,48px)] py-[clamp(24px,2.6vw,36px)] text-ink transition-colors duration-300 ease-(--ease-soft) hover:bg-ink hover:text-gold hover:shadow-[inset_0_0_0_2px_var(--color-gold)]">
              <p className="heading text-[clamp(32px,3.2vw,46px)]">
                Coaching staff support{" "}
                <span className="inline-block transition-transform duration-300 ease-(--ease-soft) group-hover:translate-x-1.5">→</span>
              </p>
            </Link>
          </div>
        </div>

        <div {...reveal()} className="mx-[calc(50%-50vw)] mt-[clamp(40px,5vw,72px)] overflow-hidden">
          <div className="motion-pause flex w-max animate-tenets">
            {[0, 1].map((copy) => (
              <ul key={copy} aria-hidden={copy > 0 || undefined} className="m-0 flex flex-none list-none p-0">
                {tenets.map((t, i) => (
                  <li
                    key={t}
                    className={`heading pr-[0.32em] text-[clamp(48px,7.2vw,104px)] leading-[1.15] whitespace-nowrap ${
                      i % 2 ? "text-[#6B6B6B]" : "text-graphite"
                    }`}
                  >
                    {t}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>

        <Yichala />
      </section>

      <Stripe />

      <section id="road" className="bg-ink text-white">
        <div className="wrap">
          <h2 {...reveal()} className="heading text-[clamp(54px,6.9vw,99px)] text-pale">
            <span className="text-slate">The</span> best races <span className="text-slate">are</span> where we go
          </h2>
          <div className="mt-[clamp(28px,3.4vw,48px)] grid grid-cols-3 gap-4 max-[820px]:grid-cols-1 max-[820px]:gap-7">
            {races.map((r, i) => (
              <div key={r.name} {...reveal(i)} className="group">
                <div className="overflow-hidden rounded-lg">
                  <Image
                    src={r.src}
                    alt={r.alt}
                    width={900}
                    height={640}
                    sizes="(max-width: 820px) 100vw, 33vw"
                    className="h-80 w-full object-cover transition-transform duration-700 ease-(--ease-soft) group-hover:scale-[1.04] max-[820px]:h-[190px]"
                    style={{ objectPosition: r.position }}
                  />
                </div>
                <p className="label mt-[18px] text-[#B3B3B3]">{r.place}</p>
                <h3 className="heading mt-2 text-[clamp(34px,2.8vw,40px)]">{r.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap">
        <h2 {...reveal()} className="heading mb-[clamp(20px,2.6vw,36px)] text-[clamp(54px,6.6vw,96px)]">
          <span className="text-silver">A plan for</span>
          <br />
          every level
        </h2>
        <div className="grid auto-rows-[260px] grid-cols-4 gap-3 max-[820px]:auto-rows-[150px] max-[820px]:grid-cols-2 max-[820px]:gap-2">
          {teamPhotos.map((p, i) => (
            <div
              key={p.src}
              {...reveal(i)}
              className={`group relative overflow-hidden rounded-md ${p.size === "big" ? "col-span-2 row-span-2" : p.size === "tall" ? "row-span-2" : ""}`}
            >
              <Image src={p.src} alt={p.alt} fill sizes="(max-width: 820px) 50vw, 50vw" className="object-cover transition-transform duration-700 ease-(--ease-soft) group-hover:scale-[1.04]" style={{ objectPosition: p.position }} />
            </div>
          ))}
        </div>
      </section>

      <section id="week" className="wrap !pt-0">
        <h2 {...reveal()} className="heading mb-6 text-[clamp(54px,5.6vw,80px)]">Key team items</h2>
        <div className="grid grid-cols-3 gap-3 max-[860px]:grid-cols-2 max-[860px]:gap-2">
          {keyItems.map((k, i) => {
            const external = k.href.startsWith("http");
            return (
              <div key={k.label} {...reveal(i)}>
                <a
                  href={k.href}
                  {...(external ? { target: "_blank", rel: "noopener" } : {})}
                  className="heading group box-border flex h-24 flex-row-reverse items-center justify-between gap-3 rounded-lg bg-fog px-6 text-[clamp(28px,2.2vw,32px)] leading-[1.1] transition-colors duration-300 ease-(--ease-soft) hover:bg-green hover:text-white max-[860px]:h-20 max-[860px]:pr-3.5 max-[860px]:pl-4 max-[860px]:text-[22px]"
                >
                  {arrow}
                  <span className="text-slate transition-colors duration-300 group-hover:text-white">{k.label}</span>
                </a>
              </div>
            );
          })}
        </div>
      </section>

      <Warmup />

      <Stripe />
      <JoinSection />
      <SiteFooter />
    </div>
  );
}
