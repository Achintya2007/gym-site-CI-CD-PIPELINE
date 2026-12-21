import { useEffect, useState, type FormEvent } from 'react';
import { Check } from 'lucide-react';

interface TrialBookingSectionProps {
  preselectedOption: string;
}

interface FormState {
  name: string;
  email: string;
  phone: string;
  interest: string;
  slot: string;
  notes: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
}

const INTEREST_OPTIONS = [
  'Open Floor Membership',
  'Coached Membership',
  'Performance Membership',
  'Barbell Foundations',
  'Turf & Engine',
  'Olympic Weightlifting',
  'Mobility & Reset',
];

const TIME_SLOTS = [
  'Morning (06:00 – 09:00)',
  'Midday (11:30 – 15:00)',
  'Evening (17:30 – 20:30)',
  'Saturday Clinic (09:00)',
];

export function TrialBookingSection({ preselectedOption }: TrialBookingSectionProps) {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    phone: '',
    interest: preselectedOption || INTEREST_OPTIONS[1],
    slot: TIME_SLOTS[0],
    notes: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedOption) {
      setForm((prev) => ({ ...prev, interest: preselectedOption }));
      setSubmitted(false);
    }
  }, [preselectedOption]);

  const validate = (values: FormState): FormErrors => {
    const next: FormErrors = {};
    if (!values.name.trim()) {
      next.name = 'Please enter your name.';
    }
    if (!values.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    const digits = values.phone.replace(/\D/g, '');
    if (digits.length < 10) {
      next.phone = 'Please enter a valid 10-digit phone number.';
    }
    return next;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setSubmitted(true);
  };

  const handleReset = () => {
    setForm({
      name: '',
      email: '',
      phone: '',
      interest: INTEREST_OPTIONS[1],
      slot: TIME_SLOTS[0],
      notes: '',
    });
    setErrors({});
    setSubmitted(false);
  };

  return (
    <section id="trial" className="border-t border-[#242320] bg-[#121210]">
      <div className="max-w-[1360px] mx-auto px-6 md:px-12 py-24 md:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-20 items-start">
          {/* Left column: Club details */}
          <div className="lg:col-span-5 space-y-10">
            <div className="space-y-4">
              <p className="text-xs font-medium tracking-wide text-[#C9B496]">
                Private visit
              </p>
              <h2 className="font-display text-4xl md:text-5xl font-normal tracking-tight text-[#F4F1EA] leading-[1.04]">
                Step onto the floor for a <em className="italic">coached</em> trial.
              </h2>
              <p className="text-base leading-relaxed text-[#939088] max-w-[42ch]">
                Your first session includes a 20-minute movement screen, a full
                barbell or conditioning workout, and an unhurried walkthrough of the
                space.
              </p>
            </div>

            <div className="border-t border-[#242320] pt-8 grid grid-cols-1 sm:grid-cols-2 gap-8 text-sm">
              <div className="space-y-2">
                <p className="text-xs font-medium tracking-wide text-[#F4F1EA]">
                  Address
                </p>
                <p className="text-[#939088] leading-relaxed">
                  718 12th Main Road, HAL 2nd Stage
                  <br />
                  Indiranagar, Bengaluru 560038
                </p>
              </div>
              <div className="space-y-2">
                <p className="text-xs font-medium tracking-wide text-[#F4F1EA]">
                  Training Hours
                </p>
                <p className="text-[#939088] leading-relaxed font-mono text-xs tabular-nums">
                  Mon–Fri · 05:30–22:30
                  <br />
                  Sat · 06:30–20:00
                  <br />
                  Sun · Recovery Open Floor
                </p>
              </div>
            </div>

            <div className="border-t border-[#242320] pt-8 space-y-1.5 text-sm">
              <p>
                <a
                  href="mailto:desk@ironworksgym.in"
                  className="text-[#F4F1EA] hover:underline underline-offset-4 decoration-[#C9B496]"
                >
                  desk@ironworksgym.in
                </a>
              </p>
              <p className="font-mono tabular-nums text-[#939088]">+91 80 4120 8840</p>
            </div>
          </div>

          {/* Right column: Quiet underline-styled form */}
          <div className="lg:col-span-7">
            {submitted ? (
              <div className="border border-[#242320] bg-[#0B0B0A] p-8 md:p-12 space-y-6">
                <div className="inline-flex items-center justify-center w-10 h-10 bg-[#C9B496] text-[#0B0B0A]">
                  <Check className="w-5 h-5 stroke-[1.5]" aria-hidden="true" />
                </div>
                <div className="space-y-3">
                  <h3 className="font-display text-3xl md:text-4xl font-normal text-[#F4F1EA]">
                    Your trial pass is reserved
                  </h3>
                  <p className="text-sm leading-relaxed text-[#939088] max-w-[52ch]">
                    Thank you, {form.name.trim()}. We noted your interest in{' '}
                    <span className="text-[#F4F1EA]">{form.interest}</span> for{' '}
                    <span className="text-[#F4F1EA]">{form.slot}</span>. Our front desk
                    will confirm your rack slot at{' '}
                    <span className="font-mono tabular-nums text-[#F4F1EA]">
                      {form.phone.trim()}
                    </span>{' '}
                    and <span className="text-[#F4F1EA]">{form.email.trim()}</span>.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-5 py-2.5 text-xs font-medium tracking-wide text-[#F4F1EA] border border-[#242320] hover:border-[#C9B496] transition-colors whitespace-nowrap min-h-[40px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9B496]"
                >
                  Book another visit
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="space-y-8 border-t border-[#242320] pt-10 lg:border-t-0 lg:pt-0"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div>
                    <label
                      htmlFor="trial-name"
                      className="block text-xs font-medium tracking-wide text-[#939088] mb-2"
                    >
                      Full name
                    </label>
                    <input
                      id="trial-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => {
                        setForm({ ...form, name: e.target.value });
                        if (errors.name) setErrors({ ...errors, name: undefined });
                      }}
                      placeholder="Rohan Verma"
                      aria-invalid={Boolean(errors.name)}
                      className="w-full px-0 py-3 text-sm bg-transparent border-b border-[#2F2D29] text-[#F4F1EA] placeholder:text-[#5B5852] focus:border-[#C9B496] focus-visible:outline-none transition-colors min-h-[44px]"
                    />
                    {errors.name && (
                      <p role="alert" className="mt-1.5 text-xs text-[#E07A5F]">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="trial-phone"
                      className="block text-xs font-medium tracking-wide text-[#939088] mb-2"
                    >
                      Phone number
                    </label>
                    <input
                      id="trial-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => {
                        setForm({ ...form, phone: e.target.value });
                        if (errors.phone) setErrors({ ...errors, phone: undefined });
                      }}
                      placeholder="+91 98450 12345"
                      aria-invalid={Boolean(errors.phone)}
                      className="w-full px-0 py-3 text-sm font-mono tabular-nums bg-transparent border-b border-[#2F2D29] text-[#F4F1EA] placeholder:text-[#5B5852] focus:border-[#C9B496] focus-visible:outline-none transition-colors min-h-[44px]"
                    />
                    {errors.phone && (
                      <p role="alert" className="mt-1.5 text-xs text-[#E07A5F]">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="trial-email"
                    className="block text-xs font-medium tracking-wide text-[#939088] mb-2"
                  >
                    Email address
                  </label>
                  <input
                    id="trial-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => {
                      setForm({ ...form, email: e.target.value });
                      if (errors.email) setErrors({ ...errors, email: undefined });
                    }}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    className="w-full px-0 py-3 text-sm bg-transparent border-b border-[#2F2D29] text-[#F4F1EA] placeholder:text-[#5B5852] focus:border-[#C9B496] focus-visible:outline-none transition-colors min-h-[44px]"
                  />
                  {errors.email && (
                    <p role="alert" className="mt-1.5 text-xs text-[#E07A5F]">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div>
                    <label
                      htmlFor="trial-interest"
                      className="block text-xs font-medium tracking-wide text-[#939088] mb-2"
                    >
                      Program or membership
                    </label>
                    <select
                      id="trial-interest"
                      value={form.interest}
                      onChange={(e) => setForm({ ...form, interest: e.target.value })}
                      className="w-full px-0 py-3 text-sm bg-[#121210] border-b border-[#2F2D29] text-[#F4F1EA] focus:border-[#C9B496] focus-visible:outline-none transition-colors min-h-[44px]"
                    >
                      {INTEREST_OPTIONS.map((option) => (
                        <option key={option} value={option} className="bg-[#121210]">
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="trial-slot"
                      className="block text-xs font-medium tracking-wide text-[#939088] mb-2"
                    >
                      Preferred time window
                    </label>
                    <select
                      id="trial-slot"
                      value={form.slot}
                      onChange={(e) => setForm({ ...form, slot: e.target.value })}
                      className="w-full px-0 py-3 text-sm bg-[#121210] border-b border-[#2F2D29] text-[#F4F1EA] focus:border-[#C9B496] focus-visible:outline-none transition-colors min-h-[44px]"
                    >
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot} className="bg-[#121210]">
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="trial-notes"
                    className="block text-xs font-medium tracking-wide text-[#939088] mb-2"
                  >
                    Training background or notes (optional)
                  </label>
                  <textarea
                    id="trial-notes"
                    rows={3}
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    placeholder="Current experience, target lifts, or anything a coach should know beforehand."
                    className="w-full px-0 py-3 text-sm bg-transparent border-b border-[#2F2D29] text-[#F4F1EA] placeholder:text-[#5B5852] focus:border-[#C9B496] focus-visible:outline-none transition-colors resize-y"
                  />
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-4">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center px-8 py-3.5 text-sm font-medium tracking-wide text-[#0B0B0A] bg-[#F4F1EA] hover:bg-[#C9B496] transition-colors whitespace-nowrap min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9B496]"
                  >
                    Reserve Free Trial
                  </button>
                  <p className="text-xs text-[#939088]">
                    Zero obligation. Bring flat shoes and water.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
