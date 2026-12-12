import type { Metadata } from 'next';
import { LegalDocumentView } from '@/components/LegalDocumentView';
import { LegalRepository } from '@/repositories/legal';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'Privacy Policy for sabiai.work and all *.sabiai.work applications, covering Google Sign-In, Firebase Authentication, Firestore data handling, and account deletion.',
  alternates: {
    canonical: '/privacy',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function PrivacyPage() {
  const document = LegalRepository.getPrivacyPolicy();
  return <LegalDocumentView document={document} />;
}
