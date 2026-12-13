import { useState } from 'react';
import { motion } from 'framer-motion';
import BentoOverview from '../components/BentoOverview';
import ContactSection from '../components/ContactSection';
import Hero from '../components/Hero';
import MilestonesSection from '../components/MilestonesSection';
import ProjectsSection from '../components/ProjectsSection';
import ServicesSection from '../components/ServicesSection';
import TechStackSection from '../components/TechStackSection';
import { PAGE_TRANSITION } from '../lib/motion';

export default function HomePage() {
  const [quoteSelection, setQuoteSelection] = useState({
    type: null,
    serviceTitle: '',
    seq: 0,
  });

  const handleRequestQuote = (serviceTitle = '') => {
    setQuoteSelection((prev) => ({
      type: 'Freelance Project',
      serviceTitle: typeof serviceTitle === 'string' ? serviceTitle : '',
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
        preselectedService={quoteSelection.serviceTitle}
        preselectSeq={quoteSelection.seq}
      />
    </motion.div>
  );
}
