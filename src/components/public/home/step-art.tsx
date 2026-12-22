import { streamVar, type StreamColor } from "@/lib/streams";

const ink = { fill: "none", stroke: "var(--ink)", strokeWidth: 2.5, strokeLinejoin: "round", strokeLinecap: "round" } as const;
const paperFill = "var(--surface)";
const fill = (stream: StreamColor) => streamVar(stream);

const art = {
  request: (
    <>
      <rect x="42" y="10" width="56" height="100" rx="9" {...{ ...ink, fill: paperFill }} />
      <path d="M62 19h16" {...ink} />
      <rect x="51" y="32" width="17" height="17" rx="3" fill={fill("paper")} />
      <rect x="72" y="32" width="17" height="17" rx="3" fill={fill("plastic")} />
      <rect x="51" y="53" width="17" height="17" rx="3" fill={fill("glass")} />
      <rect x="72" y="53" width="17" height="17" rx="3" fill={fill("metal")} />
      <rect x="51" y="82" width="38" height="13" rx="4" fill="var(--forest)" />
    </>
  ),
  approve: (
    <>
      <rect x="28" y="20" width="72" height="90" rx="6" {...{ ...ink, fill: paperFill }} />
      <rect x="48" y="12" width="32" height="15" rx="4" {...{ ...ink, fill: "var(--wash)" }} />
      <path d="M42 46h28M42 60h40M42 74h22" {...ink} />
      <circle cx="96" cy="90" r="19" fill="var(--forest)" />
      <path d="m87 90 6.5 6.5L105 84" {...ink} stroke="var(--ground)" strokeWidth="3.5" />
    </>
  ),
  collect: (
    <>
      <path d="M18 98h70l10-84h14" {...ink} />
      <path d="M30 98c-4-18 0-32 12-38l-3-8h16l-3 8c12 6 15 20 11 38Z" {...{ ...ink, fill: fill("glass") }} />
      <path d="M62 98c-3-14 0-25 9-30l-2-7h13l-2 7" {...{ ...ink, fill: fill("plastic") }} />
      <path d="M62 98c-3-14 0-25 9-30h9c5 3 8 7 9 12l-2 18Z" {...{ ...ink, fill: fill("plastic") }} />
      <circle cx="38" cy="106" r="6" {...{ ...ink, fill: paperFill }} />
      <circle cx="78" cy="106" r="6" {...{ ...ink, fill: paperFill }} />
    </>
  ),
  pay: (
    <>
      <path d="M36 10h60v98l-10-7-10 7-10-7-10 7-10-7-10 7Z" {...{ ...ink, fill: paperFill }} />
      <path d="M48 30h22M48 44h22M48 58h22" {...ink} />
      <circle cx="83" cy="30" r="4" fill={fill("paper")} />
      <circle cx="83" cy="44" r="4" fill={fill("metal")} />
      <circle cx="83" cy="58" r="4" fill={fill("ewaste")} />
      <rect x="48" y="72" width="36" height="13" rx="3" fill="var(--forest)" />
    </>
  ),
  recycle: (
    <>
      {(["paper", "metal", "glass"] as const).map((stream, index) => (
        <g key={stream} transform={`translate(${index * 38} 0)`}>
          <path d="M15 50h30l-3.5 58h-23Z" {...{ ...ink, fill: fill(stream) }} />
          <path d="M11 50h38" {...ink} strokeWidth="4" />
          <path d="M30 12v22m-7-7 7 7 7-7" {...ink} />
        </g>
      ))}
    </>
  ),
};

export type StepArtName = keyof typeof art;

/** Left edge of each drawing, so it lines up with the text under it. */
const left: Record<StepArtName, number> = {
  request: 40,
  approve: 26,
  collect: 16,
  pay: 34,
  recycle: 9,
};

export function StepArt({ name }: { name: StepArtName }) {
  return (
    <svg viewBox={`${left[name]} 0 122 120`} aria-hidden="true" className="h-28 w-auto">
      {art[name]}
    </svg>
  );
}
