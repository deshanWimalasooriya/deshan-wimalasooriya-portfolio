import { motion } from 'framer-motion';
import { useSearchParams } from 'react-router-dom';
import ContactSection from '../components/ContactSection';
import PageSEO from '../components/PageSEO';
import { ALLOWED_INQUIRY_TYPES } from '../lib/firebase';
import { PAGE_TRANSITION } from '../lib/motion';

export default function ContactPage() {
  const [searchParams] = useSearchParams();
  const typeParam = searchParams.get('type');
  const gigParam = searchParams.get('gig') || '';

  const preselectedType =
    typeParam && ALLOWED_INQUIRY_TYPES.includes(typeParam) ? typeParam : null;

  return (
    <motion.div {...PAGE_TRANSITION}>
      <PageSEO
        title="Contact Deshan Wimalasooriya"
        description="Get in touch with Deshan Wimalasooriya for DevOps engineering roles, full-stack web systems, or freelance Flutter & Firebase app development."
        path="/contact"
      />
      <ContactSection
        preselectedInquiryType={preselectedType}
        preselectedService={gigParam}
        preselectSeq={preselectedType || gigParam ? 1 : 0}
      />
    </motion.div>
  );
}
