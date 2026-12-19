import { useEffect, useState } from 'react';
import { Sparkles, X } from 'lucide-react';

export type RagebaitPopupId = 'vibe' | 'aura' | 'chai' | 'boss';

interface PopupConfig {
  id: RagebaitPopupId;
  windowTitle: string;
  badge: string;
  barColor: string;
  shadowClass: string;
  headline: string;
  body: string;
  primaryLabel: string;
  secondaryLabel?: string;
  secondaryReply?: string;
  fakeLoadMs?: number;
  fakeLoadLabel?: string;
}

export const RAGEBAIT_POPUPS: Record<RagebaitPopupId, PopupConfig> = {
  vibe: {
    id: 'vibe',
    windowTitle: 'VIBE_CHECK.EXE',
    badge: 'Plot Twist · No Cap',
    barColor: 'bg-hblue text-white',
    shadowClass: 'brutal-shadow-blue',
    headline: 'Hold up, bestie. Main character check.',
    body: 'Wait—your alias actually passed Alphabet Inspection on the first try? Lowkey suspicious. Be honest: are you here to build legendary club projects or just speedrunning for the free samosas?',
    primaryLabel: 'Here for the club, fr fr',
    secondaryLabel: 'Mostly the samosas tbh',
    secondaryReply: 'Respect the honesty. Proceeding anyway, no cap.',
  },
  aura: {
    id: 'aura',
    windowTitle: 'AURA_AUDIT.DLL',
    badge: 'Side Quest Unlocked',
    barColor: 'bg-hgreen text-white',
    shadowClass: 'brutal-shadow-green',
    headline: 'Big brain move. -100 aura if you quit now.',
    body: 'Your pass color and role actually match! Management Lead Bhide just paused his emergency society meeting to double-check your vibe. Give us two seconds to pretend we are calculating.',
    primaryLabel: 'Slay, take me back',
    fakeLoadMs: 1800,
    fakeLoadLabel: 'Auditing main character aura…',
  },
  chai: {
    id: 'chai',
    windowTitle: 'CHAI_BREAK.BAT',
    badge: 'Quick Pop Quiz',
    barColor: 'bg-hyellow text-ink',
    shadowClass: 'brutal-shadow-yellow',
    headline: 'Committee paused for cutting chai.',
    body: 'Tech Lead Chatur wants proof you actually read the Official Matching Table and are not guessing like it is an 8 AM surprise quiz. Quick: what matches with Blue?',
    primaryLabel: 'Blue → Scribe, ez',
    secondaryLabel: 'Wait… what?',
    secondaryReply: 'Skill issue tbh, peek at the dashed box next time. Advancing you anyway!',
  },
  boss: {
    id: 'boss',
    windowTitle: 'FINAL_BOSS.APP',
    badge: 'Fair Warning',
    barColor: 'bg-hred text-white',
    shadowClass: 'brutal-shadow-red',
    headline: 'Bro really thought it was over.',
    body: 'You survived the swapped hints, the shelf reshuffle, and the dramatic checkbox oath. Unfortunately, our Submit button just drank three iced coffees and is ready to dodge.',
    primaryLabel: 'Let him cook (Bring it)',
  },
};

interface RagebaitPopupProps {
  popupId: RagebaitPopupId | null;
  onClose: () => void;
}

