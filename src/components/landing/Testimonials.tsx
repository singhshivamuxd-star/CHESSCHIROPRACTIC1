import { Quote, Star } from 'lucide-react';
import { useClinic } from '../../context/ClinicContext';

export function Testimonials() {
  const { testimonials } = useClinic();

  return (
    <section id="testimonials">
      <div className="flex items-end justify-between px-0.5">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-[0.08em] text-brand-muted">
            VERIFIED REVIEWS
          </span>
          <h2 className="text-sm font-extrabold tracking-tight text-brand-navy">
            Oakland Park &amp; Driver Stories
          </h2>
        </div>
        <span className="rounded-full border border-brand-peach-border bg-brand-peach px-2.5 py-0.5 text-[10px] font-extrabold text-brand-teal">
          5.0 ★
        </span>
      </div>

      {/* Horizontal Swipeable Cards */}
      <div className="mt-2.5 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1">
        {testimonials.map((item) => (
          <blockquote
            key={item.id}
            className="w-[270px] shrink-0 snap-start rounded-2xl border border-brand-border bg-white p-4 shadow-2xs"
          >
            <div className="flex items-center justify-between">
              <div
                className="flex items-center gap-0.5 text-brand-teal"
                aria-label={`${item.rating} out of 5 stars`}
              >
                {Array.from({ length: item.rating }).map((_, idx) => (
                  <Star key={idx} className="h-3 w-3 fill-current" />
                ))}
              </div>
              <Quote className="h-3.5 w-3.5 text-brand-border" />
            </div>

            <p className="mt-2 line-clamp-3 text-[11px] leading-relaxed text-brand-navy">
              &ldquo;{item.quote}&rdquo;
            </p>

            <footer className="mt-3 flex items-center justify-between border-t border-brand-border pt-2">
              <div>
                <p className="text-[11px] font-bold text-brand-navy">
                  {item.author}
                </p>
                <p className="text-[9px] text-brand-muted">{item.role}</p>
              </div>
              <span className="rounded-full bg-brand-surface px-2 py-0.5 text-[9px] font-semibold text-brand-navy">
                {item.serviceTag}
              </span>
            </footer>
          </blockquote>
        ))}
      </div>
    </section>
  );
}
