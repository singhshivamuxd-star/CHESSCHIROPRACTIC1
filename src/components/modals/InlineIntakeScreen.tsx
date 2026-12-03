import { useState, type ChangeEvent, type FormEvent } from 'react';
import {
  CheckCircle2,
  ClipboardCheck,
  Image as ImageIcon,
  Trash2,
  Upload,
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

export function InlineIntakeScreen() {
  const { appointments, submitIntakeForm } = useClinic();

  const pendingFirst =
    appointments.find((a) => a.status === 'Intake Pending') ?? appointments[0];

  const [selectedAppointmentId, setSelectedAppointmentId] = useState<string>(
    pendingFirst?.id ?? ''
  );
  const [painLevel, setPainLevel] = useState<number>(3);
  const [symptoms, setSymptoms] = useState<string[]>(['Lower Back']);
  const [usesCorrectiveLenses, setUsesCorrectiveLenses] = useState(false);
  const [bloodPressureMeds, setBloodPressureMeds] = useState(false);
  const [additionalNotes, setAdditionalNotes] = useState('');
  const [idFileName, setIdFileName] = useState<string | undefined>(undefined);
  const [idPreviewUrl, setIdPreviewUrl] = useState<string | undefined>(undefined);
  const [savedBanner, setSavedBanner] = useState<string | null>(null);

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
    setIdFileName(file.name);
    setIdPreviewUrl(URL.createObjectURL(file));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!selectedAppointmentId) return;

    submitIntakeForm({
      appointmentId: selectedAppointmentId,
      painLevel,
      symptoms: symptoms.length > 0 ? symptoms : ['None - Routine DOT Exam'],
      usesCorrectiveLenses,
      bloodPressureMeds,
      additionalNotes,
      idFileName,
      idPreviewUrl,
      consentSigned: true,
    });

    setSavedBanner(`Saved for ${selectedAppointmentId}!`);
    window.setTimeout(() => setSavedBanner(null), 3500);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3.5 p-4">
      <div>
        <span className="text-[10px] font-semibold uppercase tracking-[0.08em] text-brand-muted">
          Paperless Check-In
        </span>
        <h2 className="mt-0.5 text-xl font-extrabold tracking-tight text-brand-navy">
          Pre-Visit Digital Intake
        </h2>
      </div>

      <div className="rounded-2xl border border-brand-border bg-white p-3">
        <label
          htmlFor="inline-intake-apt"
          className="block text-[10px] font-bold uppercase tracking-wider text-brand-muted"
        >
          Appointment
        </label>
        <select
          id="inline-intake-apt"
          value={selectedAppointmentId}
          onChange={(e) => setSelectedAppointmentId(e.target.value)}
          className="mt-1 w-full rounded-xl border border-brand-border bg-brand-surface px-2.5 py-2 text-xs font-bold text-brand-navy focus:border-brand-teal focus:outline-none"
        >
          {appointments.map((apt) => (
            <option key={apt.id} value={apt.id}>
              {apt.id} • {apt.patientName} ({apt.status})
            </option>
          ))}
        </select>
      </div>

      {/* Motus-Style Numbered 1–10 Pain Scale */}
      <div className="rounded-2xl border border-brand-border bg-white p-3.5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-brand-navy">
            Pain level today
          </span>
          <span className="text-[11px] font-bold text-brand-teal">
            {painLevel}/10
          </span>
        </div>

        <div className="mt-2.5 grid grid-cols-10 gap-0.5 sm:gap-1">
          {PAIN_SCALE.map((num) => {
            const active = painLevel === num;
            return (
              <button
                key={num}
                type="button"
                onClick={() => setPainLevel(num)}
                className={`rounded-lg py-1.5 text-[11px] font-bold transition active:scale-95 ${
                  active
                    ? 'bg-brand-navy text-white shadow-xs'
                    : 'bg-brand-surface text-brand-muted hover:text-brand-navy'
                }`}
              >
                {num}
              </button>
            );
          })}
        </div>

        {/* Motus-Style Gradient Pain Track */}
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

        <div className="mt-1.5 flex justify-between text-[9px] font-medium text-brand-muted">
          <span>1 • No pain</span>
          <span>5 • Moderate</span>
          <span>10 • Severe</span>
        </div>
      </div>

      {/* Symptoms */}
      <div className="rounded-2xl border border-brand-border bg-white p-3.5">
        <span className="block text-[10px] font-bold uppercase tracking-wider text-brand-muted">
          Focus Areas &amp; Symptoms
        </span>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {SYMPTOM_OPTIONS.map((sym) => {
            const active = symptoms.includes(sym);
            return (
              <button
                key={sym}
                type="button"
                onClick={() => toggleSymptom(sym)}
                className={`rounded-full px-3 py-1 text-[10px] font-semibold transition ${
                  active
                    ? 'bg-brand-navy text-white'
                    : 'border border-brand-border bg-brand-surface text-brand-muted hover:text-brand-navy'
                }`}
              >
                {sym}
              </button>
            );
          })}
        </div>
      </div>

      {/* DOT Pre-check */}
      <div className="grid grid-cols-2 gap-2 rounded-2xl border border-brand-border bg-white p-3 text-[11px]">
        <label className="flex cursor-pointer items-center justify-between rounded-xl bg-brand-surface px-2.5 py-2 font-semibold text-brand-navy">
          <span>Glasses</span>
          <input
            type="checkbox"
            checked={usesCorrectiveLenses}
            onChange={(e) => setUsesCorrectiveLenses(e.target.checked)}
            className="accent-brand-teal"
          />
        </label>
        <label className="flex cursor-pointer items-center justify-between rounded-xl bg-brand-surface px-2.5 py-2 font-semibold text-brand-navy">
          <span>BP Meds</span>
          <input
            type="checkbox"
            checked={bloodPressureMeds}
            onChange={(e) => setBloodPressureMeds(e.target.checked)}
            className="accent-brand-teal"
          />
        </label>
      </div>

      {/* ID Preview */}
      {idPreviewUrl ? (
        <div className="flex items-center justify-between rounded-2xl border border-brand-border bg-white p-2.5">
          <div className="flex items-center gap-2">
            <img
              src={idPreviewUrl}
              alt="ID preview"
              className="h-9 w-12 rounded-lg object-cover"
            />
            <span className="max-w-[160px] truncate text-[10px] font-semibold text-brand-navy">
              <ImageIcon className="mr-1 inline h-3 w-3 text-brand-teal" />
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
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      ) : (
        <label className="flex cursor-pointer items-center justify-center gap-2 rounded-2xl border border-dashed border-zinc-300 bg-white px-3 py-3 text-[11px] font-semibold text-brand-navy hover:border-brand-teal">
          <Upload className="h-3.5 w-3.5 text-brand-teal" />
          <span>Upload Driver&apos;s License / ID</span>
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
        placeholder="Optional notes for Dr. Chess..."
        className="w-full rounded-2xl border border-brand-border bg-white px-3 py-2 text-xs text-brand-navy placeholder-brand-muted focus:border-brand-teal focus:outline-none"
      />

      {savedBanner && (
        <div className="flex items-center gap-1.5 rounded-xl bg-white px-3 py-2 text-[11px] font-bold text-brand-teal ring-1 ring-brand-teal/30">
          <CheckCircle2 className="h-3.5 w-3.5" />
          {savedBanner}
        </div>
      )}

      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-brand-teal py-3 text-xs font-bold text-white shadow-xs transition hover:opacity-90"
      >
        <ClipboardCheck className="h-3.5 w-3.5" />
        Submit Digital Intake
      </button>
    </form>
  );
}
