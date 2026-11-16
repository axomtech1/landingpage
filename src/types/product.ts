export interface ModuleItem {
  id: string;
  name: string;
  description: string;
  category: 'admin' | 'academic' | 'finance' | 'communication' | 'analytics';
  isKey?: boolean;
}

export interface ModuleCategory {
  id: string;
  title: string;
  subtitle: string;
  iconName: string;
  modules: ModuleItem[];
}

export interface ServiceOffering {
  id: string;
  title: string;
  shortDesc: string;
  icon: string;
  deliverables: string[];
}

export interface ProcessMilestone {
  step: string;
  title: string;
  description: string;
  tagline: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  specialization: string;
  photoUrl: string;
  avatarUrl: string;
}
