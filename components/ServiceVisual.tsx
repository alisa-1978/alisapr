import Image from "next/image";
import type { VisualKind } from "@/content/serviceVisuals";

const ALISA = "/images/visuals/alisa-bw.webp";
const SKYLINE = "/images/visuals/skyline-bw.webp";
const BURJ = "/images/visuals/burj-bw.webp";

/** Black-and-white flash photo, absolutely positioned inside the visual frame. */
function Photo({ src, w, h, style, sizes = "420px" }: { src: string; w: number; h: number; style: React.CSSProperties; sizes?: string }) {
  return <Image src={src} alt="" width={w} height={h} sizes={sizes} className="sv-img" style={style} />;
}
const Alisa = (style: React.CSSProperties, sizes?: string) => <Photo src={ALISA} w={760} h={1135} style={style} sizes={sizes} />;

const Corners = () => (
  <>
    <i className="sv-corner" style={{ left: 10, top: 10, borderWidth: "3px 0 0 3px" }} />
    <i className="sv-corner" style={{ right: 10, top: 10, borderWidth: "3px 3px 0 0" }} />
    <i className="sv-corner" style={{ left: 10, bottom: 10, borderWidth: "0 0 3px 3px" }} />
    <i className="sv-corner" style={{ right: 10, bottom: 10, borderWidth: "0 3px 3px 0" }} />
  </>
);

/** Decorative editorial scene for a service. Purely visual: hidden from assistive tech. */
export function ServiceVisual({ kind, tag }: { kind: VisualKind; tag: string }) {
  switch (kind) {
    case "press":
      return (
        <div className="sv sv-black" aria-hidden="true">
          {Alisa({ height: "150%", left: "50%", top: "-4%", translate: "-46% 0" })}
          <div className="sv-flash" style={{ ["--fx" as string]: "60%" }} />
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
          <div className="sv-t sv-t-ph">{Alisa({ height: "240%", left: "-60%", top: "-6%" }, "160px")}</div>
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
          {Alisa({ height: "230%", left: "-48%", top: "-8%" })}
          <div className="sv-flash" style={{ ["--fx" as string]: "40%", ["--fy" as string]: "25%" }} />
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
          <div className="sv-pol" style={{ right: "8%", bottom: "8%", rotate: "5deg" }}>{Alisa({ height: "200%", left: "-30%", top: "-8%" }, "240px")}</div>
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
          {Alisa({ height: "140%", left: "50%", top: "-2%", translate: "-50% 0" })}
          <Corners />
          <span className="sv-rec"><span className="sv-or">●</span> REC</span>
          <span className="sv-tc">00:01:24:08</span>
          <div className="sv-flash" style={{ ["--fx" as string]: "50%", ["--fy" as string]: "30%" }} />
          <span className="sv-chip">{tag}</span>
        </div>
      );
  }
}
