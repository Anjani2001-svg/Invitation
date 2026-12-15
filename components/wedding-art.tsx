import { BotanicalSprig, TinyCross } from "@/components/ornaments";

/** Original, lightweight Catholic wedding stationery illustrations, not venue photographs. */
export type WeddingArtKind = "arrival" | "mass" | "photographs" | "reception";

export function WeddingArt({ kind, className = "" }: { kind: WeddingArtKind; className?: string }) {
  return (
    <div className={`av-wedding-art ${className}`} aria-hidden="true">
      <BotanicalSprig className="av-art-sprig av-art-sprig-left" />
      <BotanicalSprig className="av-art-sprig av-art-sprig-right" />
      <svg className="av-art-drawing" viewBox="0 0 240 160" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g stroke="#a39170" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M48 147V78a72 72 0 0 1 144 0v69M55 147V78a65 65 0 0 1 130 0v69" opacity=".65" />
          <path d="M37 147h166M76 151h88" opacity=".65" />
        </g>
        {kind === "arrival" ? <g stroke="#756448" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M81 133V81q0-31 39-54 39 23 39 54v52M89 132V83q0-24 31-44 31 20 31 44v49M120 40v92M90 100h60M79 134h82M73 141h94" />
          <path d="M105 82v-12m-6 5h12m24 7v-12m-6 5h12" stroke="#9b896d" />
          <circle cx="113" cy="109" r="2.5" /><circle cx="127" cy="109" r="2.5" />
          <path d="M120 15v12m-5-7h10" />
        </g> : null}
        {kind === "mass" ? <g stroke="#756448" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M120 27v62m-23-43h46" strokeWidth="3" /><path d="M120 18v4M90 46h-5M150 46h5M103 27l-5-6m39 6 5-6" stroke="#9b896d" />
          <circle cx="109" cy="111" r="19" /><circle cx="131" cy="111" r="19" stroke="#9b896d" />
          <path d="M70 136h100M78 132h84M79 105v25m82-25v25M73 104h12m70 0h12" />
          <path d="M79 96q-7-8 0-16 7 8 0 16Zm82 0q-7-8 0-16 7 8 0 16Z" fill="#d2b984" stroke="none" />
        </g> : null}
        {kind === "photographs" ? <g stroke="#756448" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M82 43l76-8 11 88-77 9Z" fill="#ede8dd" /><path d="M68 56l83 2-2 84-83-2Z" fill="#faf7ef" />
          <rect x="76" y="65" width="65" height="57" rx="1" fill="#e6e7d6" />
          <circle cx="96" cy="80" r="7" stroke="#a39170" /><path d="M78 115l20-22 13 14 10-12 18 20M106 135h22" />
          <path d="M120 35c-7-5-15 4 0 15 15-11 7-20 0-15Z" fill="#f3e8d5" stroke="#a39170" />
        </g> : null}
        {kind === "reception" ? <g stroke="#756448" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M92 46h56l-9 34H101Zm28 34v31m-16 0h32M75 125h90m-83 8h76" fill="#f6efdf" />
          <path d="M95 56h50M84 103V75h-8v28m88 0V75h-8v28M73 104h14m66 0h14" />
          <path d="M80 67q-7-7 0-16 7 9 0 16Zm80 0q-7-7 0-16 7 9 0 16Z" fill="#d2b984" stroke="none" />
          <circle cx="108" cy="30" r="11" /><circle cx="122" cy="30" r="11" stroke="#9b896d" />
        </g> : null}
      </svg>
      <TinyCross className="av-art-cross" />
    </div>
  );
}
