import { ModuleCategory } from '../types/product';

export const EDUCATION_CATEGORIES: ModuleCategory[] = [
  {
    id: 'admin',
    title: 'Administration',
    subtitle: 'Institutional workflows & records',
    iconName: 'ShieldCheck',
    modules: [
      {
        id: 'admissions',
        name: 'Admissions & Enrollment',
        description: 'Digital inquiry forms, merit lists, document verification, and instant enrollment.',
        category: 'admin',
        isKey: true,
      },
      {
        id: 'students',
        name: 'Student 360° Profiles',
        description: 'Complete academic records, history, emergency contacts, and KYC tracking.',
        category: 'admin',
        isKey: true,
      },
      {
        id: 'attendance',
        name: 'Smart Attendance',
        description: 'App, biometric & RFID roll calls with automated instant guardian alerts.',
        category: 'admin',
        isKey: true,
      },
      {
        id: 'staff',
        name: 'Staff & Faculty Management',
        description: 'Workload allocation, payroll, leave management, and faculty records.',
        category: 'admin',
      },
    ],
  },
  {
    id: 'academic',
    title: 'Academics',
    subtitle: 'Classes, exams & grading',
    iconName: 'GraduationCap',
    modules: [
      {
        id: 'exams',
        name: 'Exams & Hall Tickets',
        description: 'Date sheets, seating plans, admit cards, and invigilation rosters.',
        category: 'academic',
        isKey: true,
      },
      {
        id: 'results',
        name: 'Grading & Report Cards',
        description: 'Customizable grading (CBSE, SEBA, AHSEC) and digital report cards.',
        category: 'academic',
        isKey: true,
      },
      {
        id: 'timetable',
        name: 'Timetable Scheduler',
        description: 'Conflict-free period scheduling and proxy teacher assignments.',
        category: 'academic',
      },
    ],
  },
  {
    id: 'finance',
    title: 'Finance & Fees',
    subtitle: 'Automated fee collections & accounting',
    iconName: 'Wallet',
    modules: [
      {
        id: 'fees',
        name: 'Automated Fee Management',
        description: 'Custom fee heads, installment structures, and fine automation.',
        category: 'finance',
        isKey: true,
      },
      {
        id: 'online-pay',
        name: 'Online Payment Gateway',
        description: 'UPI, cards, and netbanking with instant receipt generation.',
        category: 'finance',
        isKey: true,
      },
      {
        id: 'ledger',
        name: 'Cashbook & Ledgers',
        description: 'Daily collection logs, pending dues tracking, and Tally/Excel export.',
        category: 'finance',
      },
    ],
  },
  {
    id: 'communication',
    title: 'Communication',
    subtitle: 'Parent portal & multi-channel alerts',
    iconName: 'MessageSquareShare',
    modules: [
      {
        id: 'sms-alerts',
        name: 'WhatsApp & SMS Alerts',
        description: 'Automated fee reminders, attendance notices, and circulars.',
        category: 'communication',
        isKey: true,
      },
      {
        id: 'parent-portal',
        name: 'Parent / Guardian Portal',
        description: 'Mobile-ready portal for real-time progress, attendance, and receipts.',
        category: 'communication',
        isKey: true,
      },
      {
        id: 'website-sync',
        name: 'Website Integration',
        description: 'Sync notice boards and circulars directly to your public school website.',
        category: 'communication',
      },
    ],
  },
  {
    id: 'analytics',
    title: 'Analytics',
    subtitle: 'Executive dashboards & reports',
    iconName: 'BarChart3',
    modules: [
      {
        id: 'executive-dash',
        name: 'Executive Dashboard',
        description: 'Real-time KPIs on enrollments, daily cashflow, and attendance.',
        category: 'analytics',
        isKey: true,
      },
      {
        id: 'reports',
        name: 'Compliance & Audit Reports',
        description: 'Exportable compliance reports in 1-click PDF and Excel formats.',
        category: 'analytics',
        isKey: true,
      },
    ],
  },
];
