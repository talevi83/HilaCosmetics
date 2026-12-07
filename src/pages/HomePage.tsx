import React, { useState } from 'react';
import { HeroSection } from '../components/sections/HeroSection';
import { TreatmentFinder } from '../components/sections/TreatmentFinder';
import { TreatmentsSection } from '../components/sections/TreatmentsSection';
import { AboutSection } from '../components/sections/AboutSection';
import { BeforeAfterSection } from '../components/sections/BeforeAfterSection';
import { TestimonialsSection } from '../components/sections/TestimonialsSection';
import { FaqSection } from '../components/sections/FaqSection';
import { ContactSection } from '../components/sections/ContactSection';
import { TreatmentModal } from '../components/ui/TreatmentModal';
import { Treatment } from '../types';

export const HomePage: React.FC = () => {
  const [selectedTreatment, setSelectedTreatment] = useState<Treatment | null>(null);

  return (
    <>
      <HeroSection />
      <TreatmentFinder onSelectTreatment={setSelectedTreatment} />
      <TreatmentsSection onSelectTreatment={setSelectedTreatment} />
      <AboutSection />
      <BeforeAfterSection />
      <TestimonialsSection />
      <FaqSection />
      <ContactSection />

      <TreatmentModal
        treatment={selectedTreatment}
        onClose={() => setSelectedTreatment(null)}
      />
    </>
  );
};
