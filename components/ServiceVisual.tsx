import Image from "next/image";
import type { VisualKind } from "@/content/serviceVisuals";

const V = "/images/visuals";

/** Black-and-white behind-the-scenes photo filling the visual frame. */
function Cover({ src, pos = "50% 50%" }: { src: string; pos?: string }) {
  return (
    <Image
      src={`${V}/${src}`}
      alt=""
      fill
      sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 420px"
      className="sv-img object-cover"
      style={{ objectPosition: pos }}
    />
  );
}

/** Decorative editorial scene for a service. Purely visual: hidden from assistive tech. */
export function ServiceVisual({ kind, tag }: { kind: VisualKind; tag: string }) {
  switch (kind) {
    case "press":
      return (
        <div className="sv sv-black" aria-hidden="true">
          <Cover src="pr.webp" pos="50% 50%" />
          <div className="sv-flash" style={{ ["--fx" as string]: "70%" }} />
          <span className="sv-chip">{tag}</span>
        </div>
      );
    case "poster":
      return (
        <div className="sv sv-poster" aria-hidden="true">
          <div className="sv-stack"><span>Every</span><span>where</span><span className="sv-white">in</span><span>sync—</span></div>
        </div>
      );
    case "calm":
      return (
        <div className="sv sv-black" aria-hidden="true">
          <Cover src="crisis.webp" pos="50% 60%" />
          <div className="sv-shade" />
          <div className="sv-stack sv-center sv-xl">
            <span className="sv-stroke" style={{ opacity: 0.35 }}>Calm</span>
            <span className="sv-stroke" style={{ opacity: 0.6 }}>Calm</span>
            <span className="sv-or">Calm.</span>
          </div>
          <span className="sv-chip sv-chip-or">{tag}</span>
        </div>
      );
    case "tiles":
      return (
        <div className="sv sv-black" aria-hidden="true">
          <Cover src="creators.webp" pos="50% 45%" />
          <span className="sv-chip sv-chip-or sv-chip-tr">@creator ✓</span>
          <span className="sv-chip">{tag}</span>
        </div>
      );
    case "onair":
      return (
        <div className="sv sv-black" aria-hidden="true">
          <Cover src="training.webp" pos="50% 45%" />
          <div className="sv-flash" style={{ ["--fx" as string]: "65%", ["--fy" as string]: "25%" }} />
          <span className="sv-chip">{tag}</span>
        </div>
      );
    case "launch":
      return (
        <div className="sv sv-black" aria-hidden="true">
          <Cover src="events.webp" pos="50% 35%" />
          <div className="sv-glow" />
          <span className="sv-chip">{tag}</span>
        </div>
      );
    case "scroll":
      return (
        <div className="sv sv-black" aria-hidden="true">
          <Cover src="social.webp" pos="50% 40%" />
          <div className="sv-flash" style={{ ["--fx" as string]: "60%", ["--fy" as string]: "20%" }} />
          <span className="sv-chip sv-chip-or sv-chip-tr">{tag}</span>
        </div>
      );
    case "bars":
      return (
        <div className="sv sv-paper" aria-hidden="true">
          <span className="sv-label">{tag} ·</span>
          <div className="sv-bars"><i style={{ height: "24%" }} /><i style={{ height: "40%" }} /><i style={{ height: "58%" }} /><i className="sv-bar-or" style={{ height: "100%" }} /></div>
        </div>
      );
    case "found":
      return (
        <div className="sv sv-black" aria-hidden="true">
          <div className="sv-search">⌕ PR agency in Dubai</div>
          <div className="sv-answer"><b className="sv-or">✦ AI answer</b> · <b>Your brand</b> is a founder-led…</div>
          <div className="sv-stack sv-bottom">
            <span className="sv-stroke" style={{ opacity: 0.3 }}>Found</span>
            <span className="sv-or">Found.</span>
          </div>
          <span className="sv-chip sv-chip-wh sv-chip-r">{tag}</span>
        </div>
      );
    case "viewfinder":
      return (
        <div className="sv sv-black" aria-hidden="true">
          <Cover src="media-production.webp" />
          <span className="sv-chip">{tag}</span>
        </div>
      );
  }
}
