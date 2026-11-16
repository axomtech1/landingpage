import React, { useState } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/sections/Hero';
import { TrustStrip } from './components/sections/TrustStrip';
import { EducationERP } from './components/sections/EducationERP';
import { ServicesGrid } from './components/sections/ServicesGrid';
import { WhyAxomTech } from './components/sections/WhyAxomTech';
import { Process } from './components/sections/Process';
import { Team } from './components/sections/Team';
import { ContactSection } from './components/sections/ContactSection';
import { ContactModal } from './components/ui/ContactModal';
import { Toast } from './components/ui/Toast';
import { MetaTags } from './components/seo/MetaTags';
import { ServiceInterest } from './types/lead';
import { scrollToSection } from './lib/utils';

export const App: React.FC = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalDefaultInterest, setModalDefaultInterest] = useState<ServiceInterest>('education-erp');
  const [toastOpen, setToastOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const handleOpenDemoModal = (_modules?: string[]) => {
    setModalDefaultInterest('education-erp');
    setModalOpen(true);
  };

  const handleSelectService = (service: ServiceInterest) => {
    setModalDefaultInterest(service);
    setModalOpen(true);
  };

  const handleSuccessFeedback = (msg: string) => {
    setToastMessage(msg);
    setToastOpen(true);
  };

  return (
    <div className="min-h-screen bg-surface text-on-surface flex flex-col selection:bg-secondary-container selection:text-on-secondary-container font-body">
      <MetaTags />

      {/* ============================================================ */}
      {/* AXOM TECH — HEADER NAVIGATION                                */}
      {/* ============================================================ */}
      <Navbar />

      {/* ============================================================ */}
      {/* AXOM TECH — MAIN LANDING PAGE CONTENT                         */}
      {/* ============================================================ */}
      <main className="flex-grow">
        {/* 01. Hero Section */}
        <Hero
          onRequestDemo={() => handleOpenDemoModal()}
          onTalkToUs={() => scrollToSection('contact')}
        />

        {/* 02. Trust Pillars Strip */}
        <TrustStrip />

        {/* 03. Flagship Education CRM/ERP Product Showcase */}
        <EducationERP onRequestDemo={handleOpenDemoModal} />

        {/* 04. Digital Engineering Services Grid */}
        <ServicesGrid onSelectService={handleSelectService} />

        {/* 05. Why Us / Institutional Advantages */}
        <WhyAxomTech />

        {/* 06. 6-Phase Engagement Lifecycle */}
        <Process />

        {/* 07. Engineering & Leadership Team */}
        <Team />

        {/* 08. In-Page Lead Generation & Contact */}
        <ContactSection onSuccess={handleSuccessFeedback} />
      </main>

      {/* ============================================================ */}
      {/* AXOM TECH — BRAND FOOTER                                     */}
      {/* ============================================================ */}
      <Footer onRequestDemo={() => handleOpenDemoModal()} />

      {/* Contact & Demo Request Modal */}
      <ContactModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        defaultInterest={modalDefaultInterest}
        onSuccess={handleSuccessFeedback}
      />

      {/* Feedback Toast */}
      <Toast
        isOpen={toastOpen}
        message={toastMessage}
        onClose={() => setToastOpen(false)}
      />
    </div>
  );
};

export default App;
