import { useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  Mail,
  MapPin,
  Phone,
  RotateCcw,
} from 'lucide-react';
import { useClinic } from '../../context/ClinicContext';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  const { clinicInfo, subscribeNewsletter, resetDemoData } = useClinic();
  const [email, setEmail] = useState('');
  const [toast, setToast] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);
  const [resetToast, setResetToast] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = subscribeNewsletter(email);
    setToast({
      type: result.ok ? 'success' : 'error',
      text: result.message,
    });
    if (result.ok) {
      setEmail('');
    }
    window.setTimeout(() => setToast(null), 4000);
  };

  const handleReset = () => {
    resetDemoData();
    setResetToast(true);
    window.setTimeout(() => setResetToast(false), 3000);
  };

  return (
    <footer id="location" className="px-4 pb-6 pt-1">
      <div className="space-y-4 rounded-3xl border border-brand-border bg-white p-4 shadow-2xs">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-[0.08em] text-brand-muted">
            CLINIC LOCATION &amp; UPDATES
          </span>
          <div className="mt-2 space-y-1.5 text-xs text-brand-navy">
            <p className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-teal" />
              <span>{clinicInfo.address}</span>
            </p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <a
                href={clinicInfo.phoneHref}
                className="inline-flex items-center gap-1.5 font-bold hover:text-brand-teal"
              >
                <Phone className="h-3.5 w-3.5 text-brand-teal" />
                {clinicInfo.phone}
              </a>
              <a
                href={`mailto:${clinicInfo.email}`}
                className="inline-flex items-center gap-1.5 text-brand-muted hover:text-brand-navy"
              >
                <Mail className="h-3.5 w-3.5 text-brand-teal" />
                {clinicInfo.email}
              </a>
            </div>
          </div>
        </div>

        {/* Newsletter */}
        <div className="border-t border-brand-border pt-3.5">
          <form onSubmit={handleSubmit} noValidate className="flex gap-2">
            <label htmlFor="footer-newsletter" className="sr-only">
              Email address
            </label>
            <input
              id="footer-newsletter"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full rounded-full border border-brand-border bg-brand-surface px-3.5 py-2 text-xs text-brand-navy placeholder-brand-muted focus:border-brand-teal focus:outline-none"
            />
            <button
              type="submit"
              className="shrink-0 rounded-full bg-brand-navy px-4 py-2 text-xs font-bold text-white transition hover:bg-brand-teal"
            >
              Join
            </button>
          </form>

          {toast && (
            <div
              role="status"
              className={`mt-2 flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-[11px] font-semibold ${
                toast.type === 'success'
                  ? 'bg-[#E7F3E8] text-[#15803D]'
                  : 'border border-brand-peach-border bg-brand-peach text-brand-teal'
              }`}
            >
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
              <span>{toast.text}</span>
            </div>
          )}
        </div>

        {/* Reset Demo Data */}
        <div className="flex items-center justify-between border-t border-brand-border pt-3">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-surface px-3 py-1.5 text-[10px] font-bold text-brand-navy transition hover:border-brand-teal"
          >
            <RotateCcw className="h-3 w-3 text-brand-teal" />
            Reset Demo Data
          </button>
          <span className="text-[10px] text-brand-muted">
            {resetToast ? 'Restored!' : `© ${CURRENT_YEAR} ${clinicInfo.name}`}
          </span>
        </div>
      </div>
    </footer>
  );
}
