import Link from 'next/link';
import { ArrowLeft, Mail, ShieldCheck, FileText } from 'lucide-react';
import type { LegalDocument } from '@/repositories/legal';

export function LegalDocumentView({ document }: { document: LegalDocument }) {
  const isPrivacy = document.slug === 'privacy';
  const siblingHref = isPrivacy ? '/terms' : '/privacy';
  const siblingLabel = isPrivacy ? 'Terms of Service' : 'Privacy Policy';

  return (
    <div className="min-h-screen flex flex-col justify-between bg-[#1a1815] text-[#ece6d8]">
      {/* GRUNGE NAVBAR */}
      <header className="sticky top-0 z-40">
        <nav
          className="nav max-w-4xl mx-auto mt-2 justify-between flex-wrap"
          aria-label="Legal Navigation"
        >
          <Link href="/" className="flex items-center gap-3 group">
            <span className="bg-[#c1391f] text-white grunge-display text-2xl font-bold px-3 py-1 border-2 border-[#0c0b09] shadow-[3px_3px_0_#0c0b09] group-hover:bg-[#d9b23c] group-hover:text-black transition-colors">
              SABI // AI
            </span>
          </Link>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/privacy"
              className={`grunge-label transition-colors ${
                isPrivacy ? 'text-[#d9b23c] underline' : 'text-[#ece6d8] hover:text-[#d9b23c]'
              }`}
            >
              [Privacy]
            </Link>
            <Link
              href="/terms"
              className={`grunge-label transition-colors ${
                !isPrivacy ? 'text-[#d9b23c] underline' : 'text-[#ece6d8] hover:text-[#d9b23c]'
              }`}
            >
              [Terms]
            </Link>
            <Link href="/" className="btn text-xs py-2 px-3">
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Launchpad</span>
            </Link>
          </div>
        </nav>
      </header>

      {/* MAIN LEGAL CONTENT */}
      <main className="w-full max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-8">
        <header className="bg-[#24211c] border-2 border-[#0c0b09] border-l-8 border-l-[#c1391f] p-6 sm:p-8 shadow-[6px_6px_0_#0c0b09] space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="badge">
              {isPrivacy ? <ShieldCheck className="w-3.5 h-3.5" /> : <FileText className="w-3.5 h-3.5" />}
              <span>{document.badge}</span>
            </span>
            <span className="grunge-label text-[#a89f8a]">
              Effective: {document.effectiveDate}
            </span>
          </div>

          <h1 className="grunge-display text-4xl sm:text-5xl font-bold text-[#ece6d8]">
            {document.title}
          </h1>

          <p className="text-base text-[#a89f8a] leading-relaxed">{document.subtitle}</p>

          <div className="pt-3 border-t border-dashed border-[#55503f] flex flex-wrap items-center justify-between gap-3 text-xs text-[#a89f8a]">
            <span>Ecosystem: sabiai.work &amp; *.sabiai.work</span>
            <a
              href={`mailto:${document.operatorEmail}`}
              className="inline-flex items-center gap-1.5 text-[#d9b23c] hover:underline"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>{document.operatorEmail}</span>
            </a>
          </div>
        </header>

        <article className="bg-[#24211c] border-2 border-[#0c0b09] p-6 sm:p-8 shadow-[6px_6px_0_#0c0b09] space-y-8">
          {document.sections.map((section) => (
            <section
              key={section.id}
              id={section.id}
              className="space-y-3 border-b border-dashed border-[#55503f] pb-6 last:border-b-0 last:pb-0"
            >
              <h2 className="grunge-display text-2xl font-bold text-[#d9b23c]">
                {section.heading}
              </h2>
              {section.paragraphs.map((paragraph, index) => (
                <p key={index} className="text-sm sm:text-base text-[#ece6d8] leading-relaxed">
                  {paragraph}
                </p>
              ))}
              {section.bullets && section.bullets.length > 0 && (
                <ul className="list-disc pl-6 space-y-2 text-sm sm:text-base text-[#ece6d8]">
                  {section.bullets.map((bullet, index) => (
                    <li key={index} className="leading-relaxed">
                      {bullet}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </article>
      </main>

      {/* LEGAL FOOTER */}
      <footer className="border-t-4 border-[#0c0b09] bg-[#24211c] text-[#a89f8a] py-8 px-4 sm:px-6 text-xs">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p>© Sabi AI 2025 - 2027. Operated by Stephan Asemota.</p>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/" className="text-[#ece6d8] hover:text-[#d9b23c] underline">
              Home
            </Link>
            <Link href={siblingHref} className="text-[#ece6d8] hover:text-[#d9b23c] underline">
              {siblingLabel}
            </Link>
            <a
              href={`mailto:${document.operatorEmail}`}
              className="text-[#d9b23c] hover:underline"
            >
              {document.operatorEmail}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
