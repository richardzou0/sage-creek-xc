import { contact, join } from "@/lib/content";
import { reveal } from "@/lib/reveal";
import { RoadLines } from "./RoadLines";

export function JoinSection() {
  return (
    <section id="join" className="relative overflow-hidden bg-ink text-white @container">
      <RoadLines />
      <div className="wrap relative">
        <h2 {...reveal()} className="heading text-[length:min(calc((100cqw_-_80px)*0.1655),211.9px)] leading-[1.02] whitespace-nowrap max-[820px]:text-[length:calc((100cqw_-_40px)*0.33)]">
          Are you <br className="hidden max-[820px]:inline" />
          all in?
        </h2>
        <div {...reveal(2)} className="mt-[clamp(28px,3.4cqw,48px)] flex items-center justify-between gap-x-16 gap-y-8 max-[820px]:flex-col max-[820px]:items-stretch">
          <p className="m-0 max-w-[640px] text-[21px] leading-normal text-[#D4D4D4]">{join.text}</p>
          <div className="flex flex-none gap-3">
            <a href={`mailto:${contact.email}`} className="pill min-h-[60px] px-[30px] text-[17px] max-[820px]:flex-1 max-[820px]:px-3">
              Email Coach J
            </a>
            <a href={contact.summerTrainingUrl} target="_blank" rel="noopener" className="pill-outline min-h-[60px] px-[30px] text-[17px] max-[820px]:flex-1 max-[820px]:px-3">
              Summer training
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
