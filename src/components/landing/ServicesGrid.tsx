import { useState } from 'react';
import {
  Activity,
  ArrowRight,
  Bone,
  Clock,
  Flame,
  Footprints,
  Snowflake,
  Truck,
} from 'lucide-react';
import { useClinic } from '../../context/ClinicContext';
import type { ServiceCategory } from '../../types/clinic';

const CATEGORIES: ServiceCategory[] = [
  'All',
  'DOT',
  'Chiropractic',
  'Therapy',
  'Orthotics',
];

const ICON_MAP: Record<string, typeof Activity> = {
  Truck,
  Activity,
  Bone,
  Footprints,
  Snowflake,
  Flame,
};

export function ServicesGrid() {
  const { services, openBookingModal } = useClinic();
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('All');

  const filteredServices =
    activeCategory === 'All'
      ? services
      : services.filter((s) => s.category === activeCategory);

  return (
    <section id="services" className="px-4 pb-6 pt-4">
      <div>
        <div className="flex items-center gap-1.5">
          <span className="h-0.5 w-3.5 bg-brand-teal" />
          <span className="text-[10px] font-bold uppercase tracking-[0.1em] text-brand-muted">
            TRANSPARENT PRICING
          </span>
        </div>
        <div className="mt-1 flex items-baseline justify-between">
          <h2 className="text-xl font-extrabold tracking-tight text-brand-navy">
            Services &amp; 24/7 DOT
          </h2>
          <span className="text-[11px] font-semibold text-brand-muted">
            {filteredServices.length} available
          </span>
        </div>
      </div>

      {/* Clean Wrapped Category Filter Pills (No Scrollbar) */}
      <div
        role="tablist"
        aria-label="Filter clinical services by category"
        className="mt-3 flex flex-wrap gap-1.5"
      >
        {CATEGORIES.map((category) => (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={activeCategory === category}
            onClick={() => setActiveCategory(category)}
            className={`rounded-full px-3 py-1 text-[11px] font-bold transition active:scale-95 ${
              activeCategory === category
                ? 'bg-brand-navy text-white shadow-2xs'
                : 'border border-brand-border bg-white text-brand-muted hover:text-brand-navy'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="mt-3.5 space-y-2.5">
        {filteredServices.map((service) => {
          const Icon = ICON_MAP[service.icon] ?? Activity;
          const isDot = service.category === 'DOT';

          return (
            <article
              key={service.id}
              className="rounded-2xl border border-brand-border bg-white p-3.5 shadow-2xs transition hover:border-zinc-300"
            >
              <div className="flex items-start justify-between gap-2.5">
                <div className="flex min-w-0 items-start gap-2.5">
                  <div
                    className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                      isDot
                        ? 'bg-brand-teal text-white'
                        : 'bg-brand-surface text-brand-navy ring-1 ring-brand-border'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </div>

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-[9px] font-bold uppercase tracking-[0.08em] text-brand-muted">
                        {service.category}
                      </span>
                      {service.badge && (
                        <span
                          className={`rounded-full px-2 py-0.5 text-[9px] font-bold ${
                            isDot
                              ? 'border border-brand-peach-border bg-brand-peach text-brand-teal'
                              : 'bg-brand-surface text-brand-navy'
                          }`}
                        >
                          {service.badge}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-0.5 text-[13px] font-extrabold leading-snug text-brand-navy">
                      {service.title}
                    </h3>
                  </div>
                </div>

                <span className="shrink-0 text-sm font-extrabold text-brand-navy">
                  {service.price}
                </span>
              </div>

              <p className="mt-2 text-[11px] leading-relaxed text-brand-muted">
                {service.description}
              </p>

              <div className="mt-3 flex items-center justify-between border-t border-brand-border pt-2.5">
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-brand-muted">
                  <Clock className="h-3 w-3" />
                  {service.duration}
                </span>

                <button
                  type="button"
                  onClick={() => openBookingModal(service.id)}
                  className={`inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-[11px] font-bold text-white transition active:scale-95 ${
                    isDot
                      ? 'bg-brand-teal hover:opacity-90'
                      : 'bg-brand-navy hover:bg-brand-teal'
                  }`}
                >
                  Select &amp; Book
                  <ArrowRight className="h-3 w-3" />
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
