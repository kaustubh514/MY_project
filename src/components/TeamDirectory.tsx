import { useRef, useState } from 'react';
import { X, IdCard } from 'lucide-react';
import { COMMITTEE_MEMBERS, type CommitteeMember } from '../data/committee';
import { UniversityCrest } from './UniversityCrest';

const SHADOW_CYCLE = [
  'brutal-shadow-blue',
  'brutal-shadow-red',
  'brutal-shadow-yellow',
  'brutal-shadow-green',
];

const BADGE_CYCLE = [
  'bg-hblue text-white',
  'bg-hred text-white',
  'bg-hyellow text-ink',
  'bg-hgreen text-white',
];

export function TeamDirectory() {
  const [selectedMember, setSelectedMember] = useState<CommitteeMember | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const openDossier = (member: CommitteeMember) => {
    setSelectedMember(member);
    dialogRef.current?.showModal();
  };

  const closeDossier = () => {
    dialogRef.current?.close();
    setSelectedMember(null);
  };

  return (
    <section
      id="team-leads"
      aria-labelledby="team-leads-heading"
      className="border-t-2 border-ink bg-cream"
    >
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-8 sm:py-16">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="brutal-shadow-ink inline-block -rotate-1 border-2 border-ink bg-hgreen px-3 py-0.5 font-display text-sm font-extrabold uppercase tracking-wider text-white">
              Committee Directory
            </span>
            <h2
              id="team-leads-heading"
              className="mt-2 font-display text-4xl font-extrabold uppercase leading-none tracking-tight text-ink sm:text-5xl"
            >
              Meet the Team Leads
            </h2>
          </div>
          <p className="max-w-md text-sm font-medium leading-relaxed text-ink-muted">
            The seven legendary HIPHER leads responsible for turning 5 simple regulations into an Olympic event.
          </p>
        </div>

        {/* 2 cols mobile, 3 cols tablet, 4 cols desktop with balanced 8th vacancy card */}
        <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
          {COMMITTEE_MEMBERS.map((member, idx) => (
            <article
              key={member.id}
              className={`${SHADOW_CYCLE[idx % SHADOW_CYCLE.length]} group flex flex-col overflow-hidden border-2 border-ink bg-white`}
            >
              {/* Retro OS ID window bar */}
              <div className="flex items-center justify-between border-b-2 border-ink bg-chrome px-2.5 py-2 font-mono text-[10px] font-bold text-ink sm:px-3">
                <div className="flex items-center gap-1.5 min-w-0">
                  <span className="hidden h-2.5 w-2.5 shrink-0 rounded-full border border-ink bg-hblue sm:inline-block" aria-hidden="true" />
                  <span className="hidden h-2.5 w-2.5 shrink-0 rounded-full border border-ink bg-hred sm:inline-block" aria-hidden="true" />
                  <span className="truncate">{member.position}</span>
                </div>
                <span className="truncate text-ink-muted">{member.extension}</span>
              </div>

              {/* Portrait preserving faces & Majnu Bhai's painting */}
              <div
                className={`relative aspect-[4/3] w-full overflow-hidden border-b-2 border-ink ${
                  member.imageFit === 'contain' ? 'bg-[#ebe5d9]' : 'bg-chrome'
                }`}
              >
                <img
                  src={member.image}
                  alt={member.imageAlt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  style={{ objectPosition: member.objectPosition }}
                  className={`h-full w-full transition-transform duration-300 group-hover:scale-[1.04] ${
                    member.imageFit === 'contain' ? 'object-contain p-1' : 'object-cover'
                  }`}
                />
              </div>

              {/* ID card body */}
              <div className="flex flex-1 flex-col p-3.5 sm:p-4">
                <div className="flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <h3 className="font-display text-2xl font-extrabold uppercase leading-none tracking-tight text-ink sm:text-[1.7rem]">
                      {member.team}
                    </h3>
                  </div>
                  <span
                    className={`mt-1.5 inline-block border-[1.5px] border-ink px-2 py-0.5 font-mono text-[10px] font-bold uppercase ${BADGE_CYCLE[idx % BADGE_CYCLE.length]}`}
                  >
                    {member.designation}
                  </span>
                  <p className="mt-1.5 font-mono text-[11px] font-bold text-ink">
                    Lead: {member.character}
                  </p>
                  <p className="mt-2.5 text-xs font-medium leading-relaxed text-ink-muted sm:text-[13px]">
                    “{member.description}”
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => openDossier(member)}
                  className="brutal-btn mt-4 inline-flex min-h-[36px] w-full cursor-pointer items-center justify-center gap-1.5 border-2 border-ink bg-cream px-3 py-1.5 font-mono text-[11px] font-bold text-ink hover:bg-hyellow"
                >
                  <IdCard className="h-3.5 w-3.5" aria-hidden="true" />
                  Inspect File
                </button>
              </div>
            </article>
          ))}

          {/* 8th balanced vacancy OS window */}
          <article className="brutal-shadow-ink hidden flex-col overflow-hidden border-2 border-dashed border-ink bg-cream lg:flex">
            <div className="flex items-center justify-between border-b-2 border-dashed border-ink bg-chrome px-3 py-2 font-mono text-[10px] font-bold text-ink-muted">
              <span>08/07</span>
              <span>VACANT.TMP</span>
            </div>
            <div className="flex flex-1 flex-col items-center justify-center p-5 text-center">
              <UniversityCrest className="h-12 w-12 opacity-60" />
              <h3 className="mt-3 font-display text-2xl font-extrabold uppercase tracking-tight text-ink">
                Position Pending
              </h3>
              <p className="mt-1 font-mono text-[11px] font-bold text-hred">
                Tea &amp; Stamp Lead
              </p>
              <p className="mt-3 text-xs font-medium leading-relaxed text-ink-muted">
                Still unfilled because nobody could catch the Submit button during interviews.
              </p>
            </div>
            <div className="border-t-2 border-dashed border-ink px-3 py-2.5 text-center font-mono text-[10px] font-bold text-ink-muted">
              Apply via Form OCA-404/NIT
            </div>
          </article>
        </div>
      </div>

      {/* Native accessible dossier dialog */}
      <dialog
        ref={dialogRef}
        onClose={() => setSelectedMember(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) {
            closeDossier();
          }
        }}
        aria-labelledby="dossier-title"
        className="brutal-shadow-ink m-auto w-[min(92vw,520px)] overflow-hidden border-2 border-ink bg-white p-0 text-ink"
      >
        {selectedMember && (
          <div>
            <div className="flex items-center justify-between border-b-2 border-ink bg-chrome px-4 py-3">
              <div>
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-ink-muted">
                  FILE_{selectedMember.position.replace('/', '_')}.TXT
                </p>
                <h3 id="dossier-title" className="font-display text-3xl font-extrabold uppercase leading-none text-ink">
                  {selectedMember.team} {selectedMember.designation}
                </h3>
              </div>
              <button
                type="button"
                onClick={closeDossier}
                aria-label="Close committee file"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center border-2 border-ink bg-white text-ink hover:bg-hred hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-5 sm:p-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                <div
                  className={`aspect-[4/3] w-full shrink-0 overflow-hidden border-2 border-ink sm:w-40 ${
                    selectedMember.imageFit === 'contain' ? 'bg-[#ebe5d9]' : 'bg-chrome'
                  }`}
                >
                  <img
                    src={selectedMember.image}
                    alt={selectedMember.imageAlt}
                    referrerPolicy="no-referrer"
                    style={{ objectPosition: selectedMember.objectPosition }}
                    className={`h-full w-full ${
                      selectedMember.imageFit === 'contain' ? 'object-contain p-1' : 'object-cover'
                    }`}
                  />
                </div>
                <p className="text-sm font-medium italic leading-relaxed text-ink">
                  {selectedMember.delayExcuse}
                </p>
              </div>

              <dl className="mt-5 divide-y-2 divide-ink/15 border-2 border-ink bg-cream text-xs">
                <div className="flex justify-between gap-4 px-3.5 py-2.5">
                  <dt className="font-mono font-bold uppercase text-ink-muted">Desk Location</dt>
                  <dd className="text-right font-semibold text-ink">{selectedMember.desk}</dd>
                </div>
                <div className="flex justify-between gap-4 px-3.5 py-2.5">
                  <dt className="font-mono font-bold uppercase text-ink-muted">Office Hours</dt>
                  <dd className="text-right font-semibold text-ink">{selectedMember.officeHours}</dd>
                </div>
                <div className="flex justify-between gap-4 px-3.5 py-2.5">
                  <dt className="font-mono font-bold uppercase text-ink-muted">Approval Rate</dt>
                  <dd className="text-right font-semibold text-ink">{selectedMember.approvalRate}</dd>
                </div>
              </dl>

              <div className="mt-5 flex justify-end">
                <button
                  type="button"
                  onClick={closeDossier}
                  className="brutal-btn brutal-shadow-ink min-h-[40px] cursor-pointer border-2 border-ink bg-hblue px-5 py-2 text-sm font-bold text-white hover:bg-hblue-dark"
                >
                  Close File
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
