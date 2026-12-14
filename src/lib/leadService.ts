import { LeadFormData } from '../types/lead';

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

  const phoneDigits = data.phone.replace(/\D/g, '');
  if (!data.phone.trim()) {
    errors.phone = 'Please provide your contact number.';
  } else if (!/^\+?[0-9() .-]+$/.test(data.phone.trim()) || phoneDigits.length < 10 || phoneDigits.length > 15) {
    errors.phone = 'Please enter a valid contact number (10 to 15 digits).';
  }

  if (!data.message.trim()) {
    errors.message = 'Please provide a short message or project brief.';
  }

  return errors;
}
