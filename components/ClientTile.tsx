import Image from "next/image";
import type { Client } from "@/content/clients";
import { shimmer } from "@/lib/shimmer";

/** One client in a logo grid. Brands without a logo file yet show their name in the same-size tile. */
export function ClientTile({ client: c }: { client: Client }) {
  return (
    <div className="group flex aspect-[2/1] items-center justify-center rounded-2xl border border-line bg-white p-4 transition hover:border-orange/40" title={c.name}>
      {c.logo ? (
        <Image placeholder={shimmer} src={c.logo} alt={`${c.name} logo`} width={360} height={180} sizes="(max-width: 640px) 45vw, (max-width: 1024px) 23vw, 200px" className="max-h-full w-auto object-contain grayscale-[30%] transition group-hover:grayscale-0" />
      ) : (
        <span className="text-balance text-center font-display text-[15px] font-medium leading-snug text-ink/75 transition group-hover:text-ink sm:text-base">{c.name}</span>
      )}
    </div>
  );
}
