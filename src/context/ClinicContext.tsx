import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import {
  CLINIC_INFO,
  SEED_APPOINTMENTS,
  SERVICES_DATA,
  TESTIMONIALS_DATA,
} from '../data/seedData';
import type {
  Appointment,
  AppointmentHoursType,
  AppointmentStatus,
  ClinicInfo,
  IntakeForm,
  ServiceItem,
  Testimonial,
  ViewMode,
} from '../types/clinic';

const STORAGE_KEYS = {
  APPOINTMENTS: 'chess_chiro_appointments_v2',
  VIEW_MODE: 'chess_chiro_view_mode_v2',
  NEWSLETTER: 'chess_chiro_newsletter_v2',
  CHECKED_SERVICES: 'chess_chiro_checked_services_v1',
} as const;

export interface CreateAppointmentInput {
  patientName: string;
  patientEmail: string;
  patientPhone: string;
  serviceId: string;
  dateLabel: string;
  timeSlot: string;
  hoursType: AppointmentHoursType;
  notes?: string;
}

export interface SubmitIntakeInput {
  appointmentId: string;
  painLevel: number;
  symptoms: string[];
  usesCorrectiveLenses: boolean;
  bloodPressureMeds: boolean;
  additionalNotes: string;
  idFileName?: string;
  idPreviewUrl?: string;
  consentSigned: boolean;
}

interface ClinicContextValue {
  clinicInfo: ClinicInfo;
  services: ServiceItem[];
  testimonials: Testimonial[];
  appointments: Appointment[];
  newsletterEmails: string[];
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
  isBookingOpen: boolean;
  preselectedServiceId: string | null;
  openBookingModal: (serviceId?: string) => void;
  closeBookingModal: () => void;
  isIntakeOpen: boolean;
  activeIntakeAppointmentId: string | null;
  openIntakeModal: (appointmentId?: string) => void;
  closeIntakeModal: () => void;
  isProfileOpen: boolean;
  openProfileModal: () => void;
  closeProfileModal: () => void;
  checkedServiceIds: string[];
  toggleServiceCheck: (serviceId: string) => void;
  isSlotAvailable: (dateLabel: string, timeSlot: string) => boolean;
  createAppointment: (input: CreateAppointmentInput) => Appointment;
  submitIntakeForm: (input: SubmitIntakeInput) => IntakeForm;
  updateAppointmentStatus: (appointmentId: string, status: AppointmentStatus) => void;
  subscribeNewsletter: (email: string) => { ok: boolean; message: string };
  resetDemoData: () => void;
}

