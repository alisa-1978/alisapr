import Image from "next/image";
import type { VisualKind } from "@/content/serviceVisuals";

const SKYLINE = "/images/visuals/skyline-bw.webp";
const BURJ = "/images/visuals/burj-bw.webp";
const STUDIO = "/images/visuals/media-production.webp";

/** Black-and-white flash photo, absolutely positioned inside the visual frame. */
function Photo({ src, w, h, style, sizes = "420px" }: { src: string; w: number; h: number; style: React.CSSProperties; sizes?: string }) {
  return <Image src={src} alt="" width={w} height={h} sizes={sizes} className="sv-img" style={style} />;
}

/** Decorative editorial scene for a service. Purely visual: hidden from assistive tech. */
export function ServiceVisual({ kind, tag }: { kind: VisualKind; tag: string }) {
  switch (kind) {
    case "press":
      return (
        <div className="sv sv-black" aria-hidden="true">
          <Photo src={SKYLINE} w={1100} h={733} style={{ height: "100%", left: "50%", translate: "-50% 0", opacity: 0.55 }} />
          <div className="sv-clip" style={{ left: "8%", top: "12%", width: "62%", rotate: "-5deg" }}>
            <small>The Morning Edition</small>
            <b>Local brand,<br />global stage</b>
            <i /><i style={{ width: "70%" }} />
          </div>
          <div className="sv-clip sv-clip-or" style={{ right: "8%", top: "44%", width: "44%", rotate: "5deg" }}>
            <small>Exclusive</small>
            <b>The interview</b>
          </div>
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
          <div className="sv-stack sv-center sv-xl">
            <span className="sv-stroke" style={{ opacity: 0.25 }}>Calm</span>
            <span className="sv-stroke" style={{ opacity: 0.5 }}>Calm</span>
            <span className="sv-stroke" style={{ opacity: 0.75 }}>Calm</span>
            <span className="sv-or">Calm.</span>
          </div>
          <span className="sv-chip sv-chip-or">{tag}</span>
        </div>
      );
    case "tiles":
      return (
        <div className="sv sv-tiles" aria-hidden="true">
          <div className="sv-t sv-t-or" style={{ gridColumn: "span 2" }}>No filter.<br />Just story.</div>
          <div className="sv-t sv-t-ph"><Photo src={BURJ} w={1100} h={687} sizes="160px" style={{ height: "100%", left: "-80%" }} /></div>
          <div className="sv-t sv-t-grey">@creator ✓</div>
          <div className="sv-t sv-t-heart" style={{ gridRow: "span 2" }}>♥</div>
          <div className="sv-t sv-t-wh">Collab</div>
          <div className="sv-t sv-t-ph"><Photo src={SKYLINE} w={1100} h={733} sizes="160px" style={{ height: "100%", left: "-60%" }} /></div>
          <div className="sv-t sv-t-or2">UGC</div>
        </div>
      );
    case "onair":
      return (
        <div className="sv sv-orange" aria-hidden="true">
          <div className="sv-stack sv-onair"><span>On</span><span className="sv-white">air</span></div>
          <svg className="sv-mic" viewBox="0 0 80 160" aria-hidden="true"><rect x="14" y="4" width="52" height="70" rx="26" fill="#111" /><g stroke="#3a3a3a" strokeWidth="2"><path d="M20 24h40M18 34h44M18 44h44M20 54h40" /></g><rect x="34" y="74" width="12" height="86" fill="#111" /><rect x="26" y="74" width="28" height="10" rx="3" fill="#fff" /></svg>
          <div className="sv-flash" style={{ ["--fx" as string]: "70%", ["--fy" as string]: "20%" }} />
          <span className="sv-chip">{tag}</span>
        </div>
      );
    case "launch":
      return (
        <div className="sv sv-black" aria-hidden="true">
          <Photo src={BURJ} w={1100} h={687} style={{ height: "100%", left: "50%", translate: "-50% 0", opacity: 0.8 }} />
          <div className="sv-glow" />
          <div className="sv-flash" style={{ ["--fx" as string]: "55%", ["--fy" as string]: "10%" }} />
          <span className="sv-chip">{tag}</span>
        </div>
      );
    case "scroll":
      return (
        <div className="sv sv-black" aria-hidden="true">
          <div className="sv-pol" style={{ left: "8%", top: "8%", rotate: "-6deg" }}><Photo src={SKYLINE} w={1100} h={733} sizes="240px" style={{ height: "100%", left: "-30%" }} /></div>
          <div className="sv-pol" style={{ right: "8%", bottom: "8%", rotate: "5deg" }}><Photo src={BURJ} w={1100} h={687} sizes="240px" style={{ height: "100%", left: "-40%" }} /></div>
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
          <Photo src={STUDIO} w={1100} h={703} style={{ height: "100%", left: "50%", translate: "-50% 0" }} />
          <span className="sv-chip">{tag}</span>
        </div>
      );
  }
}
