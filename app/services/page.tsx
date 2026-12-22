import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { ServiceCard } from "@/components/ServiceCard";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";
import { CTASection } from "@/components/CTASection";
import { JsonLd } from "@/components/JsonLd";
import { growthServices, prServices, services } from "@/content/services";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta({
  title: "PR & Digital Marketing Services in Dubai | ALISA PR",
  description:
    "Public relations, crisis communication, media training, events, social media, Meta ads, SEO, AEO, GEO and website development from ALISA PR in Dubai.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Services", href: "/services" }]}
        eyebrow="Services"
        title={<>Everything your story needs to be <em className="text-orange">heard.</em></>}
        intro="PR is our core. Around it, a full set of digital services, from social and paid ads to SEO, AEO, GEO and websites, so your reputation turns into real growth."
      >
        <div className="mt-9 flex flex-wrap gap-3">
          <Link href="/book" className="btn-primary">Book a free consultation</Link>
          <Link href="/contact" className="btn-ghost">Ask a question</Link>
        </div>
      </PageHero>

      <section className="pb-20">
        <div className="container-x">
          <SectionHeading eyebrow="Core" title="Public relations" intro="Media relations, reputation, spokespeople and events, led personally by Alisa." />
          <Stagger className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {prServices.map((s) => <StaggerItem key={s.slug} className="h-full"><ServiceCard s={s} /></StaggerItem>)}
          </Stagger>
        </div>
      </section>

      <section className="bg-sand/60 py-20 lg:py-28">
        <div className="container-x">
          <SectionHeading eyebrow="Growth" title="Digital marketing, search & web" intro="The channels that turn credibility into enquiries, delivered by specialists and coordinated by Alisa." />
          <Stagger className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {growthServices.map((s) => <StaggerItem key={s.slug} className="h-full"><ServiceCard s={s} /></StaggerItem>)}
          </Stagger>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="container-x grid gap-10 lg:grid-cols-2 lg:items-center">
          <SectionHeading eyebrow="Why it works" title={<>PR and digital, <em className="text-orange">pulling together.</em></>} />
          <Reveal>
            <ul className="grid gap-4">
              {[
                ["Coverage feeds search", "Every article is a credible link and mention that lifts SEO and GEO."],
                ["Credibility lifts ads", "Press logos and awards make Meta and Google ads convert better."],
                ["Content goes further", "One story becomes a press release, a Reel, a LinkedIn post and a blog answer."],
                ["One accountable lead", "Alisa coordinates every channel, so nothing falls between agencies."],
              ].map(([t, d]) => (
                <li key={t} className="flex gap-4 rounded-2xl border border-line bg-white p-5">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-orange text-white"><Check className="h-4 w-4" strokeWidth={3} /></span>
                  <div><p className="font-semibold">{t}</p><p className="mt-1 text-[15px] text-muted">{d}</p></div>
                </li>
              ))}
            </ul>
            <Link href="/client-experience" className="mt-6 inline-flex items-center gap-1 font-semibold text-orange-deep hover:underline">See the brands we work with <ArrowUpRight className="h-4 w-4" /></Link>
          </Reveal>
        </div>
      </section>

      <CTASection />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "ALISA PR services",
          itemListElement: services.map((s, i) => ({ "@type": "ListItem", position: i + 1, url: `${site.url}/services/${s.slug}`, name: s.title })),
        }}
      />
    </>
  );
}
