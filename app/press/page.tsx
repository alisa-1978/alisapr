import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Award, Newspaper, Megaphone, Mail } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";
import { CTASection } from "@/components/CTASection";
import { press, pressOutlets } from "@/content/press";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { shimmer } from "@/lib/shimmer";

export const metadata = pageMeta({
  title: "Press & Awards | ALISA PR in the News",
  description: "ALISA PR in the news: client appointments covered by Campaign Middle East, Communicate and Arabian Marketer, plus awards and features on Alisa D'Souza.",
  path: "/press",
});

const icons = { Award, Appointment: Megaphone, Feature: Newspaper, Event: Megaphone } as const;

export default function PressPage() {
  return (
    <>
      <PageHero crumbs={[{ label: "Press", href: "/press" }]} eyebrow="Press & recognition" title={<>ALISA PR <em className="text-orange">in the news.</em></>} intro="Appointments, awards and features from across the region's marketing and business media.">
        <div className="mt-8 flex flex-wrap gap-2">
          {pressOutlets.map((o) => <span key={o} className="rounded-full border border-line bg-white px-4 py-2 text-sm font-medium">{o}</span>)}
        </div>
      </PageHero>

      <section className="pb-20">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_0.6fr]">
          <Stagger className="grid gap-4">
            {press.map((p) => {
              const I = p.type === "Award" ? Award : icons[p.type];
              const inner = (
                <div className="group flex gap-5 rounded-[24px] border border-line bg-white p-6 transition hover:border-orange/40 sm:p-7">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-peach-soft text-orange"><I className="h-5 w-5" /></span>
                  <div className="flex-1">
                    <p className="text-xs font-semibold tracking-[0.16em] uppercase text-orange-deep">{p.type} · {p.outlet}{p.date ? ` · ${new Date(p.date).toLocaleDateString("en-GB", { month: "short", year: "numeric" })}` : ""}</p>
                    <h2 className="mt-2 font-sans text-xl font-semibold leading-snug tracking-normal group-hover:text-orange-deep">{p.title}</h2>
                    <p className="mt-2 text-[15px] leading-relaxed text-muted">{p.excerpt}</p>
                  </div>
                  {p.url && <ArrowUpRight className="h-5 w-5 shrink-0 text-muted transition group-hover:text-orange" />}
                </div>
              );
              return <StaggerItem key={p.title + p.outlet}>{p.url ? <a href={p.url} target="_blank" rel="noopener">{inner}</a> : inner}</StaggerItem>;
            })}
          </Stagger>
          <Reveal className="lg:sticky lg:top-32 lg:self-start">
            <div className="rounded-[28px] bg-peach-soft p-7">
              <Image placeholder={shimmer} src="/images/award-business-frontier-2026.webp" alt="Business Frontier Awards 2026 certificate presented to ALISA PR" width={500} height={625} className="w-full rounded-2xl shadow-lg" />
              <p className="mt-5 font-display text-2xl">PR | Marketing Recognition 2026</p>
              <p className="mt-1 text-sm text-muted">Business Frontier Leadership Conclave & Awards, Dubai</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="pb-20">
        <div className="container-x">
          <Reveal>
            <p className="mx-auto max-w-2xl text-center font-display text-xl leading-relaxed text-ink/80 sm:text-2xl">
              Recent work and full portfolio available on request — see latest on{" "}
              {[["Instagram", site.social.instagram], ["Facebook", site.social.facebook], ["LinkedIn", site.social.linkedinAlisa]].map(([label, href], i) => (
                <span key={label}>{["", ", ", " and "][i]}<a href={href} target="_blank" rel="noopener" className="font-semibold text-orange-deep underline decoration-1 underline-offset-4 hover:text-orange">{label}</a></span>
              ))}.
            </p>
            <div className="mt-10 rounded-[32px] border border-white/15 bg-black bg-[radial-gradient(70%_70%_at_88%_18%,#232325,transparent),radial-gradient(60%_60%_at_15%_85%,#1d1d1f,transparent)] px-6 py-16 text-center text-white sm:py-24">
              <h2 className="font-display text-[2rem] font-light leading-[1.15] text-white sm:text-5xl lg:text-6xl">Want ALISA PR for your next story?</h2>
              <p className="mt-5 tracking-[0.1em] text-white/70">Get in touch.</p>
              <a href={`mailto:${site.email}`} className="btn-primary mt-8"><Mail className="h-4 w-4" /> {site.email}</a>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-sand/60 py-16">
        <div className="container-x flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <SectionHeading title={<>Want headlines like these <em className="text-orange">for your brand?</em></>} />
          <Link href="/services/public-relations" className="btn-dark shrink-0">Explore PR services <ArrowUpRight className="h-4 w-4" /></Link>
        </div>
      </section>
      <CTASection />
    </>
  );
}
