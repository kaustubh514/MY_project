import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  Clock,
  HelpCircle,
  Keyboard,
  Shuffle,
  Volume2,
  X,
} from 'lucide-react';
import {
  CLUB_ROLES,
  MAX_SUBMIT_DODGES,
  UNHELPFUL_TIPS,
  evaluateRegulations,
  getDecorativeButtonResponse,
  getDodgeButtonLabel,
  getNextDodgeStep,
  getUnhelpfulTip,
  hasInvalidAliasChars,
  rotateItems,
  type ClubRole,
  type RegulationInput,
} from '../utils/regulations';
import { COMMITTEE_MEMBERS } from '../data/committee';
import { RegulationsPanel } from './RegulationsPanel';
import { ComplainingClubPass } from './ComplainingClubPass';
import { RagebaitPopup, type RagebaitPopupId } from './RagebaitPopup';
import {
  VASOOLI_DIALOG_LINE,
  playDodgeBoing,
  playFahhSound,
  playPaperClick,
  playVasooliSound,
  stopVasooliSound,
} from '../utils/sound';

const VASOOLI_LIMIT_SECONDS = 10;

export const YEAR_OPTIONS = [
  'First Year',
  'Second Year',
  'Third Year',
  'Final Year',
  'Eternal Senior',
] as const;

export const BRANCH_OPTIONS = [
  'Computer & IT',
  'Electronics',
  'Mechanical / Civil',
  'Design & Media',
  'All-Rounder Vibes',
] as const;

export interface ProfileExtras {
  year: string;
  branch: string;
  teamId: string;
}

interface NitpickyRegistrationProps {
  input: RegulationInput;
  extras: ProfileExtras;
  dodgeCount: number;
  onChangeInput: (next: RegulationInput) => void;
  onChangeExtras: (next: ProfileExtras) => void;
  onDodge: (nextCount: number) => void;
  onSubmitApproved: () => void;
}

type FormStep = 1 | 2 | 3;

