import { ArrowDownRight, Sparkles, Target, Users } from 'lucide-react';

const HIGHLIGHTS = [
  { value: '07', label: 'Active Teams', accent: 'bg-hblue text-white' },
  { value: 'ALL', label: 'Years Welcome', accent: 'bg-hgreen text-white' },
  { value: 'ZERO', label: 'Gatekeeping', accent: 'bg-hyellow text-ink' },
  { value: '5+', label: 'Plot Twists', accent: 'bg-hred text-white' },
];

export function VisionSection() {
  return (
    <section
      id="vision"
      aria-labelledby="vision-heading"
      className="border-b-2 border-ink bg-white"
    >
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-8 sm:py-16">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="brutal-shadow-ink inline-block -rotate-1 border-2 border-ink bg-hyellow px-3 py-0.5 font-display text-sm font-extrabold uppercase tracking-wider text-ink">
              The Best Club on Campus
            </span>
            <h2
              id="vision-heading"
              className="mt-2 font-display text-4xl font-extrabold uppercase leading-none tracking-tight text-ink sm:text-5xl"
            >
              Why HIPHER?
            </h2>
          </div>
          <a
            href="#registration"
            className="brutal-btn brutal-shadow-ink inline-flex min-h-[42px] w-fit items-center gap-1.5 border-2 border-ink bg-hblue px-4 py-2 font-mono text-xs font-bold uppercase text-white hover:bg-hblue-dark"
          >
            Jump to Form
            <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {/* Two retro OS editorial cards */}
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <article className="brutal-shadow-blue overflow-hidden border-2 border-ink bg-cream">
            <div className="flex items-center justify-between border-b-2 border-ink bg-chrome px-4 py-2">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full border border-ink bg-hblue" />
                <span className="h-2.5 w-2.5 rounded-full border border-ink bg-hred" />
                <span className="h-2.5 w-2.5 rounded-full border border-ink bg-hyellow" />
              </div>
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-ink">
                OUR_VISION.TXT
              </span>
              <Target className="h-3.5 w-3.5 text-hblue" aria-hidden="true" />
            </div>
            <div className="p-6">
              <h3 className="font-display text-3xl font-extrabold uppercase leading-none text-ink">
                Build Bold. Ship Together.
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                HIPHER exists to turn campus energy into flagship college moments—bringing builders, designers, organizers, storytellers, athletes, and hype-makers under one roof. From hackathons and design jams to quad events and viral reels, we aim to set the standard for what a student club can pull off.
              </p>
              <div className="mt-5 flex flex-wrap gap-2 font-mono text-[11px] font-bold">
                <span className="border-2 border-ink bg-white px-2.5 py-1 text-ink">Flagship Events</span>
                <span className="border-2 border-ink bg-white px-2.5 py-1 text-ink">Real Projects</span>
                <span className="border-2 border-ink bg-white px-2.5 py-1 text-ink">Campus Culture</span>
              </div>
            </div>
          </article>

          <article className="brutal-shadow-green overflow-hidden border-2 border-ink bg-cream">
            <div className="flex items-center justify-between border-b-2 border-ink bg-chrome px-4 py-2">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full border border-ink bg-hblue" />
                <span className="h-2.5 w-2.5 rounded-full border border-ink bg-hred" />
                <span className="h-2.5 w-2.5 rounded-full border border-ink bg-hyellow" />
              </div>
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-ink">
                WHY_OPEN.JSON
              </span>
              <Users className="h-3.5 w-3.5 text-hgreen" aria-hidden="true" />
            </div>
            <div className="p-6">
              <h3 className="font-display text-3xl font-extrabold uppercase leading-none text-ink">
                Why We Opened Registrations
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                New semester, bigger calendar, and seven teams ready for fresh talent. Registrations are open to <strong className="text-ink">every student across every year and branch</strong>—no résumé flexing or prior experience required. Bring curiosity, good vibes, and enough patience to survive our three-page portal.
              </p>
              <p className="mt-4 flex items-center gap-2 border-t-2 border-dashed border-ink/20 pt-3 font-mono text-xs font-bold text-hgreen">
                <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
                Open for all · 7 teams hiring · Zero real personal data needed
              </p>
            </div>
          </article>
        </div>

        {/* Clean 4-stat bar */}
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {HIGHLIGHTS.map((item) => (
            <div
              key={item.label}
              className="brutal-shadow-ink flex items-center gap-3 border-2 border-ink bg-white px-4 py-3"
            >
              <span
                className={`border-2 border-ink px-2 py-0.5 font-display text-2xl font-extrabold leading-none ${item.accent}`}
              >
                {item.value}
              </span>
              <span className="font-mono text-[11px] font-bold uppercase leading-tight text-ink">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
