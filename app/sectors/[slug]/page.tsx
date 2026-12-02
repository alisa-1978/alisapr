import Image from "next/image";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { Stagger, StaggerItem } from "@/components/Reveal";
import { ServiceCard } from "@/components/ServiceCard";
import { CTASection } from "@/components/CTASection";
import { Icon } from "@/components/Icon";
import { getSector, sectors } from "@/content/sectors";
import { clients } from "@/content/clients";
import { getService } from "@/content/services";
import { pageMeta } from "@/lib/seo";

export function generateStaticParams() {
  return sectors.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const s = getSector((await params).slug);
  if (!s) return {};
  return pageMeta({ title: s.metaTitle, description: s.metaDescription, path: `/sectors/${s.slug}` });
}

export default async function SectorPage({ params }: { params: Promise<{ slug: string }> }) {
  const s = getSector((await params).slug);
  if (!s) notFound();
  const list = clients.filter((c) => c.sector === s.slug);
  return (
    <>
      <PageHero
        crumbs={[{ label: "Sectors", href: "/sectors" }, { label: s.title, href: `/sectors/${s.slug}` }]}
        eyebrow={`${s.title} PR`}
        title={<>{s.title} PR that <em className="text-orange">earns trust.</em></>}
        intro={s.intro}
        aside={
          <div className="rounded-[32px] bg-ink p-8 text-white">
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-orange"><Icon name={s.icon} className="h-7 w-7" /></span>
            <p className="mt-6 text-xs font-semibold tracking-[0.2em] uppercase text-peach">What we focus on</p>
            <ul className="mt-4 space-y-2.5">
              {s.focus.map((f) => <li key={f} className="flex gap-2.5 text-[15px] text-white/85"><Check className="mt-0.5 h-4 w-4 shrink-0 text-orange-bright" />{f}</li>)}
            </ul>
          </div>
        }
      />
      <section className="bg-sand/60 py-20">
        <div className="container-x">
          <SectionHeading eyebrow="Clients" title={`${s.title} brands we've worked with`} />
          <Stagger className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {list.map((c) => (
              <StaggerItem key={c.name}>
                <div className="flex aspect-[2/1] items-center justify-center rounded-2xl border border-line bg-white p-4" title={c.name}>
                  <Image src={c.logo} alt={`${c.name} logo`} width={360} height={180} className="max-h-full w-auto object-contain" />
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
      <section className="py-20">
        <div className="container-x">
          <SectionHeading eyebrow="Recommended services" title={`What ${s.title.toLowerCase()} brands use most`} />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {s.services.map((slug) => { const sv = getService(slug); return sv ? <ServiceCard key={slug} s={sv} /> : null; })}
          </div>
        </div>
      </section>
      <CTASection />
    </>
  );
}
