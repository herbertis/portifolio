import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { HeroSection } from '../components/sections/HeroSection';
import { AboutSection } from '../components/sections/AboutSection';
import { WhatIDoSection } from '../components/sections/WhatIDoSection';
import { SelectedWorkSection } from '../components/sections/SelectedWorkSection';
import { ToolsSection } from '../components/sections/ToolsSection';
import { EducationCertificatesSection } from '../components/sections/EducationCertificatesSection';
import { ApproachSection } from '../components/sections/ApproachSection';
import { BeyondScreenSection } from '../components/sections/BeyondScreenSection';
import { ContactSection } from '../components/sections/ContactSection';

export const HomePage: React.FC = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    }
  }, [location.hash]);

  return (
    <main id="main-content">
      <HeroSection />
      <AboutSection />
      <WhatIDoSection />
      <SelectedWorkSection />
      <ToolsSection />
      <EducationCertificatesSection />
      <ApproachSection />
      <BeyondScreenSection />
      <ContactSection />
    </main>
  );
};
