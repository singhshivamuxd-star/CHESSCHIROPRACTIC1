import {
  Activity,
  ClipboardCheck,
  Compass,
  LayoutGrid,
  Stethoscope,
} from 'lucide-react';
import type { ScreenTabId } from './ScreenShell';

interface MobileTabBarProps {
  activeTab: ScreenTabId;
  onSelectTab: (tab: ScreenTabId) => void;
}

const TABS: { id: ScreenTabId; label: string; icon: typeof Compass }[] = [
  { id: 'explore', label: 'Today', icon: Compass },
  { id: 'matcher', label: 'Matcher', icon: Activity },
  { id: 'services', label: 'Services', icon: LayoutGrid },
  { id: 'intake', label: 'Intake', icon: ClipboardCheck },
  { id: 'clinic', label: 'Clinic', icon: Stethoscope },
];

export function MobileTabBar({ activeTab, onSelectTab }: MobileTabBarProps) {
  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="grid grid-cols-5 items-center border-t border-brand-border bg-white/95 px-1 py-1.5 backdrop-blur"
    >
      {TABS.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onSelectTab(tab.id)}
            aria-current={isActive ? 'page' : undefined}
            className={`flex flex-col items-center justify-center gap-0.5 py-1 text-[10px] font-semibold transition ${
              isActive
                ? 'text-brand-teal'
                : 'text-brand-muted hover:text-brand-navy'
            }`}
          >
            <Icon className="h-4 w-4" />
            <span>{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
