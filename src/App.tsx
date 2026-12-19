import { useRef, useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { VisionSection } from './components/VisionSection';
import {
  BRANCH_OPTIONS,
  NitpickyRegistration,
  YEAR_OPTIONS,
  type ProfileExtras,
} from './components/NitpickyRegistration';
import { SmilingResult } from './components/SmilingResult';
import { TeamDirectory } from './components/TeamDirectory';
import { ComplaintModal } from './components/ComplaintModal';
import { Footer } from './components/Footer';
import { COMMITTEE_MEMBERS } from './data/committee';
import { playCartoonLaugh } from './utils/sound';
import type { RegulationInput } from './utils/regulations';

const EMPTY_INPUT: RegulationInput = {
  alias: '',
  role: null,
  confirmed: false,
};

const DEFAULT_EXTRAS: ProfileExtras = {
  year: YEAR_OPTIONS[0],
  branch: BRANCH_OPTIONS[0],
  teamId: COMMITTEE_MEMBERS[0].id,
};

export default function App() {
  const [input, setInput] = useState<RegulationInput>(EMPTY_INPUT);
  const [extras, setExtras] = useState<ProfileExtras>(DEFAULT_EXTRAS);
  const [dodgeCount, setDodgeCount] = useState(0);
  const [approved, setApproved] = useState(false);
  const [complaintCount, setComplaintCount] = useState(0);

  const complaintDialogRef = useRef<HTMLDialogElement>(null);

  const pickedTeam =
    COMMITTEE_MEMBERS.find((m) => m.id === extras.teamId) ?? COMMITTEE_MEMBERS[0];

  const handleSubmitApproved = () => {
    setApproved(true);
    playCartoonLaugh();
    document.getElementById('registration')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleStartOver = () => {
    setInput(EMPTY_INPUT);
    setExtras(DEFAULT_EXTRAS);
    setDodgeCount(0);
    setApproved(false);
    document.getElementById('registration')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-cream text-ink">
      <Header />

      <main>
        <HeroSection
          onOpenComplaint={() => complaintDialogRef.current?.showModal()}
          complaintCount={complaintCount}
        />

        <VisionSection />

        <section
          id="registration"
          aria-label="HIPHER club registration portal"
          className="mx-auto max-w-6xl scroll-mt-4 px-4 py-12 sm:px-8 sm:py-16"
        >
          {approved ? (
            <SmilingResult
              input={input}
              dodgeCount={dodgeCount}
              teamSummary={`${pickedTeam.team} · ${pickedTeam.character.split(' (')[0]}`}
              onReplaySound={playCartoonLaugh}
              onStartOver={handleStartOver}
            />
          ) : (
            <NitpickyRegistration
              input={input}
              extras={extras}
              dodgeCount={dodgeCount}
              onChangeInput={setInput}
              onChangeExtras={setExtras}
              onDodge={setDodgeCount}
              onSubmitApproved={handleSubmitApproved}
            />
          )}
        </section>

        <TeamDirectory />
      </main>

      <Footer onOpenComplaint={() => complaintDialogRef.current?.showModal()} />

      <ComplaintModal
        dialogRef={complaintDialogRef}
        complaintCount={complaintCount}
        onComplaintFiled={() => setComplaintCount((prev) => prev + 1)}
      />
    </div>
  );
}
