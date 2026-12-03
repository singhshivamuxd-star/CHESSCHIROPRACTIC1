import { Stethoscope, User } from 'lucide-react';
import { useClinic } from '../../context/ClinicContext';

export function Navbar() {
  const { clinicInfo, viewMode, setViewMode } = useClinic();

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 px-4 py-2.5 backdrop-blur">
      <div className="flex items-center justify-between gap-2">
        <a
          href="#top"
          onClick={() => setViewMode('patient')}
          className="flex items-center gap-2 focus:outline-none"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-navy text-white shadow-sm">
            <Stethoscope className="h-4 w-4 text-brand-teal" />
          </div>
          <div>
            <span className="block text-sm font-bold leading-tight tracking-tight text-brand-navy">
              {clinicInfo.name}
            </span>
            <span className="block text-[10px] font-medium text-slate-500">
              Oakland Park, FL
            </span>
          </div>
        </a>

        {/* Compact Patient | Clinic Demo Pill Toggle */}
        <div
          role="group"
          aria-label="Application view mode"
          className="inline-flex rounded-full border border-slate-200 bg-brand-surface p-0.5 text-[11px] font-semibold"
        >
          <button
            type="button"
            onClick={() => setViewMode('patient')}
            aria-pressed={viewMode === 'patient'}
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 transition ${
              viewMode === 'patient'
                ? 'bg-brand-navy text-white shadow-sm'
                : 'text-slate-600 hover:text-brand-navy'
            }`}
          >
            <User className="h-3 w-3" />
            Patient
          </button>
          <button
            type="button"
            onClick={() => setViewMode('clinic-demo')}
            aria-pressed={viewMode === 'clinic-demo'}
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 transition ${
              viewMode === 'clinic-demo'
                ? 'bg-brand-teal text-white shadow-sm'
                : 'text-slate-600 hover:text-brand-navy'
            }`}
          >
            <Stethoscope className="h-3 w-3" />
            Clinic Demo
          </button>
        </div>
      </div>
    </header>
  );
}
