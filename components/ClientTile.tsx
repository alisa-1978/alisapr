import Image from "next/image";
import type { Client } from "@/content/clients";
import { shimmer } from "@/lib/shimmer";

/** One client in a logo grid. Brands without a logo file yet show their name in the same-size tile. */
export function ClientTile({ client: c }: { client: Client }) {
  return (
    <div className="group flex aspect-[3/2] items-center justify-center rounded-2xl border border-line bg-white p-4 transition sm:p-5 hover:border-orange/40 hover:shadow-[0_18px_40px_-24px_rgba(185,67,10,0.35)]" title={c.name}>
      {c.logo ? (
        <Image placeholder={shimmer} src={c.logo} alt={`${c.name} logo`} width={360} height={180} sizes="(max-width: 640px) 48vw, (max-width: 1024px) 32vw, 400px" className="h-full w-full object-contain transition duration-300 group-hover:scale-[1.05]" />
      ) : (
        <span className="text-balance text-center font-display text-[15px] font-medium leading-snug text-ink/75 transition group-hover:text-ink sm:text-base">{c.name}</span>
      )}
    </div>
  );
}
