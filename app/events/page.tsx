import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mic2, Rocket, Users, Plane, Sparkles, Trophy } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";
import { CTASection } from "@/components/CTASection";
import { pageMeta } from "@/lib/seo";
import { shimmer } from "@/lib/shimmer";

export const metadata = pageMeta({
  title: "Events, Launches & Media Experiences in Dubai | ALISA PR",
  description: "Press conferences, product launches, media round tables, FAM trips and influencer events in Dubai and the UAE, planned for coverage by ALISA PR.",
  path: "/events",
});

const formats = [
  { Icon: Mic2, t: "Press conferences", d: "Announcements delivered to the right journalists, with briefing packs and interviews." },
  { Icon: Rocket, t: "Launches & openings", d: "Product launches, restaurant and venue openings, and brand reveals built for buzz." },
  { Icon: Users, t: "Round tables & dinners", d: "Intimate sessions that position your leaders as experts with key editors." },
  { Icon: Plane, t: "FAM trips", d: "Curated experiences for journalists and creators, from the UAE and abroad." },
  { Icon: Sparkles, t: "Influencer events", d: "Creator gatherings and experiences that fill feeds the same night." },
  { Icon: Trophy, t: "Awards & ceremonies", d: "Award entries, ceremony PR and post-event coverage." },
];

const highlights = [
  { img: "/images/dubai-business-bay-dusk.webp", t: "Arab Fashion Week media ceremony", d: "PR for the sixth edition of Arab Fashion Week in Dubai, announced at a media ceremony aboard the Queen Elizabeth 2 at Port Rashid.", tag: "Fashion" },
  { img: "/images/alisa-portrait.webp", t: "Business Frontier Awards 2026", d: "ALISA PR received the PR & Marketing Recognition at the Business Frontier Leadership Conclave & Awards in Dubai.", tag: "Recognition" },
  { img: "/images/dubai-burj-golden-hour.webp", t: "Restaurant & venue launches", d: "Media tastings, influencer nights and opening campaigns for Dubai F&B brands such as Bar Baar and Sushi Sumo & Bento.", tag: "Lifestyle" },
];

export default function EventsPage() {
  return (
    <>
      <PageHero crumbs={[{ label: "Events", href: "/events" }]} eyebrow="Events & experiences" title={<>Moments made for <em className="text-orange">headlines.</em></>} intro="We plan every event around one question: what will the media and creators want to say about it afterwards?">
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/book?service=Events%2C%20Launches%20%26%20Experiential" className="btn-primary"><span>Talk to <strong className="font-bold">ALISA PR</strong> about your event</span></Link>
          <Link href="/services/events-launches" className="btn-ghost">Event PR service</Link>
        </div>
      </PageHero>

      <section className="pb-20">
        <div className="container-x">
          <Stagger className="grid gap-5 md:grid-cols-3">
            {highlights.map((h) => (
              <StaggerItem key={h.t}>
                <article className="group flex h-full flex-col overflow-clip rounded-[28px] border border-line bg-white">
                  <div className="relative aspect-[4/3] shrink-0 overflow-clip">
                    <Image placeholder={shimmer} src={h.img} alt={h.t} fill sizes="(max-width:768px) 100vw, 33vw" className="object-cover object-top transition-transform duration-[1.2s] ease-out-expo group-hover:scale-105" />
                    <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold">{h.tag}</span>
                  </div>
                  <div className="p-6">
                    <h2 className="font-sans text-xl font-semibold tracking-normal">{h.t}</h2>
                    <p className="mt-2 text-[15px] leading-relaxed text-muted">{h.d}</p>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="bg-ink py-20 text-white lg:py-28">
        <div className="container-x">
          <SectionHeading light eyebrow="Formats" title={<>Events we <em className="text-orange-bright">create.</em></>} />
          <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {formats.map(({ Icon, t, d }) => (
              <StaggerItem key={t}>
                <div className="h-full rounded-[26px] border border-white/10 bg-white/[0.04] p-7">
                  <Icon className="h-7 w-7 text-orange-bright" strokeWidth={1.5} />
                  <h3 className="mt-5 text-xl font-medium">{t}</h3>
                  <p className="mt-2 text-[15px] text-white/70">{d}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="py-20">
        <Reveal className="container-x flex flex-col items-start justify-between gap-6 rounded-[28px] border border-line bg-white p-8 sm:flex-row sm:items-center sm:p-10">
          <div>
            <p className="eyebrow">Attend our events</p>
            <h2 className="mt-3 text-3xl font-medium">Journalist, creator or partner?</h2>
            <p className="mt-2 text-muted">Ask to join our media and influencer list for future launches and experiences.</p>
          </div>
          <Link href="/contact?topic=events" className="btn-dark shrink-0">Join the list <ArrowUpRight className="h-4 w-4" /></Link>
        </Reveal>
      </section>
      <CTASection />
    </>
  );
}
