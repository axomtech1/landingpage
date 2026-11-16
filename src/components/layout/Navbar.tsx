// ============================================================
// AXOM TECH — NAVBAR / HEADER NAVIGATION
// Sticky navigation with transparent-to-glass scroll transition,
// brand logo lockup, section jump links, and mobile drawer.
// ============================================================

import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from '../ui/Button';
import { BrandLogo } from '../ui/BrandLogo';
import { scrollToSection } from '@/lib/utils';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const sections = ['hero', 'products', 'services', 'why-us', 'process', 'team', 'contact'];
      const scrollPosition = window.scrollY + 180;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Products', href: 'products' },
    { label: 'Services', href: 'services' },
    { label: 'Why Us', href: 'why-us' },
    { label: 'Process', href: 'process' },
    { label: 'Team', href: 'team' },
  ];

  const handleNavClick = (sectionId: string) => {
    setMobileMenuOpen(false);
    scrollToSection(sectionId);
  };

  return (
    <nav
      className={`fixed top-0 w-full z-40 transition-all duration-300 ${
        isScrolled
          ? 'glass-nav shadow-lg py-2.5 border-b border-outline-variant/30'
          : 'bg-transparent border-b border-white/[0.04] py-3.5 md:py-4 backdrop-blur-[2px]'
      }`}
    >
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop flex items-center justify-between">
        
        {/* Brand Logo Lockup */}
        <button
          onClick={() => handleNavClick('hero')}
          className="flex items-center gap-3 group focus:outline-none text-left"
          aria-label="Axom Tech Home"
        >
          <div className="transition-transform group-hover:scale-[1.02]">
            <BrandLogo />
          </div>
        </button>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex items-center gap-7 font-body text-sm font-medium">
          {navItems.map((item) => {
            const isActive = activeSection === item.href;
            return (
              <button
                key={item.href}
                onClick={() => handleNavClick(item.href)}
                className={`transition-colors duration-200 py-1 ${
                  isActive
                    ? 'text-secondary font-semibold border-b-2 border-secondary'
                    : 'text-on-surface-variant hover:text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Desktop CTA Action */}
        <div className="hidden sm:flex items-center gap-3">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => handleNavClick('contact')}
          >
            Talk to Us
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden text-on-surface p-2 hover:bg-surface-variant rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-secondary/50"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-outline-variant/20 bg-surface-container-low/98 backdrop-blur-xl px-margin-mobile py-5 space-y-4 animate-in slide-in-from-top-4 duration-200">
          <div className="space-y-2 font-body text-base">
            {navItems.map((item) => (
              <button
                key={item.href}
                onClick={() => handleNavClick(item.href)}
                className="block w-full text-left py-2.5 px-3 rounded-lg text-on-surface-variant hover:text-white hover:bg-surface-container transition-colors"
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="pt-2 flex flex-col gap-2.5 border-t border-outline-variant/20">
            <Button
              variant="secondary"
              size="md"
              className="w-full justify-center"
              onClick={() => handleNavClick('contact')}
            >
              Talk to Us
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
};
