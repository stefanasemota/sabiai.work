import type { Metadata } from 'next';
import { LegalDocumentView } from '@/components/LegalDocumentView';
import { LegalRepository } from '@/repositories/legal';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description:
    'Terms of Service for sabiai.work and all *.sabiai.work applications, covering acceptable use, user-generated content, BYOK AI keys, and service availability.',
  alternates: {
    canonical: '/terms',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function TermsPage() {
  const document = LegalRepository.getTermsOfService();
  return <LegalDocumentView document={document} />;
}
