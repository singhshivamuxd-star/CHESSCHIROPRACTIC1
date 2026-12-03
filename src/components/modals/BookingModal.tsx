import { useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  ClipboardList,
  Clock,
  Moon,
  Sun,
  X,
} from 'lucide-react';
import { useClinic } from '../../context/ClinicContext';
import {
  AFTER_HOURS_TIME_SLOTS,
  DATE_OPTIONS,
  STANDARD_TIME_SLOTS,
} from '../../data/seedData';
import type { Appointment, AppointmentHoursType } from '../../types/clinic';

export function BookingModal() {
  const {
    isBookingOpen,
    closeBookingModal,
    preselectedServiceId,
    services,
    isSlotAvailable,
    createAppointment,
    openIntakeModal,
  } = useClinic();

  const [step, setStep] = useState<1 | 2 | 3 | 4>(() =>
    preselectedServiceId ? 2 : 1
  );
  const [serviceId, setServiceId] = useState<string>(
    preselectedServiceId ?? services[0].id
  );
  const [hoursType, setHoursType] = useState<AppointmentHoursType>(() =>
    preselectedServiceId === 'srv-dot-physical'
      ? '24/7 After-Hours'
      : 'Standard Hours'
  );
  const [dateLabel, setDateLabel] = useState<string>('Today');
  const [timeSlot, setTimeSlot] = useState<string>('');
  const [patientName, setPatientName] = useState('');
  const [patientPhone, setPatientPhone] = useState('');
  const [patientEmail, setPatientEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [confirmedAppointment, setConfirmedAppointment] =
    useState<Appointment | null>(null);

  if (!isBookingOpen) return null;

  const selectedService =
    services.find((s) => s.id === serviceId) ?? services[0];

  const availableSlots =
    hoursType === 'Standard Hours'
      ? STANDARD_TIME_SLOTS
      : AFTER_HOURS_TIME_SLOTS;

  const handleConfirmBooking = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);

    if (patientName.trim().length < 2) {
      setFormError('Please enter your full name.');
      return;
    }
    const digits = patientPhone.replace(/\D/g, '');
    if (digits.length < 10) {
      setFormError('Please enter a valid 10-digit phone number.');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(patientEmail.trim())) {
      setFormError('Please enter a valid email address.');
      return;
    }

    const created = createAppointment({
      patientName,
      patientPhone,
      patientEmail,
      serviceId,
      dateLabel,
      timeSlot,
      hoursType,
      notes,
    });
    setConfirmedAppointment(created);
    setStep(4);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      className="animate-fade-backdrop absolute inset-0 z-40 flex items-end justify-center bg-black/50 backdrop-blur-xs sm:items-center sm:p-3"
    >
      <div className="animate-sheet-up max-h-[92%] w-full overflow-y-auto rounded-t-3xl bg-brand-surface shadow-2xl sm:rounded-3xl">
        {/* Modal Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-brand-border bg-white px-5 py-4">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.08em] text-brand-muted">
              {step <= 3 ? `STEP ${step} OF 3` : 'BOOKING CONFIRMED'}
            </span>
            <h2
              id="booking-modal-title"
              className="text-base font-extrabold text-brand-navy"
            >
              {step <= 3
                ? 'Schedule Your Visit'
                : 'Appointment Confirmation'}
            </h2>
          </div>

          <button
            type="button"
            onClick={closeBookingModal}
            aria-label="Close booking modal"
            className="rounded-full p-1.5 text-brand-muted transition hover:bg-brand-surface hover:text-brand-navy"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-4 pb-[calc(1.25rem+env(safe-area-inset-bottom))] sm:p-6">
          {/* STEP 1: Service & Hours */}
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-brand-navy">
                  1. Select Service
                </label>
                <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
                  {services.map((srv) => {
                    const active = srv.id === serviceId;
                    return (
                      <button
                        key={srv.id}
                        type="button"
                        onClick={() => setServiceId(srv.id)}
                        className={`flex flex-col items-start rounded-2xl border p-3.5 text-left transition ${
                          active
                            ? 'border-brand-navy bg-brand-navy text-white shadow-sm'
                            : 'border-brand-border bg-white text-brand-navy hover:border-zinc-300'
                        }`}
                      >
                        <div className="flex w-full items-center justify-between text-[11px] font-bold">
                          <span className={active ? 'text-brand-teal' : 'text-brand-muted'}>{srv.category}</span>
                          <span>{srv.price}</span>
                        </div>
                        <span className="mt-1 text-xs font-extrabold">
                          {srv.title}
                        </span>
                        <span className={`mt-0.5 text-[10px] ${active ? 'text-zinc-300' : 'text-brand-muted'}`}>
                          {srv.duration}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-brand-navy">
                  2. Choose Appointment Window
                </label>
                <div className="mt-2.5 grid gap-3 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => {
                      setHoursType('Standard Hours');
                      setTimeSlot('');
                    }}
                    className={`flex items-start gap-3 rounded-2xl border p-3.5 text-left transition ${
                      hoursType === 'Standard Hours'
                        ? 'border-brand-navy bg-white ring-1 ring-brand-navy'
                        : 'border-brand-border bg-white hover:border-zinc-300'
                    }`}
                  >
                    <Sun className="mt-0.5 h-5 w-5 shrink-0 text-brand-teal" />
                    <div>
                      <span className="block text-sm font-bold text-brand-navy">
                        Standard Clinic Hours
                      </span>
                      <span className="text-xs text-slate-500">
                        8:00 AM – 6:00 PM
                      </span>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setHoursType('24/7 After-Hours');
                      setTimeSlot('');
                    }}
                    className={`flex items-start gap-3 rounded-2xl border p-3.5 text-left transition ${
                      hoursType === '24/7 After-Hours'
                        ? 'border-brand-peach-border bg-brand-peach ring-1 ring-brand-teal'
                        : 'border-brand-border bg-white hover:border-zinc-300'
                    }`}
                  >
                    <Moon className="mt-0.5 h-5 w-5 shrink-0 text-brand-amber" />
                    <div>
                      <span className="block text-sm font-bold text-brand-navy">
                        24/7 After-Hours DOT Slot
                      </span>
                      <span className="text-xs text-slate-500">
                        6:00 PM – 8:00 AM (By Appt)
                      </span>
                    </div>
                  </button>
                </div>
              </div>

              <div className="flex justify-end border-t border-slate-100 pt-4">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-teal px-5 py-2.5 text-xs font-bold text-white transition hover:opacity-90"
                >
                  Choose Date &amp; Time
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: Date & Time Picker */}
          {step === 2 && (
            <div className="space-y-5">
              <div className="flex items-center justify-between rounded-2xl border border-brand-border bg-white px-3.5 py-2.5 text-xs">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-brand-muted">
                    SELECTED SERVICE
                  </span>
                  <p className="font-extrabold text-brand-navy">
                    {selectedService.title} • {selectedService.price}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="text-[11px] font-bold text-brand-teal hover:underline"
                >
                  Change
                </button>
              </div>

              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setHoursType('Standard Hours');
                    setTimeSlot('');
                  }}
                  className={`inline-flex items-center justify-center gap-1.5 rounded-xl py-2 text-[11px] font-bold transition ${
                    hoursType === 'Standard Hours'
                      ? 'bg-brand-navy text-white'
                      : 'border border-brand-border bg-white text-brand-muted'
                  }`}
                >
                  <Sun className="h-3.5 w-3.5" />
                  8AM–6PM
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setHoursType('24/7 After-Hours');
                    setTimeSlot('');
                  }}
                  className={`inline-flex items-center justify-center gap-1.5 rounded-xl py-2 text-[11px] font-bold transition ${
                    hoursType === '24/7 After-Hours'
                      ? 'bg-brand-teal text-white'
                      : 'border border-brand-border bg-white text-brand-muted'
                  }`}
                >
                  <Moon className="h-3.5 w-3.5" />
                  24/7 After-Hours
                </button>
              </div>
              <div>
                <label className="block text-sm font-bold text-brand-navy">
                  Select Date
                </label>
                <div className="mt-2.5 grid grid-cols-3 gap-2.5">
                  {DATE_OPTIONS.map((d) => (
                    <button
                      key={d.label}
                      type="button"
                      onClick={() => {
                        setDateLabel(d.label);
                        setTimeSlot('');
                      }}
                      className={`rounded-2xl border p-3 text-center transition ${
                        dateLabel === d.label
                          ? 'border-brand-navy bg-brand-navy text-white'
                          : 'border-brand-border bg-white text-brand-navy hover:border-zinc-300'
                      }`}
                    >
                      <Calendar className={`mx-auto h-4 w-4 ${dateLabel === d.label ? 'text-brand-teal' : 'text-brand-muted'}`} />
                      <span className="mt-1 block text-xs font-bold">
                        {d.label}
                      </span>
                      <span className={`text-[10px] ${dateLabel === d.label ? 'text-zinc-300' : 'text-brand-muted'}`}>
                        {d.sublabel}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="block text-sm font-bold text-brand-navy">
                    Available {hoursType} Slots ({dateLabel})
                  </label>
                  <span className="text-xs text-slate-500">
                    Grayed slots are already booked
                  </span>
                </div>

                <div className="mt-2.5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {availableSlots.map((slot) => {
                    const available = isSlotAvailable(dateLabel, slot);
                    const selected = timeSlot === slot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        disabled={!available}
                        onClick={() => setTimeSlot(slot)}
                        className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-xs font-bold transition ${
                          !available
                            ? 'cursor-not-allowed border-brand-border bg-brand-surface text-zinc-300 line-through'
                            : selected
                              ? 'border-brand-teal bg-brand-teal text-white'
                              : 'border-brand-border bg-white text-brand-navy hover:border-brand-navy'
                        }`}
                      >
                        <Clock className="h-3.5 w-3.5" />
                        {slot}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-brand-border pt-4">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-muted hover:text-brand-navy"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Back
                </button>
                <button
                  type="button"
                  disabled={!timeSlot}
                  onClick={() => setStep(3)}
                  className="inline-flex items-center gap-2 rounded-full bg-brand-teal px-5 py-2.5 text-xs font-bold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:bg-zinc-300"
                >
                  Continue to Patient Info
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: Patient Info */}
          {step === 3 && (
            <form onSubmit={handleConfirmBooking} noValidate className="space-y-4">
              <div className="rounded-xl border border-slate-200 bg-brand-surface p-3.5 text-xs">
                <p className="font-bold text-brand-navy">
                  {selectedService.title} ({selectedService.price})
                </p>
                <p className="mt-0.5 text-slate-600">
                  {dateLabel} at {timeSlot} • {hoursType}
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="booking-name"
                    className="block text-xs font-bold uppercase tracking-wider text-slate-600"
                  >
                    Full Name *
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    required
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    placeholder="e.g. Jordan Taylor"
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-brand-navy focus:border-brand-teal focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="booking-phone"
                    className="block text-xs font-bold uppercase tracking-wider text-slate-600"
                  >
                    Phone Number *
                  </label>
                  <input
                    id="booking-phone"
                    type="tel"
                    required
                    value={patientPhone}
                    onChange={(e) => setPatientPhone(e.target.value)}
                    placeholder="(954) 555-0199"
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-brand-navy focus:border-brand-teal focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="booking-email"
                    className="block text-xs font-bold uppercase tracking-wider text-slate-600"
                  >
                    Email Address *
                  </label>
                  <input
                    id="booking-email"
                    type="email"
                    required
                    value={patientEmail}
                    onChange={(e) => setPatientEmail(e.target.value)}
                    placeholder="jordan@example.com"
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-brand-navy focus:border-brand-teal focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="booking-notes"
                    className="block text-xs font-bold uppercase tracking-wider text-slate-600"
                  >
                    Visit Notes (Optional)
                  </label>
                  <textarea
                    id="booking-notes"
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g. CDL renewal, lower back tightness, or gate/arrival notes"
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-brand-navy focus:border-brand-teal focus:outline-none"
                  />
                </div>
              </div>

              {formError && (
                <p
                  role="alert"
                  className="rounded-lg bg-red-50 px-3 py-2 text-xs font-semibold text-red-700"
                >
                  {formError}
                </p>
              )}

              <div className="flex items-center justify-between border-t border-slate-100 pt-4">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-brand-navy"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-brand-navy px-5 py-2.5 text-sm font-bold text-white transition hover:bg-brand-teal"
                >
                  Confirm Appointment
                  <CheckCircle2 className="h-4 w-4" />
                </button>
              </div>
            </form>
          )}

          {/* STEP 4: Motus Boarding-Pass Ticket Confirmation */}
          {step === 4 && confirmedAppointment && (
            <div className="space-y-4">
              <div
                className="relative overflow-hidden rounded-3xl p-5 text-white shadow-lg"
                style={{
                  background:
                    'linear-gradient(145deg, #22211F 0%, #111110 100%)',
                }}
              >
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
                  {confirmedAppointment.dateLabel} •{' '}
                  {confirmedAppointment.hoursType}
                </p>

                <div className="relative mt-1 flex items-baseline gap-2">
                  <span className="text-4xl font-extrabold tracking-tight text-white">
                    {confirmedAppointment.timeSlot}
                  </span>
                  <span className="text-xs font-semibold text-zinc-400">
                    {selectedService.duration}
                  </span>
                </div>

                <div className="relative my-4 flex items-center">
                  <span className="-ml-7 h-4 w-4 rounded-full bg-white" />
                  <div className="mx-1 flex-1 border-t border-dashed border-zinc-700" />
                  <span className="-mr-7 h-4 w-4 rounded-full bg-white" />
                </div>

                <div className="relative space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-zinc-400">Patient</span>
                    <span className="font-bold text-white">
                      {confirmedAppointment.patientName}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-400">Service</span>
                    <span className="font-semibold text-zinc-200">
                      {confirmedAppointment.serviceTitle}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-400">Fee</span>
                    <span className="font-bold text-white">
                      {selectedService.price}
                    </span>
                  </div>
                </div>

                <div className="relative mt-5 flex w-full items-center justify-center gap-1.5 rounded-full bg-white py-2.5 text-xs font-extrabold text-brand-navy">
                  <Check className="h-3.5 w-3.5 text-[#15803D]" />
                  Booked • ref {confirmedAppointment.id}
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => {
                    const id = confirmedAppointment.id;
                    closeBookingModal();
                    openIntakeModal(id);
                  }}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-teal px-5 py-3 text-xs font-bold text-white shadow-sm transition hover:opacity-90"
                >
                  <ClipboardList className="h-4 w-4" />
                  Complete Pre-Visit Digital Intake Now
                </button>
                <button
                  type="button"
                  onClick={closeBookingModal}
                  className="w-full rounded-full border border-brand-border py-2.5 text-xs font-semibold text-brand-navy hover:bg-brand-surface"
                >
                  Done
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
