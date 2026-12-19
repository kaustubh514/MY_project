import { useState, type FormEvent, type RefObject } from 'react';
import { X, Send } from 'lucide-react';
import { COMPLAINT_VOID_RESPONSES } from '../data/parodyCopy';

interface ComplaintModalProps {
  dialogRef: RefObject<HTMLDialogElement | null>;
  complaintCount: number;
  onComplaintFiled: () => void;
}

export function ComplaintModal({
  dialogRef,
  complaintCount,
  onComplaintFiled,
}: ComplaintModalProps) {
  const [text, setText] = useState('');
  const [receipt, setReceipt] = useState<string | null>(null);

  const handleClose = () => {
    setReceipt(null);
    dialogRef.current?.close();
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const response =
      COMPLAINT_VOID_RESPONSES[complaintCount % COMPLAINT_VOID_RESPONSES.length];
    onComplaintFiled();
    setReceipt(response);
    setText('');
  };

  return (
    <dialog
      ref={dialogRef}
      onClick={(e) => {
        if (e.target === dialogRef.current) {
          handleClose();
        }
      }}
      aria-labelledby="complaint-modal-title"
      className="brutal-shadow-red m-auto w-[min(92vw,480px)] overflow-hidden border-2 border-ink bg-white p-0 text-ink"
    >
      <div className="flex items-center justify-between border-b-2 border-ink bg-chrome px-4 py-3">
        <div>
          <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-hred">
            COMPLAINT.EXE
          </p>
          <h3 id="complaint-modal-title" className="font-display text-3xl font-extrabold uppercase leading-none text-ink">
            File a Complaint
          </h3>
        </div>
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close complaint dialog"
          className="inline-flex h-9 w-9 cursor-pointer items-center justify-center border-2 border-ink bg-white text-ink hover:bg-hred hover:text-white"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="p-5 sm:p-6">
        <p className="text-sm font-medium leading-relaxed text-ink-muted">
          Tell us how the Submit button offended you. Do not enter real personal information.
        </p>

        <label
          htmlFor="complaint-textarea"
          className="mt-4 block font-mono text-xs font-bold uppercase text-ink"
        >
          Grievance Summary
        </label>
        <textarea
          id="complaint-textarea"
          rows={3}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Example: Why did it run away 5 times?"
          className="mt-2 w-full resize-none border-2 border-ink bg-cream px-3 py-2 text-sm font-medium text-ink placeholder:text-ink-muted/65 focus:bg-white focus:outline-none focus:ring-2 focus:ring-hblue"
        />

        {receipt && (
          <div
            role="status"
            aria-live="polite"
            className="mt-4 border-2 border-ink bg-hyellow px-3.5 py-2.5 text-xs font-bold leading-relaxed text-ink"
          >
            <span className="font-mono">
              #{String(complaintCount).padStart(4, '0')}:
            </span>{' '}
            {receipt}
          </div>
        )}

        <div className="mt-5 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={handleClose}
            className="brutal-btn brutal-shadow-ink min-h-[40px] cursor-pointer border-2 border-ink bg-white px-4 py-2 text-sm font-bold text-ink hover:bg-chrome"
          >
            Close
          </button>
          <button
            type="submit"
            className="brutal-btn brutal-shadow-ink inline-flex min-h-[40px] cursor-pointer items-center gap-2 border-2 border-ink bg-hred px-4 py-2 text-sm font-bold text-white hover:bg-hred-dark"
          >
            <Send className="h-3.5 w-3.5" aria-hidden="true" />
            Submit to Void
          </button>
        </div>
      </form>
    </dialog>
  );
}
