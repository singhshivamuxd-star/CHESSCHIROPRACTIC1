import { useState } from 'react';
import {
  Award,
  Calendar,
  ChevronRight,
  ClipboardCheck,
  Clock,
  Mail,
  MapPin,
  Phone,
  RotateCcw,
  ShieldCheck,
  Stethoscope,
  X,
} from 'lucide-react';
import { useClinic } from '../../context/ClinicContext';

interface ProfileSheetProps {
  onNavigateClinic?: () => void;
  onOpenRehab?: () => void;
}

export function ProfileSheet({
  onNavigateClinic,
  onOpenRehab,
}: ProfileSheetProps) {
  const {
    clinicInfo,
    appointments,
    isProfileOpen,
    closeProfileModal,
    openBookingModal,
    openIntakeModal,
    resetDemoData,
  } = useClinic();

  const [resetDone, setResetDone] = useState(false);

  if (!isProfileOpen) return null;

  const pendingCount = appointments.filter(
    (a) => a.status === 'Intake Pending'
  ).length;
  const completedIntakeCount = appointments.filter(
    (a) => a.status === 'Intake Completed' || Boolean(a.intakeForm)
  ).length;

  const handleReset = () => {
    resetDemoData();
    setResetDone(true);
    window.setTimeout(() => setResetDone(false), 2500);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="profile-sheet-title"
      className="animate-fade-backdrop absolute inset-0 z-40 flex items-end justify-center bg-black/50 backdrop-blur-xs"
    >
      <div className="animate-sheet-up max-h-[90%] w-full overflow-y-auto rounded-t-3xl bg-brand-surface shadow-2xl">
        {/* Top Handle + Header */}
        <div className="sticky top-0 z-10 border-b border-brand-border bg-white px-5 pb-4 pt-3">
          <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-zinc-300" />
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-brand-teal bg-brand-navy text-sm font-extrabold text-white">
                ZC
              </div>
              <div>
                <span className="text-[9px] font-bold uppercase tracking-[0.1em] text-brand-muted">
                  CLINIC &amp; DOCTOR PROFILE
                </span>
                <h2
                  id="profile-sheet-title"
                  className="text-base font-extrabold text-brand-navy"
                >
                  {clinicInfo.doctorName}
                </h2>
                <p className="text-[11px] font-medium text-brand-muted">
                  Palmer Alumnus • 5.0 ★
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={closeProfileModal}
              aria-label="Close profile sheet"
              className="rounded-full p-1.5 text-brand-muted hover:bg-brand-surface hover:text-brand-navy"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="space-y-4 p-5">
          {/* Section 1: Credentials Badges */}
          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-2xl border border-brand-border bg-white p-3">
              <Award className="h-4 w-4 text-brand-teal" />
              <p className="mt-1.5 text-xs font-extrabold text-brand-navy">
                Gonstead Method
              </p>
              <p className="text-[10px] text-brand-muted">
                Precision spinal care
              </p>
            </div>
            <div className="rounded-2xl border border-brand-border bg-white p-3">
              <ShieldCheck className="h-4 w-4 text-brand-teal" />
              <p className="mt-1.5 text-xs font-extrabold text-brand-navy">
                FMCSA Examiner
              </p>
              <p className="text-[10px] text-brand-muted">
                24/7 DOT Medical Cards
              </p>
            </div>
          </div>

          {/* Section 2: Patient Activity Summary */}
          <div className="rounded-2xl border border-brand-border bg-white p-4">
            <span className="text-[10px] font-bold uppercase tracking-wider text-brand-muted">
              VISIT &amp; INTAKE STATUS
            </span>
            <div className="mt-2.5 grid grid-cols-3 gap-2 text-center">
              <div className="rounded-xl bg-brand-surface p-2.5">
                <p className="text-lg font-extrabold text-brand-navy">
                  {appointments.length}
                </p>
                <p className="text-[10px] font-medium text-brand-muted">
                  Booked
                </p>
              </div>
              <div className="rounded-xl bg-brand-surface p-2.5">
                <p className="text-lg font-extrabold text-[#15803D]">
                  {completedIntakeCount}
                </p>
                <p className="text-[10px] font-medium text-brand-muted">
                  Intakes Done
                </p>
              </div>
              <div className="rounded-xl bg-brand-surface p-2.5">
                <p className="text-lg font-extrabold text-brand-teal">
                  {pendingCount}
                </p>
                <p className="text-[10px] font-medium text-brand-muted">
                  Pending
                </p>
              </div>
            </div>
          </div>

          {/* Section 3: Quick Actions */}
          <div className="divide-y divide-brand-border rounded-2xl border border-brand-border bg-white">
            <button
              type="button"
              onClick={() => {
                closeProfileModal();
                openBookingModal('srv-dot-physical');
              }}
              className="flex w-full items-center justify-between px-4 py-3 text-left transition hover:bg-brand-surface/60"
            >
              <div className="flex items-center gap-3">
                <Calendar className="h-4 w-4 text-brand-teal" />
                <div>
                  <p className="text-xs font-bold text-brand-navy">
                    Schedule 24/7 DOT Physical
                  </p>
                  <p className="text-[10px] text-brand-muted">
                    Standard &amp; after-hours slots
                  </p>
                </div>
              </div>
              <ChevronRight className="h-4 w-4 text-brand-muted" />
            </button>

            <button
              type="button"
              onClick={() => {
                closeProfileModal();
                openIntakeModal();
              }}
              className="flex w-full items-center justify-between px-4 py-3 text-left transition hover:bg-brand-surface/60"
            >
              <div className="flex items-center gap-3">
                <ClipboardCheck className="h-4 w-4 text-brand-teal" />
                <div>
                  <p className="text-xs font-bold text-brand-navy">
                    Complete Pre-Visit Intake
                  </p>
                  <p className="text-[10px] text-brand-muted">
                    {pendingCount} form{pendingCount === 1 ? '' : 's'} pending
                  </p>
                </div>
              </div>
              <ChevronRight className="h-4 w-4 text-brand-muted" />
            </button>

            {onOpenRehab && (
              <button
                type="button"
                onClick={() => {
                  closeProfileModal();
                  onOpenRehab();
                }}
                className="flex w-full items-center justify-between px-4 py-3 text-left transition hover:bg-brand-surface/60"
              >
                <div className="flex items-center gap-3">
                  <Award className="h-4 w-4 text-brand-teal" />
                  <div>
                    <p className="text-xs font-bold text-brand-navy">
                      Start Guided Rehab Exercises
                    </p>
                    <p className="text-[10px] text-brand-muted">
                      4 spine &amp; mobility drills with rest timer
                    </p>
                  </div>
                </div>
                <ChevronRight className="h-4 w-4 text-brand-muted" />
              </button>
            )}

            {onNavigateClinic && (
              <button
                type="button"
                onClick={() => {
                  closeProfileModal();
                  onNavigateClinic();
                }}
                className="flex w-full items-center justify-between px-4 py-3 text-left transition hover:bg-brand-surface/60"
              >
                <div className="flex items-center gap-3">
                  <Stethoscope className="h-4 w-4 text-brand-navy" />
                  <div>
                    <p className="text-xs font-bold text-brand-navy">
                      Open Dr. Chess Clinic Queue
                    </p>
                    <p className="text-[10px] text-brand-muted">
                      Zero-auth operations dashboard
                    </p>
                  </div>
                </div>
                <ChevronRight className="h-4 w-4 text-brand-muted" />
              </button>
            )}
          </div>

          {/* Section 4: Clinic Hours & Contact */}
          <div className="rounded-2xl border border-brand-border bg-white p-4 text-xs">
            <span className="text-[10px] font-bold uppercase tracking-wider text-brand-muted">
              OAKLAND PARK LOCATION &amp; HOURS
            </span>
            <div className="mt-2.5 space-y-2 text-brand-navy">
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-teal" />
                <span>{clinicInfo.address}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 shrink-0 text-brand-teal" />
                <a
                  href={clinicInfo.phoneHref}
                  className="font-bold hover:text-brand-teal"
                >
                  {clinicInfo.phone}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 shrink-0 text-brand-teal" />
                <a
                  href={`mailto:${clinicInfo.email}`}
                  className="hover:text-brand-teal"
                >
                  {clinicInfo.email}
                </a>
              </p>
              <div className="border-t border-brand-border pt-2 text-[11px] text-brand-muted">
                {clinicInfo.hours.map((h) => (
                  <div
                    key={h.days}
                    className="flex items-center justify-between py-0.5"
                  >
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {h.days}
                    </span>
                    <span className="font-semibold text-brand-navy">
                      {h.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Section 5: Demo Controls */}
          <div className="flex items-center justify-between pt-1">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-white px-3.5 py-2 text-[11px] font-bold text-brand-navy transition hover:border-brand-teal"
            >
              <RotateCcw className="h-3.5 w-3.5 text-brand-teal" />
              Reset Demo Data
            </button>
            {resetDone && (
              <span className="text-[11px] font-bold text-[#15803D]">
                Restored!
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
