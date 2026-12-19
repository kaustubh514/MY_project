import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { playCartoonLaugh } from '../utils/sound';

interface FooterProps {
  onOpenComplaint: () => void;
}

export function Footer({ onOpenComplaint }: FooterProps) {
  const [behaving, setBehaving] = useState<'yes' | 'no'>('yes');
  const [footerToast, setFooterToast] = useState<string | null>(null);

  const handleDoNotClick = () => {
    playCartoonLaugh();
    setFooterToast('Told you not to click that. Enjoy the cartoon laugh.');
  };

  return (
    <footer className="border-t-2 border-ink bg-white">
      {/* Signature 4-color accent bar */}
      <div className="mx-auto grid max-w-6xl grid-cols-4 gap-2 px-4 pt-5 sm:px-8" aria-hidden="true">
        <span className="h-1.5 bg-hblue" />
        <span className="h-1.5 bg-hred" />
        <span className="h-1.5 bg-hyellow" />
        <span className="h-1.5 bg-hgreen" />
      </div>

      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 py-8 sm:flex-row sm:items-center sm:px-8">
        <div>
          <p className="font-display text-2xl font-extrabold uppercase tracking-tight text-ink">
            HIPHER · Office of Club Affairs
          </p>
          <p className="mt-1 font-mono text-xs text-ink-muted">
            An entirely fictional campus experience · Zero personal data collected
          </p>
          <button
            type="button"
            onClick={onOpenComplaint}
            className="mt-2 cursor-pointer font-mono text-xs font-bold text-hblue underline underline-offset-4 hover:text-hblue-dark"
          >
            File a Complaint
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex items-center gap-2 font-mono text-xs font-bold text-ink">
            <span>Behave?</span>
            <button
              type="button"
              onClick={() => {
                setBehaving('yes');
                setFooterToast('Responsible choice. The committee approves.');
              }}
              className={`cursor-pointer border-2 border-ink px-2.5 py-1 text-xs font-bold transition-colors ${
                behaving === 'yes' ? 'bg-hgreen text-white' : 'bg-white text-ink hover:bg-chrome'
              }`}
            >
              Yes
            </button>
            <button
              type="button"
              onClick={() => {
                setBehaving('no');
                setFooterToast('Bold move. The Submit button noticed that.');
              }}
              className={`cursor-pointer border-2 border-ink px-2.5 py-1 text-xs font-bold transition-colors ${
                behaving === 'no' ? 'bg-hred text-white' : 'bg-white text-ink hover:bg-chrome'
              }`}
            >
              No
            </button>
          </div>

          <button
            type="button"
            onClick={handleDoNotClick}
            className="brutal-btn inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 border-2 border-hred bg-white px-3.5 py-1.5 font-mono text-xs font-bold text-hred hover:bg-hred hover:text-white"
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Do NOT click
          </button>
        </div>
      </div>

      {footerToast && (
        <div
          role="status"
          aria-live="polite"
          className="border-t-2 border-ink bg-hyellow px-4 py-2 text-center font-mono text-xs font-bold text-ink"
        >
          {footerToast}
        </div>
      )}
    </footer>
  );
}