const ClinicContext = createContext<ClinicContextValue | undefined>(undefined);

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function ClinicProvider({ children }: { children: ReactNode }) {
  const [appointments, setAppointments] = useState<Appointment[]>(() =>
    readStorage<Appointment[]>(STORAGE_KEYS.APPOINTMENTS, SEED_APPOINTMENTS)
  );
  const [viewMode, setViewModeState] = useState<ViewMode>(() =>
    readStorage<ViewMode>(STORAGE_KEYS.VIEW_MODE, 'patient')
  );
  const [newsletterEmails, setNewsletterEmails] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.NEWSLETTER, [])
  );
  const [checkedServiceIds, setCheckedServiceIds] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.CHECKED_SERVICES, [
      'srv-gonstead',
      'srv-extremity',
    ])
  );

  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [preselectedServiceId, setPreselectedServiceId] = useState<string | null>(null);
  const [isIntakeOpen, setIsIntakeOpen] = useState(false);
  const [activeIntakeAppointmentId, setActiveIntakeAppointmentId] = useState<string | null>(null);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.APPOINTMENTS,
        JSON.stringify(appointments)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [appointments]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.VIEW_MODE,
        JSON.stringify(viewMode)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [viewMode]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.NEWSLETTER,
        JSON.stringify(newsletterEmails)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [newsletterEmails]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.CHECKED_SERVICES,
        JSON.stringify(checkedServiceIds)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [checkedServiceIds]);

  const setViewMode = useCallback((mode: ViewMode) => {
    setViewModeState(mode);
    const container = document.getElementById('phone-scroll-container');
    if (container) {
      container.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const openBookingModal = useCallback((serviceId?: string) => {
    setPreselectedServiceId(serviceId ?? null);
    setIsBookingOpen(true);
  }, []);

  const closeBookingModal = useCallback(() => {
    setIsBookingOpen(false);
    setPreselectedServiceId(null);
  }, []);

  const openIntakeModal = useCallback((appointmentId?: string) => {
    setActiveIntakeAppointmentId(appointmentId ?? null);
    setIsIntakeOpen(true);
  }, []);

  const closeIntakeModal = useCallback(() => {
    setIsIntakeOpen(false);
    setActiveIntakeAppointmentId(null);
  }, []);

  const openProfileModal = useCallback(() => {
    setIsProfileOpen(true);
  }, []);

  const closeProfileModal = useCallback(() => {
    setIsProfileOpen(false);
  }, []);

  const isSlotAvailable = useCallback(
    (dateLabel: string, timeSlot: string): boolean => {
      return !appointments.some(
        (apt) => apt.dateLabel === dateLabel && apt.timeSlot === timeSlot
      );
    },
    [appointments]
  );

  const createAppointment = useCallback(
    (input: CreateAppointmentInput): Appointment => {
      const matchedService = SERVICES_DATA.find((s) => s.id === input.serviceId);
      const numericIds = appointments
        .map((a) => Number.parseInt(a.id.replace('APT-', ''), 10))
        .filter((n) => !Number.isNaN(n));
      const nextNum = numericIds.length > 0 ? Math.max(...numericIds) + 1 : 105;

      const newAppointment: Appointment = {
        id: `APT-${nextNum}`,
        patientName: input.patientName.trim(),
        patientEmail: input.patientEmail.trim(),
        patientPhone: input.patientPhone.trim(),
        serviceId: input.serviceId,
        serviceTitle: matchedService?.title ?? 'Chiropractic Consultation',
        dateLabel: input.dateLabel,
        timeSlot: input.timeSlot,
        hoursType: input.hoursType,
        status: 'Intake Pending',
        notes: input.notes?.trim() || undefined,
      };

      setAppointments((prev) => [newAppointment, ...prev]);
      return newAppointment;
    },
    [appointments]
  );

  const submitIntakeForm = useCallback((input: SubmitIntakeInput): IntakeForm => {
    const newIntake: IntakeForm = {
      id: `INT-${Date.now().toString().slice(-4)}`,
      appointmentId: input.appointmentId,
      submittedAt: new Date().toISOString(),
      painLevel: input.painLevel,
      symptoms: input.symptoms,
      usesCorrectiveLenses: input.usesCorrectiveLenses,
      bloodPressureMeds: input.bloodPressureMeds,
      additionalNotes: input.additionalNotes.trim(),
      idFileName: input.idFileName,
      idPreviewUrl: input.idPreviewUrl,
      consentSigned: input.consentSigned,
    };

    setAppointments((prev) =>
      prev.map((apt) =>
        apt.id === input.appointmentId
          ? {
              ...apt,
              status: 'Intake Completed',
              intakeForm: newIntake,
              notes:
                apt.notes ||
                input.additionalNotes.trim() ||
                apt.notes,
            }
          : apt
      )
    );

    return newIntake;
  }, []);

  const updateAppointmentStatus = useCallback(
    (appointmentId: string, status: AppointmentStatus) => {
      setAppointments((prev) =>
        prev.map((apt) =>
          apt.id === appointmentId ? { ...apt, status } : apt
        )
      );
    },
    []
  );

  const subscribeNewsletter = useCallback(
    (email: string): { ok: boolean; message: string } => {
      const normalized = email.trim().toLowerCase();
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(normalized)) {
        return { ok: false, message: 'Please enter a valid email address.' };
      }
      if (newsletterEmails.includes(normalized)) {
        return { ok: false, message: 'This email is already subscribed.' };
      }
      setNewsletterEmails((prev) => [...prev, normalized]);
      return {
        ok: true,
        message: 'Subscribed! Wellness tips & DOT reminders are on the way.',
      };
    },
    [newsletterEmails]
  );

  const toggleServiceCheck = useCallback((serviceId: string) => {
    setCheckedServiceIds((prev) =>
      prev.includes(serviceId)
        ? prev.filter((id) => id !== serviceId)
        : [...prev, serviceId]
    );
  }, []);

  const resetDemoData = useCallback(() => {
    setAppointments(SEED_APPOINTMENTS);
    setNewsletterEmails([]);
    setCheckedServiceIds(['srv-gonstead', 'srv-extremity']);
    setViewModeState('patient');
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.APPOINTMENTS,
        JSON.stringify(SEED_APPOINTMENTS)
      );
      window.localStorage.removeItem(STORAGE_KEYS.NEWSLETTER);
      window.localStorage.removeItem(STORAGE_KEYS.CHECKED_SERVICES);
      window.localStorage.setItem(STORAGE_KEYS.VIEW_MODE, JSON.stringify('patient'));
    } catch {
      // Ignore storage errors
    }
  }, []);

  return (
    <ClinicContext.Provider
      value={{
        clinicInfo: CLINIC_INFO,
        services: SERVICES_DATA,
        testimonials: TESTIMONIALS_DATA,
        appointments,
        newsletterEmails,
        viewMode,
        setViewMode,
        isBookingOpen,
        preselectedServiceId,
        openBookingModal,
        closeBookingModal,
        isIntakeOpen,
        activeIntakeAppointmentId,
        openIntakeModal,
        closeIntakeModal,
        isProfileOpen,
        openProfileModal,
        closeProfileModal,
        checkedServiceIds,
        toggleServiceCheck,
        isSlotAvailable,
        createAppointment,
        submitIntakeForm,
        updateAppointmentStatus,
        subscribeNewsletter,
        resetDemoData,
      }}
    >
      {children}
    </ClinicContext.Provider>
  );
}

export function useClinic(): ClinicContextValue {
  const ctx = useContext(ClinicContext);
  if (!ctx) {
    throw new Error('useClinic must be used within a ClinicProvider');
  }
  return ctx;
}
