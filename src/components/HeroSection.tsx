import { ArrowRight, Layers, ShieldAlert } from 'lucide-react';

interface HeroSectionProps {
  onOpenComplaint: () => void;
  complaintCount: number;
}

const TICKER_ITEMS = [
  { text: 'HIPHER CLUB PORTAL', dot: 'text-hred' },
  { text: '5 NITPICKY RULES', dot: 'text-hblue' },
  { text: 'PICK YOUR TEAM', dot: 'text-hyellow' },
  { text: 'CHASE THE SUBMIT BUTTON', dot: 'text-hgreen' },
  { text: 'FIVE DODGES MINIMUM', dot: 'text-hred' },
  { text: 'ZERO REAL DATA', dot: 'text-hblue' },
  { text: 'MEET THE TEAM LEADS', dot: 'text-hyellow' },
];

function PixelCursorArtwork() {
  return (
    <svg
      viewBox="0 0 180 180"
      className="animate-cursor-float h-36 w-36 sm:h-40 sm:w-40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Colorful pixel accent trail behind the cursor */}
      <rect x="44" y="34" width="16" height="16" fill="#2563EB" />
      <rect x="114" y="54" width="14" height="14" fill="#DF3F2E" />
      <rect x="122" y="102" width="16" height="16" fill="#F2B705" />
      <rect x="98" y="128" width="14" height="14" fill="#169C59" />
      <rect x="34" y="96" width="12" height="12" fill="#F2B705" />
      <rect x="78" y="142" width="12" height="12" fill="#2563EB" />

      {/* Bold white/black retro mouse cursor */}
      <path
        d="M58 28L128 89L94 96L112 134L95 142L77 104L56 126V28Z"
        fill="#FFFFFF"
        stroke="#111318"
        strokeWidth="6"
        strokeLinejoin="round"
      />
      <path
        d="M66 46L110 84L85 89L99 121L94 123L80 91L66 106V46Z"
        fill="#111318"
      />
    </svg>
  );
}

export function HeroSection({ onOpenComplaint, complaintCount }: HeroSectionProps) {
  return (
    <section id="top" className="bg-cream">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 pb-10 pt-10 sm:px-8 sm:pb-12 sm:pt-12 lg:grid-cols-12 lg:items-center lg:gap-12">
        {/* Left Hero Column */}
        <div className="lg:col-span-7">
          {/* Tilted sticker badges */}
          <div className="flex flex-wrap items-center gap-3">
            <span className="brutal-shadow-ink inline-block -rotate-2 border-2 border-ink bg-hred px-3 py-1 font-display text-sm font-extrabold uppercase tracking-wider text-white sm:text-base">
              Official Club Portal
            </span>
            <span className="brutal-shadow-ink inline-block rotate-1 border-2 border-ink bg-hyellow px-3 py-1 font-display text-sm font-extrabold uppercase tracking-wider text-ink sm:text-base">
              Parody Edition
            </span>
          </div>

          <h1 className="balance-heading mt-4 font-display text-7xl font-extrabold uppercase leading-[0.88] tracking-tight text-ink sm:text-8xl lg:text-[6.2rem]">
            HIPHER
          </h1>

          {/* Signature 4-color horizontal bar */}
          <div className="mt-4 flex max-w-sm gap-2" aria-hidden="true">
            <span className="h-1.5 flex-1 bg-hblue" />
            <span className="h-1.5 flex-1 bg-hred" />
            <span className="h-1.5 flex-1 bg-hyellow" />
            <span className="h-1.5 flex-1 bg-hgreen" />
          </div>

          <p className="mt-5 font-sans text-xl font-bold text-ink sm:text-2xl">
            Five nitpicky regulations. One dramatic Submit button.
          </p>

          <p className="mt-2.5 max-w-xl text-base leading-relaxed text-ink-muted">
            Satisfy the Department of Unnecessary Verification, dodge our swapped instructions,
            appease the complaining Club Pass, and catch the Submit button to certify your patience.
          </p>

          {/* Two crisp bordered info boxes with colored offset shadows */}
          <div className="mt-6 grid max-w-lg grid-cols-1 gap-3.5 sm:grid-cols-2">
            <div className="brutal-shadow-yellow flex items-center gap-2.5 border-2 border-ink bg-white px-3.5 py-2.5 text-sm font-semibold text-ink">
              <Layers className="h-4 w-4 shrink-0 text-hblue" aria-hidden="true" />
              <span>5 Progressive Regulations</span>
            </div>
            <div className="brutal-shadow-green flex items-center gap-2.5 border-2 border-ink bg-white px-3.5 py-2.5 text-sm font-semibold text-ink">
              <ShieldAlert className="h-4 w-4 shrink-0 text-hgreen" aria-hidden="true" />
              <span>No Real Personal Data</span>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3.5">
            <a
              href="#registration"
              className="brutal-btn brutal-shadow-ink inline-flex min-h-[48px] items-center gap-2 whitespace-nowrap border-2 border-ink bg-hred px-6 py-3 text-sm font-bold text-white hover:bg-hred-dark sm:text-base"
            >
              Start Registration
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onOpenComplaint}
              className="brutal-btn brutal-shadow-ink inline-flex min-h-[48px] cursor-pointer items-center gap-2 whitespace-nowrap border-2 border-ink bg-white px-5 py-3 font-mono text-xs font-semibold text-ink hover:bg-chrome"
            >
              File a Complaint{complaintCount > 0 ? ` (${complaintCount})` : ''}
            </button>
          </div>
        </div>

        {/* Right Hero Column — Retro OS Showcase Window */}
        <div className="lg:col-span-5">
          <div className="brutal-shadow-yellow overflow-hidden border-2 border-ink bg-white">
            {/* OS Window Title Bar */}
            <div className="flex items-center justify-between border-b-2 border-ink bg-chrome px-3.5 py-2">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-3 w-3 rounded-full border-[1.5px] border-ink bg-hblue" />
                <span className="h-3 w-3 rounded-full border-[1.5px] border-ink bg-hred" />
                <span className="h-3 w-3 rounded-full border-[1.5px] border-ink bg-hyellow" />
              </div>
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-ink">
                HIPHER.EXE
              </span>
              <span className="font-mono text-sm font-bold leading-none text-ink" aria-hidden="true">
                ×
              </span>
            </div>

            {/* Graph-paper inner canvas */}
            <div className="graph-paper flex flex-col items-center justify-center px-6 py-10 text-center sm:py-12">
              <PixelCursorArtwork />
              <p className="mt-3 font-display text-2xl font-extrabold uppercase tracking-wide text-ink">
                HIPHER Club Desk
              </p>
              <p className="mt-1 font-mono text-xs text-ink-muted">
                Office of Club Affairs · 7 Team Leads · 5 Dodges
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Playful horizontal marquee band */}
      <div
        aria-hidden="true"
        className="overflow-hidden border-y-2 border-ink bg-white py-2.5"
      >
        <div className="animate-marquee items-center gap-6 font-display text-lg font-extrabold uppercase tracking-wider text-ink">
          {[...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
            <span key={idx} className="inline-flex shrink-0 items-center gap-6 whitespace-nowrap">
              <span>{item.text}</span>
              <span className={`font-sans text-base font-black ${item.dot}`}>×</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
