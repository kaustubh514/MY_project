import { ArrowRight } from 'lucide-react';
import { UniversityCrest } from './UniversityCrest';

export function Header() {
  return (
    <header className="border-b-2 border-ink bg-cream">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-8">
        {/* Boxed HIPHER logo lockup */}
        <a
          href="#top"
          className="brutal-btn brutal-shadow-ink inline-flex shrink-0 items-center gap-2.5 border-2 border-ink bg-white px-3 py-1.5 text-ink sm:px-4"
        >
          <UniversityCrest className="h-7 w-7 shrink-0 sm:h-8 sm:w-8" />
          <span className="font-display text-2xl font-extrabold uppercase leading-none tracking-tight sm:text-[1.7rem]">
            HIPHER
          </span>
        </a>

        <nav
          className="hidden items-center gap-7 text-sm font-semibold text-ink md:flex"
          aria-label="Primary"
        >
          <a
            href="#registration"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-hblue hover:underline hover:decoration-2 hover:underline-offset-4"
          >
            Register
          </a>
          <a
            href="#team-leads"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-hred hover:underline hover:decoration-2 hover:underline-offset-4"
          >
            Team Leads
          </a>
        </nav>

        <a
          href="#registration"
          className="brutal-btn brutal-shadow-ink inline-flex min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap border-2 border-ink bg-hblue px-3.5 py-1.5 text-xs font-bold text-white hover:bg-hblue-dark sm:px-5 sm:text-sm"
        >
          Register Now
          <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
        </a>
      </div>
    </header>
  );
}
