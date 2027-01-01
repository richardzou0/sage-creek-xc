import Image from "next/image";
import Link from "next/link";
import { contact, footerWords, nav } from "@/lib/content";
import { reveal } from "@/lib/reveal";

const wordColor = (i: number) => (i % 3 === 1 ? "#9A9A9A" : i % 3 === 2 ? "#767676" : undefined);

export function SiteFooter() {
  const links = [
    ...nav.map((n) => ({ label: n.label, href: n.href, internal: true })),
    { label: contact.instagram, href: contact.instagramUrl, internal: false },
    { label: contact.phone, href: contact.phoneHref, internal: false },
  ];

  return (
    <footer className="border-t border-[#2B2B2B] bg-ink text-white">
      <div className="wrap !pt-16 !pb-0 max-[820px]:!pt-10">
        <div {...reveal()} className="flex flex-wrap items-start justify-between gap-x-10 gap-y-7">
          <Link href="/" className="inline-flex items-center gap-5">
            <Image
              src="/images/logo.png"
              alt=""
              width={351}
              height={400}
              className="block h-[100px] w-auto flex-none object-contain max-[820px]:h-20"
            />
            <span className="text-xl leading-[1.4] font-semibold max-[820px]:text-[17px]">
              Sage Creek High School
              <br />
              Cross Country
              <br />
              <span className="font-normal text-silver">Carlsbad, CA</span>
            </span>
          </Link>
          <div className="grid grid-cols-[repeat(3,auto)] gap-x-16 text-[17px] leading-[1.4] max-[820px]:w-full max-[820px]:justify-between max-[820px]:gap-x-0 max-[820px]:text-[15px]">
            {links.map((l) =>
              l.internal ? (
                <Link key={l.label} href={l.href} className="inline-flex min-h-11 items-center whitespace-nowrap">
                  <span className="link-line">{l.label}</span>
                </Link>
              ) : (
                <a
                  key={l.label}
                  href={l.href}
                  {...(l.href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}
                  className="inline-flex min-h-11 items-center whitespace-nowrap"
                >
                  <span className="link-line">{l.label}</span>
                </a>
              ),
            )}
          </div>
        </div>
      </div>
      <div className="overflow-hidden py-14 max-[820px]:pt-9 max-[820px]:pb-10">
        <div className="heading motion-pause flex w-max animate-footer">
          {[0, 1, 2].map((copy) => (
            <ul key={copy} aria-hidden={copy > 0 || undefined} className="m-0 flex flex-none list-none p-0">
              {footerWords.map((w, i) => (
                <li
                  key={w}
                  className="pr-[0.32em] text-[clamp(56px,6.05vw,86px)] leading-[1.15] whitespace-nowrap"
                  style={{ color: wordColor(i) }}
                >
                  {w}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </footer>
  );
}
