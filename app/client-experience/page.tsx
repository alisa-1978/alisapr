import Link from "next/link";
import { ArrowUpRight, CalendarCheck, FileText, MessagesSquare, BarChart3 } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";
import { Testimonials } from "@/components/Testimonials";
import { CTASection } from "@/components/CTASection";
import { clients } from "@/content/clients";
import { industries } from "@/content/industries";
import { ClientTile } from "@/components/ClientTile";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Clients & Client Experience | Brands Represented by ALISA PR",
  description: "Samsung, Huawei, Herman Miller, Collinson, Burjeel, Arab Fashion Week and 100+ brands. See who ALISA PR works with and what it's like to work with Alisa.",
  path: "/client-experience",
});

const journey = [
  { Icon: MessagesSquare, t: "A real conversation", d: "Your first call is with Alisa. Honest advice, even if PR isn't the right answer yet." },
  { Icon: FileText, t: "A clear proposal", d: "Scope, deliverables, timeline and fees in writing within days, not weeks." },
  { Icon: CalendarCheck, t: "Momentum from week one", d: "Messaging, press kit and media calendar ready fast, so outreach starts early." },
  { Icon: BarChart3, t: "Reporting you can read", d: "Monthly coverage and results reports, plus a call to plan the next month." },
];

export default function ClientsPage() {
  const groups = industries.map((ind) => ({ ind, list: clients.filter((c) => c.industry === ind.slug) })).filter((g) => g.list.length);
  return (
    <>
      <PageHero crumbs={[{ label: "Client experience", href: "/client-experience" }]} eyebrow="Clients & experience" title={<>100+ brands. <em className="text-orange">One trusted voice.</em></>} intro="From global electronics leaders and hospital groups to Dubai's favourite restaurants and fashion weeks, here's who has trusted ALISA PR with their story." />

      <section className="pb-20">
        <div className="container-x">
          <SectionHeading eyebrow="The experience" title="What working with Alisa feels like" />
          <Stagger className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {journey.map(({ Icon, t, d }, i) => (
              <StaggerItem key={t}>
                <div className="h-full rounded-[26px] border border-line bg-white p-7">
                  <div className="flex items-center justify-between"><Icon className="h-7 w-7 text-orange" strokeWidth={1.5} /><span className="font-display text-muted">0{i + 1}</span></div>
                  <h3 className="mt-6 text-xl font-medium">{t}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{d}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section id="testimonials" className="bg-sand/60 py-20 lg:py-28">
        <div className="container-x">
          <SectionHeading eyebrow="Testimonials" title="In their words" intro="Statements clients made publicly when they appointed ALISA PR." />
          <div className="mt-10"><Testimonials /></div>
        </div>
      </section>

      <section className="py-20 lg:py-28" id="clients">
        <div className="container-x">
          <SectionHeading eyebrow="Client list" title="Brands we've represented" intro={`${clients.length}+ brands across ${industries.length} industries, from global names to regional leaders.`} />
          <nav aria-label="Jump to an industry" className="mt-8 flex flex-wrap gap-2">
            {groups.map(({ ind, list }) => (
              <a key={ind.slug} href={`#${ind.slug}`} className="rounded-full border border-line bg-white px-3.5 py-1.5 text-sm font-medium text-ink/80 transition hover:border-orange hover:text-orange-deep">
                {ind.title} <span className="text-muted">{list.length}</span>
              </a>
            ))}
          </nav>
          {groups.map(({ ind, list }) => (
            <div key={ind.slug} id={ind.slug} className="mt-14 scroll-mt-28">
              <Reveal className="flex items-baseline justify-between gap-4 border-b border-line pb-3">
                <h3 className="text-2xl font-medium">{ind.title}</h3>
                <Link href={`/sectors/${ind.sector}`} className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-orange-deep hover:underline">Sector PR <ArrowUpRight className="h-4 w-4" /></Link>
              </Reveal>
              <Stagger className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
                {list.map((c) => (
                  <StaggerItem key={c.name}><ClientTile client={c} /></StaggerItem>
                ))}
              </Stagger>
            </div>
          ))}
        </div>
      </section>
      <CTASection title={<>Your brand could be <em className="text-peach">next.</em></>} />
    </>
  );
}