export function NitpickyRegistration({
  input,
  extras,
  dodgeCount,
  onChangeInput,
  onChangeExtras,
  onDodge,
  onSubmitApproved,
}: NitpickyRegistrationProps) {
  const [step, setStep] = useState<FormStep>(1);
  const [stepNotice, setStepNotice] = useState<string | null>(null);
  const [offset, setOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [rejectedSheets, setRejectedSheets] = useState(0);
  const [aliasShakeTick, setAliasShakeTick] = useState(0);
  const [shelfShift, setShelfShift] = useState(0);
  const [shuffleNotice, setShuffleNotice] = useState<string | null>(null);
  const [checkboxDismissedOnce, setCheckboxDismissedOnce] = useState(false);
  const [checkboxShakeTick, setCheckboxShakeTick] = useState(0);
  const [checkboxNotice, setCheckboxNotice] = useState<string | null>(null);
  const [tipIndex, setTipIndex] = useState<number | null>(null);
  const [decoyClicks, setDecoyClicks] = useState(0);
  const [fahhPopTick, setFahhPopTick] = useState(0);

  // 10-second Vasooli Bhai reminder timer
  const [timerStarted, setTimerStarted] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [vasooliTriggered, setVasooliTriggered] = useState(false);
  const [vasooliBannerOpen, setVasooliBannerOpen] = useState(false);

  // Unexpected one-time Gen-Z ragebait pop-ups
  const [activePopup, setActivePopup] = useState<RagebaitPopupId | null>(null);
  const [seenPopups, setSeenPopups] = useState<Record<RagebaitPopupId, boolean>>({
    vibe: false,
    aura: false,
    chai: false,
    boss: false,
  });

  const evaluation = evaluateRegulations(input);
  const { allSatisfied, rules } = evaluation;
  const step1Valid = rules[0].state === 'completed' && rules[1].state === 'completed';
  const step2Valid = step1Valid && rules[2].state === 'completed';

  const settled = dodgeCount >= MAX_SUBMIT_DODGES;
  const buttonLabel = getDodgeButtonLabel(dodgeCount);

  const displayedRoles = rotateItems(CLUB_ROLES, shelfShift);
  const selectedTeam =
    COMMITTEE_MEMBERS.find((m) => m.id === extras.teamId) ?? COMMITTEE_MEMBERS[0];

  const firePopupOnce = (id: RagebaitPopupId) => {
    if (seenPopups[id]) return;
    setSeenPopups((prev) => ({ ...prev, [id]: true }));
    setActivePopup(id);
    playDodgeBoing(id === 'boss' ? 4 : 2);
  };

  useEffect(() => {
    return () => {
      stopVasooliSound();
    };
  }, []);

  useEffect(() => {
    if (!timerStarted || allSatisfied || vasooliTriggered) return;
    const id = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerStarted, allSatisfied, vasooliTriggered]);

  useEffect(() => {
    if (!allSatisfied && elapsedSeconds >= VASOOLI_LIMIT_SECONDS && !vasooliTriggered) {
      setVasooliTriggered(true);
      setVasooliBannerOpen(true);
      playVasooliSound();
    }
  }, [allSatisfied, elapsedSeconds, vasooliTriggered]);

  const startTimerIfNeeded = () => {
    if (!timerStarted) {
      setTimerStarted(true);
    }
  };

  const prefersReducedMotion = () =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const triggerDodge = () => {
    if (!allSatisfied || settled) return;
    const next = getNextDodgeStep(dodgeCount);
    onDodge(next.nextCount);
    if (prefersReducedMotion()) {
      setOffset({ x: 0, y: 0 });
    } else {
      const isNarrow = typeof window !== 'undefined' && window.innerWidth < 520;
      setOffset({
        x: isNarrow ? Math.round(next.offset.x * 0.4) : next.offset.x,
        y: next.offset.y,
      });
    }
    setFahhPopTick((t) => t + 1);
    playFahhSound(next.nextCount);
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (step === 1) {
      handleNextToStep2();
      return;
    }
    if (step === 2) {
      handleNextToStep3();
      return;
    }
    if (!allSatisfied) return;
    if (!settled) {
      triggerDodge();
      return;
    }
    stopVasooliSound();
    onSubmitApproved();
  };

  // Void confirmation silently if user edits an earlier field into an invalid state
  const applyChangeWithOathCheck = (next: RegulationInput) => {
    const check = evaluateRegulations({ ...next, confirmed: true });
    if (input.confirmed && !check.allSatisfied) {
      onChangeInput({ ...next, confirmed: false });
      setCheckboxNotice('Earlier edit voided your ceremonial oath. Re-confirm when ready.');
      setCheckboxShakeTick((t) => t + 1);
      return;
    }
    onChangeInput(next);
  };

  const handleAliasChange = (value: string) => {
    setStepNotice(null);
    if (hasInvalidAliasChars(value) && value.length > input.alias.length) {
      setRejectedSheets((n) => n + 1);
      setAliasShakeTick((t) => t + 1);
    }
    applyChangeWithOathCheck({ ...input, alias: value });
  };

  const handleSelectRole = (roleName: ClubRole) => {
    setStepNotice(null);
    const next: RegulationInput = { ...input, role: roleName };
    if (input.role && input.role !== roleName) {
      setShelfShift((s) => s + 1);
      setShuffleNotice('Changed your mind? The Role Department shuffled the buttons to keep you alert.');
      playDodgeBoing(1);
    } else {
      setShuffleNotice(null);
      playPaperClick();
      if (!input.role) {
        firePopupOnce('aura');
      }
    }
    applyChangeWithOathCheck(next);
  };

  const handleCheckboxChange = (checked: boolean) => {
    if (checked && !checkboxDismissedOnce) {
      setCheckboxDismissedOnce(true);
      setCheckboxShakeTick((t) => t + 1);
      setCheckboxNotice(
        'Confirmation dismissed: checkbox clicked with insufficient enthusiasm. Check it again like you mean it.',
      );
      playDodgeBoing(2);
      onChangeInput({ ...input, confirmed: false });
      return;
    }
    setCheckboxNotice(null);
    playPaperClick();
    onChangeInput({ ...input, confirmed: checked });
    if (checked) {
      firePopupOnce('boss');
    }
  };

  const handleNextToStep2 = () => {
    if (!step1Valid) {
      setStepNotice('Pass Rules 01 & 02 first (3–12 letters, same start & end letter like OrbitO).');
      setAliasShakeTick((t) => t + 1);
      playDodgeBoing(1);
      return;
    }
    setStepNotice(null);
    playPaperClick();
    setStep(2);
    firePopupOnce('vibe');
  };

  const handleNextToStep3 = () => {
    if (!step2Valid) {
      setStepNotice('Pick a Club Role first (Scribe, Scout, or Keeper).');
      playDodgeBoing(2);
      return;
    }
    setStepNotice(null);
    playPaperClick();
    setStep(3);
    firePopupOnce('chai');
  };

  const handleCycleTip = () => {
    playPaperClick();
    setTipIndex((prev) => (prev === null ? 0 : (prev + 1) % UNHELPFUL_TIPS.length));
  };

  const STEPS: Array<{ id: FormStep; short: string; label: string }> = [
    { id: 1, short: '01', label: 'Personal Info' },
    { id: 2, short: '02', label: 'Preferences' },
    { id: 3, short: '03', label: 'Submit' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <span className="brutal-shadow-ink inline-block -rotate-1 border-2 border-ink bg-hblue px-3 py-0.5 font-display text-sm font-extrabold uppercase tracking-wider text-white">
            Department of Unnecessary Verification
          </span>
          <h2 className="mt-2 font-display text-4xl font-extrabold uppercase leading-none tracking-tight text-ink sm:text-5xl">
            Club Registration Portal
          </h2>
        </div>
        <span className="font-mono text-xs font-bold text-ink-muted">
          HIPHER · 3-Page Form OCA-404/NIT
        </span>
      </div>

      <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
        {/* LEFT COLUMN — Regulations panel + 3-Page Registration Form */}
        <div className="space-y-6 lg:col-span-7">
          <RegulationsPanel input={input} />

          <form
            onSubmit={handleFormSubmit}
            onFocusCapture={startTimerIfNeeded}
            onPointerDownCapture={startTimerIfNeeded}
            noValidate
            className="brutal-shadow-blue overflow-hidden border-2 border-ink bg-white"
          >
            {/* OS Window Bar */}
            <div className="flex items-center justify-between border-b-2 border-ink bg-chrome px-4 py-2">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-3 w-3 rounded-full border-[1.5px] border-ink bg-hblue" />
                <span className="h-3 w-3 rounded-full border-[1.5px] border-ink bg-hred" />
                <span className="h-3 w-3 rounded-full border-[1.5px] border-ink bg-hyellow" />
              </div>
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-ink">
                REGISTRATION_PAGE_0{step}.EXE
              </span>
              <span className="font-mono text-xs font-bold text-hblue">
                {step}/3
              </span>
            </div>

            {/* 3-Page Navigation Tabs */}
            <div
              role="tablist"
              aria-label="Registration pages"
              className="grid grid-cols-3 border-b-2 border-ink bg-cream"
            >
              {STEPS.map((s) => {
                const isActive = step === s.id;
                const isUnlocked =
                  s.id === 1 || (s.id === 2 && step1Valid) || (s.id === 3 && step2Valid);
                const isDone =
                  (s.id === 1 && step1Valid && step > 1) ||
                  (s.id === 2 && step2Valid && step > 2);
                return (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    data-testid={`tab-step-${s.id}`}
                    onClick={() => {
                      if (s.id === 1) {
                        playPaperClick();
                        setStep(1);
                      } else if (s.id === 2) {
                        handleNextToStep2();
                      } else if (s.id === 3) {
                        handleNextToStep3();
                      }
                    }}
                    className={`flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 border-r-2 border-ink px-2 py-2 font-mono text-[11px] font-bold transition-colors last:border-r-0 sm:text-xs ${
                      isActive
                        ? 'bg-ink text-white'
                        : isDone
                          ? 'bg-hblue/10 text-hblue hover:bg-hblue/20'
                          : isUnlocked
                            ? 'bg-cream text-ink hover:bg-white'
                            : 'bg-chrome text-ink-muted'
                    }`}
                  >
                    {isDone ? (
                      <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    ) : (
                      <span className="hidden sm:inline">{s.short}</span>
                    )}
                    <span className="truncate">{s.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="space-y-6 p-5 sm:p-7">
              {/* Prominent Privacy Warning (always clear on Page 1; compact reminder badge elsewhere) */}
              {step === 1 && (
                <div
                  role="alert"
                  className="brutal-shadow-ink flex items-start gap-3 border-2 border-ink bg-hyellow px-4 py-3 text-sm text-ink"
                >
                  <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-ink" aria-hidden="true" />
                  <p className="font-bold leading-snug">
                    Do not enter real personal details or passwords.
                  </p>
                </div>
              )}

              {/* 10s Vasooli Bhai overdue notice */}
              {vasooliBannerOpen && (
                <div
                  data-testid="vasooli-banner"
                  role="alert"
                  className="animate-rule-in brutal-shadow-red flex flex-wrap items-center justify-between gap-3 border-2 border-ink bg-[#fff1ee] px-4 py-3 text-ink"
                >
                  <div className="min-w-0 flex-1">
                    <p className="flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-hred">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      Over 10s Elapsed · Hurry Up Notice
                    </p>
                    <p className="mt-1 font-display text-xl font-extrabold uppercase tracking-tight text-ink">
                      “{VASOOLI_DIALOG_LINE}”
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => playVasooliSound()}
                      className="brutal-btn inline-flex min-h-[34px] cursor-pointer items-center gap-1 border-2 border-ink bg-hred px-3 py-1 font-mono text-[11px] font-bold text-white hover:bg-hred-dark"
                    >
                      <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Replay
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        stopVasooliSound();
                        setVasooliBannerOpen(false);
                      }}
                      aria-label="Dismiss hurry-up notice"
                      className="inline-flex h-[34px] w-[34px] cursor-pointer items-center justify-center border-2 border-ink bg-white text-ink hover:bg-chrome"
                    >
                      <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              )}

              {/* Hint note + Timer + Unhelpful Help */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-mono text-[11px] italic text-ink-muted">
                  Hints supplied by the Department of Mixed Instructions.
                </p>
                <div className="flex items-center gap-2">
                  {timerStarted && !allSatisfied && (
                    <span
                      data-testid="desk-timer"
                      className={`inline-flex items-center gap-1 border border-ink px-2 py-0.5 font-mono text-[10px] font-bold tabular-nums ${
                        elapsedSeconds >= VASOOLI_LIMIT_SECONDS
                          ? 'bg-hred text-white'
                          : 'bg-cream text-ink'
                      }`}
                    >
                      <Clock className="h-3 w-3" aria-hidden="true" />
                      {elapsedSeconds}s
                    </span>
                  )}
                  <button
                    type="button"
                    data-testid="unhelpful-help-btn"
                    onClick={handleCycleTip}
                    className="inline-flex cursor-pointer items-center gap-1 border border-ink bg-cream px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-ink hover:bg-hyellow"
                  >
                    <HelpCircle className="h-3 w-3" aria-hidden="true" />
                    {tipIndex === null ? 'Need Help?' : `Next Excuse (${tipIndex + 1}/${UNHELPFUL_TIPS.length})`}
                  </button>
                </div>
              </div>

              {tipIndex !== null && (
                <div
                  data-testid="unhelpful-help-box"
                  className="animate-rule-in border-2 border-dashed border-ink bg-cream px-3.5 py-2 text-xs font-medium text-ink"
                >
                  <span className="mr-1.5 font-mono text-[10px] font-bold uppercase text-hred">
                    Unhelpful Desk #{tipIndex + 1}:
                  </span>
                  “{getUnhelpfulTip(tipIndex)}”
                </div>
              )}

              {stepNotice && (
                <div
                  role="alert"
                  className="animate-rule-in border-2 border-[#c25e18] bg-[#fff5eb] px-3.5 py-2.5 text-xs font-bold text-[#9a460b]"
                >
                  {stepNotice}
                </div>
              )}

              {/* ==================== PAGE 1 — PERSONAL INFO ==================== */}
              {step === 1 && (
                <div className="space-y-5">
                  <div>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <label
                        htmlFor="nit-alias"
                        className="font-mono text-xs font-bold uppercase tracking-wider text-ink"
                      >
                        Fictional Club Alias
                      </label>
                      <div className="flex items-center gap-2 font-mono text-[11px]">
                        <span className="text-ink-muted">Examples:</span>
                        {(['OrbitO', 'NovaN', 'Phoenix'] as const).map((ex) => (
                          <button
                            key={ex}
                            type="button"
                            onClick={() => {
                              playPaperClick();
                              handleAliasChange(ex);
                            }}
                            className={`cursor-pointer border border-ink px-1.5 py-0.5 font-bold transition-colors hover:bg-hyellow ${
                              ex === 'Phoenix' ? 'bg-hred/10 text-hred' : 'bg-cream text-ink'
                            }`}
                          >
                            {ex} {ex === 'Phoenix' ? '✗' : '✓'}
                          </button>
                        ))}
                      </div>
                    </div>
                    <p
                      data-testid="hint-alias"
                      className="mt-1 text-xs font-medium italic text-[#9a460b]"
                    >
                      Select your preferred campus squad.
                    </p>
                    <div key={aliasShakeTick} className={aliasShakeTick > 0 ? 'animate-shake' : ''}>
                      <input
                        id="nit-alias"
                        type="text"
                        autoComplete="off"
                        spellCheck={false}
                        value={input.alias}
                        onChange={(e) => handleAliasChange(e.target.value)}
                        placeholder="Try OrbitO or NovaN"
                        className="mt-2 min-h-[46px] w-full border-2 border-ink bg-cream px-3.5 py-2 font-mono text-sm font-semibold text-ink placeholder:text-ink-muted/60 focus:bg-white focus:outline-none focus:ring-2 focus:ring-hblue"
                      />
                    </div>
                    <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
                      <span>
                        Actual rule: 3–12 letters only, starting and ending with the same letter (ignoring capitalization).
                      </span>
                      {rejectedSheets > 0 && (
                        <span
                          data-testid="rejected-sheets"
                          className="shrink-0 border border-hred bg-hred/10 px-1.5 py-0.5 font-mono text-[10px] font-bold text-hred tabular-nums"
                        >
                          Rejected sheets: {rejectedSheets}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Fictional Year & Branch selectors for real-club feel */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="nit-year"
                        className="font-mono text-xs font-bold uppercase tracking-wider text-ink"
                      >
                        Year of Study
                      </label>
                      <select
                        id="nit-year"
                        value={extras.year}
                        onChange={(e) => {
                          playPaperClick();
                          onChangeExtras({ ...extras, year: e.target.value });
                        }}
                        className="mt-1.5 min-h-[44px] w-full border-2 border-ink bg-cream px-3 py-2 font-mono text-xs font-semibold text-ink focus:bg-white focus:outline-none focus:ring-2 focus:ring-hblue"
                      >
                        {YEAR_OPTIONS.map((yr) => (
                          <option key={yr} value={yr}>
                            {yr}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="nit-branch"
                        className="font-mono text-xs font-bold uppercase tracking-wider text-ink"
                      >
                        Campus Stream
                      </label>
                      <select
                        id="nit-branch"
                        value={extras.branch}
                        onChange={(e) => {
                          playPaperClick();
                          onChangeExtras({ ...extras, branch: e.target.value });
                        }}
                        className="mt-1.5 min-h-[44px] w-full border-2 border-ink bg-cream px-3 py-2 font-mono text-xs font-semibold text-ink focus:bg-white focus:outline-none focus:ring-2 focus:ring-hblue"
                      >
                        {BRANCH_OPTIONS.map((br) => (
                          <option key={br} value={br}>
                            {br}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="flex items-center justify-end border-t-2 border-dashed border-ink/15 pt-4">
                    <button
                      type="button"
                      data-testid="next-step-1"
                      onClick={handleNextToStep2}
                      className="brutal-btn brutal-shadow-ink inline-flex min-h-[46px] cursor-pointer items-center gap-2 border-2 border-ink bg-hblue px-6 py-2.5 text-sm font-bold text-white hover:bg-hblue-dark"
                    >
                      Next: Preferences
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              )}

              {/* ==================== PAGE 2 — PREFERENCES ==================== */}
              {step === 2 && (
                <div className="space-y-6">
                  {/* Club Role */}
                  <fieldset>
                    <legend className="font-mono text-xs font-bold uppercase tracking-wider text-ink">
                      Club Role
                    </legend>
                    <p
                      data-testid="hint-role"
                      className="mt-1 text-xs font-medium italic text-[#9a460b]"
                    >
                      Confirm your fictional membership.
                    </p>

                    <div className="mt-2.5 grid grid-cols-3 gap-2.5">
                      {displayedRoles.map((roleName: ClubRole) => {
                        const selected = input.role === roleName;
                        return (
                          <button
                            key={roleName}
                            type="button"
                            aria-pressed={selected}
                            onClick={() => handleSelectRole(roleName)}
                            className={`brutal-btn min-h-[46px] cursor-pointer border-2 border-ink px-3 py-2 text-center font-display text-xl font-extrabold uppercase tracking-tight transition-colors ${
                              selected
                                ? 'brutal-shadow-ink bg-ink text-white'
                                : 'bg-cream text-ink hover:bg-white'
                            }`}
                          >
                            {roleName}
                          </button>
                        );
                      })}
                    </div>

                    {shuffleNotice && (
                      <p
                        data-testid="shuffle-notice"
                        role="status"
                        className="animate-rule-in mt-2.5 flex items-center gap-1.5 border-2 border-[#c25e18] bg-[#fff5eb] px-3 py-2 text-xs font-bold text-[#9a460b]"
                      >
                        <Shuffle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        {shuffleNotice}
                      </p>
                    )}
                  </fieldset>

                  {/* Preferred Team with Team Lead mini-portraits */}
                  <fieldset>
                    <legend className="font-mono text-xs font-bold uppercase tracking-wider text-ink">
                      Preferred HIPHER Team (Pick Your Squad)
                    </legend>
                    <div className="mt-2.5 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                      {COMMITTEE_MEMBERS.map((member) => {
                        const isPicked = extras.teamId === member.id;
                        return (
                          <button
                            key={member.id}
                            type="button"
                            aria-pressed={isPicked}
                            onClick={() => {
                              playPaperClick();
                              onChangeExtras({ ...extras, teamId: member.id });
                            }}
                            className={`brutal-btn flex cursor-pointer items-center gap-2 border-2 border-ink p-2 text-left ${
                              isPicked
                                ? 'brutal-shadow-ink bg-hyellow/40'
                                : 'bg-cream hover:bg-white'
                            }`}
                          >
                            <img
                              src={member.image}
                              alt=""
                              className="h-9 w-9 shrink-0 border border-ink object-cover"
                              style={{ objectPosition: member.objectPosition }}
                              referrerPolicy="no-referrer"
                            />
                            <div className="min-w-0">
                              <p className="truncate font-display text-base font-extrabold uppercase leading-none text-ink">
                                {member.team}
                              </p>
                              <p className="mt-0.5 truncate font-mono text-[9px] font-semibold text-ink-muted">
                                {member.character.split(' (')[0]}
                              </p>
                            </div>
                          </button>
                        );
                      })}
                      <div className="flex items-center justify-center border-2 border-dashed border-ink/35 bg-cream/60 px-3 py-2 text-center font-mono text-[10px] font-bold text-ink-muted sm:col-span-2">
                        Open for all years · Switch squads anytime
                      </div>
                    </div>
                  </fieldset>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t-2 border-dashed border-ink/15 pt-4">
                    <button
                      type="button"
                      onClick={() => {
                        playPaperClick();
                        setStepNotice(null);
                        setStep(1);
                      }}
                      className="brutal-btn inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 border-2 border-ink bg-white px-4 py-2 text-sm font-bold text-ink hover:bg-chrome"
                    >
                      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                      Back
                    </button>
                    <button
                      type="button"
                      data-testid="next-step-2"
                      onClick={handleNextToStep3}
                      className="brutal-btn brutal-shadow-ink inline-flex min-h-[46px] cursor-pointer items-center gap-2 border-2 border-ink bg-hblue px-6 py-2.5 text-sm font-bold text-white hover:bg-hblue-dark"
                    >
                      Next: Confirm &amp; Submit
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              )}

              {/* ==================== PAGE 3 — CONFIRM & SUBMIT ==================== */}
              {step === 3 && (
                <div className="space-y-5">
                  {/* Application Summary */}
                  <dl className="divide-y-2 divide-ink/15 border-2 border-ink bg-cream text-xs">
                    <div className="flex justify-between gap-4 px-4 py-2.5">
                      <dt className="font-mono font-bold uppercase text-ink-muted">Club Alias</dt>
                      <dd className="font-mono font-bold text-ink">{input.alias || '—'}</dd>
                    </div>
                    <div className="flex justify-between gap-4 px-4 py-2.5">
                      <dt className="font-mono font-bold uppercase text-ink-muted">Year / Stream</dt>
                      <dd className="text-right font-semibold text-ink">
                        {extras.year} · {extras.branch}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4 px-4 py-2.5">
                      <dt className="font-mono font-bold uppercase text-ink-muted">Club Role</dt>
                      <dd className="font-mono font-bold text-ink">
                        {input.role ?? '—'}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4 px-4 py-2.5">
                      <dt className="font-mono font-bold uppercase text-ink-muted">Preferred Team</dt>
                      <dd className="text-right font-semibold text-ink">
                        {selectedTeam.team} ({selectedTeam.character})
                      </dd>
                    </div>
                  </dl>

                  {/* Ceremonial Confirmation Checkbox (Rule 05) */}
                  <div className="space-y-2">
                    <div key={checkboxShakeTick} className={checkboxShakeTick > 0 ? 'animate-shake' : ''}>
                      <label className="flex cursor-pointer items-start gap-3 border-2 border-ink bg-cream px-4 py-3.5 transition-colors hover:bg-white">
                        <input
                          type="checkbox"
                          checked={input.confirmed}
                          onChange={(e) => handleCheckboxChange(e.target.checked)}
                          className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-hblue"
                        />
                        <span className="text-sm font-bold leading-snug text-ink">
                          I confirm that this is a fictional club pass.
                        </span>
                      </label>
                    </div>
                    {checkboxNotice && (
                      <p
                        data-testid="checkbox-notice"
                        role="status"
                        className="animate-rule-in border-2 border-[#c25e18] bg-[#fff5eb] px-3 py-2 text-xs font-bold text-[#9a460b]"
                      >
                        {checkboxNotice}
                      </p>
                    )}
                  </div>

                  {/* FINAL SUBMIT SAFE ARENA */}
                  <div className="graph-paper border-2 border-ink p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] font-bold uppercase text-ink">
                      <span>Final Submission Desk</span>
                      <span
                        data-testid="dodge-counter"
                        className="border border-ink bg-hyellow px-2 py-0.5 tabular-nums text-ink"
                      >
                        Dodges: {dodgeCount}/{MAX_SUBMIT_DODGES}
                      </span>
                    </div>

                    <div className="relative mt-3 flex min-h-[145px] items-center justify-center overflow-hidden px-2">
                      {fahhPopTick > 0 && allSatisfied && (
                        <span
                          key={fahhPopTick}
                          data-testid="fahh-badge"
                          aria-live="polite"
                          className="animate-stamp pointer-events-none absolute top-2 right-3 z-10 border-2 border-ink bg-hyellow px-2 py-0.5 font-display text-lg font-extrabold uppercase tracking-wider text-ink"
                        >
                          FAHH!
                        </span>
                      )}
                      <button
                        type="submit"
                        data-testid="runaway-submit-btn"
                        disabled={!allSatisfied}
                        onPointerEnter={(e) => {
                          if (e.pointerType === 'mouse' && allSatisfied && !settled) {
                            triggerDodge();
                          }
                        }}
                        onMouseDown={(e) => {
                          if (allSatisfied && !settled && e.button === 0) {
                            e.preventDefault();
                            triggerDodge();
                          }
                        }}
                        onTouchStart={(e) => {
                          if (allSatisfied && !settled) {
                            e.preventDefault();
                            triggerDodge();
                          }
                        }}
                        style={{
                          transform: `translate(${offset.x}px, ${offset.y}px)`,
                        }}
                        className={`brutal-shadow-ink min-h-[46px] whitespace-nowrap border-2 border-ink px-7 py-2.5 text-sm font-bold text-white transition-transform duration-100 ease-out disabled:cursor-not-allowed disabled:border-ink/40 disabled:bg-ink/30 disabled:shadow-none ${
                          settled
                            ? 'cursor-pointer bg-hgreen hover:opacity-95'
                            : 'cursor-pointer bg-hred hover:bg-hred-dark'
                        }`}
                      >
                        {buttonLabel}
                      </button>
                    </div>

                    {allSatisfied && !settled && (
                      <div className="mb-3 flex justify-center">
                        <button
                          type="button"
                          data-testid="decoy-submit-btn"
                          onClick={() => {
                            playDodgeBoing(3);
                            setDecoyClicks((c) => c + 1);
                          }}
                          className={`min-h-[42px] cursor-pointer whitespace-nowrap border-2 border-ink px-5 py-2 text-xs font-bold transition-colors ${
                            decoyClicks > 0
                              ? 'border-dashed border-ink/50 bg-chrome text-ink-muted'
                              : 'brutal-shadow-ink bg-hblue text-white hover:bg-hblue-dark'
                          }`}
                        >
                          {decoyClicks > 0 ? 'Decorative Only' : 'Fast-Track Submit*'}
                        </button>
                      </div>
                    )}

                    {decoyClicks > 0 && !settled && allSatisfied && (
                      <p
                        data-testid="decoy-notice"
                        role="status"
                        className="mb-2 text-center font-mono text-[11px] font-bold text-hblue"
                      >
                        {getDecorativeButtonResponse(decoyClicks)}
                      </p>
                    )}

                    {!allSatisfied && (
                      <p className="text-center font-mono text-[11px] font-semibold text-ink-muted">
                        Check the confirmation box above to unlock Submit.
                      </p>
                    )}

                    {allSatisfied && (
                      <div className="mt-2 flex flex-col items-center gap-2 border-t-2 border-dashed border-ink/20 pt-3">
                        {!settled && (
                          <p className="font-mono text-[10px] text-ink-muted">
                            *Fast-track processing suspended since 2019 pending committee tea break.
                          </p>
                        )}
                        {settled && (
                          <p className="text-center font-mono text-xs font-bold text-hgreen">
                            Stationary &amp; ready. Click to certify your patience.
                          </p>
                        )}
                        <button
                          type="button"
                          onClick={() => {
                            stopVasooliSound();
                            onSubmitApproved();
                          }}
                          className="inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 font-mono text-[11px] font-bold text-hblue underline underline-offset-4 hover:text-hblue-dark"
                        >
                          <Keyboard className="h-3.5 w-3.5" aria-hidden="true" />
                          Submit via Keyboard (Stable Option)
                        </button>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-start border-t-2 border-dashed border-ink/15 pt-4">
                    <button
                      type="button"
                      onClick={() => {
                        playPaperClick();
                        setStepNotice(null);
                        setStep(2);
                      }}
                      className="brutal-btn inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 border-2 border-ink bg-white px-4 py-2 text-sm font-bold text-ink hover:bg-chrome"
                    >
                      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                      Back to Preferences
                    </button>
                  </div>
                </div>
              )}
            </div>
          </form>
        </div>

        {/* RIGHT COLUMN — Complaining Club Pass Live Preview */}
        <aside
          aria-label="Live complaining club pass preview"
          className="space-y-3 lg:sticky lg:top-6 lg:col-span-5"
        >
          <div className="flex items-baseline justify-between px-1">
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-ink">
              Live Club Pass
            </h3>
            <span className="font-mono text-[11px] text-ink-muted">
              Page {step} of 3 · {selectedTeam.team} Squad
            </span>
          </div>

          <ComplainingClubPass input={input} teamName={selectedTeam.team} />

          <p className="px-1 font-mono text-[11px] leading-relaxed text-ink-muted">
            Zero data storage, zero server submission. Everything exists purely inside this tab.
          </p>
        </aside>
      </div>

      {/* Unexpected Gen-Z Ragebait Pop-Up Modal */}
      <RagebaitPopup popupId={activePopup} onClose={() => setActivePopup(null)} />
    </div>
  );
}
