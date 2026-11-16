// ============================================================
// AXOM TECH — EDUCATION CRM/ERP SECTION
// Modular showcase with interactive category tabs, selectable modules,
// expandable details on click, and live preview.
// ============================================================

import React, { useState } from 'react';
import {
  ShieldCheck,
  GraduationCap,
  Wallet,
  MessageSquareShare,
  BarChart3,
  CheckCircle2,
  ArrowRight,
  Layers,
  ChevronDown,
  ChevronUp,
  Info,
} from 'lucide-react';
import { EDUCATION_CATEGORIES } from '@/data/products';
import { SectionHeading } from '../ui/SectionHeading';
import { Button } from '../ui/Button';

export interface EducationERPProps {
  onRequestDemo: (modules?: string[]) => void;
}

export const EducationERP: React.FC<EducationERPProps> = ({ onRequestDemo }) => {
  const [activeCategory, setActiveCategory] = useState('admin');
  const [selectedModules, setSelectedModules] = useState<string[]>([
    'admissions',
    'students',
    'attendance',
    'fees',
    'online-pay',
    'exams',
    'sms-alerts',
  ]);
  const [expandedDetails, setExpandedDetails] = useState(false);

  const toggleModule = (id: string) => {
    setSelectedModules((prev) =>
      prev.includes(id) ? prev.filter((m) => m !== id) : [...prev, id]
    );
  };

  const getCategoryIcon = (id: string) => {
    switch (id) {
      case 'admin':
        return <ShieldCheck className="w-3.5 h-3.5" />;
      case 'academic':
        return <GraduationCap className="w-3.5 h-3.5" />;
      case 'finance':
        return <Wallet className="w-3.5 h-3.5" />;
      case 'communication':
        return <MessageSquareShare className="w-3.5 h-3.5" />;
      case 'analytics':
        return <BarChart3 className="w-3.5 h-3.5" />;
      default:
        return <Layers className="w-3.5 h-3.5" />;
    }
  };

  const currentCategoryData =
    EDUCATION_CATEGORIES.find((c) => c.id === activeCategory) || EDUCATION_CATEGORIES[0];

  return (
    <section className="py-8 sm:py-12 md:py-16 relative overflow-hidden bg-surface" id="products">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 -left-32 w-80 h-80 bg-secondary-container/10 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-80 h-80 bg-tertiary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop relative z-10">
        
        {/* Section Heading */}
        <SectionHeading
          badgeText="Flagship Product"
          badgeVariant="secondary"
          title="Education Management Platform"
          subtitle="A modular ERP & CRM engineered to streamline admissions, automate fees, track attendance, and empower educators."
        />

        {/* Highlight Feature Card */}
        <div className="glass-panel rounded-2xl p-4 sm:p-6 md:p-8 border border-outline-variant/40 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-secondary-container to-tertiary" />

          <div className="flex flex-col lg:flex-row items-center gap-6 lg:gap-8">
            
            {/* Left Content */}
            <div className="lg:w-1/2 w-full">
              
              {/* Category selector pills */}
              <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-4">
                {EDUCATION_CATEGORIES.map((cat) => {
                  const isActive = activeCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      onClick={() => setActiveCategory(cat.id)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-label transition-all ${
                        isActive
                          ? 'bg-secondary-container text-on-secondary-container shadow font-semibold'
                          : 'bg-surface-container/70 text-on-surface-variant hover:text-white border border-outline-variant/30 hover:border-outline-variant/60'
                      }`}
                    >
                      {getCategoryIcon(cat.id)}
                      <span>{cat.title}</span>
                    </button>
                  );
                })}
              </div>

              {/* Module selection list */}
              <div className="space-y-2 mb-4">
                {currentCategoryData.modules.map((mod) => {
                  const isChecked = selectedModules.includes(mod.id);
                  return (
                    <div
                      key={mod.id}
                      onClick={() => toggleModule(mod.id)}
                      className={`p-2.5 sm:p-3 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                        isChecked
                          ? 'bg-surface-container-high/80 border-secondary-container/40 shadow-sm'
                          : 'bg-surface-container/40 border-outline-variant/20 hover:border-outline-variant/50'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div
                          className={`w-4 h-4 rounded-md flex items-center justify-center flex-shrink-0 transition-colors ${
                            isChecked
                              ? 'bg-tertiary text-on-secondary-container'
                              : 'border border-outline-variant/60 bg-surface'
                          }`}
                        >
                          {isChecked && <CheckCircle2 className="w-3.5 h-3.5 text-surface" />}
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="font-headline text-xs sm:text-sm font-semibold text-white truncate">
                              {mod.name}
                            </span>
                            {mod.isKey && (
                              <span className="text-[9px] uppercase font-label px-1.5 py-0.2 rounded bg-tertiary/15 text-tertiary border border-tertiary/20 flex-shrink-0">
                                Core
                              </span>
                            )}
                          </div>
                          {expandedDetails && (
                            <p className="font-body text-[11px] text-on-surface-variant leading-tight mt-1 animate-in fade-in">
                              {mod.description}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Collapsible toggle for details */}
              <div className="flex items-center justify-between mb-4">
                <button
                  onClick={() => setExpandedDetails(!expandedDetails)}
                  className="inline-flex items-center gap-1.5 text-xs text-secondary hover:text-white font-label transition-colors"
                >
                  <Info className="w-3.5 h-3.5" />
                  <span>{expandedDetails ? 'Hide Module Details' : 'Show Module Details'}</span>
                  {expandedDetails ? (
                    <ChevronUp className="w-3.5 h-3.5" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5" />
                  )}
                </button>

                <span className="text-xs text-on-surface-variant font-label">
                  {selectedModules.length} Modules Selected
                </span>
              </div>

              {/* Action Button */}
              <div className="pt-1">
                <Button
                  variant="primary"
                  size="md"
                  onClick={() => onRequestDemo(selectedModules)}
                  rightIcon={<ArrowRight className="w-4 h-4" />}
                  className="w-full sm:w-auto justify-center"
                >
                  Request Platform Demo
                </Button>
              </div>

            </div>

            {/* Right Mockup Graphic */}
            <div className="lg:w-1/2 w-full">
              <div className="group relative rounded-xl overflow-hidden border border-outline-variant/40 shadow-2xl bg-surface-container-lowest">
                <div className="absolute inset-0 bg-gradient-to-tr from-secondary-container/15 via-transparent to-tertiary/10 pointer-events-none opacity-60 group-hover:opacity-100 transition-opacity" />
                
                <img
                  src="/assets/education-dashboard.png"
                  alt="Axom Tech Education Management Platform Dashboard"
                  className="w-full max-h-[320px] object-cover object-top transform group-hover:scale-[1.02] transition-transform duration-500"
                  loading="lazy"
                />

                <div className="p-3 bg-surface-container-low border-t border-outline-variant/20 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-tertiary pulse-green" />
                    <span className="text-xs font-label text-white font-medium">
                      Live Institution Preview
                    </span>
                  </div>
                  <span className="text-xs text-on-surface-variant font-body">
                    Modular • Cloud-Ready
                  </span>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
