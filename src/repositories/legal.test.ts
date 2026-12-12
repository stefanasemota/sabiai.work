import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  LegalRepository,
  LEGAL_OPERATOR_EMAIL,
  LEGAL_EFFECTIVE_DATE,
} from './legal';

describe('LegalRepository (OAuth Brand Verification Compliance)', () => {
  it('provides a complete Privacy Policy covering *.sabiai.work, Google Sign-In, Firebase, and deletion instructions', () => {
    const doc = LegalRepository.getPrivacyPolicy();
    const fullText = [
      doc.title,
      doc.subtitle,
      doc.ecosystemScope,
      ...doc.sections.flatMap((s) => [s.heading, ...s.paragraphs, ...(s.bullets ?? [])]),
    ].join(' ');

    assert.equal(doc.slug, 'privacy');
    assert.equal(doc.operatorEmail, LEGAL_OPERATOR_EMAIL);
    assert.equal(doc.effectiveDate, LEGAL_EFFECTIVE_DATE);
    assert.match(fullText, /\*\.sabiai\.work/);
    assert.match(fullText, /Mile 2 Radio/i);
    assert.match(fullText, /coach\.g-kicker\.sabiai\.work/i);
    assert.match(fullText, /NaijaSpeak/i);
    assert.match(fullText, /Google Sign-In/i);
    assert.match(fullText, /Firebase Authentication/i);
    assert.match(fullText, /Firestore/i);
    assert.match(fullText, /stephan\.asemota@gmail\.com/i);
    assert.match(fullText, /deletion/i);
  });

  it('provides complete Terms of Service covering acceptable use, UGC, BYOK AI keys, and availability', () => {
    const doc = LegalRepository.getTermsOfService();
    const fullText = [
      doc.title,
      doc.subtitle,
      doc.ecosystemScope,
      ...doc.sections.flatMap((s) => [s.heading, ...s.paragraphs, ...(s.bullets ?? [])]),
    ].join(' ');

    assert.equal(doc.slug, 'terms');
    assert.equal(doc.operatorEmail, LEGAL_OPERATOR_EMAIL);
    assert.equal(doc.effectiveDate, LEGAL_EFFECTIVE_DATE);
    assert.match(fullText, /\*\.sabiai\.work/);
    assert.match(fullText, /Acceptable Use/i);
    assert.match(fullText, /User-Generated Content/i);
    assert.match(fullText, /BYOK/i);
    assert.match(fullText, /as is/i);
    assert.match(fullText, /stephan\.asemota@gmail\.com/i);
  });
});
