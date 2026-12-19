import { UniversityCrest } from './UniversityCrest';
import {
  generatePassNumber,
  getPassMood,
  type RegulationInput,
} from '../utils/regulations';

interface ComplainingClubPassProps {
  input: RegulationInput;
  teamName?: string;
  approved?: boolean;
}

export function ComplainingClubPass({
  input,
  teamName = 'Tech',
  approved = false,
}: ComplainingClubPassProps) {
  const mood = getPassMood(input, approved);
  const passNo = generatePassNumber(input.alias);
  const displayAlias = input.alias.trim() || 'Pending Alias';

  const shadowClass = approved || mood.status === 'Ready' ? 'brutal-shadow-blue' : 'brutal-shadow-ink';

  return (
    <div className="space-y-4">
      <div className={`${shadowClass} overflow-hidden border-2 border-ink bg-white transition-shadow duration-200`}>
        {/* Retro OS title bar */}
        <div className="flex items-center justify-between border-b-2 border-ink bg-chrome px-3.5 py-2">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full border border-ink bg-hblue" />
            <span className="h-2.5 w-2.5 rounded-full border border-ink bg-hred" />
            <span className="h-2.5 w-2.5 rounded-full border border-ink bg-hyellow" />
          </div>
          <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-ink">
            CLUB_PASS.ID
          </span>
          <span
            data-testid="pass-status"
            className={`border border-ink px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase ${
              approved || mood.status === 'Ready'
                ? 'bg-hgreen text-white'
                : mood.status === 'Role Missing'
                  ? 'bg-hyellow text-ink'
                  : 'bg-white text-ink'
            }`}
          >
            {mood.status}
          </span>
        </div>

        {/* Official HIPHER header band */}
        <div
          className={`flex items-center justify-between px-5 py-3.5 text-white transition-colors duration-200 ${
            approved || mood.status === 'Ready' ? 'bg-hblue' : 'bg-ink'
          }`}
        >
          <div className="flex items-center gap-3">
            <UniversityCrest className="h-9 w-9 shrink-0" />
            <div>
              <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-white/80">
                HIPHER · Club Affairs
              </p>
              <p className="font-display text-2xl font-extrabold uppercase leading-none tracking-tight text-white">
                Club Pass
              </p>
            </div>
          </div>
          <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-white/90">
            OCA-ID
          </span>
        </div>

        {/* Card body */}
        <div className="graph-paper p-5">
          <div className="border-b-2 border-dashed border-ink/20 pb-3.5">
            <span className="block font-mono text-[10px] font-bold uppercase tracking-wider text-ink-muted">
              Club Alias
            </span>
            <p
              data-testid="pass-alias"
              className={`mt-1 truncate font-display text-3xl font-extrabold uppercase leading-none tracking-tight ${
                input.alias.trim() ? 'text-ink' : 'italic text-ink-muted/60'
              }`}
            >
              {displayAlias}
            </p>
          </div>

          <dl className="mt-4 grid grid-cols-2 gap-4 text-sm">
            <div>
              <dt className="font-mono text-[10px] font-bold uppercase tracking-wider text-ink-muted">
                Club Role
              </dt>
              <dd className="mt-1 font-bold text-ink">
                {input.role ?? 'Unassigned'}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] font-bold uppercase tracking-wider text-ink-muted">
                Squad
              </dt>
              <dd className="mt-1 font-bold text-ink">
                {teamName}
              </dd>
            </div>
          </dl>

          <div className="mt-4 flex items-center justify-between border-t-2 border-dashed border-ink/20 pt-3 font-mono text-[10px] font-bold text-ink-muted">
            <span className="tabular-nums text-ink">{passNo}</span>
            <span>FICTIONAL PASS</span>
          </div>
        </div>
      </div>

      {/* Complaining speech bubble */}
      <div
        role="status"
        aria-live="polite"
        data-testid="pass-speech-bubble"
        className="brutal-shadow-ink relative border-2 border-ink bg-white px-4 py-3 text-sm"
      >
        <span
          aria-hidden="true"
          className="absolute -top-2.5 left-8 h-4 w-4 rotate-45 border-l-2 border-t-2 border-ink bg-white"
        />
        <p className="relative z-10 font-mono text-xs font-bold leading-snug text-ink">
          “{mood.bubble}”
        </p>
      </div>
    </div>
  );
}
