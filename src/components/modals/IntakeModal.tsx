import { useState, type ChangeEvent, type FormEvent } from 'react';
import {
  CheckCircle2,
  ClipboardCheck,
  Image as ImageIcon,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { useClinic } from '../../context/ClinicContext';

const SYMPTOM_OPTIONS = [
  'Lower Back',
  'Neck',
  'Headaches',
  'Sciatica',
  'None - Routine DOT Exam',
];

const PAIN_SCALE = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

export function IntakeModal() {
  const {
    isIntakeOpen,
    closeIntakeModal,
    activeIntakeAppointmentId,
    appointments,
    submitIntakeForm,
  } = useClinic();

  const pendingAppointments = appointments.filter(
    (apt) =>
      apt.status === 'Intake Pending' || apt.id === activeIntakeAppointmentId
  );

  const [selectedAppointmentId, setSelectedAppointmentId] = useState<string>(
    () =>
      activeIntakeAppointmentId ??
      pendingAppointments[0]?.id ??
      appointments[0]?.id ??
      ''
  );
  const [painLevel, setPainLevel] = useState<number>(2);
  const [symptoms, setSymptoms] = useState<string[]>([]);
  const [usesCorrectiveLenses, setUsesCorrectiveLenses] = useState(false);
  const [bloodPressureMeds, setBloodPressureMeds] = useState(false);
  const [additionalNotes, setAdditionalNotes] = useState('');
  const [idFileName, setIdFileName] = useState<string | undefined>(undefined);
  const [idPreviewUrl, setIdPreviewUrl] = useState<string | undefined>(
    undefined
  );
  const [consentSigned, setConsentSigned] = useState(true);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isIntakeOpen) return null;

  const targetAppointment = appointments.find(
    (a) => a.id === selectedAppointmentId
  );

  const toggleSymptom = (symptom: string) => {
    setSymptoms((prev) =>
      prev.includes(symptom)
        ? prev.filter((item) => item !== symptom)
        : [...prev, symptom]
    );
  };

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    setIdFileName(file.name);
    setIdPreviewUrl(objectUrl);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    if (!selectedAppointmentId) {
      setError('Please select an appointment to attach this intake form to.');
      return;
    }
    if (!consentSigned) {
      setError('Please confirm the patient consent & accuracy checkbox.');
      return;
    }

    submitIntakeForm({
      appointmentId: selectedAppointmentId,
      painLevel,
      symptoms: symptoms.length > 0 ? symptoms : ['None - Routine DOT Exam'],
      usesCorrectiveLenses,
      bloodPressureMeds,
      additionalNotes,
      idFileName,
      idPreviewUrl,
      consentSigned,
    });
    setSubmitted(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="intake-modal-title"
      className="animate-fade-backdrop absolute inset-0 z-40 flex items-end justify-center bg-black/50 backdrop-blur-xs sm:items-center sm:p-3"
    >
      <div className="animate-sheet-up max-h-[92%] w-full overflow-y-auto rounded-t-3xl bg-brand-surface shadow-2xl sm:rounded-3xl">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-brand-border bg-white px-5 py-4">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.08em] text-brand-muted">
              PAPERLESS CHECK-IN
            </span>
            <h2
              id="intake-modal-title"
              className="text-base font-extrabold text-brand-navy"
            >
              Pre-Visit Digital Intake
            </h2>
          </div>

          <button
            type="button"
            onClick={closeIntakeModal}
            aria-label="Close intake modal"
            className="rounded-full p-1.5 text-brand-muted hover:bg-brand-surface hover:text-brand-navy"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-5">
          {submitted ? (
            <div className="space-y-4 rounded-3xl border border-brand-border bg-white p-6 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#E7F3E8] text-[#15803D]">
                <CheckCircle2 className="h-7 w-7" />
              </div>
              <h3 className="text-lg font-extrabold text-brand-navy">
                Intake Completed for {targetAppointment?.patientName}
              </h3>
              <p className="text-xs text-brand-muted">
                Appointment{' '}
                <strong className="text-brand-navy">
                  {selectedAppointmentId}
                </strong>{' '}
                is now marked{' '}
                <span className="font-bold text-[#15803D]">
                  Intake Completed
                </span>
                .
              </p>
              <button
                type="button"
                onClick={closeIntakeModal}
                className="w-full rounded-full bg-brand-navy py-2.5 text-xs font-bold text-white hover:bg-brand-teal"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3.5">
              {/* Appointment Selector */}
              <div className="rounded-2xl border border-brand-border bg-white p-3">
                <label
                  htmlFor="intake-appointment"
                  className="block text-[10px] font-bold uppercase tracking-wider text-brand-muted"
                >
                  Appointment
                </label>
                <select
                  id="intake-appointment"
                  value={selectedAppointmentId}
                  onChange={(e) => setSelectedAppointmentId(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-brand-border bg-brand-surface px-3 py-2 text-xs font-bold text-brand-navy focus:border-brand-teal focus:outline-none"
                >
                  {appointments.map((apt) => (
                    <option key={apt.id} value={apt.id}>
                      {apt.id} — {apt.patientName} ({apt.dateLabel}{' '}
                      {apt.timeSlot})
                    </option>
                  ))}
                </select>
              </div>

              {/* Motus Numbered 1-10 Pain Scale */}
              <div className="rounded-2xl border border-brand-border bg-white p-3.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-brand-navy">
                    Pain level today
                  </span>
                  <span className="text-xs font-extrabold text-brand-teal">
                    {painLevel}/10
                  </span>
                </div>
                <div className="mt-2.5 grid grid-cols-10 gap-0.5 sm:gap-1">
                  {PAIN_SCALE.map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setPainLevel(num)}
                      className={`rounded-lg py-1.5 text-[11px] font-bold transition ${
                        painLevel === num
                          ? 'bg-brand-navy text-white'
                          : 'bg-brand-surface text-brand-muted hover:text-brand-navy'
                      }`}
                    >
                      {num}
                    </button>
                  ))}
                </div>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-brand-border">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      width: `${painLevel * 10}%`,
                      background:
                        'linear-gradient(90deg, #16A34A 0%, #EAB308 50%, #D84523 100%)',
                    }}
                  />
                </div>
              </div>

              {/* Symptom Checkboxes */}
              <div className="rounded-2xl border border-brand-border bg-white p-3.5">
                <span className="block text-[10px] font-bold uppercase tracking-wider text-brand-muted">
                  Focus Areas &amp; Symptoms
                </span>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {SYMPTOM_OPTIONS.map((symptom) => {
                    const checked = symptoms.includes(symptom);
                    return (
                      <button
                        key={symptom}
                        type="button"
                        onClick={() => toggleSymptom(symptom)}
                        aria-pressed={checked}
                        className={`rounded-full px-3 py-1 text-[10px] font-bold transition ${
                          checked
                            ? 'bg-brand-navy text-white'
                            : 'border border-brand-border bg-brand-surface text-brand-muted hover:text-brand-navy'
                        }`}
                      >
                        {symptom}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* DOT Health Pre-Check */}
              <div className="grid grid-cols-2 gap-2 rounded-2xl border border-brand-border bg-white p-3 text-xs">
                <label className="flex cursor-pointer items-center justify-between rounded-xl bg-brand-surface px-3 py-2 font-semibold text-brand-navy">
                  <span>Glasses</span>
                  <input
                    type="checkbox"
                    checked={usesCorrectiveLenses}
                    onChange={(e) =>
                      setUsesCorrectiveLenses(e.target.checked)
                    }
                    className="accent-brand-teal"
                  />
                </label>

                <label className="flex cursor-pointer items-center justify-between rounded-xl bg-brand-surface px-3 py-2 font-semibold text-brand-navy">
                  <span>BP Meds</span>
                  <input
                    type="checkbox"
                    checked={bloodPressureMeds}
                    onChange={(e) => setBloodPressureMeds(e.target.checked)}
                    className="accent-brand-teal"
                  />
                </label>
              </div>

              {/* ID Upload */}
              {idPreviewUrl ? (
                <div className="flex items-center justify-between gap-3 rounded-2xl border border-brand-border bg-white p-3">
                  <div className="flex items-center gap-2.5">
                    <img
                      src={idPreviewUrl}
                      alt="Uploaded ID preview"
                      className="h-11 w-16 rounded-lg border border-brand-border object-cover"
                    />
                    <span className="max-w-[160px] truncate text-xs font-bold text-brand-navy">
                      <ImageIcon className="mr-1 inline h-3.5 w-3.5 text-brand-teal" />
                      {idFileName}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setIdFileName(undefined);
                      setIdPreviewUrl(undefined);
                    }}
                    className="p-1 text-brand-teal hover:opacity-80"
                    aria-label="Remove ID preview"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-300 bg-white px-4 py-4 text-center transition hover:border-brand-teal">
                  <Upload className="h-5 w-5 text-brand-teal" />
                  <span className="mt-1.5 text-xs font-bold text-brand-navy">
                    Upload Driver&apos;s License / ID
                  </span>
                  <span className="text-[10px] text-brand-muted">
                    Local browser preview only
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="sr-only"
                  />
                </label>
              )}

              <textarea
                rows={2}
                value={additionalNotes}
                onChange={(e) => setAdditionalNotes(e.target.value)}
                placeholder="Medications, recent injuries, or CDL employer details..."
                className="w-full rounded-2xl border border-brand-border bg-white px-3 py-2 text-xs text-brand-navy placeholder-brand-muted focus:border-brand-teal focus:outline-none"
              />

              <label className="flex cursor-pointer items-start gap-2 text-[11px] text-brand-muted">
                <input
                  type="checkbox"
                  checked={consentSigned}
                  onChange={(e) => setConsentSigned(e.target.checked)}
                  className="mt-0.5 h-3.5 w-3.5 accent-brand-teal"
                />
                <span>
                  I certify that this health information is accurate for my
                  visit at Chess Chiropractic.
                </span>
              </label>

              {error && (
                <p
                  role="alert"
                  className="rounded-xl border border-brand-peach-border bg-brand-peach px-3 py-2 text-xs font-semibold text-brand-teal"
                >
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-teal py-3 text-xs font-bold text-white shadow-xs transition hover:opacity-90"
              >
                <ClipboardCheck className="h-4 w-4" />
                Submit Digital Intake
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
