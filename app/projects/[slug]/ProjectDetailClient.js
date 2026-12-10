'use client';

import { useCallback, useMemo, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Check,
  Clock,
  Compass,
  ExternalLink,
  Lightbulb,
  Share2,
  TrendingUp,
  Wrench,
} from 'lucide-react';
import { resolveMediaUrl } from '@/lib/apiClient';
import { useProjectDetailQuery } from '@/lib/useSiteData';
import SeoHead from '@/components/admin/SeoHead';
import { Reveal } from '@/components/ui/Reveal';
import ConsultationModal from '@/components/ConsultationModal';

export default function ProjectDetailPage() {
  const params = useParams();
  const slug = params?.slug;
  const { data, isLoading: loading, error: queryError } = useProjectDetailQuery(slug);
  const error = queryError?.message || '';
  const brand = true;
  const [copied, setCopied] = useState(false);
  const [consultOpen, setConsultOpen] = useState(false);

  const project = data?.project;
  const related = data?.related || [];

  const structuredData = useMemo(() => {
    if (!project) return null;
    return {
      '@context': 'https://schema.org',
      '@type': 'CreativeWork',
      headline: project.seoTitle || project.title,
      description: project.seoDescription || project.summary,
      author: {
        '@type': 'Organization',
        name: 'Taruna Technology',
      },
      about: {
        '@type': 'Organization',
        name: project.clientName,
      },
      keywords: (project.technologies || []).join(', '),
      url: `${typeof window !== 'undefined' ? window.location.origin : 'https://tarunatech.com'}/projects/${project.slug}`,
    };
  }, [project]);

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard unavailable
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#080818] flex items-center justify-center">
        <div className="w-10 h-10 rounded-full border-2 border-purple-500 border-t-transparent animate-spin" />
      </div>
    );
  }

  if (error || !project || !brand) {
    return (
      <div className="min-h-screen bg-[#070615] flex items-center justify-center px-6 text-center">
        <div className="glass-card rounded-2xl p-8 max-w-md space-y-4">
          <Building2 className="w-10 h-10 text-purple-400 mx-auto" />
          <h2 className="text-xl font-bold text-white">Case Study Not Found</h2>
          <p className="text-sm text-slate-400">{error || 'This project may have been moved or unpublished.'}</p>
          <Link href="/projects" className="btn-gradient inline-block px-5 py-2.5 rounded-lg text-sm font-semibold text-white">
            Back to Projects
          </Link>
        </div>
      </div>
    );
  }

  const coverImg = project.coverImageUrl ? resolveMediaUrl(project.coverImageUrl) : '';
  const clientLogo = project.clientLogoUrl ? resolveMediaUrl(project.clientLogoUrl) : '';

  return (
    <div className="min-h-screen bg-[#070615] text-slate-200 relative overflow-x-hidden">
      <SeoHead
        title={project.seoTitle || `${project.title} — ${project.clientName} | Taruna Technology`}
        description={project.seoDescription || project.summary}
        path={`/projects/${project.slug}`}
        image={coverImg || clientLogo}
        type="article"
        keywords={[project.industry, project.clientName, ...(project.technologies || [])].join(', ')}
        structuredData={structuredData}
      />
      
      <main className="pt-28 pb-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 text-xs font-semibold text-slate-300 hover:text-white glass-card px-4 py-2 rounded-full"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Back to All Projects
              </Link>

              <div className="flex items-center gap-2">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-semibold text-white btn-gradient px-4 py-2 rounded-full"
                  >
                    Live Project <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={handleShare}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-slate-300 hover:text-white glass-card px-4 py-2 rounded-full cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Share2 className="w-3.5 h-3.5 text-purple-400" />}
                  {copied ? 'Link Copied!' : 'Share'}
                </button>
              </div>
            </div>

            {/* Header */}
            <div className="space-y-5 mb-10">
              <div className="flex flex-wrap items-center gap-3 text-xs">
                <span className="px-3 py-1 rounded-full bg-purple-500/15 border border-purple-400/30 text-purple-300 font-semibold">
                  {project.industry}
                </span>
                <span className="inline-flex items-center gap-1.5 text-slate-300 font-semibold">
                  <Building2 className="w-3.5 h-3.5 text-purple-400" />
                  {project.clientName}
                </span>
                <span className="inline-flex items-center gap-1.5 text-slate-400">
                  <Clock className="w-3.5 h-3.5" />
                  Timeline: {project.timeline}
                </span>
              </div>

              <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-white leading-[1.12]">
                {project.title}
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed">{project.summary}</p>
            </div>

            {/* Client Logo & Cover Showcase */}
            {(coverImg || clientLogo) && (
              <div className="mb-10 rounded-3xl overflow-hidden glass-card border border-white/10 relative">
                {coverImg ? (
                  <img
                    src={coverImg}
                    alt={`${project.clientName} — ${project.title}`}
                    className="w-full max-h-[460px] object-cover"
                  />
                ) : null}
                {clientLogo && (
                  <div className="p-5 flex items-center gap-4 border-t border-white/10 bg-[#0b0820]/80">
                    <img
                      src={clientLogo}
                      alt={project.clientName}
                      className="h-12 w-auto object-contain rounded-lg bg-white/10 p-1.5"
                    />
                    <div>
                      <div className="text-xs uppercase tracking-wider text-slate-400">Client Partner</div>
                      <div className="text-base font-bold text-white">{project.clientName}</div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Metrics Strip */}
            {Array.isArray(project.metrics) && project.metrics.length > 0 && (
              <div className="grid sm:grid-cols-3 gap-4 mb-10">
                {project.metrics.map((m, idx) => (
                  <div key={idx} className="glass-card rounded-2xl p-5 border border-purple-500/20 text-center">
                    <div className="font-display text-2xl sm:text-3xl font-extrabold text-gradient">{m.value}</div>
                    <div className="text-xs text-slate-300 mt-1">{m.label}</div>
                  </div>
                ))}
              </div>
            )}

            {/* Case Study Narrative Sections */}
            <div className="space-y-6">
              <div className="glass-card rounded-3xl p-7 sm:p-9 border border-white/10 space-y-3">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-pink-300">
                  <Compass className="w-4 h-4" />
                  1. The Business Challenge &amp; Discovery
                </div>
                <p className="text-slate-300 leading-relaxed whitespace-pre-line">{project.challenge}</p>
                {project.researchNotes && (
                  <div className="mt-4 pt-4 border-t border-white/10">
                    <div className="text-xs font-semibold text-purple-300 mb-1.5">Research &amp; Audit Findings</div>
                    <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-line">{project.researchNotes}</p>
                  </div>
                )}
              </div>

              <div className="glass-card rounded-3xl p-7 sm:p-9 border border-white/10 space-y-3">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-300">
                  <Wrench className="w-4 h-4" />
                  2. The Solution We Solved &amp; Engineered
                </div>
                <p className="text-slate-300 leading-relaxed whitespace-pre-line">{project.solution}</p>
              </div>

              <div className="glass-card rounded-3xl p-7 sm:p-9 border border-emerald-500/20 space-y-3">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-300">
                  <TrendingUp className="w-4 h-4" />
                  3. How We Helped Build &amp; Scale Their Business
                </div>
                <p className="text-slate-200 leading-relaxed whitespace-pre-line">{project.businessImpact}</p>
              </div>

              {Array.isArray(project.technologies) && project.technologies.length > 0 && (
                <div className="glass-card rounded-2xl p-6 border border-white/10 flex flex-wrap items-center justify-between gap-4">
                  <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-300">
                    <Lightbulb className="w-4 h-4 text-purple-400" />
                    Technology Stack
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-xs font-medium text-slate-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* CTA */}
            <div className="mt-12 glass-card rounded-3xl p-8 text-center border border-purple-500/25 space-y-4">
              <h2 className="font-display text-2xl font-extrabold text-white">
                Want Similar Results for Your Business?
              </h2>
              <p className="text-sm text-slate-300 max-w-xl mx-auto">
                Schedule a free discovery session with our architects to map out your custom software solution.
              </p>
              <button
                type="button"
                onClick={() => setConsultOpen(true)}
                className="btn-gradient px-6 py-3 rounded-xl text-sm font-semibold text-white cursor-pointer"
              >
                Book Free Consultation
              </button>
            </div>
          </Reveal>

          {related.length > 0 && (
            <section className="mt-20">
              <Reveal>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="font-display text-2xl font-extrabold text-white">More Client Case Studies</h2>
                  <Link href="/projects" className="text-xs font-semibold text-purple-300 hover:text-white inline-flex items-center gap-1">
                    All Projects <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {related.map((item) => (
                    <Link
                      key={item.id}
                      href={`/projects/${item.slug}`}
                      className="group glass-card blog-card-interactive rounded-2xl p-5 flex flex-col justify-between space-y-4 border border-white/10"
                    >
                      <div className="space-y-2">
                        <span className="inline-block px-2.5 py-0.5 rounded-full bg-purple-500/15 border border-purple-400/25 text-[11px] font-semibold text-purple-300">
                          {item.industry}
                        </span>
                        <h3 className="font-display text-base font-bold text-white group-hover:text-purple-200 transition-colors line-clamp-2">
                          {item.title}
                        </h3>
                        <p className="text-xs text-slate-400 line-clamp-2">{item.summary}</p>
                      </div>
                      <div className="flex items-center justify-between text-[11px] text-slate-400 pt-3 border-t border-white/10">
                        <span>{item.clientName}</span>
                        <span className="text-purple-300 inline-flex items-center gap-1 font-semibold">
                          View <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </Reveal>
            </section>
          )}
        </div>
      </main>

            <ConsultationModal open={consultOpen} onClose={() => setConsultOpen(false)} />
    </div>
  );
}
