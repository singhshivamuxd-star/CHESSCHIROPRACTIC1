import { type ReactNode } from 'react';
import { Battery, Signal, Wifi } from 'lucide-react';

interface PhoneFrameProps {
  children: ReactNode;
  bottomBar?: ReactNode;
  overlays?: ReactNode;
}

export function PhoneFrame({ children, bottomBar, overlays }: PhoneFrameProps) {
  return (
    <div className="relative flex min-h-[100dvh] w-full items-center justify-center overflow-x-hidden bg-brand-surface sm:bg-white sm:p-6 md:p-8">
      <div className="relative flex w-full flex-col items-center sm:w-auto">
        {/* Phone Shell */}
        <div className="relative flex h-[100dvh] w-full flex-col overflow-hidden bg-brand-surface sm:h-[844px] sm:max-h-[92vh] sm:w-[402px] sm:rounded-[48px] sm:border-[10px] sm:border-[#141413] sm:shadow-[0_24px_60px_-15px_rgba(20,20,19,0.28)] sm:ring-1 sm:ring-[#E7E5DE]">
          {/* iOS Status Bar (Desktop Phone Frame Only — Hidden on Real Mobile) */}
          <div className="relative z-30 hidden shrink-0 items-center justify-between bg-brand-surface px-6 pb-2 pt-3 text-[11px] font-bold text-[#141413] select-none sm:flex">
            <span>9:41</span>

            {/* Dynamic Island */}
            <div
              aria-hidden="true"
              className="absolute left-1/2 top-2.5 hidden h-6 w-28 -translate-x-1/2 items-center justify-end rounded-full bg-[#141413] px-2.5 sm:flex"
            >
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-800 ring-1 ring-zinc-700" />
            </div>

            <div className="flex items-center gap-1.5 text-[#141413]">
              <Signal className="h-3.5 w-3.5" />
              <Wifi className="h-3.5 w-3.5" />
              <Battery className="h-4 w-4" />
            </div>
          </div>

          {/* Scrollable App Content */}
          <div
            id="phone-scroll-container"
            className="phone-scroll relative flex-1 overflow-y-auto overflow-x-hidden scroll-smooth bg-brand-surface pt-[env(safe-area-inset-top)] sm:pt-0"
          >
            {children}
          </div>

          {/* Permanently Sticky Bottom Tab Navigation */}
          {bottomBar && (
            <div className="sticky bottom-0 z-30 shrink-0 bg-white pb-[env(safe-area-inset-bottom)] sm:pb-0">
              {bottomBar}
            </div>
          )}

          {/* Home Indicator Bar */}
          <div className="hidden shrink-0 justify-center bg-white pb-2 pt-1 sm:flex">
            <div className="h-1 w-28 rounded-full bg-zinc-300" />
          </div>

          {/* Contained Overlays */}
          {overlays}
        </div>
      </div>
    </div>
  );
}
