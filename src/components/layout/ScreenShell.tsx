import { type ReactNode } from 'react';
import {
  Activity,
  Battery,
  ClipboardCheck,
  Compass,
  LayoutGrid,
  Signal,
  Stethoscope,
  Wifi,
} from 'lucide-react';

export type ScreenTabId = 'explore' | 'matcher' | 'services' | 'intake' | 'clinic';

interface ScreenShellProps {
  activeTab: ScreenTabId;
  children: ReactNode;
  onTabClick?: (tab: ScreenTabId) => void;
}

const TABS: { id: ScreenTabId; label: string; icon: typeof Compass }[] = [
  { id: 'explore', label: 'Today', icon: Compass },
  { id: 'matcher', label: 'Matcher', icon: Activity },
  { id: 'services', label: 'Services', icon: LayoutGrid },
  { id: 'intake', label: 'Intake', icon: ClipboardCheck },
  { id: 'clinic', label: 'Clinic', icon: Stethoscope },
];

export function ScreenShell({
  activeTab,
  children,
  onTabClick,
}: ScreenShellProps) {
  return (
    <div className="flex h-[620px] flex-col overflow-hidden rounded-[32px] border border-slate-200/90 bg-brand-surface shadow-[0_16px_40px_-14px_rgba(15,23,42,0.16)]">
      {/* iOS Status Bar */}
      <div className="flex shrink-0 items-center justify-between bg-white px-5 pb-1.5 pt-2.5 text-[10px] font-bold text-brand-navy select-none">
        <span>9:41</span>
        <div className="h-3.5 w-16 rounded-full bg-brand-navy/90" />
        <div className="flex items-center gap-1 text-brand-navy">
          <Signal className="h-3 w-3" />
          <Wifi className="h-3 w-3" />
          <Battery className="h-3.5 w-3.5" />
        </div>
      </div>

      {/* Scrollable Screen Body */}
      <div className="phone-scroll flex-1 overflow-y-auto overflow-x-hidden bg-brand-surface">
        {children}
      </div>

      {/* Bottom Tab Bar */}
      <div className="grid shrink-0 grid-cols-5 border-t border-slate-200 bg-white px-1 py-1.5">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = tab.id === activeTab;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onTabClick?.(tab.id)}
              className={`flex flex-col items-center justify-center gap-0.5 py-0.5 text-[9px] font-semibold transition ${
                isActive
                  ? 'text-brand-teal'
                  : 'text-slate-400 hover:text-brand-navy'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
