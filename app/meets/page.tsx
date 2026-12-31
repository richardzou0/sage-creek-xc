import type { Metadata } from "next";
import { JoinSection } from "@/components/JoinSection";
import { MeetsSchedule } from "@/components/meets/MeetsSchedule";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { Stripe } from "@/components/Stripe";
import { meets, season } from "@/lib/content";

export const metadata: Metadata = {
  title: "Meets",
  description: `Sage Creek cross country ${season} meet schedule, start times and results.`,
};

// Rebuild hourly so the next meet and past results stay current
export const revalidate = 3600;

export default function MeetsPage() {
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Los_Angeles" }).format(new Date());

  return (
    <div className="relative bg-white text-lg leading-normal text-ink">
      <div className="relative bg-ink">
        <SiteHeader current="Meets" />
      </div>
      <MeetsSchedule meets={meets} season={season} today={today} />
      <Stripe />
      <JoinSection />
      <SiteFooter />
    </div>
  );
}
