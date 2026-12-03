import { Award, Check, GraduationCap, ShieldCheck } from 'lucide-react';
import { useClinic } from '../../context/ClinicContext';

export function DoctorBio() {
  const { clinicInfo, openBookingModal } = useClinic();

  const credentials = [
    'Palmer College of Chiropractic Alumnus',
    'Precision Gonstead full-spine & extremity adjusting',
    'FMCSA Certified Medical Examiner for 24/7 DOT Physicals',
    'Integrated orthotics, cryotherapy & thermotherapy rehab',
  ];

  return (
    <section id="doctor">
      <div className="overflow-hidden rounded-3xl border border-brand-border bg-white shadow-2xs">
        <div
          className="p-5 text-white"
          style={{
            background: 'linear-gradient(145deg, #22211F 0%, #111110 100%)',
          }}
        >
          <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-700 bg-zinc-900/80 px-2.5 py-1 text-[10px] font-semibold text-zinc-300">
            <GraduationCap className="h-3.5 w-3.5 text-brand-teal" />
            {clinicInfo.almaMater}
          </span>
          <h2 className="mt-2.5 text-xl font-extrabold tracking-tight">
            {clinicInfo.doctorName}
          </h2>
          <p className="text-xs font-medium text-zinc-400">
            Doctor of Chiropractic &amp; Certified DOT Examiner
          </p>

          <div className="mt-4 grid grid-cols-2 gap-2.5">
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-3">
              <Award className="h-4 w-4 text-brand-teal" />
              <p className="mt-1.5 text-[11px] font-bold text-white">
                Gonstead Focus
              </p>
              <p className="text-[10px] text-zinc-400">Root-cause alignment</p>
            </div>
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-3">
              <ShieldCheck className="h-4 w-4 text-brand-teal" />
              <p className="mt-1.5 text-[11px] font-bold text-white">
                24/7 DOT Ready
              </p>
              <p className="text-[10px] text-zinc-400">Same-day certificates</p>
            </div>
          </div>
        </div>

        <div className="p-5">
          <ul className="space-y-2">
            {credentials.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-xs text-brand-navy"
              >
                <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-brand-peach text-brand-teal">
                  <Check className="h-2.5 w-2.5" />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={() => openBookingModal('srv-gonstead')}
            className="mt-4 w-full rounded-full bg-brand-navy py-2.5 text-xs font-bold text-white transition hover:bg-brand-teal active:scale-[0.98]"
          >
            Book Consultation with Dr. Chess
          </button>
        </div>
      </div>
    </section>
  );
}
