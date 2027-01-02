import type { Metadata } from "next";
import { JoinSection } from "@/components/JoinSection";
import { MeetsSchedule } from "@/components/meets/MeetsSchedule";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { Stripe } from "@/components/Stripe";
import { seasons } from "@/lib/content";

export const metadata: Metadata = {
  title: "Meets",
  description: `Sage Creek cross country ${seasons[0].year} meet schedule, start times and results.`,
};

// Rebuild hourly so the next meet and past results stay current
export const revalidate = 3600;

export default function MeetsPage() {
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Los_Angeles" }).format(new Date());

  return (
    <div className="relative bg-white text-lg leading-normal text-ink">
      <SiteHeader current="Meets" />
      {seasons
        .filter((s) => s.meets.length)
        .map((s, i) => (
          <MeetsSchedule key={s.year} meets={s.meets} season={s.year} today={today} heading={i ? "h2" : "h1"} />
        ))}
      <Stripe />
      <JoinSection />
      <SiteFooter />
    </div>
  );
}
