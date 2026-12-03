import {
  Calendar,
  CheckCircle2,
  ClipboardList,
  FileImage,
  Mail,
  Phone,
  ShieldCheck,
  X,
} from 'lucide-react';
import { useClinic } from '../../context/ClinicContext';
import type { Appointment } from '../../types/clinic';

interface PatientDrawerProps {
  appointment: Appointment | null;
  onClose: () => void;
}

export function PatientDrawer({ appointment, onClose }: PatientDrawerProps) {
  const { updateAppointmentStatus, openIntakeModal } = useClinic();

  if (!appointment) return null;

  const intake = appointment.intakeForm;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-patient-name"
      className="animate-fade-backdrop absolute inset-0 z-40 flex justify-end bg-black/45 backdrop-blur-xs"
    >
      <aside className="animate-drawer-in flex h-full w-full flex-col bg-brand-surface shadow-2xl">
        {/* Drawer Header */}
        <div className="flex items-start justify-between border-b border-brand-border bg-white px-5 py-4">
          <div>
            <span className="inline-block rounded-full bg-brand-navy px-2.5 py-0.5 font-mono text-[10px] font-bold text-white">
              {appointment.id}
            </span>
            <h2
              id="drawer-patient-name"
              className="mt-1.5 text-lg font-extrabold text-brand-navy"
            >
              {appointment.patientName}
            </h2>
            <p className="text-xs font-semibold text-brand-teal">
              {appointment.serviceTitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close patient summary drawer"
            className="rounded-full p-1.5 text-brand-muted hover:bg-brand-surface hover:text-brand-navy"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 space-y-4 overflow-y-auto px-5 py-4 text-sm">
          {/* Visit Details */}
          <div className="rounded-2xl border border-brand-border bg-white p-4">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-brand-muted">
                VISIT SUMMARY
              </span>
              <span className="rounded-full bg-brand-surface px-2.5 py-0.5 text-[10px] font-bold text-brand-navy">
                {appointment.status}
              </span>
            </div>

            <div className="mt-3 space-y-2 text-xs text-brand-navy">
              <p className="flex items-center gap-2">
                <Calendar className="h-3.5 w-3.5 text-brand-teal" />
                <span>
                  {appointment.dateLabel} at {appointment.timeSlot} (
                  {appointment.hoursType})
                </span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-brand-teal" />
                <span>{appointment.patientPhone}</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-brand-teal" />
                <span>{appointment.patientEmail}</span>
              </p>
            </div>
          </div>

          {appointment.notes && (
            <div className="rounded-2xl border border-brand-border bg-white p-4">
              <h3 className="text-[10px] font-bold uppercase tracking-wider text-brand-muted">
                SCHEDULING NOTES
              </h3>
              <p className="mt-1.5 text-xs text-brand-navy">
                {appointment.notes}
              </p>
            </div>
          )}

          {/* Digital Intake Section */}
          <div>
            <h3 className="px-0.5 text-[10px] font-bold uppercase tracking-wider text-brand-muted">
              PRE-VISIT DIGITAL INTAKE
            </h3>

            {intake ? (
              <div className="mt-2 space-y-3 rounded-2xl border border-brand-border bg-white p-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-brand-navy">
                    Reported Pain Score
                  </span>
                  <span className="rounded-full bg-brand-navy px-2.5 py-0.5 text-xs font-bold text-white">
                    {intake.painLevel}/10
                  </span>
                </div>

                <div>
                  <span className="text-[10px] font-semibold text-brand-muted">
                    Symptoms / Focus
                  </span>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {intake.symptoms.map((sym) => (
                      <span
                        key={sym}
                        className="rounded-full bg-brand-surface px-2.5 py-0.5 text-[10px] font-bold text-brand-navy"
                      >
                        {sym}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 border-t border-brand-border pt-3 text-xs">
                  <div className="rounded-xl bg-brand-surface p-2.5">
                    <span className="block text-[10px] text-brand-muted">
                      Glasses / Contacts
                    </span>
                    <strong className="text-brand-navy">
                      {intake.usesCorrectiveLenses ? 'Yes' : 'No'}
                    </strong>
                  </div>
                  <div className="rounded-xl bg-brand-surface p-2.5">
                    <span className="block text-[10px] text-brand-muted">
                      BP Medication
                    </span>
                    <strong className="text-brand-navy">
                      {intake.bloodPressureMeds ? 'Yes' : 'No'}
                    </strong>
                  </div>
                </div>

                {intake.additionalNotes && (
                  <p className="text-xs text-brand-navy">
                    <strong>Notes:</strong> {intake.additionalNotes}
                  </p>
                )}

                {intake.idPreviewUrl ? (
                  <div className="border-t border-brand-border pt-3">
                    <span className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-brand-navy">
                      <FileImage className="h-3.5 w-3.5 text-brand-teal" />
                      Uploaded ID ({intake.idFileName})
                    </span>
                    <img
                      src={intake.idPreviewUrl}
                      alt="Patient ID document"
                      className="h-32 w-full rounded-xl border border-brand-border object-cover"
                    />
                  </div>
                ) : (
                  intake.idFileName && (
                    <div className="flex items-center gap-2 rounded-xl bg-brand-surface p-2.5 text-xs text-brand-navy">
                      <ShieldCheck className="h-4 w-4 text-[#15803D]" />
                      <span>
                        ID Verified: <strong>{intake.idFileName}</strong>
                      </span>
                    </div>
                  )
                )}
              </div>
            ) : (
              <div className="mt-2 rounded-2xl border border-brand-peach-border bg-brand-peach p-4 text-center">
                <p className="text-xs font-bold text-brand-navy">
                  Digital intake has not been submitted yet.
                </p>
                <button
                  type="button"
                  onClick={() => openIntakeModal(appointment.id)}
                  className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-brand-teal px-4 py-2 text-xs font-bold text-white hover:opacity-90"
                >
                  <ClipboardList className="h-3.5 w-3.5" />
                  Complete Intake Now
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Drawer Footer */}
        <div className="flex items-center justify-between gap-3 border-t border-brand-border bg-white px-5 py-3.5">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-brand-border px-4 py-2 text-xs font-bold text-brand-navy hover:bg-brand-surface"
          >
            Close
          </button>

          {appointment.status !== 'Completed' ? (
            <button
              type="button"
              onClick={() =>
                updateAppointmentStatus(appointment.id, 'Completed')
              }
              className="inline-flex items-center gap-1.5 rounded-full bg-brand-navy px-4 py-2 text-xs font-bold text-white transition hover:bg-brand-teal"
            >
              <CheckCircle2 className="h-4 w-4" />
              Mark Completed
            </button>
          ) : (
            <span className="inline-flex items-center gap-1 text-xs font-bold text-[#15803D]">
              <CheckCircle2 className="h-4 w-4" />
              Visit Completed
            </span>
          )}
        </div>
      </aside>
    </div>
  );
}
