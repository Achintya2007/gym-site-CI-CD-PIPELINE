import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import {
  CLASS_SCHEDULE,
  COACHES,
  FLOOR_MEDIA,
  HERO_MEDIA,
  MEMBERSHIP_TIERS,
  PROGRAMS,
  PROOF_METRICS,
  WEEKDAYS,
  type ProgramCategory,
  type TrainingProgram,
  type Weekday,
} from './data/gymData';
import { Header } from './components/Header';
import { ResilientImage } from './components/ResilientImage';
import { ProgramModal } from './components/ProgramModal';
import { TrialBookingSection } from './components/TrialBookingSection';

type FilterOption = 'All' | ProgramCategory;
type BillingCycle = 'monthly' | 'annual';

const FILTER_OPTIONS: FilterOption[] = ['All', 'Strength', 'Conditioning', 'Mobility'];
const RESERVED_STORAGE_KEY = 'ironworks_reserved_sessions';
const MARQUEE_ITEMS = [
  'Strength training',
  'Calibrated competition racks',
  'Olympic weightlifting',
  'Turf conditioning',
  'Mobility & recovery',
  'Small-group coaching',
];

function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export default function App() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All');
  const [selectedProgramId, setSelectedProgramId] = useState<string | null>(null);
  const [selectedDay, setSelectedDay] = useState<Weekday>('Mon');
  const [billingCycle, setBillingCycle] = useState<BillingCycle>('monthly');
  const [preselectedInterest, setPreselectedInterest] = useState<string>('Coached Membership');
  const [reservedIds, setReservedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(RESERVED_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(RESERVED_STORAGE_KEY, JSON.stringify(reservedIds));
    } catch {
      // Ignore storage errors
    }
  }, [reservedIds]);

  const filteredPrograms = useMemo(() => {
    if (activeFilter === 'All') return PROGRAMS;
    return PROGRAMS.filter((program) => program.category === activeFilter);
  }, [activeFilter]);

  const selectedIndex = filteredPrograms.findIndex((p) => p.id === selectedProgramId);
  const selectedProgram: TrainingProgram | null =
    selectedIndex >= 0 ? filteredPrograms[selectedIndex] : null;

  const daySessions = useMemo(
    () => CLASS_SCHEDULE.filter((session) => session.day === selectedDay),
    [selectedDay],
  );

  const toggleReserveSession = (sessionId: string) => {
    setReservedIds((prev) =>
      prev.includes(sessionId) ? prev.filter((id) => id !== sessionId) : [...prev, sessionId],
    );
  };

  const scrollToTrialWith = (option: string) => {
    setPreselectedInterest(option);
    setSelectedProgramId(null);
    const el = document.getElementById('trial');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handlePrevProgram = () => {
    if (selectedIndex < 0 || filteredPrograms.length < 2) return;
    const prevIdx = (selectedIndex - 1 + filteredPrograms.length) % filteredPrograms.length;
    setSelectedProgramId(filteredPrograms[prevIdx].id);
  };

  const handleNextProgram = () => {
    if (selectedIndex < 0 || filteredPrograms.length < 2) return;
    const nextIdx = (selectedIndex + 1) % filteredPrograms.length;
    setSelectedProgramId(filteredPrograms[nextIdx].id);
  };

  return (
    <div id="top" className="min-h-screen bg-[#0B0B0A] text-[#F4F1EA]">
      <Header />

      <main>
        {/* Full-bleed cinematic architectural hero */}
        <section className="relative min-h-[calc(100svh-72px)] max-h-[900px] flex flex-col justify-end overflow-hidden bg-[#0B0B0A]">
          <div className="absolute inset-0">
            <ResilientImage
              src={HERO_MEDIA.src}
              alt={HERO_MEDIA.alt}
              fallbackTitle="Ironworks Main Rack Hall"
              className="w-full h-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#0B0B0A] via-[#0B0B0A]/55 to-[#0B0B0A]/25"
            />
          </div>

          <div className="relative z-10 max-w-[1360px] w-full mx-auto px-6 md:px-12 pt-28 pb-10 md:pb-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-8 space-y-6">
                <p className="text-xs font-medium tracking-wide text-[#C9B496]">
                  Indiranagar, Bengaluru · Open 05:30 to 22:30
                </p>
                <h1 className="font-display text-[clamp(3rem,6.5vw,5.5rem)] leading-[0.98] font-normal tracking-[-0.015em] text-[#F4F1EA]">
                  Strength trained with <em className="italic text-[#DFCBB0]">quiet</em> precision.
                </h1>
              </div>

              <div className="lg:col-span-4 space-y-6 lg:pb-2">
                <p className="text-sm md:text-base leading-relaxed text-[#CFCAC0] max-w-[38ch]">
                  Calibrated competition racks, structured 12-week barbell blocks,
                  and small-group coaching capped at eight lifters.
                </p>
                <div className="flex flex-wrap items-center gap-6">
                  <a
                    href="#trial"
                    className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium tracking-wide text-[#0B0B0A] bg-[#F4F1EA] hover:bg-[#C9B496] transition-colors whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9B496]"
                  >
                    Book Free Trial
                  </a>
                  <a
                    href="#programs"
                    className="text-sm font-medium text-[#F4F1EA] hover:text-[#C9B496] underline underline-offset-8 decoration-[#F4F1EA]/30 hover:decoration-[#C9B496] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9B496]"
                  >
                    Explore Programs
                  </a>
                </div>
              </div>
            </div>

            {/* Bottom hairline metrics strip */}
            <div className="mt-12 md:mt-16 pt-7 border-t border-[#F4F1EA]/15 grid grid-cols-2 lg:grid-cols-4 gap-8">
              {PROOF_METRICS.map((metric) => (
                <div key={metric.label} className="space-y-1">
                  <p className="font-mono text-xl md:text-2xl font-normal tabular-nums tracking-tight text-[#F4F1EA]">
                    {metric.value}
                  </p>
                  <p className="text-xs text-[#B5B0A6] leading-snug max-w-[24ch]">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Quiet editorial marquee divider */}
        <div
          aria-hidden="true"
          className="border-y border-[#242320] bg-[#0B0B0A] overflow-hidden py-4"
        >
          <div className="flex w-max animate-editorial-marquee gap-10 whitespace-nowrap text-xs tracking-[0.14em] text-[#939088]">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <span key={`${item}-${idx}`} className="inline-flex items-center gap-10">
                <span>{item}</span>
                <span className="text-[#C9B496]">·</span>
              </span>
            ))}
          </div>
        </div>

        {/* Programs Gallery */}
        <section id="programs" className="bg-[#0B0B0A]">
          <div className="max-w-[1360px] mx-auto px-6 md:px-12 py-24 md:py-32">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
              <div className="space-y-3">
                <p className="text-xs font-medium tracking-wide text-[#C9B496]">
                  Training tracks
                </p>
                <h2 className="font-display text-4xl md:text-5xl lg:text-[3.5rem] font-normal tracking-tight text-[#F4F1EA] leading-[1.02]">
                  Four disciplines, <em className="italic">one</em> floor.
                </h2>
              </div>

              <div
                role="group"
                aria-label="Filter training programs"
                className="flex items-center gap-1 border-b border-[#242320] overflow-x-auto max-w-full"
              >
                {FILTER_OPTIONS.map((option) => {
                  const isActive = activeFilter === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setActiveFilter(option)}
                      aria-pressed={isActive}
                      className={`px-4 py-2.5 text-xs font-medium tracking-wide border-b transition-colors whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9B496] ${
                        isActive
                          ? 'border-[#C9B496] text-[#F4F1EA]'
                          : 'border-transparent text-[#939088] hover:text-[#F4F1EA]'
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-x-10 gap-y-16">
              {filteredPrograms.map((program, index) => {
                const isWide = activeFilter === 'All' && (index === 0 || index === 3);
                const colSpan = isWide ? 'md:col-span-7' : 'md:col-span-5';
                const aspectClass = isWide ? 'aspect-[16/10]' : 'aspect-[4/3]';
                const orderNum = `0${index + 1}`;

                return (
                  <article key={program.id} className={`${colSpan} group flex flex-col`}>
                    <button
                      type="button"
                      onClick={() => setSelectedProgramId(program.id)}
                      className="text-left flex flex-col h-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9B496]"
                    >
                      <div className={`w-full ${aspectClass} overflow-hidden bg-[#121210]`}>
                        <ResilientImage
                          src={program.image}
                          alt={program.alt}
                          fallbackTitle={program.title}
                          className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]"
                        />
                      </div>

                      <div className="pt-6 pb-5 flex-1 flex flex-col justify-between gap-4 border-b border-[#242320]">
                        <div className="space-y-2.5">
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex items-baseline gap-3.5">
                              <span className="font-mono text-xs tabular-nums text-[#C9B496]">
                                {orderNum}
                              </span>
                              <h3 className="font-display text-3xl md:text-[2.15rem] font-normal tracking-tight text-[#F4F1EA] group-hover:text-[#DFCBB0] transition-colors">
                                {program.title}
                              </h3>
                            </div>
                            <ArrowUpRight
                              className="w-5 h-5 mt-1.5 stroke-[1.25] text-[#939088] group-hover:text-[#C9B496] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0"
                              aria-hidden="true"
                            />
                          </div>
                          <p className="text-sm leading-relaxed text-[#939088] pl-8 max-w-[52ch]">
                            {program.summary}
                          </p>
                        </div>

                        <div className="pl-8 flex flex-wrap items-center gap-2 text-xs text-[#939088] tracking-wide">
                          <span>{program.category}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">{program.duration}</span>
                          <span aria-hidden="true">·</span>
                          <span>{program.groupSize}</span>
                        </div>
                      </div>
                    </button>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Weekly Schedule Ledger */}
        <section id="schedule" className="border-t border-[#242320] bg-[#121210]">
          <div className="max-w-[1360px] mx-auto px-6 md:px-12 py-24 md:py-32">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="space-y-3">
                <p className="text-xs font-medium tracking-wide text-[#C9B496]">
                  Weekly timetable
                </p>
                <h2 className="font-display text-4xl md:text-5xl font-normal tracking-tight text-[#F4F1EA] leading-[1.02]">
                  Coached sessions
                </h2>
              </div>

              {reservedIds.length > 0 && (
                <p className="text-xs font-mono tabular-nums text-[#C9B496]">
                  {reservedIds.length} {reservedIds.length === 1 ? 'session' : 'sessions'} saved
                </p>
              )}
            </div>

            <div
              role="tablist"
              aria-label="Filter class schedule by day"
              className="flex items-center gap-2 border-b border-[#242320] overflow-x-auto mb-6"
            >
              {WEEKDAYS.map((day) => {
                const isActive = selectedDay === day;
                return (
                  <button
                    key={day}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => setSelectedDay(day)}
                    className={`px-5 py-3.5 text-sm font-medium tracking-wide border-b transition-colors whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9B496] ${
                      isActive
                        ? 'border-[#C9B496] text-[#F4F1EA]'
                        : 'border-transparent text-[#939088] hover:text-[#F4F1EA]'
                    }`}
                  >
                    {day}
                  </button>
                );
              })}
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[680px]">
                <thead>
                  <tr className="border-b border-[#242320] text-xs font-medium tracking-wide text-[#939088]">
                    <th className="py-4 pr-6 font-medium">Time</th>
                    <th className="py-4 pr-6 font-medium">Session</th>
                    <th className="py-4 pr-6 font-medium">Coach</th>
                    <th className="py-4 pr-6 font-medium">Duration</th>
                    <th className="py-4 pr-6 font-medium">Availability</th>
                    <th className="py-4 text-right font-medium">Booking</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#242320] text-sm">
                  {daySessions.map((session) => {
                    const isReserved = reservedIds.includes(session.id);
                    const displayedSpots = isReserved
                      ? Math.max(0, session.spotsLeft - 1)
                      : session.spotsLeft;

                    return (
                      <tr key={session.id} className="hover:bg-[#181715]/70 transition-colors">
                        <td className="py-5 pr-6 font-mono text-sm tabular-nums text-[#F4F1EA] whitespace-nowrap">
                          {session.time}
                        </td>
                        <td className="py-5 pr-6">
                          <span className="font-display text-2xl font-normal text-[#F4F1EA]">
                            {session.title}
                          </span>
                          <span className="ml-3 text-xs text-[#939088]">
                            {session.category} · {session.level}
                          </span>
                        </td>
                        <td className="py-5 pr-6 text-[#C2BEB5] whitespace-nowrap">
                          {session.coach}
                        </td>
                        <td className="py-5 pr-6 font-mono text-xs tabular-nums text-[#939088] whitespace-nowrap">
                          {session.duration}
                        </td>
                        <td className="py-5 pr-6 font-mono text-xs tabular-nums text-[#C2BEB5] whitespace-nowrap">
                          {displayedSpots} open
                        </td>
                        <td className="py-5 text-right whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => toggleReserveSession(session.id)}
                            aria-pressed={isReserved}
                            className={`inline-flex items-center justify-center gap-1.5 px-5 py-2 text-xs font-medium tracking-wide transition-colors min-h-[38px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9B496] ${
                              isReserved
                                ? 'bg-[#C9B496] text-[#0B0B0A]'
                                : 'bg-transparent text-[#F4F1EA] border border-[#2F2D29] hover:border-[#C9B496] hover:text-[#C9B496]'
                            }`}
                          >
                            {isReserved && <Check className="w-3.5 h-3.5 stroke-[1.75]" aria-hidden="true" />}
                            <span>{isReserved ? 'Reserved' : 'Reserve'}</span>
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Coaches & Editorial Feature */}
        <section id="coaches" className="border-t border-[#242320] bg-[#0B0B0A]">
          <div className="max-w-[1360px] mx-auto px-6 md:px-12 py-24 md:py-32 space-y-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              <div className="lg:col-span-6">
                <figure>
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#121210]">
                    <ResilientImage
                      src={FLOOR_MEDIA.src}
                      alt={FLOOR_MEDIA.alt}
                      fallbackTitle="Ironworks Free-Weight Wing"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <figcaption className="mt-3 text-xs text-[#939088]">
                    {FLOOR_MEDIA.caption}
                  </figcaption>
                </figure>
              </div>

              <div className="lg:col-span-6 space-y-8">
                <p className="text-xs font-medium tracking-wide text-[#C9B496]">
                  Coaching philosophy
                </p>
                <blockquote className="space-y-6">
                  <p className="font-display text-3xl md:text-4xl lg:text-[2.6rem] font-normal italic leading-[1.16] text-[#F4F1EA]">
                    “Two structured blocks here added 42 kg to my deadlift and
                    cleared the lower-back tightness I carried for years.”
                  </p>
                  <footer className="text-xs text-[#939088] tracking-wide">
                    <span className="font-medium text-[#F4F1EA]">Siddharth Nair</span>
                    <span aria-hidden="true"> · </span>
                    <span>Software Engineer · Member since 2024</span>
                  </footer>
                </blockquote>
                <p className="text-sm leading-relaxed text-[#939088] max-w-[46ch] pt-6 border-t border-[#242320]">
                  Every session is led by a certified strength coach with direct
                  eye-line feedback on posture, bar speed, and recovery pacing.
                </p>
              </div>
            </div>

            {/* 3-column serene coaches row */}
            <div className="border-t border-[#242320] pt-16">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                {COACHES.map((coach) => (
                  <div key={coach.name} className="space-y-5">
                    <div
                      aria-hidden="true"
                      className="w-12 h-12 border border-[#2F2D29] flex items-center justify-center font-display text-xl italic text-[#C9B496]"
                    >
                      {coach.initials}
                    </div>
                    <div className="space-y-1.5">
                      <h3 className="font-display text-3xl font-normal text-[#F4F1EA]">
                        {coach.name}
                      </h3>
                      <p className="text-xs text-[#C9B496] tracking-wide">
                        {coach.role} · {coach.credentials}
                      </p>
                    </div>
                    <p className="text-sm leading-relaxed text-[#939088]">
                      {coach.bio}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Membership Open Ledger */}
        <section id="membership" className="border-t border-[#242320] bg-[#0B0B0A]">
          <div className="max-w-[1360px] mx-auto px-6 md:px-12 pb-24 md:pb-32 pt-20">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14">
              <div className="space-y-3">
                <p className="text-xs font-medium tracking-wide text-[#C9B496]">
                  Membership
                </p>
                <h2 className="font-display text-4xl md:text-5xl font-normal tracking-tight text-[#F4F1EA] leading-[1.02]">
                  Simple access, <em className="italic">transparent</em> terms.
                </h2>
              </div>

              <div
                role="group"
                aria-label="Billing cycle"
                className="flex items-center gap-1 p-1 bg-[#121210] border border-[#242320] self-start md:self-auto"
              >
                <button
                  type="button"
                  onClick={() => setBillingCycle('monthly')}
                  aria-pressed={billingCycle === 'monthly'}
                  className={`px-4 py-2 text-xs font-medium tracking-wide transition-colors whitespace-nowrap min-h-[36px] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#C9B496] ${
                    billingCycle === 'monthly'
                      ? 'bg-[#F4F1EA] text-[#0B0B0A]'
                      : 'text-[#939088] hover:text-[#F4F1EA]'
                  }`}
                >
                  Monthly
                </button>
                <button
                  type="button"
                  onClick={() => setBillingCycle('annual')}
                  aria-pressed={billingCycle === 'annual'}
                  className={`px-4 py-2 text-xs font-medium tracking-wide transition-colors whitespace-nowrap min-h-[36px] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#C9B496] ${
                    billingCycle === 'annual'
                      ? 'bg-[#F4F1EA] text-[#0B0B0A]'
                      : 'text-[#939088] hover:text-[#F4F1EA]'
                  }`}
                >
                  Annual (Save 15%)
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 border border-[#242320] divide-y md:divide-y-0 md:divide-x divide-[#242320]">
              {MEMBERSHIP_TIERS.map((tier) => {
                const price =
                  billingCycle === 'monthly' ? tier.monthlyPrice : tier.annualPrice;

                return (
                  <div
                    key={tier.id}
                    className={`flex flex-col justify-between p-8 md:p-10 transition-colors ${
                      tier.highlighted
                        ? 'bg-[#121210] border-t-2 border-t-[#C9B496] md:border-t-[#C9B496]'
                        : 'bg-[#0B0B0A]'
                    }`}
                  >
                    <div className="space-y-8">
                      <div className="space-y-2.5">
                        <div className="flex items-baseline justify-between gap-2">
                          <h3 className="font-display text-3xl md:text-4xl font-normal text-[#F4F1EA]">
                            {tier.name}
                          </h3>
                          {tier.highlighted && (
                            <span className="font-display text-base italic text-[#C9B496]">
                              Recommended
                            </span>
                          )}
                        </div>
                        <p className="text-sm leading-relaxed text-[#939088]">
                          {tier.description}
                        </p>
                      </div>

                      <div className="pt-6 border-t border-[#242320]">
                        <div className="flex items-baseline gap-2">
                          <span className="font-mono text-3xl font-normal tabular-nums text-[#F4F1EA]">
                            {formatINR(price)}
                          </span>
                          <span className="text-xs text-[#939088]">/ month</span>
                        </div>
                        {billingCycle === 'annual' && (
                          <p className="mt-1.5 text-xs font-mono tabular-nums text-[#939088]">
                            Billed {formatINR(price * 12)} annually
                          </p>
                        )}
                      </div>

                      <ul className="space-y-3.5 text-sm text-[#C2BEB5]">
                        {tier.features.map((feature) => (
                          <li key={feature} className="flex items-start gap-3">
                            <span
                              className="mt-2.5 w-2 h-px bg-[#C9B496] shrink-0"
                              aria-hidden="true"
                            />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={() => scrollToTrialWith(`${tier.name} Membership`)}
                      className={`mt-10 w-full inline-flex items-center justify-center px-5 py-3.5 text-xs font-medium tracking-wide transition-colors whitespace-nowrap min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9B496] ${
                        tier.highlighted
                          ? 'bg-[#F4F1EA] text-[#0B0B0A] hover:bg-[#C9B496]'
                          : 'bg-transparent text-[#F4F1EA] border border-[#2F2D29] hover:border-[#C9B496] hover:text-[#C9B496]'
                      }`}
                    >
                      Select {tier.name}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Trial Booking */}
        <TrialBookingSection preselectedOption={preselectedInterest} />
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-[#242320] bg-[#0B0B0A]">
        <div className="max-w-[1360px] mx-auto px-6 md:px-12 py-14 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="space-y-1">
            <a
              href="#top"
              className="font-display text-2xl font-medium tracking-[0.06em] text-[#F4F1EA]"
            >
              Ironworks
            </a>
            <p className="text-xs text-[#939088]">
              Strength & conditioning club · Indiranagar, Bengaluru
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-8 text-xs font-medium tracking-wide text-[#939088]"
          >
            <a href="#programs" className="hover:text-[#F4F1EA] transition-colors">
              Programs
            </a>
            <a href="#schedule" className="hover:text-[#F4F1EA] transition-colors">
              Schedule
            </a>
            <a href="#coaches" className="hover:text-[#F4F1EA] transition-colors">
              Coaches
            </a>
            <a href="#membership" className="hover:text-[#F4F1EA] transition-colors">
              Membership
            </a>
            <a href="#trial" className="hover:text-[#F4F1EA] transition-colors">
              Trial
            </a>
          </nav>

          <p className="text-xs text-[#939088] font-mono tabular-nums">
            © 2026 Ironworks Club
          </p>
        </div>
      </footer>

      <ProgramModal
        program={selectedProgram}
        onClose={() => setSelectedProgramId(null)}
        onPrev={handlePrevProgram}
        onNext={handleNextProgram}
        canNavigate={filteredPrograms.length > 1}
        onBookProgram={(title) => scrollToTrialWith(title)}
      />
    </div>
  );
}
