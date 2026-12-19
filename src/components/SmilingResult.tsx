import { RotateCcw, Volume2 } from 'lucide-react';
import {
  generatePassNumber,
  generateReceiptId,
  type RegulationInput,
} from '../utils/regulations';
import { ComplainingClubPass } from './ComplainingClubPass';

interface SmilingResultProps {
  input: RegulationInput;
  dodgeCount: number;
  teamSummary?: string;
  onReplaySound: () => void;
  onStartOver: () => void;
}

export function SmilingResult({
  input,
  dodgeCount,
  teamSummary,
  onReplaySound,
  onStartOver,
}: SmilingResultProps) {
  const passNo = generatePassNumber(input.alias);
  const receiptId = generateReceiptId(input);

  return (
    <section
      aria-labelledby="approval-heading"
      className="animate-cartoon-pop-in brutal-shadow-yellow relative mx-auto max-w-4xl overflow-hidden border-2 border-ink bg-white"
    >
      {/* Retro OS title bar */}
      <div className="flex items-center justify-between border-b-2 border-ink bg-chrome px-4 py-2.5">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-3 w-3 rounded-full border-[1.5px] border-ink bg-hblue" />
          <span className="h-3 w-3 rounded-full border-[1.5px] border-ink bg-hred" />
          <span className="h-3 w-3 rounded-full border-[1.5px] border-ink bg-hyellow" />
        </div>
        <span className="font-mono text-xs font-bold uppercase tracking-wider text-ink">
          RECEIPT_{receiptId}.EXE
        </span>
        <span className="font-mono text-sm font-bold leading-none text-ink" aria-hidden="true">
          ×
        </span>
      </div>

      <div className="graph-paper relative p-6 sm:p-10">
        {/* Top status row + large angled APPROVED stamp (no overlap with pass banner) */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-dashed border-ink/15 pb-5">
          <p className="font-mono text-xs font-bold uppercase tracking-wider text-hgreen">
            5 of 5 regulations satisfied · <span className="whitespace-nowrap">{receiptId}</span>
          </p>
          <div
            aria-hidden="true"
            className="animate-stamp pointer-events-none inline-block w-fit select-none border-[4px] border-hblue bg-white/95 px-4 py-1 font-display text-3xl font-extrabold uppercase tracking-[0.18em] text-hblue sm:text-4xl"
          >
            Approved
          </div>
        </div>

        <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="text-center lg:col-span-7 lg:text-left">
            <h2
              id="approval-heading"
              className="mt-2 font-display text-4xl font-extrabold uppercase leading-none tracking-tight text-ink sm:text-5xl"
            >
              Registration Approved!
            </h2>
            <p className="mt-3 font-sans text-lg font-bold italic text-ink">
              Your patience has been officially certified.
            </p>

            {/* Animated funny winking cartoon smiling face */}
            <div className="mt-5 flex flex-col items-center gap-3 sm:flex-row lg:items-center">
              <svg
                viewBox="0 0 220 200"
                className="animate-cartoon-face h-32 w-36 shrink-0"
                role="img"
                aria-label="Animated cartoon smiling face winking and laughing playfully"
              >
                <path
                  className="animate-cartoon-sparkle"
                  d="M28 52 L32 62 L42 66 L32 70 L28 80 L24 70 L14 66 L24 62 Z"
                  fill="#2563EB"
                />
                <path
                  className="animate-cartoon-sparkle"
                  style={{ animationDelay: '0.55s' }}
                  d="M192 44 L195 52 L203 55 L195 58 L192 66 L189 58 L181 55 L189 52 Z"
                  fill="#DF3F2E"
                />
                <circle cx="48" cy="30" r="5.5" fill="#169C59" stroke="#111318" strokeWidth="2" />
                <circle cx="176" cy="112" r="5" fill="#2563EB" stroke="#111318" strokeWidth="2" />
                <circle
                  cx="110"
                  cy="104"
                  r="72"
                  fill="#F2B705"
                  stroke="#111318"
                  strokeWidth="6"
                />
                <path
                  d="M72 64 C84 50, 108 46, 128 52"
                  stroke="#FFF7D6"
                  strokeWidth="8"
                  strokeLinecap="round"
                  fill="none"
                  opacity="0.8"
                />
                <path
                  d="M70 78 Q83 66 96 76"
                  stroke="#111318"
                  strokeWidth="5"
                  strokeLinecap="round"
                  fill="none"
                />
                <path
                  d="M124 74 Q137 64 150 76"
                  stroke="#111318"
                  strokeWidth="5"
                  strokeLinecap="round"
                  fill="none"
                />
                <g className="animate-cartoon-wink">
                  <ellipse cx="83" cy="94" rx="10" ry="12" fill="#111318" />
                  <circle cx="80" cy="89" r="3.5" fill="#FFFFFF" />
                </g>
                <path
                  d="M124 96 Q137 80 150 96"
                  stroke="#111318"
                  strokeWidth="6"
                  strokeLinecap="round"
                  fill="none"
                />
                <ellipse cx="64" cy="116" rx="11" ry="6.5" fill="#DF3F2E" opacity="0.45" />
                <ellipse cx="156" cy="116" rx="11" ry="6.5" fill="#DF3F2E" opacity="0.45" />
                <g className="animate-cartoon-mouth">
                  <path
                    d="M68 118 Q110 172 152 118 Q110 130 68 118 Z"
                    fill="#7F1D1D"
                    stroke="#111318"
                    strokeWidth="5"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M77 121 Q110 130 143 121 L139 132 Q110 137 81 132 Z"
                    fill="#FFFFFF"
                  />
                  <path
                    d="M90 141 Q110 131 130 141 Q110 162 90 141 Z"
                    fill="#FB7185"
                  />
                </g>
                <path
                  d="M168 84 Q180 78 182 91 Q179 98 172 95 Q166 91 168 84 Z"
                  fill="#60A5FA"
                  stroke="#111318"
                  strokeWidth="2.5"
                />
              </svg>

              <dl className="w-full divide-y-2 divide-ink/15 border-2 border-ink bg-white text-left text-xs">
                <div className="flex justify-between gap-3 px-3.5 py-2">
                  <dt className="font-mono font-bold uppercase text-ink-muted">Receipt</dt>
                  <dd className="font-mono font-bold tabular-nums text-ink">{receiptId}</dd>
                </div>
                <div className="flex justify-between gap-3 px-3.5 py-2">
                  <dt className="font-mono font-bold uppercase text-ink-muted">Pass No.</dt>
                  <dd className="font-mono font-bold tabular-nums text-ink">{passNo}</dd>
                </div>
                <div className="flex justify-between gap-3 px-3.5 py-2">
                  <dt className="font-mono font-bold uppercase text-ink-muted">Dodges</dt>
                  <dd className="font-mono font-bold tabular-nums text-hred">{dodgeCount} / 5</dd>
                </div>
                {teamSummary && (
                  <div className="flex justify-between gap-3 px-3.5 py-2">
                    <dt className="font-mono font-bold uppercase text-ink-muted">Team</dt>
                    <dd className="text-right font-semibold text-ink">{teamSummary}</dd>
                  </div>
                )}
              </dl>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <button
                type="button"
                onClick={onReplaySound}
                className="brutal-btn brutal-shadow-ink inline-flex min-h-[44px] cursor-pointer items-center gap-2 whitespace-nowrap border-2 border-ink bg-hblue px-5 py-2.5 text-sm font-bold text-white hover:bg-hblue-dark"
              >
                <Volume2 className="h-4 w-4" aria-hidden="true" />
                Replay Cartoon Sound
              </button>

              <button
                type="button"
                onClick={onStartOver}
                className="brutal-btn brutal-shadow-ink inline-flex min-h-[44px] cursor-pointer items-center gap-2 whitespace-nowrap border-2 border-ink bg-white px-5 py-2.5 text-sm font-bold text-ink hover:bg-chrome"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                Start Over
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <ComplainingClubPass input={input} approved={true} />
          </div>
        </div>
      </div>
    </section>
  );
}
