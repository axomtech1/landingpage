import { LeadFormData, LeadSubmissionResult } from '../types/lead';

/**
 * Validates lead form data before submission.
 */
export function validateLeadForm(data: LeadFormData): Record<string, string> {
  const errors: Record<string, string> = {};

  if (!data.fullName.trim()) {
    errors.fullName = 'Please provide your full name.';
  }

  if (!data.organizationName.trim()) {
    errors.organizationName = 'Please enter your organization or institution name.';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!data.email.trim()) {
    errors.email = 'Please provide your work email.';
  } else if (!emailRegex.test(data.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  const phoneDigits = data.phone.replace(/[^0-9+]/g, '');
  if (!data.phone.trim()) {
    errors.phone = 'Please provide your contact number.';
  } else if (phoneDigits.length < 10) {
    errors.phone = 'Please enter a valid contact number (at least 10 digits).';
  }

  if (!data.message.trim()) {
    errors.message = 'Please provide a short message or project brief.';
  }

  return errors;
}

/**
 * Submits lead data through a service abstraction.
 * Ready for future integration with Supabase, CRM, or backend API.
 */
export async function submitLead(data: LeadFormData): Promise<LeadSubmissionResult> {
  const validationErrors = validateLeadForm(data);
  if (Object.keys(validationErrors).length > 0) {
    return {
      success: false,
      message: 'Please resolve the highlighted form errors.',
      errors: validationErrors,
    };
  }

  try {
    // In future: connect directly to Supabase or API endpoint:
    // const res = await fetch('/api/leads', { method: 'POST', body: JSON.stringify(data) });
    
    // Simulate real network delay:
    await new Promise((resolve) => setTimeout(resolve, 800));

    const generatedId = 'LEAD-' + Math.random().toString(36).substring(2, 9).toUpperCase();

    // Persist locally for session preview if needed
    try {
      const existing = JSON.parse(localStorage.getItem('axom_leads') || '[]');
      existing.push({ ...data, id: generatedId, timestamp: new Date().toISOString() });
      localStorage.setItem('axom_leads', JSON.stringify(existing));
    } catch {
      // Ignore local storage quota error in restricted environments
    }

    return {
      success: true,
      message: 'Thank you! Your request has been received. Our team will get in touch with you shortly.',
      leadId: generatedId,
    };
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : 'An unexpected error occurred. Please try again.',
    };
  }
}
