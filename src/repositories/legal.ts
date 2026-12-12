export interface LegalSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface LegalDocument {
  slug: 'privacy' | 'terms';
  badge: string;
  title: string;
  subtitle: string;
  effectiveDate: string;
  operatorEmail: string;
  ecosystemScope: string;
  sections: LegalSection[];
}

export const LEGAL_OPERATOR_EMAIL = 'stephan.asemota@gmail.com';
export const LEGAL_EFFECTIVE_DATE = 'December 12, 2026';
export const LEGAL_ECOSYSTEM_SCOPE =
  'sabiai.work and all *.sabiai.work subdomains (including Mile 2 Radio at m2r.sabiai.work, G-Kicker Coach at coach.g-kicker.sabiai.work, NaijaSpeak at naijaspeak.sabiai.work, Our Mumu Don Do at our-mumu-don-do.sabiai.work, and Refine at refine.sabiai.work)';

const PRIVACY_POLICY: LegalDocument = {
  slug: 'privacy',
  badge: 'LEGAL // PRIVACY',
  title: 'Privacy Policy',
  subtitle:
    'How the Sabi AI ecosystem (sabiai.work and *.sabiai.work) collects, uses, stores, and protects your information.',
  effectiveDate: LEGAL_EFFECTIVE_DATE,
  operatorEmail: LEGAL_OPERATOR_EMAIL,
  ecosystemScope: LEGAL_ECOSYSTEM_SCOPE,
  sections: [
    {
      id: 'scope',
      heading: '1. Scope & Covered Applications',
      paragraphs: [
        `This Privacy Policy applies to ${LEGAL_ECOSYSTEM_SCOPE}, operated by Stephan Asemota ("Sabi AI", "we", "us").`,
        'By accessing or signing into any Sabi AI web application, you agree to the collection and use of information as described in this policy.',
      ],
    },
    {
      id: 'data-collected',
      heading: '2. Information We Collect',
      paragraphs: [
        'We collect only the minimum information required to authenticate you and provide application functionality:',
      ],
      bullets: [
        'Google Sign-In profile data: When you sign in with Google, we receive your name, email address, and profile photo URL from Google OAuth.',
        'User-created content: Data you intentionally create or save inside our apps (such as coaching drills, session plans, prompts, favorites, or community submissions).',
        'Basic app usage & technical data: Essential session state, preferences, and standard server/error logs needed to keep services reliable and secure.',
      ],
    },
    {
      id: 'how-we-use-data',
      heading: '3. How We Use Your Information',
      paragraphs: [
        'We use your information strictly to operate and improve the Sabi AI ecosystem:',
      ],
      bullets: [
        'Authentication and session management across sabiai.work and its subdomains.',
        'Personalizing your user profile, saved preferences, and user-created content.',
        'Maintaining application security, preventing abuse, and diagnosing technical issues.',
        'Responding to support inquiries or data deletion requests you send to us.',
      ],
    },
    {
      id: 'storage-and-third-parties',
      heading: '4. Data Storage & Third-Party Services',
      paragraphs: [
        'Authentication and application data are stored and processed using Google Cloud infrastructure, specifically Firebase Authentication and Google Cloud Firestore.',
        'We do not sell, rent, trade, or share your personal data with advertisers, data brokers, or unrelated third parties. Data is only processed by our core infrastructure providers (Google Cloud / Firebase) as necessary to deliver the service, or when required by law.',
        'Our use and transfer of information received from Google APIs adheres to the Google API Services User Data Policy, including the Limited Use requirements.',
      ],
    },
    {
      id: 'user-rights-and-deletion',
      heading: '5. Your Rights & Account/Data Deletion',
      paragraphs: [
        'You may request access to, correction of, or permanent deletion of your account and associated personal data at any time.',
        `To request account or data deletion across sabiai.work or any *.sabiai.work application, email ${LEGAL_OPERATOR_EMAIL} from the email address associated with your account (or specify the account email and app name). We will process verified deletion requests promptly and confirm completion.`,
      ],
    },
    {
      id: 'contact-and-updates',
      heading: '6. Changes & Operator Contact',
      paragraphs: [
        `This Privacy Policy is effective as of ${LEGAL_EFFECTIVE_DATE}. We may update it periodically to reflect operational or legal changes, and will revise the effective date above when updates occur.`,
        `Operator contact: Stephan Asemota — ${LEGAL_OPERATOR_EMAIL}.`,
      ],
    },
  ],
};

