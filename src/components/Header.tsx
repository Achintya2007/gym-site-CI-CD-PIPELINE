import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Programs', href: '#programs' },
  { label: 'Schedule', href: '#schedule' },
  { label: 'Coaches', href: '#coaches' },
  { label: 'Membership', href: '#membership' },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#0B0B0A]/80 backdrop-blur-md border-b border-[#242320]/80">
      <div className="max-w-[1360px] mx-auto px-6 md:px-12 h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Single-element editorial wordmark */}
        <a
          href="#top"
          className="font-display text-2xl font-medium tracking-[0.06em] text-[#F4F1EA] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9B496]"
        >
          Ironworks
        </a>

        {/* Zone 2: 4 concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-10 text-[13px] font-medium tracking-wide text-[#939088]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#F4F1EA] hover:underline underline-offset-8 decoration-[#C9B496] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9B496]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#trial"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs font-medium tracking-wide text-[#0B0B0A] bg-[#F4F1EA] hover:bg-[#C9B496] transition-colors whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9B496]"
          >
            Book Free Trial
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#F4F1EA] hover:bg-[#181715] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9B496]"
          >
            {menuOpen ? <X className="w-5 h-5 stroke-[1.5]" /> : <Menu className="w-5 h-5 stroke-[1.5]" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#242320] bg-[#0B0B0A] px-6 py-6"
        >
          <div className="flex flex-col divide-y divide-[#242320]">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="py-4 font-display text-2xl font-normal text-[#F4F1EA] hover:text-[#C9B496] transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-6">
              <a
                href="#trial"
                onClick={() => setMenuOpen(false)}
                className="w-full inline-flex items-center justify-center px-5 py-3.5 text-sm font-medium text-[#0B0B0A] bg-[#F4F1EA] hover:bg-[#C9B496] transition-colors whitespace-nowrap min-h-[44px]"
              >
                Book Free Trial
              </a>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
