import React, { useState, useEffect } from 'react';
import { X, Send, Sparkles, ArrowLeft } from 'lucide-react';
import { LeadFormData, ServiceInterest } from '@/types/lead';
import { submitLead, validateLeadForm } from '@/lib/leadService';
import { Button } from './Button';

export interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultInterest?: ServiceInterest;
  onSuccess?: (message: string) => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({
  isOpen,
  onClose,
  defaultInterest = 'education-erp',
  onSuccess,
}) => {
  const [formData, setFormData] = useState<LeadFormData>({
    fullName: '',
    organizationName: '',
    email: '',
    phone: '',
    orgType: 'school',
    primaryInterest: defaultInterest,
    message: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setFormData((prev) => ({ ...prev, primaryInterest: defaultInterest }));
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      setErrors({});
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, defaultInterest, onClose]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateLeadForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    const result = await submitLead(formData);
    setIsSubmitting(false);

    if (result.success) {
      onClose();
      if (onSuccess) {
        onSuccess(result.message);
      }
      setFormData({
        fullName: '',
        organizationName: '',
        email: '',
        phone: '',
        orgType: 'school',
        primaryInterest: 'education-erp',
        message: '',
      });
    } else {
      if (result.errors) {
        setErrors(result.errors);
      }
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-4 transition-opacity duration-300 overflow-hidden"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="glass-panel w-full sm:max-w-xl max-h-[92vh] sm:max-h-[88vh] rounded-t-2xl sm:rounded-2xl border border-outline-variant/40 shadow-2xl relative flex flex-col animate-in slide-in-from-bottom-6 sm:slide-in-from-bottom-2 duration-200 overflow-hidden bg-surface-container-low">
        
        {/* Sticky Header with prominent Back / Close Button */}
        <div className="px-5 sm:px-7 py-3.5 sm:py-4 border-b border-outline-variant/20 flex items-center justify-between bg-surface-container/90 backdrop-blur-md flex-shrink-0 z-10">
          <div className="flex items-center gap-2.5">
            <button
              onClick={onClose}
              className="sm:hidden w-8 h-8 rounded-full bg-surface-container-high border border-outline-variant/40 flex items-center justify-center text-on-surface hover:text-white"
              aria-label="Back"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-tertiary" />
                <span className="font-headline text-base sm:text-lg font-bold text-white tracking-tight" id="contact-modal-title">
                  Request a Demo
                </span>
              </div>
              <span className="text-[11px] text-on-surface-variant font-body hidden sm:inline">
                We'll reach out to schedule a live walkthrough
              </span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-surface-container-high hover:bg-surface-variant border border-outline-variant/40 flex items-center justify-center text-on-surface hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-secondary/50"
            aria-label="Close dialog"
          >
            <X className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>

        {/* Scrollable Form Body */}
        <div className="overflow-y-auto px-5 sm:px-7 py-4 sm:py-5 flex-1 overscroll-contain">
          <form id="contact-modal-form" onSubmit={handleSubmit} className="space-y-3.5 font-body text-xs sm:text-sm">
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              <div>
                <label htmlFor="modal-fullName" className="block text-[11px] font-label uppercase tracking-wider text-on-surface-variant mb-1 font-medium">
                  Your Name <span className="text-tertiary">*</span>
                </label>
                <input
                  id="modal-fullName"
                  name="fullName"
                  type="text"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="e.g. Rahul Borah"
                  className="w-full bg-surface-container border border-outline-variant/40 rounded-xl px-3.5 py-2 text-white placeholder-on-surface-variant/40 focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-all text-xs sm:text-sm"
                />
                {errors.fullName && <p className="text-red-400 text-[11px] mt-1">{errors.fullName}</p>}
              </div>

              <div>
                <label htmlFor="modal-organizationName" className="block text-[11px] font-label uppercase tracking-wider text-on-surface-variant mb-1 font-medium">
                  Organization / School <span className="text-tertiary">*</span>
                </label>
                <input
                  id="modal-organizationName"
                  name="organizationName"
                  type="text"
                  value={formData.organizationName}
                  onChange={handleChange}
                  placeholder="e.g. Guwahati Academy"
                  className="w-full bg-surface-container border border-outline-variant/40 rounded-xl px-3.5 py-2 text-white placeholder-on-surface-variant/40 focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-all text-xs sm:text-sm"
                />
                {errors.organizationName && <p className="text-red-400 text-[11px] mt-1">{errors.organizationName}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              <div>
                <label htmlFor="modal-email" className="block text-[11px] font-label uppercase tracking-wider text-on-surface-variant mb-1 font-medium">
                  Work Email <span className="text-tertiary">*</span>
                </label>
                <input
                  id="modal-email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="admin@institution.edu.in"
                  className="w-full bg-surface-container border border-outline-variant/40 rounded-xl px-3.5 py-2 text-white placeholder-on-surface-variant/40 focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-all text-xs sm:text-sm"
                />
                {errors.email && <p className="text-red-400 text-[11px] mt-1">{errors.email}</p>}
              </div>

              <div>
                <label htmlFor="modal-phone" className="block text-[11px] font-label uppercase tracking-wider text-on-surface-variant mb-1 font-medium">
                  Phone Number <span className="text-tertiary">*</span>
                </label>
                <input
                  id="modal-phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+91 98765 43210"
                  className="w-full bg-surface-container border border-outline-variant/40 rounded-xl px-3.5 py-2 text-white placeholder-on-surface-variant/40 focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-all text-xs sm:text-sm"
                />
                {errors.phone && <p className="text-red-400 text-[11px] mt-1">{errors.phone}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              <div>
                <label htmlFor="modal-orgType" className="block text-[11px] font-label uppercase tracking-wider text-on-surface-variant mb-1 font-medium">
                  Organization Type
                </label>
                <select
                  id="modal-orgType"
                  name="orgType"
                  value={formData.orgType}
                  onChange={handleChange}
                  className="w-full bg-surface-container border border-outline-variant/40 rounded-xl px-3.5 py-2 text-white focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-all text-xs sm:text-sm"
                >
                  <option value="school">School (K-12)</option>
                  <option value="college">College / Junior College</option>
                  <option value="university">University</option>
                  <option value="sme">Business / SME</option>
                  <option value="enterprise">Enterprise</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label htmlFor="modal-primaryInterest" className="block text-[11px] font-label uppercase tracking-wider text-on-surface-variant mb-1 font-medium">
                  Solution Needed
                </label>
                <select
                  id="modal-primaryInterest"
                  name="primaryInterest"
                  value={formData.primaryInterest}
                  onChange={handleChange}
                  className="w-full bg-surface-container border border-outline-variant/40 rounded-xl px-3.5 py-2 text-white focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-all text-xs sm:text-sm"
                >
                  <option value="education-erp">Education CRM / ERP Platform</option>
                  <option value="web-development">Website / Web Portal Development</option>
                  <option value="mobile-app">Mobile App Development</option>
                  <option value="custom-software">Custom Software Engineering</option>
                  <option value="ui-ux">UI/UX Design Systems</option>
                  <option value="digital-transformation">Cloud & Digital Migration</option>
                  <option value="general-consulting">General Inquiry</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="modal-message" className="block text-[11px] font-label uppercase tracking-wider text-on-surface-variant mb-1 font-medium">
                Requirements / Brief <span className="text-tertiary">*</span>
              </label>
              <textarea
                id="modal-message"
                name="message"
                rows={2}
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell us what modules you need or current challenges..."
                className="w-full bg-surface-container border border-outline-variant/40 rounded-xl px-3.5 py-2 text-white placeholder-on-surface-variant/40 focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-all resize-none text-xs sm:text-sm"
              />
              {errors.message && <p className="text-red-400 text-[11px] mt-1">{errors.message}</p>}
            </div>

          </form>
        </div>

        {/* Sticky Footer Actions */}
        <div className="px-5 sm:px-7 py-3 border-t border-outline-variant/20 flex items-center justify-between gap-3 bg-surface-container-high/95 backdrop-blur-md flex-shrink-0">
          <Button type="button" variant="ghost" size="sm" onClick={onClose}>
            Back / Cancel
          </Button>
          <Button
            type="submit"
            form="contact-modal-form"
            variant="primary"
            size="sm"
            isLoading={isSubmitting}
            rightIcon={<Send className="w-3.5 h-3.5" />}
          >
            Submit Request
          </Button>
        </div>

      </div>
    </div>
  );
};
