import { ServiceOffering } from '../types/product';

export const DIGITAL_SERVICES: ServiceOffering[] = [
  {
    id: 'web-development',
    title: 'Web Platforms & Portals',
    shortDesc: 'Fast, modern, and SEO-optimized institutional and corporate websites built for high engagement.',
    icon: 'Globe',
    deliverables: [
      'School & College Portals',
      'Corporate & Brand Websites',
      'Custom Web Applications',
      'High-Conversion Landing Pages',
    ],
  },
  {
    id: 'mobile-app',
    title: 'Mobile App Engineering',
    shortDesc: 'Cross-platform iOS and Android apps providing seamless mobile experiences for students, staff, and clients.',
    icon: 'Smartphone',
    deliverables: [
      'Parent & Student Mobile Apps',
      'Business Workflow & Field Apps',
      'Real-time Push Notifications',
      'Offline-First Data Sync',
    ],
  },
  {
    id: 'custom-software',
    title: 'Custom Enterprise Software',
    shortDesc: 'Tailored systems built around your specific workflow, eliminating manual bottlenecks.',
    icon: 'Terminal',
    deliverables: [
      'Automated Workflow Engines',
      'Internal Management Portals',
      'Custom Analytics & Dashboards',
      'Secure Database Architectures',
    ],
  },
  {
    id: 'ui-ux',
    title: 'UI/UX Design Systems',
    shortDesc: 'Intuitive, accessible, and modern user interfaces crafted for clarity and effortless navigation.',
    icon: 'Palette',
    deliverables: [
      'Interactive Product Prototypes',
      'Modern Design Systems',
      'SaaS & Admin UI Kits',
      'Usability Audits & Redesigns',
    ],
  },
  {
    id: 'digital-transformation',
    title: 'Cloud & Digital Migration',
    shortDesc: 'Transition seamlessly from legacy spreadsheets and paper archives to unified cloud workflows.',
    icon: 'Cpu',
    deliverables: [
      'Spreadsheet to Cloud Migration',
      'Legacy Database Modernization',
      'Third-Party API Integrations',
      'Role-Based Cloud Security',
    ],
  },
];
