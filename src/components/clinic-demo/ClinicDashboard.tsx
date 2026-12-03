import { useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  FileWarning,
  Moon,
  Plus,
  Truck,
} from 'lucide-react';
import { useClinic } from '../../context/ClinicContext';
import type { AppointmentStatus } from '../../types/clinic';
import { PatientDrawer } from './PatientDrawer';

type DashboardFilter = 'All' | 'DOT Physicals' | 'Intake Pending';

const STATUS_BADGE_MAP: Record<AppointmentStatus, string> = {
  'Intake Completed': 'bg-[#E7F3E8] text-[#15803D]',
  'Intake Pending':
    'border border-brand-peach-border bg-brand-peach text-brand-teal',
  Confirmed: 'bg-brand-surface text-brand-navy',
  Completed: 'bg-brand-navy text-white',
};

const ACTIVITY_BARS = [
  { label: 'M', height: '42%', state: 'past' },
  { label: 'T', height: '58%', state: 'past' },
  { label: 'W', height: '72%', state: 'past' },
  { label: 'T', height: '86%', state: 'today' },
  { label: 'F', height: '68%', state: 'future' },
  { label: 'S', height: '48%', state: 'future' },
  { label: 'S', height: '36%', state: 'future' },
] as const;

export function ClinicDashboard() {
  const {
    appointments,
    openBookingModal,
    openIntakeModal,
    updateAppointmentStatus,
  } = useClinic();

  const [filter, setFilter] = useState<DashboardFilter>('All');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const todaysVisitsCount = appointments.filter(
    (a) => a.dateLabel === 'Today'
  ).length;
  const dotExamsCount = appointments.filter(
    (a) => a.serviceId === 'srv-dot-physical'
  ).length;
  const intakesCompletedCount = appointments.filter(
    (a) => a.status === 'Intake Completed' || Boolean(a.intakeForm)
  ).length;
  const pendingFormsCount = appointments.filter(
    (a) => a.status === 'Intake Pending'
  ).length;

  const filteredAppointments = appointments.filter((apt) => {
    if (filter === 'DOT Physicals') {
      return apt.serviceId === 'srv-dot-physical';
    }
    if (filter === 'Intake Pending') {
      return apt.status === 'Intake Pending';
    }
    return true;
  });

  const selectedAppointment =
    appointments.find((a) => a.id === selectedId) ?? null;

  return (
    <section className="px-4 py-4">
      {/* Header */}
      <div className="flex items-start justify-between gap-2">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-[0.08em] text-brand-muted">
            ZERO-AUTH CLINIC DEMO
          </span>
          <h1 className="mt-0.5 text-xl font-extrabold tracking-tight text-brand-navy">
            Dr. Chess Operations.
          </h1>
        </div>

        <button
          type="button"
          onClick={() => openBookingModal()}
          className="inline-flex shrink-0 items-center gap-1 rounded-full bg-brand-navy px-3.5 py-1.5 text-[11px] font-bold text-white shadow-xs transition hover:bg-brand-teal active:scale-95"
        >
          <Plus className="h-3.5 w-3.5" />
          New Visit
        </button>
      </div>

      {/* Motus Screen 4-Style Weekly Activity Bar Chart */}
      <div className="mt-4 rounded-3xl border border-brand-border bg-white p-4 shadow-2xs">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-brand-muted">
              CLINIC VOLUME
            </span>
            <p className="text-sm font-extrabold text-brand-navy">
              {appointments.length} Active Bookings
            </p>
          </div>
          <span className="rounded-full border border-brand-peach-border bg-brand-peach px-2.5 py-0.5 text-[10px] font-bold text-brand-teal">
            Today
          </span>
        </div>

        <div className="mt-3 grid h-20 grid-cols-7 items-end gap-2">
          {ACTIVITY_BARS.map((bar, idx) => (
            <div key={idx} className="flex h-full flex-col items-center justify-end gap-1">
              <div
                className="w-full rounded-lg transition-all duration-500"
                style={{
                  height: bar.height,
                  background:
                    bar.state === 'today'
                      ? '#D84523'
                      : bar.state === 'past'
                        ? 'linear-gradient(180deg, #27272A 0%, #141413 100%)'
                        : 'repeating-linear-gradient(135deg, #EAE8E1, #EAE8E1 3px, #F5F3EE 3px, #F5F3EE 6px)',
                }}
              />
              <span
                className={`text-[9px] font-bold ${
                  bar.state === 'today'
                    ? 'text-brand-teal'
                    : 'text-brand-muted'
                }`}
              >
                {bar.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* 2x2 Mobile KPI Grid */}
      <div className="mt-3 grid grid-cols-2 gap-2.5">
        <div className="rounded-2xl border border-brand-border bg-white p-3.5 shadow-2xs">
          <div className="flex items-center justify-between text-brand-muted">
            <span className="text-[10px] font-bold uppercase tracking-wider">
              Today&apos;s Visits
            </span>
            <Calendar className="h-3.5 w-3.5 text-brand-navy" />
          </div>
          <p className="mt-1 text-2xl font-extrabold text-brand-navy">
            {todaysVisitsCount}
          </p>
        </div>

        <div className="rounded-2xl border border-brand-border bg-white p-3.5 shadow-2xs">
          <div className="flex items-center justify-between text-brand-muted">
            <span className="text-[10px] font-bold uppercase tracking-wider">
              24/7 DOT Exams
            </span>
            <Truck className="h-3.5 w-3.5 text-brand-teal" />
          </div>
          <p className="mt-1 text-2xl font-extrabold text-brand-navy">
            {dotExamsCount}
          </p>
        </div>

        <div className="rounded-2xl border border-brand-border bg-white p-3.5 shadow-2xs">
          <div className="flex items-center justify-between text-brand-muted">
            <span className="text-[10px] font-bold uppercase tracking-wider">
              Intakes Ready
            </span>
            <ClipboardCheck className="h-3.5 w-3.5 text-[#15803D]" />
          </div>
          <p className="mt-1 text-2xl font-extrabold text-brand-navy">
            {intakesCompletedCount}
          </p>
        </div>

        <div className="rounded-2xl border border-brand-border bg-white p-3.5 shadow-2xs">
          <div className="flex items-center justify-between text-brand-muted">
            <span className="text-[10px] font-bold uppercase tracking-wider">
              Pending Forms
            </span>
            <FileWarning className="h-3.5 w-3.5 text-brand-teal" />
          </div>
          <p className="mt-1 text-2xl font-extrabold text-brand-teal">
            {pendingFormsCount}
          </p>
        </div>
      </div>

      {/* Filter Pills */}
      <div className="mt-4 flex items-center justify-between gap-2">
        <h2 className="text-xs font-extrabold uppercase tracking-wider text-brand-navy">
          Queue ({filteredAppointments.length})
        </h2>
        <div
          role="tablist"
          aria-label="Filter clinic appointments"
          className="flex gap-1"
        >
          {(
            ['All', 'DOT Physicals', 'Intake Pending'] as DashboardFilter[]
          ).map((tab) => (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={filter === tab}
              onClick={() => setFilter(tab)}
              className={`rounded-full px-2.5 py-1 text-[10px] font-bold transition ${
                filter === tab
                  ? 'bg-brand-navy text-white'
                  : 'border border-brand-border bg-white text-brand-muted'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Mobile Appointment Cards */}
      <div className="mt-3 space-y-2.5 pb-4">
        {filteredAppointments.map((apt) => (
          <div
            key={apt.id}
            onClick={() => setSelectedId(apt.id)}
            className="cursor-pointer rounded-2xl border border-brand-border bg-white p-3.5 shadow-2xs transition hover:border-brand-navy active:scale-[0.99]"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-mono text-[10px] font-bold text-brand-muted">
                    {apt.id}
                  </span>
                  {apt.hoursType === '24/7 After-Hours' && (
                    <span className="inline-flex items-center gap-0.5 rounded-full border border-brand-peach-border bg-brand-peach px-1.5 py-0.5 text-[9px] font-bold text-brand-teal">
                      <Moon className="h-2.5 w-2.5" />
                      24/7
                    </span>
                  )}
                </div>
                <p className="mt-0.5 text-sm font-extrabold text-brand-navy">
                  {apt.patientName}
                </p>
                <p className="text-xs font-medium text-brand-muted">
                  {apt.serviceTitle}
                </p>
              </div>

              <span
                className={`shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                  STATUS_BADGE_MAP[apt.status]
                }`}
              >
                {apt.status}
              </span>
            </div>

            <div className="mt-2.5 flex items-center justify-between border-t border-brand-border pt-2.5 text-[11px]">
              <span className="inline-flex items-center gap-1 font-semibold text-brand-muted">
                <Clock className="h-3 w-3" />
                {apt.dateLabel}, {apt.timeSlot}
              </span>

              <div
                className="flex items-center gap-1.5"
                onClick={(e) => e.stopPropagation()}
              >
                {apt.status === 'Intake Pending' && (
                  <button
                    type="button"
                    onClick={() => openIntakeModal(apt.id)}
                    className="rounded-full bg-brand-teal px-2.5 py-1 text-[10px] font-bold text-white"
                  >
                    Fill Intake
                  </button>
                )}
                {apt.status !== 'Completed' && (
                  <button
                    type="button"
                    onClick={() => updateAppointmentStatus(apt.id, 'Completed')}
                    className="inline-flex items-center gap-0.5 rounded-full border border-brand-border bg-brand-surface px-2.5 py-1 text-[10px] font-bold text-brand-navy hover:bg-brand-navy hover:text-white"
                  >
                    <CheckCircle2 className="h-3 w-3" />
                    Done
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <PatientDrawer
        appointment={selectedAppointment}
        onClose={() => setSelectedId(null)}
      />
    </section>
  );
}
