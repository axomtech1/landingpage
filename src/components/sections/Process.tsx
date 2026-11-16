// ============================================================
// AXOM TECH — PROCESS SECTION
// Interactive 6-phase lifecycle with step tabs and focused active view.
// ============================================================

import React, { useState } from 'react';
import { ENGAGEMENT_PROCESS } from '@/data/process';
import { SectionHeading } from '../ui/SectionHeading';
import { ArrowRight } from 'lucide-react';

export const Process: React.FC = () => {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const activeProcess = ENGAGEMENT_PROCESS[activeStepIndex];

  return (
    <section className="py-8 sm:py-12 md:py-16 bg-surface-container-lowest relative overflow-hidden" id="process">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop relative z-10">
        
        <SectionHeading
          badgeText="Our Methodology"
          badgeVariant="secondary"
          title="How We Deliver Results"
          subtitle="A structured, transparent engagement model that takes your idea from concept to production on time."
        />

        {/* Interactive Step Switcher Tabs */}
        <div className="flex items-center justify-center gap-2 sm:gap-3 flex-wrap mb-6 sm:mb-8">
          {ENGAGEMENT_PROCESS.map((item, idx) => {
            const isActive = activeStepIndex === idx;
            return (
              <button
                key={item.step}
                onClick={() => setActiveStepIndex(idx)}
                className={`px-3 sm:px-4 py-2 rounded-xl font-label text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 ${
                  isActive
                    ? 'bg-secondary-container text-on-secondary-container shadow-lg scale-105'
                    : 'bg-surface-container/60 text-on-surface-variant hover:text-white border border-outline-variant/30 hover:border-outline-variant/60'
                }`}
              >
                <span className={`text-[10px] font-mono ${isActive ? 'text-primary' : 'text-tertiary'}`}>
                  {item.step}
                </span>
                <span>{item.title}</span>
              </button>
            );
          })}
        </div>

        {/* Active Step Highlight Card */}
        <div className="max-w-2xl mx-auto glass-panel p-6 sm:p-8 rounded-2xl border border-secondary-container/30 shadow-2xl relative overflow-hidden text-center animate-in fade-in zoom-in-95 duration-200">
          <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-secondary-container via-tertiary to-primary" />

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary-container/15 text-secondary text-xs font-label font-bold mb-3 border border-secondary-container/30">
            <span>Phase {activeProcess.step}</span>
            <span>•</span>
            <span className="text-white">{activeProcess.tagline}</span>
          </div>

          <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white mb-3">
            {activeProcess.title}
          </h3>

          <p className="font-body text-sm sm:text-base text-on-surface-variant max-w-lg mx-auto leading-relaxed mb-6">
            {activeProcess.description}
          </p>

          <div className="flex items-center justify-center gap-4">
            <button
              onClick={() =>
                setActiveStepIndex((prev) => (prev > 0 ? prev - 1 : ENGAGEMENT_PROCESS.length - 1))
              }
              className="px-3.5 py-1.5 rounded-lg bg-surface-container text-xs text-on-surface-variant hover:text-white transition-colors"
            >
              Previous
            </button>
            <div className="flex items-center gap-1.5">
              {ENGAGEMENT_PROCESS.map((_, i) => (
                <span
                  key={i}
                  className={`w-2 h-2 rounded-full transition-all ${
                    activeStepIndex === i ? 'w-5 bg-secondary-container' : 'bg-outline-variant/40'
                  }`}
                />
              ))}
            </div>
            <button
              onClick={() =>
                setActiveStepIndex((prev) => (prev < ENGAGEMENT_PROCESS.length - 1 ? prev + 1 : 0))
              }
              className="px-3.5 py-1.5 rounded-lg bg-surface-container text-xs text-secondary hover:text-white transition-colors flex items-center gap-1"
            >
              <span>Next</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};