const TERMS_OF_SERVICE: LegalDocument = {
  slug: 'terms',
  badge: 'LEGAL // TERMS',
  title: 'Terms of Service',
  subtitle:
    'Terms governing access to and use of sabiai.work and all *.sabiai.work ecosystem applications.',
  effectiveDate: LEGAL_EFFECTIVE_DATE,
  operatorEmail: LEGAL_OPERATOR_EMAIL,
  ecosystemScope: LEGAL_ECOSYSTEM_SCOPE,
  sections: [
    {
      id: 'acceptance',
      heading: '1. Acceptance of Terms',
      paragraphs: [
        `These Terms of Service govern your use of ${LEGAL_ECOSYSTEM_SCOPE}, operated by Stephan Asemota ("Sabi AI", "we", "us").`,
        'By accessing or using any application in the Sabi AI ecosystem, you agree to these Terms and our Privacy Policy.',
      ],
    },
    {
      id: 'acceptable-use',
      heading: '2. Acceptable Use',
      paragraphs: [
        'You agree to use our applications lawfully, respectfully, and only for their intended purposes. You must not:',
      ],
      bullets: [
        'Attempt to bypass authentication, probe private infrastructure, or disrupt service availability.',
        'Use automated scraping, abuse APIs, or transmit malware, spam, or unlawful content.',
        'Impersonate others or infringe upon the intellectual property or privacy rights of any third party.',
      ],
    },
    {
      id: 'user-generated-content',
      heading: '3. User-Generated Content',
      paragraphs: [
        'You retain ownership of any content you create or upload within Sabi AI applications (such as training plans, prompts, notes, or community entries).',
        'By submitting content to an application, you grant Sabi AI a limited, non-exclusive license to store, display, and process that content solely to operate and provide the service to you. You are responsible for ensuring your content complies with applicable laws and does not violate third-party rights.',
      ],
    },
    {
      id: 'byok-ai-keys',
      heading: '4. Bring Your Own Key (BYOK) & AI Features',
      paragraphs: [
        'Certain applications in the Sabi AI ecosystem allow you to supply your own third-party AI provider API keys ("BYOK", such as Google Gemini, OpenAI, or Anthropic keys).',
      ],
      bullets: [
        'You are solely responsible for securing your API keys, managing spending limits, and complying with your AI provider’s terms of service.',
        'Sabi AI uses your supplied key only to execute requests you initiate and does not sell or repurpose your credentials.',
        'AI-generated outputs may be inaccurate or incomplete and should be reviewed before relying on them for critical decisions.',
      ],
    },
    {
      id: 'availability-and-disclaimer',
      heading: '5. Service Availability & Disclaimer',
      paragraphs: [
        'All Sabi AI applications are provided on an "as is" and "as available" basis without warranties of any kind, whether express or implied.',
        'We do not guarantee uninterrupted uptime or error-free operation, and we may modify, suspend, or discontinue any application or feature at any time without prior liability.',
      ],
    },
    {
      id: 'contact',
      heading: '6. Changes & Operator Contact',
      paragraphs: [
        `These Terms of Service are effective as of ${LEGAL_EFFECTIVE_DATE}. Continued use of any *.sabiai.work application after updates constitutes acceptance of the revised Terms.`,
        `For questions, support, or legal inquiries, contact Stephan Asemota at ${LEGAL_OPERATOR_EMAIL}.`,
      ],
    },
  ],
};

export class LegalRepository {
  static getPrivacyPolicy(): LegalDocument {
    return PRIVACY_POLICY;
  }

  static getTermsOfService(): LegalDocument {
    return TERMS_OF_SERVICE;
  }
}
