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
          <svg className="sv-ads" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">
            {/* Web: the site in a browser window */}
            <rect x="18" y="46" width="236" height="280" rx="12" fill="#fff" />
            <circle cx="33" cy="60" r="3.5" fill="var(--color-orange)" /><circle cx="44" cy="60" r="3.5" fill="#cfc8bd" /><circle cx="55" cy="60" r="3.5" fill="#cfc8bd" />
            <rect x="68" y="53" width="112" height="14" rx="7" fill="#f1ede7" />
            <text x="77" y="63.5" fontSize="9" fontWeight="600" fill="#666">yourbrand.com</text>
            <rect x="18" y="74" width="236" height="118" fill="var(--color-orange)" />
            <g fontSize="35" fontWeight="900" letterSpacing="-2">
              <text x="30" y="118" fill="#111">YOUR</text>
              <text x="30" y="149" fill="#fff">BRAND.</text>
            </g>
            <rect x="31" y="161" width="66" height="19" rx="9.5" fill="#111" />
            <text x="64" y="174" textAnchor="middle" fontSize="9" fontWeight="800" fill="#fff">Book now</text>
            <rect x="30" y="203" width="62" height="40" rx="6" fill="#e9e3da" /><rect x="100" y="203" width="62" height="40" rx="6" fill="#e9e3da" />
            <rect x="30" y="253" width="212" height="70" rx="6" fill="#f1ede7" />
            {/* SEO: top of the search results */}
            <g>
              <rect x="182" y="58" width="200" height="106" rx="12" fill="#fff" stroke="#000" strokeWidth="4" />
              <rect x="193" y="69" width="178" height="21" rx="10.5" fill="#f1ede7" />
              <circle cx="205" cy="78.5" r="3.8" fill="none" stroke="#111" strokeWidth="1.8" /><path d="m208 81.5 3.5 3.5" stroke="#111" strokeWidth="1.8" strokeLinecap="round" />
              <text x="217" y="83.5" fontSize="10.5" fontWeight="600" fill="#333">best agency near me</text>
              <rect x="193" y="97" width="178" height="33" rx="7" fill="#fdeadf" />
              <rect x="193" y="97" width="4" height="33" rx="2" fill="var(--color-orange)" />
              <text x="204" y="111" fontSize="12" fontWeight="900" fill="var(--color-orange)">Your brand</text>
              <rect x="204" y="118" width="142" height="5" rx="2.5" fill="#d9b9a5" />
              <rect x="204" y="138" width="74" height="5" rx="2.5" fill="#cfc8bd" /><rect x="204" y="148" width="120" height="4" rx="2" fill="#e6e0d7" />
            </g>
            {/* AEO and GEO: recommended by AI assistants */}
            <g>
              <rect x="168" y="174" width="214" height="78" rx="14" fill="#161616" stroke="var(--color-orange)" strokeWidth="2.5" />
              <path d="M186 184c1.2 5.5 2.5 6.8 8 8-5.5 1.2-6.8 2.5-8 8-1.2-5.5-2.5-6.8-8-8 5.5-1.2 6.8-2.5 8-8z" fill="var(--color-orange)" />
              <text x="200" y="196" fontSize="11.5" fontWeight="900" fill="var(--color-orange)">AI answer</text>
              <text x="180" y="217" fontSize="13" fontWeight="600" fill="#ddd">I&apos;d recommend <tspan fontWeight="900" fill="#fff">Your brand</tspan></text>
              <rect x="180" y="227" width="176" height="5" rx="2.5" fill="#4a4a4a" /><rect x="180" y="238" width="112" height="5" rx="2.5" fill="#4a4a4a" />
            </g>
          </svg>
          <span className="sv-chip">{tag}</span>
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
