// ============================================================
// AXOM TECH — WHY US SECTION
// Clean, modern advantage pillars with minimal text and
// optional expandable details.
// ============================================================

import React, { useState } from 'react';
import {
  Briefcase,
  MapPin,
  Layers,
  Sparkles,
  Server,
  Handshake,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { WHY_AXOM_PILLARS } from '@/data/whyAxom';
import { SectionHeading } from '../ui/SectionHeading';

export const WhyAxomTech: React.FC = () => {
  const [activePillar, setActivePillar] = useState<string | null>(null);

  const togglePillar = (id: string) => {
    setActivePillar((prev) => (prev === id ? null : id));
  };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Briefcase':
        return <Briefcase className="w-5 h-5 text-tertiary" />;
      case 'MapPin':
        return <MapPin className="w-5 h-5 text-secondary" />;
      case 'Layers':
        return <Layers className="w-5 h-5 text-primary" />;
      case 'Sparkles':
        return <Sparkles className="w-5 h-5 text-tertiary" />;
      case 'Server':
        return <Server className="w-5 h-5 text-secondary" />;
      case 'Handshake':
        return <Handshake className="w-5 h-5 text-tertiary" />;
      default:
        return <Sparkles className="w-5 h-5 text-secondary" />;
    }
  };

  return (
    <section className="py-8 sm:py-12 md:py-16 bg-surface relative overflow-hidden" id="why-us">
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-secondary-container/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop relative z-10">
        
        <SectionHeading
          badgeText="Why Choose Axom Tech"
          badgeVariant="primary"
          title="Engineered for Real Impact"
          subtitle="Combining local understanding in Assam with modern software craft to deliver tools that genuinely work."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4">
          {WHY_AXOM_PILLARS.map((pillar) => {
            const isExpanded = activePillar === pillar.id;
            return (
              <div
                key={pillar.id}
                onClick={() => togglePillar(pillar.id)}
                className="glass-card p-4 sm:p-5 rounded-2xl glow-border flex flex-col justify-between cursor-pointer transition-all hover:border-outline-variant/60"
              >
                <div>
                  <div className="flex items-center justify-between mb-2.5">
                    <div className="w-9 h-9 bg-primary-container rounded-lg flex items-center justify-center border border-outline-variant/30 shadow-sm">
                      {getIcon(pillar.icon)}
                    </div>
                    {pillar.detail && (
                      <span className="text-on-surface-variant hover:text-white">
                        {isExpanded ? (
                          <ChevronUp className="w-4 h-4 text-secondary" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </span>
                    )}
                  </div>

                  <h3 className="font-headline text-sm sm:text-base font-bold text-white mb-1">
                    {pillar.title}
                  </h3>

                  <p className="font-body text-xs text-on-surface-variant leading-relaxed">
                    {pillar.description}
                  </p>

                  {isExpanded && pillar.detail && (
                    <div className="mt-2.5 pt-2 border-t border-outline-variant/20 text-xs text-white/90 font-body leading-relaxed animate-in fade-in">
                      {pillar.detail}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
