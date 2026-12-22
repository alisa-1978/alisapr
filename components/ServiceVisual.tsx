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
          <svg className="sv-ads" viewBox="0 -8 400 236" preserveAspectRatio="xMinYMid meet" fontWeight="900">
            <text x="-2" y="116" fontSize="104" letterSpacing="-5" fill="#111">BE</text>
            <text x="-1" y="180" fontSize="62" letterSpacing="-3" textLength="376" lengthAdjust="spacingAndGlyphs" fill="#fff">UNFORGETTABLE</text>
            <rect x="375" y="154" width="60" height="10" fill="#111" />
          </svg>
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
          <Cover src="creators.webp" pos="50% 50%" />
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
          <Cover src="social.webp" pos="50% 45%" />
          <div className="sv-flash" style={{ ["--fx" as string]: "60%", ["--fy" as string]: "20%" }} />
          <span className="sv-chip sv-chip-or sv-chip-tr">{tag}</span>
        </div>
      );
    case "target":
      return (
        <div className="sv sv-paper" aria-hidden="true">
          <svg className="sv-ads" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">
            {/* Results target: reach, clicks, sales */}
            <circle cx="272" cy="150" r="108" fill="#111" />
            <circle cx="272" cy="150" r="75" fill="#fff" />
            <circle cx="272" cy="150" r="42" fill="var(--color-orange)" />
            <g textAnchor="middle" fontSize="14" fontWeight="900">
              <text x="290" y="64" fill="#fff">Reach</text>
              <text x="286" y="98" fill="#111">Clicks</text>
              <text x="274" y="155" fill="#fff" fontSize="17">Sales</text>
            </g>
            {/* The ad */}
            <g transform="rotate(-4 118 150)">
              <rect x="42" y="56" width="154" height="190" rx="14" fill="#fff" stroke="#111" strokeWidth="3" />
              <circle cx="62" cy="78" r="10" fill="var(--color-orange)" />
              <text x="79" y="76" fontSize="11" fontWeight="900" fill="#111">Your brand</text>
              <text x="79" y="88" fontSize="9" fontWeight="600" fill="#666">{tag}</text>
              <rect x="43.5" y="98" width="151" height="102" fill="var(--color-orange)" />
              <text x="54" y="146" fontSize="29" fontWeight="900" letterSpacing="-1.6" fill="#111">SEEN.</text>
              <text x="54" y="174" fontSize="29" fontWeight="900" letterSpacing="-1.6" fill="#fff">CLICKED.</text>
              <rect x="54" y="210" width="130" height="25" rx="12.5" fill="#111" />
              <text x="112" y="226.5" textAnchor="middle" fontSize="11" fontWeight="800" fill="#fff">Learn more</text>
            </g>
            {/* The click */}
            <path d="M170 212v35l8.5-8 6 14 7.5-3.200-6-13.800h12z" fill="#fff" stroke="#111" strokeWidth="3" strokeLinejoin="round" />
          </svg>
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
