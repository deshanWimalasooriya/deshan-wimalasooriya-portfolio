import { useState } from 'react';
import { motion } from 'framer-motion';
import Hero from '../components/Hero';
import BentoOverview from '../components/BentoOverview';
import ProjectsSection from '../components/ProjectsSection';
import TechStackSection from '../components/TechStackSection';
import MilestonesSection from '../components/MilestonesSection';
import ServicesSection from '../components/ServicesSection';
import ContactSection from '../components/ContactSection';
import { PAGE_TRANSITION } from '../lib/motion';

export default function HomePage() {
  const [quoteSelection, setQuoteSelection] = useState({ type: null, seq: 0 });

  const handleRequestQuote = () => {
    setQuoteSelection((prev) => ({
      type: 'Freelance Project',
      seq: prev.seq + 1,
    }));
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <motion.div {...PAGE_TRANSITION}>
      <Hero />
      <BentoOverview />
      <ProjectsSection />
      <TechStackSection />
      <MilestonesSection />
      <ServicesSection onRequestQuote={handleRequestQuote} />
      <ContactSection
        preselectedInquiryType={quoteSelection.type}
        preselectSeq={quoteSelection.seq}
      />
    </motion.div>
  );
}
