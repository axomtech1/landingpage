export type OrganizationType =
  | 'school'
  | 'college'
  | 'university'
  | 'sme'
  | 'enterprise'
  | 'other';

export type ServiceInterest =
  | 'education-erp'
  | 'web-development'
  | 'mobile-app'
  | 'custom-software'
  | 'ui-ux'
  | 'digital-transformation'
  | 'general-consulting';

export interface LeadFormData {
  fullName: string;
  organizationName: string;
  email: string;
  phone: string;
  orgType: OrganizationType;
  primaryInterest: ServiceInterest;
  selectedModules?: string[];
  message: string;
}

export interface LeadSubmissionResult {
  success: boolean;
  message: string;
  leadId?: string;
  errors?: Record<string, string>;
}
