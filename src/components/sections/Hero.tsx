// ============================================================
// AXOM TECH — HERO SECTION
// Clean, high-impact landing page hero with 3D tech visual,
// crisp headline, and direct conversion CTAs.
// ============================================================

import React from 'react';
import { ArrowRight, ChevronDown, Sparkles, ShieldCheck, Zap, Laptop } from 'lucide-react';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { scrollToSection } from '@/lib/utils';

export interface HeroProps {
  onRequestDemo: () => void;
  onTalkToUs: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onRequestDemo, onTalkToUs }) => {
  return (
    <header
      id="hero"
      className="relative pt-24 pb-14 sm:pt-28 sm:pb-18 md:pt-32 md:pb-20 overflow-hidden bg-surface"
    >
      {/* 3D Hero Artwork Visual Background */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <img
          src="/assets/hero-bg.jpg"
          alt="Axom Tech 3D Futuristic Technology Visual"
          className="w-full h-full object-cover object-top opacity-70 scale-100 filter blur-[1px] transition-all duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-surface/30 via-surface/60 to-surface" />
        <div className="absolute inset-0 bg-radial-vignette opacity-60" />
      </div>

      {/* Ambient background glow */}
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-secondary-container/20 rounded-full blur-[140px] pointer-events-none z-[1]" />
      <div className="absolute top-1/3 right-4 w-[300px] h-[300px] bg-tertiary/15 rounded-full blur-[100px] pointer-events-none z-[1]" />

      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop relative z-10 flex flex-col items-center text-center">
        
        {/* Live Status Badge */}
        <div className="mb-4">
          <Badge
            variant="secondary"
            pulse
            icon={<Sparkles className="w-3.5 h-3.5 text-tertiary" />}
          >
            Digital Solutions for Education & Enterprise
          </Badge>
        </div>

        {/* Primary Headline */}
        <h1 className="font-display text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-extrabold tracking-tight mb-3 text-gradient leading-tight whitespace-nowrap max-w-full">
          Build • Innovate • Transform
        </h1>

        {/* Concise Subhead */}
        <p className="font-headline text-base sm:text-lg md:text-xl text-on-surface-variant font-normal mb-8 max-w-2xl leading-relaxed">
          Modern software products, Education ERP, and custom digital platforms engineered around your real-world needs.
        </p>

        {/* Action CTAs */}
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full sm:w-auto items-center justify-center">
          <Button
            variant="primary"
            size="md"
            onClick={onRequestDemo}
            rightIcon={<ArrowRight className="w-4 h-4" />}
            className="w-full sm:w-auto justify-center"
          >
            Request a Demo
          </Button>

          <Button
            variant="secondary"
            size="md"
            onClick={onTalkToUs}
            className="w-full sm:w-auto justify-center"
          >
            Talk to Us
          </Button>

          <Button
            variant="outline"
            size="md"
            onClick={() => scrollToSection('products')}
            rightIcon={<ChevronDown className="w-4 h-4 text-on-surface-variant" />}
            className="w-full sm:w-auto justify-center"
          >
            Explore Solutions
          </Button>
        </div>

        {/* Feature Highlights Strip */}
        <div className="mt-10 pt-6 border-t border-outline-variant/15 flex flex-wrap items-center justify-center gap-4 sm:gap-8 text-xs font-label text-on-surface-variant">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-tertiary" />
            <span>Modular Education ERP</span>
          </div>
          <span className="hidden sm:inline w-1 h-1 rounded-full bg-outline-variant" />
          <div className="flex items-center gap-2">
            <Laptop className="w-4 h-4 text-secondary" />
            <span>Custom Web & Apps</span>
          </div>
          <span className="hidden sm:inline w-1 h-1 rounded-full bg-outline-variant" />
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-tertiary" />
            <span>Assam Local Support</span>
          </div>
        </div>

      </div>
    </header>
  );
};
