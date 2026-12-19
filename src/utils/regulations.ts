export type ClubRole = 'Scribe' | 'Scout' | 'Keeper';

export interface RegulationInput {
  alias: string;
  role: ClubRole | null;
  confirmed: boolean;
}

export interface RuleEntry {
  id: 'alphabet' | 'circular' | 'role' | 'confirm';
  code: string;
  title: string;
  requirement: string;
  feedback: string;
  state: 'completed' | 'active' | 'hidden';
}

export const CLUB_ROLES: ClubRole[] = ['Scribe', 'Scout', 'Keeper'];

export const MAX_SUBMIT_DODGES = 5;

export const DODGE_LABELS: string[] = [
  'Submit',
  'Submit, probably',
  'Still submitting?',
  'You are persistent.',
  'Fine. I concede.',
  'Fine. I concede.',
];

export const DODGE_OFFSETS: Array<{ x: number; y: number }> = [
  { x: 125, y: -28 },
  { x: -120, y: 32 },
  { x: 110, y: 38 },
  { x: -115, y: -30 },
  { x: 0, y: 0 },
];

export function evaluateRule01Alphabet(rawAlias: string): {
  satisfied: boolean;
  message: string;
} {
  const trimmed = rawAlias.trim();
  if (!trimmed) {
    return {
      satisfied: false,
      message: 'Alias must contain 3–12 letters only.',
    };
  }
  if (!/^[A-Za-z]+$/.test(trimmed)) {
    return {
      satisfied: false,
      message: 'Numbers have been rejected by the Alphabet Department.',
    };
  }
  if (trimmed.length < 3) {
    return {
      satisfied: false,
      message: 'Your alias is too short to survive administration.',
    };
  }
  if (trimmed.length > 12) {
    return {
      satisfied: false,
      message: 'Your alias has exceeded its paperwork allowance.',
    };
  }
  return {
    satisfied: true,
    message: 'Alphabet Inspection passed with minimal suspicion.',
  };
}

export function evaluateRule02Circular(rawAlias: string): {
  satisfied: boolean;
  message: string;
} {
  const r1 = evaluateRule01Alphabet(rawAlias);
  const trimmed = rawAlias.trim();
  if (!r1.satisfied) {
    return {
      satisfied: false,
      message: 'Complete Alphabet Inspection first to test circularity.',
    };
  }
  const first = trimmed[0].toLowerCase();
  const last = trimmed[trimmed.length - 1].toLowerCase();
  if (first !== last) {
    return {
      satisfied: false,
      message: 'Your alias has an open ending. Please close the loop.',
    };
  }
  return {
    satisfied: true,
    message: 'Excellent. Your identity is now alphabetically circular.',
  };
}

export function evaluateRule03Role(role: ClubRole | null): {
  satisfied: boolean;
  message: string;
} {
  if (!role) {
    return {
      satisfied: false,
      message: 'A roleless member confuses the attendance sheet.',
    };
  }
  return {
    satisfied: true,
    message: 'Your chosen role has been filed with great seriousness.',
  };
}

export function evaluateRule04Confirm(confirmed: boolean): {
  satisfied: boolean;
  message: string;
} {
  if (!confirmed) {
    return {
      satisfied: false,
      message: 'One final checkbox stands between you and membership.',
    };
  }
  return {
    satisfied: true,
    message: 'Your paperwork is ready. Submit is emotionally unprepared.',
  };
}

export const TOTAL_REGULATIONS = 4;

export function evaluateRegulations(input: RegulationInput): {
  rules: RuleEntry[];
  visibleRules: RuleEntry[];
  satisfiedCount: number;
  allSatisfied: boolean;
  statusText: string;
  activeRule: RuleEntry | null;
} {
  const r1 = evaluateRule01Alphabet(input.alias);
  const r2 = evaluateRule02Circular(input.alias);
  const r3 = evaluateRule03Role(input.role);
  const r4 = evaluateRule04Confirm(input.confirmed);

  const checks = [r1, r2, r3, r4];
  const firstUnsatisfiedIdx = checks.findIndex((c) => !c.satisfied);

  // Strict sequential dependency: a rule counts as completed only if it AND all earlier rules pass
  const defs: Array<{
    id: RuleEntry['id'];
    code: string;
    title: string;
    requirement: string;
    feedback: string;
  }> = [
    {
      id: 'alphabet',
      code: 'Rule 01',
      title: 'Alphabet Inspection',
      requirement: 'Alias must contain 3–12 letters only.',
      feedback: r1.message,
    },
    {
      id: 'circular',
      code: 'Rule 02',
      title: 'Circular Identity',
      requirement: 'Start and end with the same letter (OrbitO ✓, NovaN ✓, Phoenix ✗).',
      feedback: r2.message,
    },
    {
      id: 'role',
      code: 'Rule 03',
      title: 'Official Role Selection',
      requirement: 'Choose Scribe, Scout, or Keeper.',
      feedback: r3.message,
    },
    {
      id: 'confirm',
      code: 'Rule 04',
      title: 'Ceremonial Confirmation',
      requirement: 'Confirm that this is a fictional club pass.',
      feedback: r4.message,
    },
  ];

  const rules: RuleEntry[] = defs.map((def, idx) => {
    let state: RuleEntry['state'];
    if (firstUnsatisfiedIdx === -1 || idx < firstUnsatisfiedIdx) {
      state = 'completed';
    } else if (idx === firstUnsatisfiedIdx) {
      state = 'active';
    } else {
      state = 'hidden';
    }
    return { ...def, state };
  });

  const visibleRules = rules.filter((r) => r.state !== 'hidden');
  const satisfiedCount = firstUnsatisfiedIdx === -1 ? TOTAL_REGULATIONS : firstUnsatisfiedIdx;
  const activeRule = firstUnsatisfiedIdx === -1 ? null : rules[firstUnsatisfiedIdx];

  return {
    rules,
    visibleRules,
    satisfiedCount,
    allSatisfied: firstUnsatisfiedIdx === -1,
    statusText: `${satisfiedCount} of ${TOTAL_REGULATIONS} regulations satisfied.`,
    activeRule,
  };
}

