import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Stagger, StaggerItem } from "@/components/Reveal";
import { CTASection } from "@/components/CTASection";
import { Icon } from "@/components/Icon";
import { sectors } from "@/content/sectors";
import { clients } from "@/content/clients";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "PR Sectors: Healthcare, Lifestyle, Finance, Technology & Corporate | ALISA PR",
  description: "Specialist PR in Dubai for healthcare, consumer & lifestyle, business & finance, trade & technology and corporate brands.",
  path: "/sectors",
});

export default function SectorsPage() {
  return (
    <>
      <PageHero crumbs={[{ label: "Sectors", href: "/sectors" }]} eyebrow="Sectors" title={<>Specialists in <em className="text-orange">five</em> sectors.</>} intro="Every industry has its own media, rules and rhythms. We know them, and we've delivered in each." />
      <section className="pb-24">
        <Stagger className="container-x grid gap-5 md:grid-cols-2">
          {sectors.map((s) => (
            <StaggerItem key={s.slug}>
              <Link href={`/sectors/${s.slug}`} className="group flex h-full flex-col rounded-[28px] border border-line bg-white p-8 transition hover:-translate-y-1 hover:border-orange/40 hover:shadow-[0_30px_60px_-30px_rgba(236,91,19,0.4)]">
                <div className="flex items-center justify-between">
                  <span className="grid h-14 w-14 place-items-center rounded-2xl bg-peach-soft text-orange"><Icon name={s.icon} className="h-7 w-7" /></span>
                  <ArrowUpRight className="h-6 w-6 text-muted transition group-hover:text-orange" />
                </div>
                <h2 className="mt-8 text-3xl font-medium">{s.title}</h2>
                <p className="mt-3 flex-1 text-muted">{s.intro}</p>
                <p className="mt-6 border-t border-line pt-4 text-sm text-muted">{clients.filter((c) => c.sector === s.slug).slice(0, 5).map((c) => c.name).join(" · ")}</p>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </section>
      <CTASection />
    </>
  );
}
