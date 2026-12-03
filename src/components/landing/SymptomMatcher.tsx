import { useState, type FormEvent } from 'react';
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  Bone,
  Check,
  ClipboardList,
  Footprints,
  Info,
  Moon,
  Snowflake,
  Sun,
  Truck,
} from 'lucide-react';
import { useClinic } from '../../context/ClinicContext';
import {
  AFTER_HOURS_TIME_SLOTS,
  DATE_OPTIONS,
  STANDARD_TIME_SLOTS,
} from '../../data/seedData';
import type { Appointment, AppointmentHoursType } from '../../types/clinic';

interface AreaTile {
  id: string;
  label: string;
  subtitle: string;
  serviceId: string;
  badgeText: string;
  icon: typeof Activity;
}

const AREA_TILES: AreaTile[] = [
  {
    id: 'back',
    label: 'Lower Back',
    subtitle: 'Disc, sciatica, stiffness',
    serviceId: 'srv-gonstead',
    badgeText: 'Gonstead',
    icon: Activity,
  },
  {
    id: 'dot',
    label: 'DOT Exam',
    subtitle: 'CDL medical card',
    serviceId: 'srv-dot-physical',
    badgeText: '24/7 Open',
    icon: Truck,
  },
  {
    id: 'joint',
    label: 'Shoulder & Knee',
    subtitle: 'Rotator cuff, joint pain',
    serviceId: 'srv-extremity',
    badgeText: 'Extremity',
    icon: Bone,
  },
  {
    id: 'foot',
    label: 'Foot & Arch',
    subtitle: 'Plantar fasciitis, gait',
    serviceId: 'srv-orthotics',
    badgeText: '3D Scan',
    icon: Footprints,
  },
  {
    id: 'recovery',
    label: 'Inflammation',
    subtitle: 'Acute swelling, nerve',
    serviceId: 'srv-cryotherapy',
    badgeText: 'Cryo',
    icon: Snowflake,
  },
  {
    id: 'muscle',
    label: 'Muscle Tension',
    subtitle: 'Chronic knots, heat',
    serviceId: 'srv-thermotherapy',
    badgeText: 'Therapy',
    icon: Activity,
  },
];

