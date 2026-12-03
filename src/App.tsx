import { useState } from 'react';
import { ChevronLeft } from 'lucide-react';
import { useClinic } from './context/ClinicContext';
import { PhoneFrame } from './components/layout/PhoneFrame';
import { MobileTabBar } from './components/layout/MobileTabBar';
import type { ScreenTabId } from './components/layout/ScreenShell';
import { HeroSection } from './components/landing/HeroSection';
import { ExercisePlayer } from './components/landing/ExercisePlayer';
import { SymptomMatcher } from './components/landing/SymptomMatcher';
import { ServicesGrid } from './components/landing/ServicesGrid';
import { Testimonials } from './components/landing/Testimonials';
import { InlineIntakeScreen } from './components/modals/InlineIntakeScreen';
import { ClinicDashboard } from './components/clinic-demo/ClinicDashboard';
import { Footer } from './components/layout/Footer';
import { BookingModal } from './components/modals/BookingModal';
import { IntakeModal } from './components/modals/IntakeModal';
import { ProfileSheet } from './components/modals/ProfileSheet';

export function App() {
  const {
    isBookingOpen,
    preselectedServiceId,
    isIntakeOpen,
    activeIntakeAppointmentId,
    isProfileOpen,
  } = useClinic();

  const [tabHistory, setTabHistory] = useState<ScreenTabId[]>(['explore']);
  const [showExercisePlayer, setShowExercisePlayer] = useState(false);

  const activeTab = tabHistory[tabHistory.length - 1] ?? 'explore';

  const scrollTop = () => {
    const container = document.getElementById('phone-scroll-container');
    container?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectTab = (tab: ScreenTabId) => {
    setShowExercisePlayer(false);
    setTabHistory((prev) => {
      if (prev[prev.length - 1] === tab) return prev;
      return [...prev, tab];
    });
    scrollTop();
  };

  const handleGoBack = () => {
    if (showExercisePlayer) {
      setShowExercisePlayer(false);
      scrollTop();
      return;
    }
    setTabHistory((prev) => (prev.length > 1 ? prev.slice(0, -1) : ['explore']));
    scrollTop();
  };

  const TAB_TITLES: Record<ScreenTabId, string> = {
    explore: 'Today',
    matcher: 'Assessment',
    services: 'Services',
    intake: 'Digital Intake',
    clinic: 'Clinic Queue',
  };

  const overlays = (
    <>
      {isBookingOpen && (
        <BookingModal key={preselectedServiceId ?? 'booking-default'} />
      )}
      {isIntakeOpen && (
        <IntakeModal key={activeIntakeAppointmentId ?? 'intake-default'} />
      )}
      {isProfileOpen && (
        <ProfileSheet
          onNavigateClinic={() => handleSelectTab('clinic')}
          onOpenRehab={() => {
            handleSelectTab('explore');
            setShowExercisePlayer(true);
          }}
        />
      )}
    </>
  );

  return (
    <PhoneFrame
      bottomBar={
        <MobileTabBar activeTab={activeTab} onSelectTab={handleSelectTab} />
      }
      overlays={overlays}
    >
      <div className="flex min-h-full flex-col bg-brand-surface text-brand-navy">
        {/* Active Screen Content with Smooth Enter Animation */}
        <main key={`${activeTab}-${showExercisePlayer}`} className="animate-screen-enter flex-1">
          {activeTab !== 'explore' && (
            <div className="sticky top-0 z-20 flex items-center justify-between border-b border-brand-border/70 bg-brand-surface/95 px-4 py-2.5 backdrop-blur">
              <button
                type="button"
                onClick={handleGoBack}
                aria-label="Go back to previous page"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-navy transition hover:text-brand-teal active:scale-95"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full border border-brand-border bg-white shadow-2xs">
                  <ChevronLeft className="h-4 w-4" />
                </span>
                Back
              </button>
              <span className="text-[10px] font-bold uppercase tracking-[0.08em] text-brand-muted">
                {TAB_TITLES[activeTab]}
              </span>
            </div>
          )}

          {activeTab === 'explore' &&
            (showExercisePlayer ? (
              <ExercisePlayer onBack={() => setShowExercisePlayer(false)} />
            ) : (
              <>
                <HeroSection
                  onViewServices={() => handleSelectTab('services')}
                  onOpenRehab={() => setShowExercisePlayer(true)}
                  onOpenMatcher={() => handleSelectTab('matcher')}
                />
                <div className="px-4 py-4">
                  <Testimonials />
                </div>
                <Footer />
              </>
            ))}

          {activeTab === 'matcher' && <SymptomMatcher />}

          {activeTab === 'services' && <ServicesGrid />}

          {activeTab === 'intake' && <InlineIntakeScreen />}

          {activeTab === 'clinic' && <ClinicDashboard />}
        </main>
      </div>
    </PhoneFrame>
  );
}

export default App;
