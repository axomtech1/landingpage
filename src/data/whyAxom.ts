export interface WhyPillar {
  id: string;
  title: string;
  description: string;
  icon: string;
  detail?: string;
}

export const WHY_AXOM_PILLARS: WhyPillar[] = [
  {
    id: 'local-understanding',
    title: 'Regional Assam Expertise',
    description: 'Deep contextual understanding of local institutional workflows, compliance, and language needs.',
    icon: 'MapPin',
    detail: 'We build with regional education boards (SEBA, AHSEC, Universities) and local business dynamics in mind.',
  },
  {
    id: 'modular',
    title: 'Modular & Scalable',
    description: 'Start with only the core modules you need today and seamlessly add features as your organization grows.',
    icon: 'Layers',
    detail: 'Pay only for what you use, without expensive forced bundles or bloated software overhead.',
  },
  {
    id: 'modern-ux',
    title: 'Clean, Modern UX',
    description: 'Intuitive, fast interfaces that make daily operations effortless for teachers, staff, and students.',
    icon: 'Sparkles',
    detail: 'Zero steep learning curve. Designed for fast onboarding and mobile-friendly access.',
  },
  {
    id: 'scalable-tech',
    title: 'High-Performance Stack',
    description: 'Cloud-native infrastructure with fast load times, automated daily backups, and strict data security.',
    icon: 'Server',
    detail: 'Role-based access control and bank-grade SSL encryption for complete data protection.',
  },
  {
    id: 'partnership',
    title: 'Dedicated Local Support',
    description: 'Direct, proactive technical assistance, on-site training, and ongoing system maintenance.',
    icon: 'Handshake',
    detail: 'Fast response times with dedicated engineer contacts whenever your team needs help.',
  },
  {
    id: 'real-business',
    title: 'Outcome-Driven Engineering',
    description: 'Practical technology engineered to save hundreds of administrative hours every academic term.',
    icon: 'Briefcase',
    detail: 'Measurable time savings on fee collection, roll call, report cards, and student records.',
  },
];
