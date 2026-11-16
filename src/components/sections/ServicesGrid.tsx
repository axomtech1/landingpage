// ============================================================
// AXOM TECH — SERVICES SECTION
// Sleek digital engineering capabilities with interactive collapsible
// deliverable details on click.
// ============================================================

import React, { useState } from 'react';
import {
  Globe,
  Smartphone,
  Terminal,
  Palette,
  Cpu,
  ArrowRight,
  Check,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { DIGITAL_SERVICES } from '@/data/services';
import { SectionHeading } from '../ui/SectionHeading';
import { ServiceInterest } from '@/types/lead';

export interface ServicesGridProps {
  onSelectService: (service: ServiceInterest) => void;
}

export const ServicesGrid: React.FC<ServicesGridProps> = ({ onSelectService }) => {
  const [expandedCard, setExpandedCard] = useState<string | null>(null);

  const toggleCard = (id: string) => {
    setExpandedCard((prev) => (prev === id ? null : id));
  };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Globe':
        return <Globe className="w-5 h-5 text-secondary" />;
      case 'Smartphone':
        return <Smartphone className="w-5 h-5 text-secondary" />;
      case 'Terminal':
        return <Terminal className="w-5 h-5 text-secondary" />;
      case 'Palette':
        return <Palette className="w-5 h-5 text-secondary" />;
      case 'Cpu':
        return <Cpu className="w-5 h-5 text-secondary" />;
      default:
        return <Globe className="w-5 h-5 text-secondary" />;
    }
  };

  return (
    <section className="py-8 sm:py-12 md:py-16 bg-surface-container-lowest relative" id="services">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
        
        <SectionHeading
          badgeText="Technology Services"
          badgeVariant="tertiary"
          title="Digital Services Built to Scale"
          subtitle="Engineering bespoke web platforms, mobile apps, and automated workflows tailored for your operations."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {DIGITAL_SERVICES.map((service) => {
            const isExpanded = expandedCard === service.id;
            return (
              <div
                key={service.id}
                className="glass-card p-4 sm:p-5 rounded-2xl glow-border flex flex-col justify-between transition-all"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-10 h-10 bg-primary-container rounded-xl flex items-center justify-center border border-outline-variant/30 shadow-sm">
                      {getIcon(service.icon)}
                    </div>

                    <button
                      onClick={() => toggleCard(service.id)}
                      className="inline-flex items-center gap-1 text-[11px] font-label text-on-surface-variant hover:text-secondary py-1 px-2 rounded-lg bg-surface-container/40 border border-outline-variant/20 transition-colors"
                      aria-label="Toggle details"
                    >
                      <span>{isExpanded ? 'Less' : 'Details'}</span>
                      {isExpanded ? (
                        <ChevronUp className="w-3 h-3 text-secondary" />
                      ) : (
                        <ChevronDown className="w-3 h-3" />
                      )}
                    </button>
                  </div>

                  <h3 className="font-headline text-base font-bold text-white mb-1.5">
                    {service.title}
                  </h3>

                  <p className="text-on-surface-variant text-xs font-body leading-relaxed mb-3">
                    {service.shortDesc}
                  </p>

                  {/* Collapsible deliverables */}
                  {isExpanded && (
                    <div className="space-y-1.5 mb-3 pt-2.5 border-t border-outline-variant/20 animate-in fade-in slide-in-from-top-1 duration-200">
                      {service.deliverables.map((item, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-xs font-body text-white/90">
                          <Check className="w-3.5 h-3.5 text-tertiary flex-shrink-0" />
                          <span className="truncate">{item}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <button
                  onClick={() => onSelectService(service.id as ServiceInterest)}
                  className="inline-flex items-center gap-1.5 text-xs font-label font-semibold text-secondary hover:text-white transition-colors pt-2 group"
                >
                  <span>Start a Project</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            );
          })}

          {/* Integrated Partner Card */}
          <div className="glass-card p-4 sm:p-5 rounded-2xl border border-secondary-container/40 bg-gradient-to-br from-primary-container/90 to-surface-container flex flex-col justify-between shadow-xl">
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-tertiary/15 text-tertiary text-[10px] font-label font-semibold mb-2.5 border border-tertiary/30">
                <span>Integrated Solutions</span>
              </div>
              <h3 className="font-headline text-base font-bold text-white mb-1.5">
                Full Digital Ecosystem
              </h3>
              <p className="text-on-surface-variant text-xs font-body leading-relaxed mb-4">
                Unify your Website, ERP system, and Mobile Apps into a single integrated digital infrastructure.
              </p>
            </div>

            <button
              onClick={() => onSelectService('general-consulting')}
              className="w-full bg-secondary-container text-on-secondary-container py-2.5 rounded-xl font-label text-xs font-semibold text-center hover:opacity-90 transition-opacity shadow flex items-center justify-center gap-1.5"
            >
              <span>Consult with Engineers</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};
