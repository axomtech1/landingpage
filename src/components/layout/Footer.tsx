// ============================================================
// AXOM TECH — FOOTER
// Clean, minimal footer with links, brand info, and contact.
// ============================================================

import React from 'react';
import { Mail, MapPin } from 'lucide-react';
import { scrollToSection } from '@/lib/utils';
import { BrandLogo } from '../ui/BrandLogo';

export interface FooterProps {
  onRequestDemo: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onRequestDemo }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-surface-container-lowest border-t border-outline-variant/20 pt-12 pb-8">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-outline-variant/15">
          
          {/* Brand Col */}
          <div className="md:col-span-5">
            <button
              onClick={() => scrollToSection('hero')}
              className="flex items-center gap-3 mb-3 group text-left focus:outline-none"
            >
              <div className="transition-transform group-hover:scale-[1.02]">
                <BrandLogo className="items-center" />
              </div>
            </button>

            <p className="font-body text-xs sm:text-sm text-on-surface-variant max-w-sm leading-relaxed mb-4">
              Modern software products, Education ERP, and custom digital platforms engineered for institutions and enterprises.
            </p>

            <div className="space-y-1.5 text-xs font-body text-on-surface-variant/80">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-tertiary flex-shrink-0" />
                <span>Assam, India</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-secondary flex-shrink-0" />
                <a href="mailto:contact@axomtech.co.in" className="hover:text-secondary transition-colors">
                  contact@axomtech.co.in
                </a>
              </div>
            </div>
          </div>

          {/* Solutions Col */}
          <div className="md:col-span-3">
            <h4 className="font-label text-xs uppercase tracking-widest text-white font-semibold mb-3">
              Software & Products
            </h4>
            <ul className="space-y-2 font-body text-xs sm:text-sm text-on-surface-variant">
              <li>
                <button
                  onClick={() => scrollToSection('products')}
                  className="hover:text-tertiary transition-colors text-left"
                >
                  Education Management Platform
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('products')}
                  className="hover:text-tertiary transition-colors text-left"
                >
                  Automated Fee Collection
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('products')}
                  className="hover:text-tertiary transition-colors text-left"
                >
                  Smart Attendance & Alerts
                </button>
              </li>
            </ul>
          </div>

          {/* Services Col */}
          <div className="md:col-span-2">
            <h4 className="font-label text-xs uppercase tracking-widest text-white font-semibold mb-3">
              Services
            </h4>
            <ul className="space-y-2 font-body text-xs sm:text-sm text-on-surface-variant">
              <li>
                <button
                  onClick={() => scrollToSection('services')}
                  className="hover:text-tertiary transition-colors text-left"
                >
                  Web Platforms
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('services')}
                  className="hover:text-tertiary transition-colors text-left"
                >
                  Mobile Applications
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('services')}
                  className="hover:text-tertiary transition-colors text-left"
                >
                  Custom Software
                </button>
              </li>
            </ul>
          </div>

          {/* Company Col */}
          <div className="md:col-span-2">
            <h4 className="font-label text-xs uppercase tracking-widest text-white font-semibold mb-3">
              Company
            </h4>
            <ul className="space-y-2 font-body text-xs sm:text-sm text-on-surface-variant">
              <li>
                <button
                  onClick={() => scrollToSection('why-us')}
                  className="hover:text-tertiary transition-colors text-left"
                >
                  Why Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('process')}
                  className="hover:text-tertiary transition-colors text-left"
                >
                  Methodology
                </button>
              </li>
              <li>
                <button
                  onClick={onRequestDemo}
                  className="hover:text-tertiary transition-colors text-left font-semibold text-secondary"
                >
                  Request a Demo
                </button>
              </li>
            </ul>
          </div>

        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-body text-on-surface-variant/60">
          <p>© {currentYear} AxomTech. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span>Privacy</span>
            <span>Terms</span>
            <span>Security</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
