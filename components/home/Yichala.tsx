import { reveal } from "@/lib/reveal";

// "Yichala" fills the width, cut by a white band carrying "It is possible"
const words = ["It", "is", "possible"];

export function Yichala({ className = "mt-[clamp(40px,5vw,72px)]" }: { className?: string }) {
  return (
    <div {...reveal()} className={`${className} @container`}>
      <div className="relative text-[33.1cqw]">
        <p className="heading text-[1em] leading-none tracking-normal whitespace-nowrap text-pale">Yichala</p>
        <p
          role="img"
          aria-label="It is possible"
          className="absolute top-1/2 right-[1.6%] left-[2.6%] m-0 flex -translate-y-1/2 justify-between py-[0.03em] text-[0.17em] leading-none font-extrabold text-[#5b6267] uppercase before:absolute before:inset-y-0 before:-right-[1em] before:-left-[1em] before:-z-10 before:bg-white before:content-['']"
        >
          {words.map((w, wi) => (
            <span key={w} className="contents">
              {wi > 0 && <b className="w-[0.25em]" />}
              {w.split("").map((ch, i) => (
                <span key={i}>{ch}</span>
              ))}
            </span>
          ))}
        </p>
      </div>
    </div>
  );
}
