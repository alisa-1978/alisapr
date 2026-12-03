import Image from "next/image";
import { Check } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { BookingWidget } from "@/components/BookingWidget";
import { Reveal } from "@/components/Reveal";
import { bookingConfig } from "@/lib/booking";
import { pageMeta } from "@/lib/seo";
import { serviceOptions } from "@/content/services";

export const metadata = pageMeta({
  title: "Book a Free PR Consultation with Alisa D'Souza | ALISA PR",
  description: "Book a free 1-hour consultation with Alisa D'Souza. Pick a time in your timezone and get a Google Meet invite instantly.",
  path: "/book",
});

export const dynamic = "force-dynamic";

export default async function BookPage({ searchParams }: { searchParams: Promise<{ service?: string }> }) {
  const sp = await searchParams;
  const cfg = bookingConfig();
  const def = sp.service && serviceOptions.includes(sp.service) ? sp.service : undefined;
  return (
    <section className="relative overflow-hidden pb-24 pt-32 sm:pt-40">
      <div className="pointer-events-none absolute -left-40 top-0 h-[600px] w-[600px] rounded-full bg-peach/70 blur-[120px]" />
      <div className="container-x relative">
        <Breadcrumbs items={[{ label: "Book a call", href: "/book" }]} />
        <div className="mt-10 grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal>
            <p className="eyebrow">Free consultation</p>
            <h1 className="h-display mt-5 !text-5xl sm:!text-6xl">Talk to <strong className="font-bold text-orange">ALISA PR.</strong></h1>
            <p className="lead mt-6">Pick a time that suits you. You&apos;ll both receive a Google Calendar invite with a Meet link straight away.</p>
            <ul className="mt-8 space-y-3">
              {["Honest advice on what will move the needle", "Ideas for media angles, channels and timing", "A tailored proposal after the call, no obligation"].map((x) => (
                <li key={x} className="flex items-start gap-3 text-[16px]"><span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-orange text-white"><Check className="h-3.5 w-3.5" strokeWidth={3} /></span>{x}</li>
              ))}
            </ul>
            <div className="mt-10 flex items-center gap-4 rounded-[24px] border border-line bg-white p-4">
              <Image src="/images/alisa-portrait.webp" alt="Alisa D'Souza" width={72} height={72} className="h-16 w-16 rounded-2xl object-cover object-top" />
              <div><p className="font-semibold">Alisa D&apos;Souza</p><p className="text-sm text-muted">Founder & PR Consultant · 20 years in PR</p></div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <BookingWidget days={cfg.days} maxDaysAhead={cfg.maxDaysAhead} timezone={cfg.timezone} defaultService={def} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
