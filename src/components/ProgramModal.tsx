import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import type { TrainingProgram } from '../data/gymData';
import { ResilientImage } from './ResilientImage';

interface ProgramModalProps {
  program: TrainingProgram | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  canNavigate: boolean;
  onBookProgram: (programTitle: string) => void;
}

export function ProgramModal({
  program,
  onClose,
  onPrev,
  onNext,
  canNavigate,
  onBookProgram,
}: ProgramModalProps) {
  useEffect(() => {
    if (!program) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (canNavigate && event.key === 'ArrowLeft') onPrev();
      if (canNavigate && event.key === 'ArrowRight') onNext();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [program, onClose, onPrev, onNext, canNavigate]);

  if (!program) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="program-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-black/85 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[1040px] max-h-[92vh] overflow-y-auto bg-[#121210] text-[#F4F1EA] border border-[#242320]"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Top bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 md:px-8 py-4 bg-[#121210]/95 backdrop-blur-sm border-b border-[#242320]">
          <div className="flex items-center gap-2 text-xs text-[#939088] tracking-wide truncate">
            <span>{program.category}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{program.duration}</span>
            <span aria-hidden="true">·</span>
            <span>{program.groupSize}</span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {canNavigate && (
              <>
                <button
                  type="button"
                  onClick={onPrev}
                  aria-label="Previous program"
                  className="inline-flex items-center justify-center w-10 h-10 border border-[#242320] bg-[#0B0B0A] hover:border-[#C9B496] text-[#F4F1EA] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9B496]"
                >
                  <ArrowLeft className="w-4 h-4 stroke-[1.5]" />
                </button>
                <button
                  type="button"
                  onClick={onNext}
                  aria-label="Next program"
                  className="inline-flex items-center justify-center w-10 h-10 border border-[#242320] bg-[#0B0B0A] hover:border-[#C9B496] text-[#F4F1EA] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9B496]"
                >
                  <ArrowRight className="w-4 h-4 stroke-[1.5]" />
                </button>
              </>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close program details"
              className="inline-flex items-center justify-center w-10 h-10 bg-[#F4F1EA] text-[#0B0B0A] hover:bg-[#C9B496] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9B496]"
            >
              <X className="w-4 h-4 stroke-[1.5]" />
            </button>
          </div>
        </div>

        {/* Hero image */}
        <div className="aspect-[16/9] w-full bg-[#181715] overflow-hidden">
          <ResilientImage
            src={program.image}
            alt={program.alt}
            fallbackTitle={program.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Body */}
        <div className="p-6 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          <div className="lg:col-span-7 space-y-8">
            <div>
              <h2
                id="program-modal-title"
                className="font-display text-4xl md:text-5xl font-normal tracking-tight text-[#F4F1EA]"
              >
                {program.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#C2BEB5]">
                {program.description}
              </p>
            </div>

            <div className="pt-6 border-t border-[#242320]">
              <h3 className="text-xs font-medium tracking-wide text-[#F4F1EA] mb-4">
                Weekly training focus
              </h3>
              <ul className="space-y-3 text-sm leading-relaxed text-[#939088]">
                {program.weeklySplit.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-2.5 w-2 h-px bg-[#C9B496] shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-6 border-t border-[#242320]">
              <p className="text-xs text-[#939088] mb-1.5">Measured member result</p>
              <p className="font-display text-2xl italic text-[#C9B496] leading-snug">
                {program.outcome}
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div className="border-t border-[#242320]">
              {program.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="py-4 border-b border-[#242320] flex items-baseline justify-between gap-4"
                >
                  <span className="text-xs text-[#939088]">{spec.label}</span>
                  <span className="text-sm font-mono tabular-nums text-[#F4F1EA] text-right">
                    {spec.value}
                  </span>
                </div>
              ))}
              <div className="py-4 border-b border-[#242320] flex items-baseline justify-between gap-4">
                <span className="text-xs text-[#939088]">Equipment</span>
                <span className="text-sm text-[#F4F1EA] text-right max-w-[26ch]">
                  {program.equipment}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onBookProgram(program.title)}
              className="w-full inline-flex items-center justify-center px-6 py-3.5 text-sm font-medium text-[#0B0B0A] bg-[#F4F1EA] hover:bg-[#C9B496] transition-colors whitespace-nowrap min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9B496]"
            >
              Reserve Trial for {program.title}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