export function getPassMood(
  input: RegulationInput,
  approved: boolean,
): { status: string; bubble: string } {
  if (approved) {
    return {
      status: 'Approved',
      bubble: 'At last. I look official.',
    };
  }
  const trimmed = input.alias.trim();
  if (!trimmed) {
    return {
      status: 'Incomplete',
      bubble: 'I appear to be nameless.',
    };
  }
  const r1 = evaluateRule01Alphabet(input.alias);
  const r2 = evaluateRule02Circular(input.alias);
  if (!r1.satisfied || !r2.satisfied) {
    return {
      status: 'Alias Pending',
      bubble: 'My name needs proper paperwork.',
    };
  }
  if (!input.role) {
    return {
      status: 'Role Missing',
      bubble: 'I remain roleless and confused.',
    };
  }
  if (!input.confirmed) {
    return {
      status: 'Awaiting Seal',
      bubble: 'One final checkbox stands between you and membership.',
    };
  }
  return {
    status: 'Ready',
    bubble: 'At last. I look official.',
  };
}

export function getDodgeButtonLabel(dodgeCount: number): string {
  const clamped = Math.max(0, Math.min(dodgeCount, MAX_SUBMIT_DODGES));
  return DODGE_LABELS[clamped];
}

export function getNextDodgeStep(currentCount: number): {
  nextCount: number;
  offset: { x: number; y: number };
  label: string;
  settled: boolean;
} {
  if (currentCount >= MAX_SUBMIT_DODGES) {
    return {
      nextCount: MAX_SUBMIT_DODGES,
      offset: { x: 0, y: 0 },
      label: getDodgeButtonLabel(MAX_SUBMIT_DODGES),
      settled: true,
    };
  }
  const nextCount = currentCount + 1;
  const settled = nextCount >= MAX_SUBMIT_DODGES;
  const offset = settled ? { x: 0, y: 0 } : DODGE_OFFSETS[(nextCount - 1) % DODGE_OFFSETS.length];
  return {
    nextCount,
    offset,
    label: getDodgeButtonLabel(nextCount),
    settled,
  };
}

function stableHash(input: string): number {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return Math.abs(hash >>> 0);
}

export function generatePassNumber(alias: string): string {
  const clean = alias.trim().toUpperCase();
  if (!clean) return 'HIP-26-0000';
  return `HIP-26-${1000 + (stableHash(clean) % 9000)}`;
}

export function generateReceiptId(input: RegulationInput): string {
  const seed = `${input.alias.trim().toUpperCase()}|${input.role ?? 'Y'}`;
  return `RCP-26-${10000 + (stableHash(seed) % 90000)}`;
}

/* ---- Frustrating UI Rule Helpers ---- */

export interface BackwardsProgressMeta {
  label: string;
  widthPercent: number;
}

const BACKWARDS_PROGRESS_STEPS: BackwardsProgressMeta[] = [
  { label: 'Step 4 of 2 — 94% remaining', widthPercent: 94 },
  { label: 'Step 3 of 1 — Progressing backwards', widthPercent: 78 },
  { label: 'Step 2 of 6 — Wait, how did that grow?', widthPercent: 86 },
  { label: 'Step 99% — Recalculating paperwork…', widthPercent: 92 },
  { label: 'Step 1 of 1 — Submit disagrees', widthPercent: 100 },
];

export function getBackwardsProgressMeta(satisfiedCount: number): BackwardsProgressMeta {
  const clamped = Math.max(0, Math.min(satisfiedCount, BACKWARDS_PROGRESS_STEPS.length - 1));
  return BACKWARDS_PROGRESS_STEPS[clamped];
}

export function rotateItems<T>(items: readonly T[], shift: number): T[] {
  if (items.length === 0) return [];
  const offset = ((shift % items.length) + items.length) % items.length;
  return [...items.slice(offset), ...items.slice(0, offset)];
}

export function hasInvalidAliasChars(rawAlias: string): boolean {
  const trimmed = rawAlias.trim();
  return trimmed.length > 0 && !/^[A-Za-z]+$/.test(trimmed);
}

export const UNHELPFUL_TIPS: readonly string[] = [
  'Have you tried reading the wrong hint more carefully?',
  'Pick any role—just be confident about your fictional job title.',
  'Please check the confirmation box with stronger emotional commitment.',
  'The Submit button is contractually required to panic five times.',
  'Form 12-B requires Form 12-A, which is currently out for chai.',
];

export function getUnhelpfulTip(index: number): string {
  const safe = ((index % UNHELPFUL_TIPS.length) + UNHELPFUL_TIPS.length) % UNHELPFUL_TIPS.length;
  return UNHELPFUL_TIPS[safe];
}

export const DECORATIVE_BUTTON_RESPONSES: readonly string[] = [
  'Nice try. That button is purely decorative.',
  'Still decorative. The red one does the actual running.',
  'Clicking harder will not promote this button to official status.',
];

export function getDecorativeButtonResponse(clicks: number): string {
  const idx = Math.max(0, Math.min(clicks - 1, DECORATIVE_BUTTON_RESPONSES.length - 1));
  return DECORATIVE_BUTTON_RESPONSES[idx];
}
