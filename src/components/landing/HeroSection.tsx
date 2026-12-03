import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Calendar,
  Check,
  MapPin,
  Phone,
  Truck,
} from 'lucide-react';
import { useClinic } from '../../context/ClinicContext';

interface HeroSectionProps {
  onViewServices?: () => void;
  onOpenRehab?: () => void;
  onOpenMatcher?: () => void;
}

export function HeroSection({
  onViewServices,
  onOpenRehab,
  onOpenMatcher,
}: HeroSectionProps) {
  const {
    clinicInfo,
    services,
    openBookingModal,
    openProfileModal,
    checkedServiceIds,
    toggleServiceCheck,
  } = useClinic();
  const [cardSlide, setCardSlide] = useState<0 | 1>(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCardSlide((prev) => (prev === 0 ? 1 : 0));
    }, 4000);
    return () => window.clearInterval(timer);
  }, []);

  const now = new Date();
  const dateEyebrow = `${now
    .toLocaleDateString('en-US', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
    })
    .toUpperCase()} • CHESS CHIROPRACTIC`;
  const hour = now.getHours();
  const greeting =
    hour < 12
      ? 'Good Morning.'
      : hour < 17
        ? 'Good Afternoon.'
        : 'Good Evening.';

  const quickItems = services.slice(0, 4);

  return (
    <section id="top" className="bg-brand-surface px-4 pb-2 pt-3">
      {/* Motus-Style Greeting Header */}
      <div className="flex items-center justify-between gap-2">
        <div>
          <span className="block text-[10px] font-semibold uppercase tracking-[0.08em] text-brand-muted">
            {dateEyebrow}
          </span>
          <h1 className="mt-0.5 text-[22px] font-extrabold leading-tight tracking-tight text-brand-navy">
            {greeting}
          </h1>
        </div>

        {/* Circular Avatar Badge with Thin Outer Vermilion Ring & Gap */}
        <button
          type="button"
          onClick={openProfileModal}
          aria-label="Open Dr. Chess profile and options"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-[1.5px] border-brand-teal p-[2px] transition hover:opacity-90 active:scale-95"
        >
          <span className="flex h-full w-full items-center justify-center rounded-full bg-brand-navy text-[11px] font-bold text-white">
            ZC
          </span>
        </button>
      </div>

      {/* Dark Obsidian Featured Card with Top-Right Warm Glow & Concentric Arcs */}
      <div
        className="relative mt-3.5 overflow-hidden rounded-3xl p-5 text-white shadow-md"
        style={{
          background: 'linear-gradient(145deg, #22211F 0%, #111110 100%)',
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-6 -top-8 h-36 w-36 rounded-full bg-brand-teal/25 blur-2xl"
        />
        <div className="relative flex items-center justify-between gap-3">
          <div key={cardSlide} className="animate-screen-enter relative z-10">
            <span className="block text-[9px] font-semibold uppercase tracking-[0.1em] text-zinc-400">
              {cardSlide === 0
                ? 'FMCSA CERTIFIED • BY APPT'
                : 'GONSTEAD TECHNIQUE • PALMER DC'}
            </span>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-white">
              {cardSlide === 0 ? '24/7 DOT' : 'Spine Care'}{' '}
              <span className="text-sm font-medium text-zinc-400">
                {cardSlide === 0 ? '$95' : '$75'}
              </span>
            </h2>
            <p className="mt-1.5 text-[11px] text-zinc-300">
              {cardSlide === 0
                ? 'Same-day Medical Card'
                : 'Full-Spine & Extremity'}
            </p>
            <p className="text-[11px] font-semibold text-white">
              {cardSlide === 0
                ? 'Standard & After-Hours'
                : 'Same-Day Relief'}
            </p>
          </div>

          {/* Centered 24/7 Open Ring with Aligned Concentric Arcs */}
          <div className="relative flex h-20 w-20 shrink-0 items-center justify-center">
            {/* Concentric Rings Centered Directly Behind the 24/7 Circle */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute h-28 w-28 rounded-full border border-white/[0.08]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute h-40 w-40 rounded-full border border-white/[0.06]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute h-52 w-52 rounded-full border border-white/[0.04]"
            />

            <svg viewBox="0 0 80 80" className="relative h-20 w-20 -rotate-90">
              <circle
                cx="40"
                cy="40"
                r="32"
                fill="none"
                stroke="rgba(255,255,255,0.12)"
                strokeWidth="5"
              />
              <circle
                cx="40"
                cy="40"
                r="32"
                fill="none"
                stroke="#D84523"
                strokeWidth="5"
                strokeLinecap="round"
              />
            </svg>
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="text-[15px] font-extrabold leading-none tracking-tight text-white">
                24/7
              </span>
              <span className="mt-1 text-[10px] font-medium leading-none text-zinc-300">
                open
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Progress Dashes + Dual CTAs */}
        <div className="relative mt-4 flex items-center gap-1">
          {[0, 1].map((idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setCardSlide(idx as 0 | 1)}
              aria-label={`Show slide ${idx + 1}`}
              className={`h-1 w-3.5 rounded-full transition ${
                cardSlide === idx ? 'bg-brand-teal' : 'bg-zinc-700'
              }`}
            />
          ))}
          <span className="h-1 w-3.5 rounded-full bg-zinc-700" />
          <span className="h-1 w-3.5 rounded-full bg-zinc-700" />
          <span className="h-1 w-3.5 rounded-full bg-zinc-700" />
          <span className="h-1 w-3.5 rounded-full bg-zinc-700" />
          <span className="h-1 w-3.5 rounded-full bg-zinc-700" />
          <span className="h-1 w-3.5 rounded-full bg-zinc-700" />
        </div>

        <div className="relative mt-3.5 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => openBookingModal('srv-dot-physical')}
            className="inline-flex items-center justify-center gap-1.5 rounded-full bg-brand-teal px-3 py-2 text-[11px] font-bold text-white transition hover:opacity-90 active:scale-[0.98]"
          >
            <Truck className="h-3.5 w-3.5" />
            DOT Exam
          </button>

          <button
            type="button"
            onClick={() =>
              onOpenMatcher ? onOpenMatcher() : openBookingModal('srv-gonstead')
            }
            className="inline-flex items-center justify-center gap-1 rounded-full border border-zinc-700 bg-zinc-900/90 px-3 py-2 text-[11px] font-semibold text-white transition hover:border-zinc-500 active:scale-[0.98]"
          >
            Chiropractic
            <ArrowRight className="h-3 w-3" />
          </button>
        </div>
      </div>

      {/* White List Card ("Today's visits" style) */}
      <div className="mt-4">
        <div className="mb-2 flex items-center justify-between px-0.5">
          <span className="text-xs font-bold text-brand-navy">
            Clinic Services
          </span>
          <button
            type="button"
            onClick={onViewServices}
            className="text-[10px] font-bold text-brand-teal hover:underline"
          >
            All {services.length} services →
          </button>
        </div>

        <div className="divide-y divide-brand-border rounded-2xl border border-brand-border bg-white px-3.5 shadow-2xs">
          {quickItems.map((srv, idx) => {
            const isChecked = checkedServiceIds.includes(srv.id);
            return (
              <div
                key={srv.id}
                className="flex items-center justify-between gap-2.5 py-3"
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => toggleServiceCheck(srv.id)}
                    aria-pressed={isChecked}
                    aria-label={
                      isChecked
                        ? `Uncheck ${srv.title}`
                        : `Check ${srv.title}`
                    }
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-[10px] font-bold transition active:scale-90 ${
                      isChecked
                        ? 'bg-brand-navy text-white'
                        : idx === 0
                          ? 'bg-brand-peach text-brand-teal ring-1 ring-brand-peach-border hover:bg-brand-teal hover:text-white'
                          : 'border border-brand-border bg-brand-surface text-brand-muted hover:border-brand-navy hover:text-brand-navy'
                    }`}
                  >
                    {isChecked ? <Check className="h-3.5 w-3.5" /> : idx + 1}
                  </button>
                  <div className="min-w-0">
                    <p
                      className={`truncate text-xs font-bold transition ${
                        isChecked
                          ? 'text-brand-muted line-through'
                          : 'text-brand-navy'
                      }`}
                    >
                      {srv.title}
                    </p>
                    <p className="text-[10px] text-brand-muted">
                      {srv.duration} • {srv.price}
                    </p>
                  </div>
                </div>

                {!isChecked && idx === 0 ? (
                  <button
                    type="button"
                    onClick={() => openBookingModal(srv.id)}
                    className="shrink-0 rounded-full bg-brand-teal px-3 py-1 text-[10px] font-bold text-white transition hover:opacity-90 active:scale-95"
                  >
                    Start →
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => openBookingModal(srv.id)}
                    className="shrink-0 text-[10px] font-semibold text-brand-muted transition hover:text-brand-navy"
                  >
                    {isChecked ? 'Done' : 'Book'}
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Guided Rehab Plan Card (Opens Motus Exercise Player) */}
      {onOpenRehab && (
        <div className="mt-3.5 flex items-center justify-between gap-3 rounded-2xl border border-brand-border bg-white p-3.5 shadow-2xs">
          <div>
            <span className="text-[9px] font-bold uppercase tracking-[0.08em] text-brand-muted">
              HOME MOBILITY PLAN
            </span>
            <p className="text-xs font-extrabold text-brand-navy">
              4 Spine &amp; Joint Exercises
            </p>
            <p className="text-[10px] text-brand-muted">
              Guided form, rep counter &amp; rest timer
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenRehab}
            className="shrink-0 rounded-full bg-brand-teal px-3.5 py-1.5 text-[11px] font-bold text-white transition hover:opacity-90 active:scale-95"
          >
            Start →
          </button>
        </div>
      )}

      {/* NEXT SESSION Peach-Bordered Card (Exact Motus Screen 1 bottom card) */}
      <button
        type="button"
        onClick={() => openBookingModal('srv-gonstead')}
        className="mt-3.5 flex w-full items-center justify-between gap-3 rounded-2xl border border-brand-peach-border bg-brand-peach/70 p-3 text-left transition hover:bg-brand-peach active:scale-[0.99]"
      >
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-brand-teal shadow-2xs ring-1 ring-brand-peach-border">
            <Calendar className="h-4 w-4" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-[9px] font-bold uppercase tracking-wider text-brand-teal">
                NEXT AVAILABLE
              </span>
              <span className="rounded bg-brand-teal px-1.5 py-0.2 text-[8px] font-extrabold uppercase text-white">
                NEW
              </span>
            </div>
            <p className="text-xs font-bold text-brand-navy">
              Today • Same-Day Slot
            </p>
            <p className="text-[10px] text-brand-muted">
              {clinicInfo.doctorName} • Oakland Park
            </p>
          </div>
        </div>

        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-navy text-[10px] font-bold text-white">
          DR
        </span>
      </button>

      {/* Compact Trust Footer Row */}
      <div className="mt-3 flex items-center justify-between gap-2 rounded-xl border border-brand-border bg-white px-3 py-2 text-[10px] text-brand-muted">
        <a
          href="#location"
          className="inline-flex items-center gap-1 truncate font-medium text-brand-navy hover:text-brand-teal"
        >
          <MapPin className="h-3 w-3 shrink-0 text-brand-teal" />
          <span className="truncate">{clinicInfo.shortAddress}</span>
        </a>
        <a
          href={clinicInfo.phoneHref}
          className="inline-flex shrink-0 items-center gap-1 font-bold text-brand-navy hover:text-brand-teal"
        >
          <Phone className="h-3 w-3 text-brand-teal" />
          {clinicInfo.phone}
        </a>
      </div>
    </section>
  );
}