export function SymptomMatcher() {
  const {
    clinicInfo,
    services,
    isSlotAvailable,
    createAppointment,
    openIntakeModal,
  } = useClinic();

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedTileId, setSelectedTileId] = useState<string>('back');
  const [hoursType, setHoursType] =
    useState<AppointmentHoursType>('Standard Hours');
  const [dateLabel, setDateLabel] = useState<string>('Today');
  const [timeSlot, setTimeSlot] = useState<string>('');
  const [patientName, setPatientName] = useState('');
  const [patientPhone, setPatientPhone] = useState('');
  const [patientEmail, setPatientEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [bookedApt, setBookedApt] = useState<Appointment | null>(null);

  const activeTile =
    AREA_TILES.find((t) => t.id === selectedTileId) ?? AREA_TILES[0];
  const matchedService =
    services.find((s) => s.id === activeTile.serviceId) ?? services[0];
  const slots =
    hoursType === 'Standard Hours'
      ? STANDARD_TIME_SLOTS
      : AFTER_HOURS_TIME_SLOTS;

  const handleBook = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    if (!timeSlot) {
      setError('Please tap a time slot.');
      return;
    }
    if (patientName.trim().length < 2) {
      setError('Please enter your name.');
      return;
    }
    if (patientPhone.replace(/\D/g, '').length < 10) {
      setError('Please enter a 10-digit phone number.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(patientEmail.trim())) {
      setError('Please enter a valid email.');
      return;
    }

    const created = createAppointment({
      patientName,
      patientPhone,
      patientEmail,
      serviceId: matchedService.id,
      dateLabel,
      timeSlot,
      hoursType,
      notes: `Area: ${activeTile.label}`,
    });
    setBookedApt(created);
    setStep(3);
  };

  const resetMatcher = () => {
    setStep(1);
    setTimeSlot('');
    setPatientName('');
    setPatientPhone('');
    setPatientEmail('');
    setError(null);
    setBookedApt(null);
  };

  return (
    <section id="symptom-matcher" className="px-4 py-4">
      {/* Motus "Where does it hurt?" Header */}
      <div className="mb-4">
        <div className="flex items-center gap-1.5">
          <span className="h-0.5 w-3.5 bg-brand-teal" />
          <span className="text-[10px] font-bold uppercase tracking-[0.1em] text-brand-muted">
            BOOK AN ASSESSMENT
          </span>
        </div>
        <h2 className="mt-1 text-2xl font-extrabold leading-[1.08] tracking-tight text-brand-navy">
          Where does <span className="text-brand-teal">it hurt?</span>
        </h2>
        <div className="mt-2.5 flex flex-wrap gap-1.5 text-[10px] font-semibold text-brand-navy">
          <span className="rounded-full border border-brand-border bg-white px-2.5 py-0.5">
            {matchedService.duration}
          </span>
          <span className="rounded-full border border-brand-border bg-white px-2.5 py-0.5">
            {matchedService.price}
          </span>
          <span className="rounded-full border border-brand-border bg-white px-2.5 py-0.5">
            24/7 DOT Ready
          </span>
        </div>
      </div>

      {/* STEP 1: Area Selection Grid */}
      {step === 1 && (
        <div className="animate-screen-enter rounded-3xl border border-brand-border bg-white p-4 shadow-xs">
          <div className="flex items-center gap-2">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand-navy text-[10px] font-bold text-white">
              1
            </span>
            <span className="text-[10px] font-bold uppercase tracking-wider text-brand-muted">
              AREA
            </span>
          </div>
          <h3 className="mt-1.5 text-sm font-extrabold text-brand-navy">
            Choose where it hurts
          </h3>

          <div className="mt-3 grid grid-cols-2 gap-2.5">
            {AREA_TILES.map((tile) => {
              const Icon = tile.icon;
              const selected = tile.id === selectedTileId;
              return (
                <button
                  key={tile.id}
                  type="button"
                  onClick={() => setSelectedTileId(tile.id)}
                  className={`flex flex-col items-start rounded-2xl p-3 text-left transition active:scale-[0.97] ${
                    selected
                      ? 'bg-brand-navy text-white shadow-md'
                      : 'border border-brand-border bg-brand-surface text-brand-navy hover:border-zinc-300'
                  }`}
                >
                  <div className="flex w-full items-start justify-between gap-1">
                    <span
                      className={`flex h-8 w-8 items-center justify-center rounded-xl ${
                        selected
                          ? 'bg-brand-teal text-white'
                          : 'bg-white text-brand-navy ring-1 ring-brand-border'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <span
                      className={`text-[9px] font-semibold ${
                        selected ? 'text-zinc-300' : 'text-brand-muted'
                      }`}
                    >
                      {tile.badgeText}
                    </span>
                  </div>

                  <span className="mt-2.5 text-xs font-extrabold leading-tight">
                    {tile.label}
                  </span>
                  <span
                    className={`mt-0.5 text-[10px] leading-tight ${
                      selected ? 'text-zinc-300' : 'text-brand-muted'
                    }`}
                  >
                    {tile.subtitle}
                  </span>
                </button>
              );
            })}
          </div>

          <p className="mt-3 flex items-center gap-1.5 text-[10px] text-brand-muted">
            <Info className="h-3.5 w-3.5 shrink-0" />
            Not sure? Pick the closest, Dr. Chess checks on the day.
          </p>

          <button
            type="button"
            onClick={() => setStep(2)}
            className="mt-3.5 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-brand-navy py-2.5 text-xs font-bold text-white transition hover:bg-brand-teal active:scale-[0.98]"
          >
            Continue to Doctor &amp; Time
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* STEP 2: Doctor & Time Picker */}
      {step === 2 && (
        <form
          onSubmit={handleBook}
          noValidate
          className="animate-screen-enter space-y-3 rounded-3xl border border-brand-border bg-white p-4 shadow-xs"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand-navy text-[10px] font-bold text-white">
                2
              </span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-brand-muted">
                DOCTOR AND TIME
              </span>
            </div>
            <button
              type="button"
              onClick={() => setStep(1)}
              className="inline-flex items-center gap-1 text-[10px] font-bold text-brand-muted hover:text-brand-navy"
            >
              <ArrowLeft className="h-3 w-3" />
              Area
            </button>
          </div>

          {/* Doctor Header */}
          <div className="flex items-center justify-between gap-2 border-b border-brand-border pb-3">
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-brand-teal bg-brand-navy text-xs font-extrabold text-white">
                ZC
              </div>
              <div>
                <p className="text-xs font-extrabold text-brand-navy">
                  {clinicInfo.doctorName}
                </p>
                <p className="text-[10px] text-brand-muted">
                  {matchedService.title}
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xs font-extrabold text-brand-navy">5.0 ★</p>
              <p className="text-[9px] text-brand-muted">Palmer DC</p>
            </div>
          </div>

          {/* Standard vs 24/7 Window */}
          <div className="grid grid-cols-2 gap-1.5">
            <button
              type="button"
              onClick={() => {
                setHoursType('Standard Hours');
                setTimeSlot('');
              }}
              className={`inline-flex items-center justify-center gap-1 rounded-xl py-1.5 text-[10px] font-bold transition ${
                hoursType === 'Standard Hours'
                  ? 'bg-brand-navy text-white'
                  : 'bg-brand-surface text-brand-muted'
              }`}
            >
              <Sun className="h-3 w-3" />
              8AM–6PM
            </button>
            <button
              type="button"
              onClick={() => {
                setHoursType('24/7 After-Hours');
                setTimeSlot('');
              }}
              className={`inline-flex items-center justify-center gap-1 rounded-xl py-1.5 text-[10px] font-bold transition ${
                hoursType === '24/7 After-Hours'
                  ? 'bg-brand-teal text-white'
                  : 'bg-brand-surface text-brand-muted'
              }`}
            >
              <Moon className="h-3 w-3" />
              24/7 After-Hours
            </button>
          </div>

          {/* Day Strip */}
          <div className="grid grid-cols-3 gap-1.5">
            {DATE_OPTIONS.map((d) => {
              const active = dateLabel === d.label;
              return (
                <button
                  key={d.label}
                  type="button"
                  onClick={() => {
                    setDateLabel(d.label);
                    setTimeSlot('');
                  }}
                  className={`flex flex-col items-center rounded-xl py-2 text-center transition ${
                    active
                      ? 'bg-brand-navy text-white'
                      : 'border border-brand-border bg-brand-surface text-brand-navy'
                  }`}
                >
                  <span className="text-[11px] font-bold">{d.label}</span>
                  <span
                    className={`mt-0.5 h-1 w-1 rounded-full ${
                      active ? 'bg-brand-teal' : 'bg-brand-muted/50'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Time Slot Grid */}
          <div className="grid grid-cols-3 gap-1.5">
            {slots.slice(0, 6).map((slot) => {
              const available = isSlotAvailable(dateLabel, slot);
              const selected = timeSlot === slot;
              return (
                <button
                  key={slot}
                  type="button"
                  disabled={!available}
                  onClick={() => setTimeSlot(slot)}
                  className={`rounded-xl py-2 text-[11px] font-bold transition active:scale-95 ${
                    !available
                      ? 'cursor-not-allowed bg-brand-surface text-zinc-300 line-through'
                      : selected
                        ? 'bg-brand-teal text-white shadow-xs'
                        : 'border border-brand-border bg-white text-brand-navy hover:border-brand-navy'
                  }`}
                >
                  {slot}
                </button>
              );
            })}
          </div>

          {/* Quick Contact Inputs */}
          <div className="space-y-1.5 border-t border-brand-border pt-2.5">
            <input
              type="text"
              value={patientName}
              onChange={(e) => setPatientName(e.target.value)}
              placeholder="Full Name *"
              className="w-full rounded-xl border border-brand-border bg-brand-surface px-3 py-2 text-xs text-brand-navy placeholder-brand-muted focus:border-brand-teal focus:outline-none"
            />
            <div className="grid grid-cols-2 gap-1.5">
              <input
                type="tel"
                value={patientPhone}
                onChange={(e) => setPatientPhone(e.target.value)}
                placeholder="Phone *"
                className="w-full rounded-xl border border-brand-border bg-brand-surface px-3 py-2 text-xs text-brand-navy placeholder-brand-muted focus:border-brand-teal focus:outline-none"
              />
              <input
                type="email"
                value={patientEmail}
                onChange={(e) => setPatientEmail(e.target.value)}
                placeholder="Email *"
                className="w-full rounded-xl border border-brand-border bg-brand-surface px-3 py-2 text-xs text-brand-navy placeholder-brand-muted focus:border-brand-teal focus:outline-none"
              />
            </div>
          </div>

          {error && (
            <p className="text-[11px] font-semibold text-brand-teal">{error}</p>
          )}

          <button
            type="submit"
            className="w-full rounded-full bg-brand-teal py-2.5 text-xs font-bold text-white shadow-xs transition hover:opacity-90 active:scale-[0.98]"
          >
            Confirm Assessment
          </button>
        </form>
      )}

      {/* STEP 3: Motus Dark Boarding-Pass Ticket Card */}
      {step === 3 && bookedApt && (
        <div
          className="animate-screen-enter relative overflow-hidden rounded-3xl p-5 text-white shadow-lg"
          style={{
            background: 'linear-gradient(145deg, #22211F 0%, #111110 100%)',
          }}
        >
          {/* Warm Terracotta Ambient Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-brand-teal/25 blur-2xl"
          />

          <div className="relative flex items-center justify-between">
            <span className="text-[9px] font-bold uppercase tracking-[0.12em] text-zinc-400">
              YOUR ASSESSMENT
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#E7F3E8] px-2.5 py-0.5 text-[10px] font-bold text-[#15803D]">
              <Check className="h-3 w-3" />
              Booked
            </span>
          </div>

          <p className="relative mt-3 text-sm font-bold text-zinc-200">
            {bookedApt.dateLabel} • {bookedApt.hoursType}
          </p>

          <div className="relative mt-1 flex items-baseline gap-2">
            <span className="text-4xl font-extrabold tracking-tight text-white">
              {bookedApt.timeSlot}
            </span>
            <span className="text-xs font-semibold text-zinc-400">
              {matchedService.duration}
            </span>
          </div>

          {/* Perforated Ticket Divider with Side Notches */}
          <div className="relative my-4 flex items-center">
            <span className="-ml-7 h-4 w-4 rounded-full bg-brand-surface" />
            <div className="mx-1 flex-1 border-t border-dashed border-zinc-700" />
            <span className="-mr-7 h-4 w-4 rounded-full bg-brand-surface" />
          </div>

          <div className="relative space-y-2 text-xs">
            <div className="flex justify-between">
              <span className="text-zinc-400">Doctor</span>
              <span className="font-bold text-white">
                {clinicInfo.doctorName}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-400">Service</span>
              <span className="font-semibold text-zinc-200">
                {bookedApt.serviceTitle}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-400">Fee</span>
              <span className="font-bold text-white">
                {matchedService.price}
              </span>
            </div>
          </div>

          <div className="relative mt-5 space-y-2">
            <div className="flex w-full items-center justify-center gap-1.5 rounded-full bg-white py-2.5 text-xs font-extrabold text-brand-navy">
              <Check className="h-3.5 w-3.5 text-[#15803D]" />
              Booked • ref {bookedApt.id}
            </div>

            <div className="flex items-center justify-between pt-1">
              <button
                type="button"
                onClick={() => openIntakeModal(bookedApt.id)}
                className="inline-flex items-center gap-1 text-[11px] font-bold text-brand-teal hover:underline"
              >
                <ClipboardList className="h-3.5 w-3.5" />
                Complete Intake Now
              </button>
              <button
                type="button"
                onClick={resetMatcher}
                className="text-[11px] font-semibold text-zinc-400 hover:text-white"
              >
                Book Another
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
