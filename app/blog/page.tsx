import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";
import { CTASection } from "@/components/CTASection";
import { posts } from "@/content/posts";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "PR, Search & AI Insights Blog | ALISA PR Dubai",
  description: "Straight answers on PR costs in Dubai, crisis communication, getting featured in UAE media, Meta ads, SEO, AEO and GEO from Alisa D'Souza.",
  path: "/blog",
});

const fmt = (d: string) => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

export default function BlogPage() {
  const [first, ...rest] = posts;
  return (
    <>
      <PageHero crumbs={[{ label: "Blog", href: "/blog" }]} eyebrow="Insights" title={<>Straight answers on <em className="text-orange">PR, search & AI.</em></>} intro="Practical, no-jargon thinking from Alisa on getting your brand noticed, trusted and recommended." />
      <section className="pb-24">
        <div className="container-x">
          <Reveal>
            <Link href={`/blog/${first.slug}`} className="group grid overflow-hidden rounded-[32px] border border-line bg-white lg:grid-cols-2">
              <div className="relative aspect-[16/10] overflow-hidden lg:aspect-auto">
                <Image src={first.image} alt="" fill priority sizes="(max-width:1024px) 100vw, 50vw" className="object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-105" />
              </div>
              <div className="flex flex-col justify-center p-8 sm:p-12">
                <p className="text-xs font-semibold tracking-[0.18em] uppercase text-orange-deep">{first.category} · {fmt(first.date)}</p>
                <h2 className="mt-4 text-3xl font-medium leading-tight sm:text-4xl group-hover:text-orange-deep">{first.title}</h2>
                <p className="mt-4 text-muted">{first.description}</p>
                <span className="mt-8 inline-flex items-center gap-1.5 font-semibold text-orange-deep">Read article <ArrowUpRight className="h-4 w-4" /></span>
              </div>
            </Link>
          </Reveal>
          <Stagger className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {rest.map((p) => (
              <StaggerItem key={p.slug}>
                <Link href={`/blog/${p.slug}`} className="group block h-full overflow-hidden rounded-[26px] border border-line bg-white">
                  <div className="relative aspect-[16/10] overflow-hidden"><Image src={p.image} alt="" fill sizes="(max-width:768px) 100vw, 25vw" className="object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-105" /></div>
                  <div className="p-6">
                    <p className="text-xs font-semibold tracking-[0.16em] uppercase text-orange-deep">{p.category}</p>
                    <h3 className="mt-2 text-lg font-medium leading-snug group-hover:text-orange-deep">{p.title}</h3>
                    <p className="mt-3 text-xs text-muted">{fmt(p.date)} · {p.readMinutes} min</p>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
      <CTASection />
    </>
  );
}
