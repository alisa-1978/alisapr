import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services, type Service } from "@/content/services";
import { getServiceVisual } from "@/content/serviceVisuals";
import { PipeLabel } from "./PipeLabel";
import { ServiceVisual } from "./ServiceVisual";

/**
 * Editorial service card: "ALISA PR." header, oversized two-tone headline,
 * a black-and-white / orange visual, and a numbered footer like a swipeable series.
 */
export function ServiceCard({ s }: { s: Service; index?: number }) {
  const v = getServiceVisual(s.slug);
  const n = services.findIndex((x) => x.slug === s.slug) + 1;
  const pad = (x: number) => String(x).padStart(2, "0");
  return (
    <Link href={`/services/${s.slug}`} className={`svc svc-${v.theme} svc-k-${v.kind} group`}>
      <div className="svc-hd">
        <b>ALISA PR.</b>
        <h3 className="whitespace-nowrap"><PipeLabel text={s.menu ?? s.short} barClass={v.theme === "orange" ? "opacity-60" : "text-orange"} /></h3>
      </div>
      <p className="svc-h">
        {v.line1}
        <br />
        <span className="svc-o">{v.line2}</span>
      </p>
      <div className="svc-v">
        <ServiceVisual kind={v.kind} tag={v.tag} />
      </div>
      <p className="svc-p"><PipeLabel text={s.summary} /></p>
      <div className="svc-ft">
        <span className="svc-cta">Explore <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></span>
        <span className="svc-n">{pad(n)} / {pad(services.length)}</span>
      </div>
    </Link>
  );
}
