import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, CalendarDays } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Reveal } from "@/components/Reveal";
import { FAQ } from "@/components/FAQ";
import { CTASection } from "@/components/CTASection";
import { JsonLd } from "@/components/JsonLd";
import { getPost, posts } from "@/content/posts";
import { faqLd, pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { shimmer } from "@/lib/shimmer";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const p = getPost((await params).slug);
  if (!p) return {};
  return pageMeta({ title: `${p.title} | ALISA PR`, description: p.description, path: `/blog/${p.slug}`, type: "article" });
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getPost((await params).slug);
  if (!p) notFound();
  const more = posts.filter((x) => x.slug !== p.slug).slice(0, 3);
  return (
    <>
      <article className="pt-32 sm:pt-40">
        <header className="container-x max-w-4xl">
          <Breadcrumbs items={[{ label: "Blog", href: "/blog" }, { label: p.title, href: `/blog/${p.slug}` }]} />
          <Reveal immediate>
            <p className="mt-8 text-xs font-semibold tracking-[0.18em] uppercase text-orange-deep">{p.category} · {p.readMinutes} min read</p>
            <h1 className="mt-4 font-display text-4xl font-medium leading-[1.05] sm:text-6xl">{p.title}</h1>
            <div className="mt-8 flex items-center gap-3">
              <Image placeholder={shimmer} src="/images/alisa-portrait.webp" alt="Alisa D'Souza" width={48} height={48} className="h-12 w-12 rounded-full object-cover object-top" />
              <div className="text-sm"><p className="font-semibold">Alisa D&apos;Souza</p><p className="text-muted">Founder, ALISA PR · {new Date(p.date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}</p></div>
            </div>
          </Reveal>
        </header>
        <div className="container-x mt-10 max-w-6xl">
          <div className="relative aspect-[21/9] overflow-clip rounded-[32px]"><Image placeholder={shimmer} src={p.image} alt="" fill priority sizes="(max-width: 1320px) 100vw, 1220px" className="object-cover object-[50%_30%]" /></div>
        </div>
        <div className="container-x mt-14 grid max-w-6xl gap-12 lg:grid-cols-[1fr_300px]">
          <div className="max-w-3xl">
            <div className="rounded-[24px] border-l-4 border-orange bg-peach-soft p-6 sm:p-8">
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-orange-deep">The short answer</p>
              <p className="mt-3 text-lg leading-relaxed">{p.answer}</p>
            </div>
            <div className="prose-alisa mt-10">
              {p.body.map((b, i) => {
                if (b.type === "h2") return <h2 key={i}>{b.text}</h2>;
                if (b.type === "p") return <p key={i}>{b.text}</p>;
                if (b.type === "ul") return <ul key={i}>{b.items.map((it) => <li key={it}>{it}</li>)}</ul>;
                return <blockquote key={i} className="my-10 border-y border-line py-8 font-display text-2xl leading-snug text-ink">“{b.text}”</blockquote>;
              })}
            </div>
            {p.faqs && (
              <div className="mt-14">
                <h2 className="mb-4 text-3xl font-medium">Related questions</h2>
                <FAQ items={p.faqs} />
              </div>
            )}
          </div>
          <aside className="lg:sticky lg:top-32 lg:self-start">
            <div className="rounded-[26px] bg-ink p-7 text-white">
              <p className="font-display text-2xl leading-snug">Want Alisa&apos;s advice on your brand?</p>
              <p className="mt-3 text-sm text-white/70">One hour, free, with a Google Meet link sent instantly.</p>
              <Link href="/book" className="btn-primary mt-6 w-full"><CalendarDays className="h-4 w-4" /> Book a free consultation</Link>
            </div>
          </aside>
        </div>
      </article>

      <section className="mt-24 bg-sand/60 py-20">
        <div className="container-x">
          <h2 className="text-3xl font-medium">Keep reading</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {more.map((m) => (
              <Link key={m.slug} href={`/blog/${m.slug}`} className="group rounded-[24px] border border-line bg-white p-6">
                <p className="text-xs font-semibold tracking-[0.16em] uppercase text-orange-deep">{m.category}</p>
                <h3 className="mt-2 text-xl font-medium leading-snug group-hover:text-orange-deep">{m.title}</h3>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-orange-deep">Read <ArrowUpRight className="h-4 w-4" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CTASection />
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: p.title,
            description: p.description,
            datePublished: p.date,
            dateModified: p.date,
            image: site.url + p.image,
            author: { "@id": site.url + "/#alisa" },
            publisher: { "@id": site.url + "/#organization" },
            mainEntityOfPage: `${site.url}/blog/${p.slug}`,
            abstract: p.answer,
          },
          ...(p.faqs ? [faqLd([{ q: p.title, a: p.answer }, ...p.faqs])] : [faqLd([{ q: p.title, a: p.answer }])]),
        ]}
      />
    </>
  );
}
