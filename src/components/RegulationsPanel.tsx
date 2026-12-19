import { CheckCircle2, AlertCircle } from 'lucide-react';
import {
  evaluateRegulations,
  getBackwardsProgressMeta,
  type RegulationInput,
} from '../utils/regulations';

interface RegulationsPanelProps {
  input: RegulationInput;
}

export function RegulationsPanel({ input }: RegulationsPanelProps) {
  const { visibleRules, satisfiedCount, statusText, allSatisfied } = evaluateRegulations(input);
  const backwards = getBackwardsProgressMeta(satisfiedCount);

  return (
    <section
      aria-labelledby="regulations-heading"
      className="brutal-shadow-ink overflow-hidden border-2 border-ink bg-white"
    >
      {/* Retro OS window chrome */}
      <div className="flex items-center justify-between border-b-2 border-ink bg-chrome px-4 py-2">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-3 w-3 rounded-full border-[1.5px] border-ink bg-hblue" />
          <span className="h-3 w-3 rounded-full border-[1.5px] border-ink bg-hred" />
          <span className="h-3 w-3 rounded-full border-[1.5px] border-ink bg-hyellow" />
        </div>
        <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-ink">
          REGULATIONS.CHK
        </span>
        <span
          data-testid="regulations-status"
          className="font-mono text-[11px] font-bold tabular-nums text-hblue"
        >
          {satisfiedCount}/4
        </span>
      </div>

      <div className="p-5 sm:p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b-2 border-dashed border-ink/15 pb-3">
          <div>
            <h2
              id="regulations-heading"
              className="font-display text-2xl font-extrabold uppercase tracking-tight text-ink sm:text-[1.75rem]"
            >
              Official Registration Regulations
            </h2>
            <p className="mt-0.5 text-xs italic text-ink-muted">
              The Department of Unnecessary Verification is watching.
            </p>
          </div>
          <span
            className={`border-2 border-ink px-2.5 py-0.5 font-mono text-[11px] font-bold tabular-nums ${
              allSatisfied
                ? 'bg-hgreen text-white'
                : 'bg-cream text-ink'
            }`}
          >
            {statusText}
          </span>
        </div>

        {/* Backwards bureaucracy progress bar */}
        <div className="mt-3.5 border-2 border-ink bg-cream p-2.5">
          <div className="flex flex-wrap items-center justify-between gap-1 font-mono text-[10px] font-bold uppercase text-ink">
            <span data-testid="backwards-progress-label">{backwards.label}</span>
            <span className="tabular-nums text-[#9a460b]">
              {allSatisfied ? 'Unreliable ✓' : `${backwards.widthPercent}% left*`}
            </span>
          </div>
          <div
            className="mt-1.5 h-2.5 w-full overflow-hidden border border-ink bg-white"
            aria-hidden="true"
          >
            <div
              className={`h-full transition-all duration-300 ${
                allSatisfied ? 'bg-hgreen' : 'bg-[#d97706]'
              }`}
              style={{ width: `${backwards.widthPercent}%` }}
            />
          </div>
        </div>

        {/* Progressive rule list: completed rules in compact rows + active unsatisfied rule */}
        <ul className="mt-4 space-y-2.5">
          {visibleRules.map((rule) => {
            const isCompleted = rule.state === 'completed';
            return (
              <li
                key={rule.id}
                className={`animate-rule-in border-2 transition-colors ${
                  isCompleted
                    ? 'flex flex-col gap-0.5 border-hblue/35 bg-hblue/5 px-3 py-2 text-xs sm:flex-row sm:flex-wrap sm:items-baseline sm:justify-between sm:gap-x-3 sm:gap-y-0.5'
                    : 'border-[#c25e18] bg-[#fff5eb] px-3.5 py-3 text-sm'
                }`}
              >
                {isCompleted ? (
                  <>
                    <div className="flex items-center gap-2">
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-hblue"
                        aria-hidden="true"
                      />
                      <span className="font-semibold text-ink">
                        <span className="mr-1.5 font-mono text-[11px] text-hblue">
                          {rule.code}
                        </span>
                        {rule.title}
                      </span>
                    </div>
                    <span className="pl-6 font-mono text-[11px] italic text-ink-muted sm:pl-0 sm:text-right">
                      {rule.feedback}
                    </span>
                  </>
                ) : (
                  <div className="flex items-start gap-2.5">
                    <AlertCircle
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#c25e18]"
                      aria-hidden="true"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <span className="font-bold text-ink">
                          <span className="mr-1.5 font-mono text-xs text-[#c25e18]">
                            {rule.code} —
                          </span>
                          {rule.title}
                        </span>
                        <span className="font-mono text-[10px] font-bold uppercase text-[#9a460b]">
                          Active
                        </span>
                      </div>
                      <p className="mt-1 text-xs font-medium text-ink-muted">
                        {rule.requirement}
                      </p>
                      <p
                        role="status"
                        aria-live="polite"
                        className="mt-1.5 text-xs font-bold text-[#9a460b]"
                      >
                        “{rule.feedback}”
                      </p>
                    </div>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
