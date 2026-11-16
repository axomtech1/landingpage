// ============================================================
// AXOM TECH — TRUST STRIP
// Clean 4-pillar trust badge strip
// ============================================================

import React from 'react';
import { Brain, Target, Layers, Handshake } from 'lucide-react';

export const TrustStrip: React.FC = () => {
  const pillars = [
    {
      icon: <Brain className="w-4 h-4 text-tertiary" />,
      label: 'Product Thinking',
    },
    {
      icon: <Target className="w-4 h-4 text-secondary" />,
      label: 'Requirement Driven',
    },
    {
      icon: <Layers className="w-4 h-4 text-primary" />,
      label: 'Scalable Systems',
    },
    {
      icon: <Handshake className="w-4 h-4 text-tertiary" />,
      label: 'Dedicated Support',
    },
  ];

  return (
    <section className="border-y border-outline-variant/15 bg-surface-container-lowest/80 py-5 sm:py-6 relative">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 items-center">
          {pillars.map((item, idx) => (
            <div
              key={idx}
              className="flex items-center justify-center gap-2.5 p-2.5 rounded-xl bg-surface/40 border border-outline-variant/15 hover:border-outline-variant/40 transition-colors text-center"
            >
              <div className="w-8 h-8 rounded-lg bg-surface-container flex items-center justify-center flex-shrink-0 border border-outline-variant/20">
                {item.icon}
              </div>
              <span className="font-label text-xs sm:text-sm font-semibold text-white truncate">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
