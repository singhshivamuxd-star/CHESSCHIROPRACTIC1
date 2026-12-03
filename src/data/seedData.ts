import type {
  Appointment,
  ClinicInfo,
  ServiceItem,
  Testimonial,
} from '../types/clinic';

export const CLINIC_INFO: ClinicInfo = {
  name: 'Chess Chiropractic',
  tagline: 'Precision Chiropractic Care & 24/7 DOT Physicals in Oakland Park.',
  doctorName: 'Dr. Zachary S. Chess',
  doctorCredentials: 'Palmer College of Chiropractic Alumnus • FMCSA Certified Medical Examiner',
  almaMater: 'Palmer College of Chiropractic Alumnus',
  address: '1655 East Oakland Park BLVD, 2nd Floor, Oakland Park, FL 33304',
  shortAddress: '1655 E Oakland Park Blvd, 2nd Floor',
  phone: '(954) 361-4290',
  phoneHref: 'tel:+19543614290',
  email: 'Chess@chesschiropractic.com',
  hours: [
    { days: 'Standard Clinic Hours', time: '8:00 AM – 6:00 PM' },
    { days: '24/7 DOT Physicals', time: '6:00 PM – 8:00 AM (By Appt)' },
    { days: 'Weekend DOT Urgent', time: '24/7 By Appointment' },
  ],
};

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'srv-dot-physical',
    title: '24/7 DOT Physical Exam',
    category: 'DOT',
    duration: '30 mins',
    price: '$95',
    badge: '24/7 Available',
    description:
      "FMCSA-certified commercial driver medical examination with same-day Medical Examiner's Certificate.",
    icon: 'Truck',
  },
  {
    id: 'srv-gonstead',
    title: 'Full Spine Gonstead Adjustment',
    category: 'Chiropractic',
    duration: '30 mins',
    price: '$75',
    badge: 'Most Popular',
    description:
      'Precision biomechanical spinal analysis and targeted structural correction using the gold-standard Gonstead technique.',
    icon: 'Activity',
  },
  {
    id: 'srv-extremity',
    title: 'Extremity Adjustments',
    category: 'Chiropractic',
    duration: '25 mins',
    price: '$65',
    description:
      'Targeted joint mobilization for shoulders, elbows, wrists, hips, knees, and ankles.',
    icon: 'Bone',
  },
  {
    id: 'srv-orthotics',
    title: 'Custom Orthotic Assessment & Fitting',
    category: 'Orthotics',
    duration: '45 mins',
    price: '$220',
    description:
      '3D gait and arch evaluation to build custom-molded corrective insoles for posture and foot pain relief.',
    icon: 'Footprints',
  },
  {
    id: 'srv-cryotherapy',
    title: 'Localized Cryotherapy',
    category: 'Therapy',
    duration: '20 mins',
    price: '$45',
    description:
      'Targeted cold therapy to rapidly reduce acute inflammation, nerve irritation, and post-injury swelling.',
    icon: 'Snowflake',
  },
  {
    id: 'srv-thermotherapy',
    title: 'Thermotherapy & Massage Therapy',
    category: 'Therapy',
    duration: '45 mins',
    price: '$85',
    description:
      'Deep heat relaxation paired with therapeutic soft-tissue massage to release chronic muscle tension.',
    icon: 'Flame',
  },
];

