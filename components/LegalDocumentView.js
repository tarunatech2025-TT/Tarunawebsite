'use client';

import Link from 'next/link';
import {
  AlertTriangle,
  ArrowLeft,
  Briefcase,
  CheckSquare,
  Cpu,
  CreditCard,
  Database,
  Eye,
  FileEdit,
  FileText,
  Globe,
  Info,
  Lock,
  Mail,
  RefreshCw,
  Scale,
  Share2,
  Shield,
  Users,
} from 'lucide-react';
import { useContactQuery } from '@/lib/useSiteData';
import { resolveLegalDoc } from '@/lib/legalDefaults';

const ICON_MAP = {
  CheckSquare,
  Cpu,
  Users,
  Shield,
  Briefcase,
  CreditCard,
  Share2,
  AlertTriangle,
  Info,
  Lock,
  FileEdit,
  Scale,
  FileText,
  Eye,
  Database,
  Globe,
  Mail,
};

const ACCENT_COLORS = [
  'rgba(168,85,247,0.42)',
  'rgba(34,211,238,0.34)',
  'rgba(56,189,248,0.34)',
  'rgba(244,114,182,0.34)',
  'rgba(52,211,153,0.32)',
  'rgba(251,191,36,0.30)',
];

const HIGHLIGHT_ICONS = ['🔒', '✅', '⚖️'];

export default function LegalDocumentView({ type = 'privacy' }) {
  const { data } = useContactQuery();
  const settings = data?.settings || {};
  const savedDoc = type === 'privacy' ? settings.privacyPolicy : settings.termsOfService;
  const doc = resolveLegalDoc(type, savedDoc);

  const isPrivacy = type === 'privacy';
  const HeaderIcon = isPrivacy ? Shield : FileText;
  const otherRoute = isPrivacy
    ? { href: '/terms-of-service', label: 'View Terms of Service' }
    : { href: '/privacy-policy', label: 'View Privacy Policy' };

  return (
    <main className="min-h-screen pt-28 pb-20 px-4 sm:px-6 relative overflow-hidden">
      <div
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[720px] h-[340px] rounded-full opacity-20 blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(168,85,247,0.55), transparent 70%)' }}
      />

      <div className="relative max-w-4xl mx-auto">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-medium text-slate-400 hover:text-purple-300 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Home
          </Link>

          <Link
            href={otherRoute.href}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-purple-300 hover:text-pink-300 transition-colors"
          >
            {otherRoute.label}
          </Link>
        </div>

        {/* Hero Header Card */}
        <div
          className="relative rounded-2xl p-6 sm:p-8 mb-6 overflow-hidden"
          style={{
            background: 'rgba(255,255,255,0.035)',
            border: '1px solid rgba(255,255,255,0.09)',
            boxShadow: '0 20px 60px -20px rgba(0,0,0,0.65)',
          }}
        >
          <div
            className="absolute top-0 left-0 right-0 h-px"
            style={{ background: 'linear-gradient(to right, transparent, rgba(168,85,247,0.65), rgba(236,72,153,0.5), transparent)' }}
          />

          <div className="flex items-start gap-4">
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
              style={{
                background: 'rgba(168,85,247,0.14)',
                border: '1px solid rgba(168,85,247,0.32)',
                boxShadow: '0 0 24px -6px rgba(168,85,247,0.45)',
              }}
            >
              <HeaderIcon className="w-5 h-5 text-purple-300" />
            </div>

            <div className="min-w-0">
              {doc.badge && (
                <p className="text-[11px] font-semibold tracking-[0.25em] uppercase text-purple-300/80 mb-1.5">
                  {doc.badge}
                </p>
              )}
              <h1 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
                {doc.title}
              </h1>
              {doc.lastUpdated && (
                <div className="mt-3 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/20 text-xs text-cyan-200">
                  <RefreshCw className="w-3 h-3 text-cyan-400" />
                  <span>
                    Last updated: <strong className="text-white">{doc.lastUpdated}</strong>
                  </span>
                </div>
              )}
            </div>
          </div>

          {Array.isArray(doc.highlights) && doc.highlights.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-6 pt-5 border-t border-white/10">
              {doc.highlights.map((label, idx) => (
                <span
                  key={`${label}-${idx}`}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs text-slate-200"
                  style={{
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(255,255,255,0.09)',
                  }}
                >
                  <span>{HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length]}</span>
                  {label}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Policy Sections */}
        <div className="space-y-4">
          {(doc.sections || []).map((section, idx) => {
            const Icon = ICON_MAP[section.icon] || FileText;
            const accentColor = ACCENT_COLORS[idx % ACCENT_COLORS.length];

            return (
              <section
                key={`${section.title}-${idx}`}
                className="relative rounded-xl overflow-hidden"
                style={{
                  background: 'rgba(255,255,255,0.035)',
                  border: '1px solid rgba(255,255,255,0.08)',
                }}
              >
                <div
                  className="absolute top-0 left-0 right-0 h-px"
                  style={{ background: `linear-gradient(to right, transparent, ${accentColor}, transparent)` }}
                />

                <div className="relative p-5 sm:p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                      style={{
                        background: 'rgba(168,85,247,0.12)',
                        border: '1px solid rgba(168,85,247,0.25)',
                      }}
                    >
                      <Icon className="w-4 h-4 text-purple-400" />
                    </div>
                    <h2 className="text-white font-bold text-base sm:text-lg leading-tight">
                      {section.title}
                    </h2>
                  </div>

                  <div className="h-px mb-4 bg-white/[0.06]" />

                  {section.intro && (
                    <p className="text-slate-300 text-sm leading-relaxed">{section.intro}</p>
                  )}

                  {Array.isArray(section.bullets) && section.bullets.length > 0 && (
                    <ul className="space-y-2 mt-3">
                      {section.bullets.map((bullet, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-2.5 text-slate-300 text-sm leading-relaxed">
                          <span
                            className="mt-[7px] shrink-0 w-1.5 h-1.5 rounded-full"
                            style={{ background: 'linear-gradient(135deg, #a855f7, #e879f9)' }}
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {section.note && (
                    <div
                      className={`mt-4 rounded-xl p-3.5 text-xs leading-relaxed ${
                        section.noteType === 'warning'
                          ? 'bg-amber-500/10 border border-amber-400/25 text-amber-200'
                          : section.noteType === 'info'
                          ? 'bg-cyan-500/10 border border-cyan-400/20 text-cyan-200'
                          : 'bg-white/[0.03] border border-white/10 text-slate-300'
                      }`}
                    >
                      {section.note}
                    </div>
                  )}
                </div>
              </section>
            );
          })}
        </div>

        {/* Footer CTA */}
        <div
          className="mt-8 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
          style={{
            background: 'rgba(168,85,247,0.08)',
            border: '1px solid rgba(168,85,247,0.22)',
          }}
        >
          <div>
            <h3 className="text-sm font-semibold text-white">Have questions about our policies?</h3>
            <p className="text-xs text-slate-400 mt-1">
              Reach out to our team for any clarification regarding data privacy or service terms.
            </p>
          </div>
          <Link
            href="/contact"
            className="btn-gradient px-4 py-2 rounded-xl text-xs font-semibold text-white shrink-0"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </main>
  );
}
