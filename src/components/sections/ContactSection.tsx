// ============================================================
// AXOM TECH — CONTACT & INQUIRY SECTION
// Clean, streamlined lead generation form & direct contact details.
// ============================================================

import React, { useState } from 'react';
import { Send, Sparkles, Mail, MapPin, CheckCircle2 } from 'lucide-react';
import { LeadFormData } from '@/types/lead';
import { submitLead, validateLeadForm } from '@/lib/leadService';
import { Button } from '../ui/Button';

export interface ContactSectionProps {
  onSuccess: (msg: string) => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onSuccess }) => {
  const [formData, setFormData] = useState<LeadFormData>({
    fullName: '',
    organizationName: '',
    email: '',
    phone: '',
    orgType: 'school',
    primaryInterest: 'education-erp',
    message: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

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
      setIsSubmitted(true);
      onSuccess(result.message);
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

  return (
    <section
      id="contact"
      className="py-10 sm:py-14 md:py-18 bg-tech-gradient abstract-pattern relative overflow-hidden border-t border-outline-variant/20"
    >
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(75,142,255,0.15) 0%, transparent 70%)' }} />

      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Description */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-secondary-container/15 text-secondary border border-secondary-container/30 text-[11px] font-label font-semibold mb-3">
              <Sparkles className="w-3 h-3 text-tertiary" />
              <span>Get in Touch</span>
            </div>

            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-extrabold text-white mb-3 tracking-tight leading-tight">
              Let's Build Something Great Together
            </h2>

            <p className="font-body text-xs sm:text-sm text-on-surface-variant mb-6 leading-relaxed">
              Schedule a platform demo or discuss your custom software requirements with our engineers.
            </p>

            <div className="space-y-3 text-xs font-body text-on-surface-variant/90 border-t border-outline-variant/15 pt-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-surface-container flex items-center justify-center border border-outline-variant/30 text-tertiary flex-shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <span>Assam, India</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-surface-container flex items-center justify-center border border-outline-variant/30 text-secondary flex-shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <span><a href="mailto:contact@axomtech.co.in" className="text-white hover:text-secondary transition-colors font-medium">contact@axomtech.co.in</a></span>
              </div>
            </div>
          </div>

          {/* Right Lead Capture Form */}
          <div className="lg:col-span-7">
            <div className="glass-panel p-5 sm:p-7 md:p-8 rounded-2xl border border-outline-variant/40 shadow-2xl relative">
              {isSubmitted ? (
                <div className="text-center py-8 space-y-3 animate-in fade-in">
                  <div className="w-14 h-14 rounded-full bg-tertiary/20 text-tertiary mx-auto flex items-center justify-center border border-tertiary/40">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h3 className="font-headline text-xl sm:text-2xl font-bold text-white">Inquiry Received!</h3>
                  <p className="font-body text-xs sm:text-sm text-on-surface-variant max-w-sm mx-auto leading-relaxed">
                    Thank you for reaching out. Our engineering team will review your requirements and get in touch within 24 hours.
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setIsSubmitted(false)}
                    className="mt-3"
                  >
                    Send Another Message
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3.5 font-body text-xs sm:text-sm">
                  <h3 className="font-headline text-lg sm:text-xl font-bold text-white mb-2">
                    Request a Demo or Consultation
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                    <div>
                      <label htmlFor="sec-fullName" className="block text-[11px] font-label uppercase tracking-wider text-on-surface-variant mb-1 font-medium">
                        Your Name <span className="text-tertiary">*</span>
                      </label>
                      <input
                        id="sec-fullName"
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
                      <label htmlFor="sec-organizationName" className="block text-[11px] font-label uppercase tracking-wider text-on-surface-variant mb-1 font-medium">
                        Organization Name <span className="text-tertiary">*</span>
                      </label>
                      <input
                        id="sec-organizationName"
                        name="organizationName"
                        type="text"
                        value={formData.organizationName}
                        onChange={handleChange}
                        placeholder="e.g. Valley High School"
                        className="w-full bg-surface-container border border-outline-variant/40 rounded-xl px-3.5 py-2 text-white placeholder-on-surface-variant/40 focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-all text-xs sm:text-sm"
                      />
                      {errors.organizationName && <p className="text-red-400 text-[11px] mt-1">{errors.organizationName}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                    <div>
                      <label htmlFor="sec-email" className="block text-[11px] font-label uppercase tracking-wider text-on-surface-variant mb-1 font-medium">
                        Email Address <span className="text-tertiary">*</span>
                      </label>
                      <input
                        id="sec-email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="principal@school.edu.in"
                        className="w-full bg-surface-container border border-outline-variant/40 rounded-xl px-3.5 py-2 text-white placeholder-on-surface-variant/40 focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-all text-xs sm:text-sm"
                      />
                      {errors.email && <p className="text-red-400 text-[11px] mt-1">{errors.email}</p>}
                    </div>

                    <div>
                      <label htmlFor="sec-phone" className="block text-[11px] font-label uppercase tracking-wider text-on-surface-variant mb-1 font-medium">
                        Phone Number <span className="text-tertiary">*</span>
                      </label>
                      <input
                        id="sec-phone"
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
                      <label htmlFor="sec-orgType" className="block text-[11px] font-label uppercase tracking-wider text-on-surface-variant mb-1 font-medium">
                        Organization Type
                      </label>
                      <select
                        id="sec-orgType"
                        name="orgType"
                        value={formData.orgType}
                        onChange={handleChange}
                        className="w-full bg-surface-container border border-outline-variant/40 rounded-xl px-3.5 py-2 text-white focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-all text-xs sm:text-sm"
                      >
                        <option value="school">School (K-12)</option>
                        <option value="college">College / Institution</option>
                        <option value="university">University</option>
                        <option value="sme">Business / SME</option>
                        <option value="enterprise">Enterprise</option>
                        <option value="other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="sec-primaryInterest" className="block text-[11px] font-label uppercase tracking-wider text-on-surface-variant mb-1 font-medium">
                        Solution Interested In
                      </label>
                      <select
                        id="sec-primaryInterest"
                        name="primaryInterest"
                        value={formData.primaryInterest}
                        onChange={handleChange}
                        className="w-full bg-surface-container border border-outline-variant/40 rounded-xl px-3.5 py-2 text-white focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-all text-xs sm:text-sm"
                      >
                        <option value="education-erp">Education CRM / ERP</option>
                        <option value="web-development">Web / Portal Development</option>
                        <option value="mobile-app">Mobile Applications</option>
                        <option value="custom-software">Custom Software Dev</option>
                        <option value="ui-ux">UI/UX Design Systems</option>
                        <option value="digital-transformation">Cloud Migration</option>
                        <option value="general-consulting">General Consultation</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="sec-message" className="block text-[11px] font-label uppercase tracking-wider text-on-surface-variant mb-1 font-medium">
                      Project Brief <span className="text-tertiary">*</span>
                    </label>
                    <textarea
                      id="sec-message"
                      name="message"
                      rows={2}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us what challenges you want to solve..."
                      className="w-full bg-surface-container border border-outline-variant/40 rounded-xl px-3.5 py-2 text-white placeholder-on-surface-variant/40 focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-all resize-none text-xs sm:text-sm"
                    />
                    {errors.message && <p className="text-red-400 text-[11px] mt-1">{errors.message}</p>}
                  </div>

                  <div className="pt-1">
                    <Button
                      type="submit"
                      variant="primary"
                      size="md"
                      isLoading={isSubmitting}
                      className="w-full justify-center"
                      rightIcon={<Send className="w-4 h-4" />}
                    >
                      Submit Inquiry
                    </Button>
                  </div>
                </form>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
