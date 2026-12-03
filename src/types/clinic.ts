export type ViewMode = 'patient' | 'clinic-demo';

export type ServiceCategory =
  | 'All'
  | 'DOT'
  | 'Chiropractic'
  | 'Therapy'
  | 'Orthotics';

export interface ServiceItem {
  id: string;
  title: string;
  category: Exclude<ServiceCategory, 'All'>;
  duration: string;
  price: string;
  badge?: string;
  description: string;
  icon: string;
}

export type AppointmentHoursType = 'Standard Hours' | '24/7 After-Hours';

export type AppointmentStatus =
  | 'Intake Pending'
  | 'Intake Completed'
  | 'Confirmed'
  | 'Completed';

export interface IntakeForm {
  id: string;
  appointmentId: string;
  submittedAt: string;
  painLevel: number;
  symptoms: string[];
  usesCorrectiveLenses: boolean;
  bloodPressureMeds: boolean;
  additionalNotes: string;
  idFileName?: string;
  idPreviewUrl?: string;
  consentSigned: boolean;
}

export interface Appointment {
  id: string;
  patientName: string;
  patientEmail: string;
  patientPhone: string;
  serviceId: string;
  serviceTitle: string;
  dateLabel: string;
  timeSlot: string;
  hoursType: AppointmentHoursType;
  status: AppointmentStatus;
  notes?: string;
  intakeForm?: IntakeForm;
}

export interface Testimonial {
  id: string;
  author: string;
  role: string;
  rating: number;
  quote: string;
  serviceTag: string;
}

export interface ClinicInfo {
  name: string;
  tagline: string;
  doctorName: string;
  doctorCredentials: string;
  almaMater: string;
  address: string;
  shortAddress: string;
  phone: string;
  phoneHref: string;
  email: string;
  hours: {
    days: string;
    time: string;
  }[];
}