export const SEED_APPOINTMENTS: Appointment[] = [
  {
    id: 'APT-101',
    patientName: 'Marcus Vance',
    patientEmail: 'm.vance@atlanticfreight.com',
    patientPhone: '(954) 555-0142',
    serviceId: 'srv-dot-physical',
    serviceTitle: '24/7 DOT Physical Exam',
    dateLabel: 'Today',
    timeSlot: '2:00 PM',
    hoursType: 'Standard Hours',
    status: 'Intake Completed',
    notes: 'CDL Class A renewal, wears corrective lenses.',
    intakeForm: {
      id: 'INT-101',
      appointmentId: 'APT-101',
      submittedAt: '2026-12-03T13:10:00.000Z',
      painLevel: 1,
      symptoms: ['None - Routine DOT Exam'],
      usesCorrectiveLenses: true,
      bloodPressureMeds: false,
      additionalNotes: 'CDL Class A renewal, wears corrective lenses.',
      idFileName: 'marcus-vance-cdl.png',
      consentSigned: true,
    },
  },
  {
    id: 'APT-102',
    patientName: 'Elena Rostova',
    patientEmail: 'elena.rostova@example.com',
    patientPhone: '(954) 555-0188',
    serviceId: 'srv-gonstead',
    serviceTitle: 'Full Spine Gonstead Adjustment',
    dateLabel: 'Today',
    timeSlot: '4:30 PM',
    hoursType: 'Standard Hours',
    status: 'Intake Pending',
    notes: 'Lower back stiffness after long commute.',
  },
  {
    id: 'APT-103',
    patientName: 'Darnell Brooks',
    patientEmail: 'dbrooks@sunshinecarriers.net',
    patientPhone: '(954) 555-0165',
    serviceId: 'srv-dot-physical',
    serviceTitle: '24/7 DOT Physical Exam',
    dateLabel: 'Today',
    timeSlot: '9:30 PM',
    hoursType: '24/7 After-Hours',
    status: 'Intake Completed',
    notes: 'Overnight freight driver, arriving from I-95.',
    intakeForm: {
      id: 'INT-103',
      appointmentId: 'APT-103',
      submittedAt: '2026-12-03T18:20:00.000Z',
      painLevel: 2,
      symptoms: ['None - Routine DOT Exam', 'Lower Back'],
      usesCorrectiveLenses: false,
      bloodPressureMeds: true,
      additionalNotes: 'Overnight freight driver, arriving from I-95. Takes Lisinopril 10mg.',
      idFileName: 'darnell-brooks-cdl.jpg',
      consentSigned: true,
    },
  },
  {
    id: 'APT-104',
    patientName: 'Sofia Martinez',
    patientEmail: 'sofia.martinez@example.com',
    patientPhone: '(954) 555-0129',
    serviceId: 'srv-orthotics',
    serviceTitle: 'Custom Orthotic Assessment & Fitting',
    dateLabel: 'Tomorrow',
    timeSlot: '10:00 AM',
    hoursType: 'Standard Hours',
    status: 'Confirmed',
    notes: 'Plantar fasciitis runner.',
    intakeForm: {
      id: 'INT-104',
      appointmentId: 'APT-104',
      submittedAt: '2026-12-02T16:45:00.000Z',
      painLevel: 4,
      symptoms: ['Lower Back'],
      usesCorrectiveLenses: false,
      bloodPressureMeds: false,
      additionalNotes: 'Plantar fasciitis runner preparing for half marathon.',
      consentSigned: true,
    },
  },
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: 'test-1',
    author: 'Carlos M.',
    role: 'Commercial Truck Driver',
    rating: 5,
    quote:
      'Booked a 10 PM DOT physical on a Tuesday when every other clinic in Broward County was closed. Dr. Chess had me in, examined, and back on the road with my medical card in 35 minutes.',
    serviceTag: '24/7 DOT Physical Exam',
  },
  {
    id: 'test-2',
    author: 'Rebecca T.',
    role: 'Oakland Park Resident',
    rating: 5,
    quote:
      "Dr. Chess's Gonstead adjustments fixed lower back pain I had struggled with for three years. No guesswork—just thorough assessment and real relief.",
    serviceTag: 'Full Spine Gonstead Adjustment',
  },
  {
    id: 'test-3',
    author: 'Devon K.',
    role: 'Fleet Coordinator',
    rating: 5,
    quote:
      'We send all our local drivers to Chess Chiropractic on Oakland Park Blvd. The 24/7 appointment flexibility keeps our trucks compliant without losing shift hours.',
    serviceTag: '24/7 DOT Compliance',
  },
];

export const DATE_OPTIONS: { label: string; sublabel: string }[] = [
  { label: 'Today', sublabel: 'Same-Day' },
  { label: 'Tomorrow', sublabel: 'Next Day' },
  { label: 'Upcoming', sublabel: 'Later This Week' },
];

export const STANDARD_TIME_SLOTS: string[] = [
  '8:30 AM',
  '10:00 AM',
  '11:30 AM',
  '2:00 PM',
  '3:30 PM',
  '4:30 PM',
  '5:30 PM',
];

export const AFTER_HOURS_TIME_SLOTS: string[] = [
  '6:30 PM',
  '8:00 PM',
  '9:30 PM',
  '11:00 PM',
  '1:00 AM',
  '4:30 AM',
  '6:30 AM',
];