export function RagebaitPopup({ popupId, onClose }: RagebaitPopupProps) {
  const [reply, setReply] = useState<string | null>(null);
  const [loadPct, setLoadPct] = useState(0);

  const config = popupId ? RAGEBAIT_POPUPS[popupId] : null;

  useEffect(() => {
    setReply(null);
    if (!config?.fakeLoadMs) {
      setLoadPct(100);
      return;
    }
    setLoadPct(12);
    const total = config.fakeLoadMs;
    const stepMs = 150;
    const steps = Math.max(1, Math.floor(total / stepMs));
    let current = 0;
    const id = window.setInterval(() => {
      current += 1;
      if (current >= steps) {
        setLoadPct(100);
        window.clearInterval(id);
      } else {
        // Playfully pause near 87% briefly before finishing
        const raw = Math.round((current / steps) * 95);
        setLoadPct(raw > 85 ? 89 : raw);
      }
    }, stepMs);
    return () => window.clearInterval(id);
  }, [popupId, config?.fakeLoadMs]);

  useEffect(() => {
    if (!popupId) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [popupId, onClose]);

  if (!config) return null;

  const isLoading = Boolean(config.fakeLoadMs && loadPct < 100);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/55 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ragebait-popup-title"
      data-testid="ragebait-popup"
    >
      <div
        className={`animate-cartoon-pop-in ${config.shadowClass} w-full max-w-lg overflow-hidden border-2 border-ink bg-white text-ink`}
      >
        {/* Retro OS Title Bar */}
        <div className={`flex items-center justify-between border-b-2 border-ink px-4 py-2.5 ${config.barColor}`}>
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-3 w-3 rounded-full border-[1.5px] border-ink bg-white" />
            <span className="h-3 w-3 rounded-full border-[1.5px] border-ink bg-hyellow" />
            <span className="h-3 w-3 rounded-full border-[1.5px] border-ink bg-cream" />
          </div>
          <span className="font-mono text-xs font-bold uppercase tracking-wider">
            {config.windowTitle}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close pop-up"
            className="inline-flex h-6 w-6 cursor-pointer items-center justify-center border border-ink bg-white text-ink hover:bg-chrome"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="graph-paper p-6">
          <span className="inline-flex items-center gap-1.5 border-2 border-ink bg-hyellow px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-ink">
            <Sparkles className="h-3 w-3" aria-hidden="true" />
            {config.badge}
          </span>

          <h3
            id="ragebait-popup-title"
            className="mt-3 font-display text-3xl font-extrabold uppercase leading-none tracking-tight text-ink"
          >
            {config.headline}
          </h3>

          <p className="mt-3 text-sm font-medium leading-relaxed text-ink-muted">
            {config.body}
          </p>

          {config.fakeLoadMs && (
            <div className="mt-4 border-2 border-ink bg-white p-3">
              <div className="flex items-center justify-between font-mono text-[11px] font-bold text-ink">
                <span>{loadPct < 100 ? config.fakeLoadLabel : 'Vibe check: immaculate ✓'}</span>
                <span className="tabular-nums">{loadPct}%</span>
              </div>
              <div className="mt-2 h-3 w-full overflow-hidden border-2 border-ink bg-cream">
                <div
                  className="h-full bg-hgreen transition-all duration-150"
                  style={{ width: `${loadPct}%` }}
                />
              </div>
            </div>
          )}

          {reply && (
            <p className="animate-rule-in mt-4 border-2 border-dashed border-ink bg-hyellow/35 px-3 py-2 font-mono text-xs font-bold text-ink">
              “{reply}”
            </p>
          )}

          <div className="mt-5 flex flex-wrap items-center justify-end gap-2.5">
            {config.secondaryLabel && !reply && (
              <button
                type="button"
                onClick={() => {
                  setReply(config.secondaryReply || 'Fair enough, bestie.');
                }}
                className="brutal-btn min-h-[42px] cursor-pointer border-2 border-ink bg-cream px-4 py-2 font-mono text-xs font-bold text-ink hover:bg-chrome"
              >
                {config.secondaryLabel}
              </button>
            )}
            <button
              type="button"
              disabled={isLoading}
              data-testid="ragebait-popup-confirm"
              onClick={onClose}
              className="brutal-btn brutal-shadow-ink min-h-[42px] cursor-pointer border-2 border-ink bg-ink px-5 py-2 text-xs font-bold uppercase tracking-wider text-white hover:bg-hblue disabled:cursor-wait disabled:opacity-60"
            >
              {isLoading ? 'Hold on…' : reply ? 'Continue →' : config.primaryLabel}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
