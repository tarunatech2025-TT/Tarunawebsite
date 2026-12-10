'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Briefcase,
  Building2,
  CheckCircle2,
  Layers,
  Search,
  Sparkles,
  TrendingUp,
  X,
} from 'lucide-react';
import { resolveMediaUrl } from '@/lib/apiClient';
import { useProjectsQuery } from '@/lib/useSiteData';
import SeoHead from '@/components/admin/SeoHead';
import { Reveal } from '@/components/ui/Reveal';
import OptimizedBackgroundVideo from '@/components/ui/OptimizedBackgroundVideo';
import ConsultationModal from '@/components/ConsultationModal';

const COLOR_STYLES = {
  purple: {
    pill: 'bg-purple-500/15 text-purple-300 border-purple-400/30',
    banner: 'from-purple-600/30 via-fuchsia-500/15 to-indigo-600/25',
    accent: 'text-purple-300',
  },
  pink: {
    pill: 'bg-pink-500/15 text-pink-300 border-pink-400/30',
    banner: 'from-pink-600/30 via-purple-500/15 to-rose-600/25',
    accent: 'text-pink-300',
  },
  blue: {
    pill: 'bg-blue-500/15 text-blue-300 border-blue-400/30',
    banner: 'from-blue-600/30 via-indigo-500/15 to-cyan-600/25',
    accent: 'text-blue-300',
  },
  cyan: {
    pill: 'bg-cyan-500/15 text-cyan-300 border-cyan-400/30',
    banner: 'from-cyan-600/30 via-sky-500/15 to-blue-600/25',
    accent: 'text-cyan-300',
  },
  amber: {
    pill: 'bg-amber-500/15 text-amber-300 border-amber-400/30',
    banner: 'from-amber-600/30 via-orange-500/15 to-yellow-600/25',
    accent: 'text-amber-300',
  },
};

function getInitials(name = '') {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0].toUpperCase())
    .join('');
}

export default function ProjectsPage() {
  const { data, isLoading: loading, error: queryError } = useProjectsQuery();
  const error = queryError?.message || '';
  const brand = true;
  const [search, setSearch] = useState('');
  const [activeIndustry, setActiveIndustry] = useState('All');
  const [consultOpen, setConsultOpen] = useState(false);

  const projects = useMemo(() => data?.projects || [], [data]);

  const industries = useMemo(() => {
    const counts = new Map();
    projects.forEach((p) => {
      const ind = p.industry || 'Enterprise';
      counts.set(ind, (counts.get(ind) || 0) + 1);
    });
    return [
      { name: 'All', count: projects.length },
      ...Array.from(counts.entries()).map(([name, count]) => ({ name, count })),
    ];
  }, [projects]);

  const featuredProject = useMemo(() => {
    if (!projects.length) return null;
    return projects.find((p) => p.isFeatured) || projects[0];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    const q = search.trim().toLowerCase();
    return projects.filter((proj) => {
      const matchesIndustry = activeIndustry === 'All' || proj.industry === activeIndustry;
      if (!matchesIndustry) return false;
      if (!q) return true;
      const inTitle = proj.title?.toLowerCase().includes(q);
      const inClient = proj.clientName?.toLowerCase().includes(q);
      const inSummary = proj.summary?.toLowerCase().includes(q);
      const inTech = Array.isArray(proj.technologies) && proj.technologies.some((t) => String(t).toLowerCase().includes(q));
      return inTitle || inClient || inSummary || inTech;
    });
  }, [projects, activeIndustry, search]);

  const gridProjects = useMemo(() => {
    if (activeIndustry === 'All' && !search.trim() && featuredProject) {
      return filteredProjects.filter((p) => p.id !== featuredProject.id);
    }
    return filteredProjects;
  }, [filteredProjects, activeIndustry, search, featuredProject]);

  const structuredData = useMemo(() => {
    if (!projects.length) return null;
    return {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'Client Projects & Case Studies — Taruna Technology',
      description: data?.settings?.projectsHeroDescription || '',
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: projects.map((p, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: p.title,
          url: `${window.location.origin}/projects/${p.slug}`,
        })),
      },
    };
  }, [projects, data]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#080818] flex items-center justify-center">
        <div className="w-10 h-10 rounded-full border-2 border-purple-500 border-t-transparent animate-spin" />
      </div>
    );
  }

  const settings = data?.settings;
  if (error || !settings || !brand) {
    return (
      <div className="min-h-screen bg-[#070615] flex items-center justify-center px-6 text-center">
        <div className="glass-card rounded-2xl p-8 max-w-md">
          <h2 className="text-xl font-bold text-white mb-2">Backend Connection Needed</h2>
          <p className="text-sm text-slate-400 mb-4">{error || 'Unable to load projects.'}</p>
          <Link href="/admin" className="btn-gradient inline-block px-5 py-2.5 rounded-lg text-sm font-semibold text-white">
            Go to Admin Panel
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#070615] text-slate-200 relative overflow-x-hidden">
      <SeoHead
        title="Projects & Case Studies — Taruna Technology | Client Solutions & Impact"
        description={settings.projectsHeroDescription}
        path="/projects"
        keywords="Taruna Technology projects, ERP case studies, custom software portfolio, client solutions"
        structuredData={structuredData}
      />
      
      <main>
        {/* 1. HERO SECTION */}
        <section className="relative min-h-[72vh] flex items-center justify-center pt-28 pb-16 overflow-hidden">
          {settings.projectsHeroBgVideoUrl ? (
            <OptimizedBackgroundVideo
              src={resolveMediaUrl(settings.projectsHeroBgVideoUrl)}
              className="absolute inset-0 w-full h-full object-cover opacity-60 brightness-110"
            />
          ) : null}
          <div className="absolute inset-0 bg-gradient-to-b from-[#070615]/60 via-[#0b0820]/45 to-[#070615]" />
          <div className="absolute -top-24 left-1/4 w-96 h-96 rounded-full bg-purple-600/20 blur-[120px] animate-float-slow pointer-events-none" />
          <div className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full bg-cyan-500/15 blur-[110px] animate-float-slow pointer-events-none" />

          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
            <Reveal>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-card text-xs font-semibold tracking-wider text-purple-200 mb-6">
                <Sparkles className="w-3.5 h-3.5 text-pink-400" />
                {settings.projectsHeroBadge}
              </span>

              <h1 className="font-display text-4xl sm:text-6xl font-extrabold leading-[1.08] text-white mb-6">
                <span className="block">{settings.projectsHeroTitle}</span>
                <span className="block text-gradient">{settings.projectsHeroTitleHighlight}</span>
              </h1>

              <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed mb-8">
                {settings.projectsHeroDescription}
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-slate-300">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card">
                  <Briefcase className="w-3.5 h-3.5 text-purple-400" />
                  {projects.length} Delivered Case {projects.length === 1 ? 'Study' : 'Studies'}
                </span>
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card">
                  <Building2 className="w-3.5 h-3.5 text-cyan-400" />
                  {Math.max(0, industries.length - 1)} Industries Transformed
                </span>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 2. FEATURED CASE STUDY */}
        {featuredProject && activeIndustry === 'All' && !search.trim() && (
          <section className="pb-16 relative z-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <Reveal>
                <div className="flex items-center gap-2 text-xs font-bold tracking-[0.22em] uppercase text-purple-300 mb-4">
                  <span className="w-2 h-2 rounded-full bg-pink-400 animate-pulse" />
                  FEATURED CASE STUDY
                </div>

                <Link
                  href={`/projects/${featuredProject.slug}`}
                  className="group block glass-card blog-card-interactive rounded-3xl overflow-hidden border border-white/10"
                >
                  <div className="grid lg:grid-cols-12 items-stretch">
                    <div className="lg:col-span-5 relative min-h-[260px] lg:min-h-[380px] overflow-hidden">
                      {featuredProject.coverImageUrl ? (
                        <img
                          src={resolveMediaUrl(featuredProject.coverImageUrl)}
                          alt={`${featuredProject.clientName} — ${featuredProject.title}`}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                        />
                      ) : (
                        <div
                          className={`w-full h-full bg-gradient-to-br ${
                            (COLOR_STYLES[featuredProject.color] || COLOR_STYLES.purple).banner
                          } flex items-center justify-center p-8 relative`}
                        >
                          <div className="relative text-center space-y-4">
                            {featuredProject.clientLogoUrl ? (
                              <img
                                src={resolveMediaUrl(featuredProject.clientLogoUrl)}
                                alt={featuredProject.clientName}
                                className="h-16 w-auto mx-auto object-contain rounded-xl bg-white/10 p-2"
                              />
                            ) : (
                              <div className="w-16 h-16 mx-auto rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center text-xl font-extrabold text-white">
                                {getInitials(featuredProject.clientName)}
                              </div>
                            )}
                            <div className="text-sm font-bold text-white">{featuredProject.clientName}</div>
                            <span className="inline-block text-xs font-semibold uppercase tracking-widest text-white/75">
                              {featuredProject.industry}
                            </span>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-between space-y-6">
                      <div className="space-y-4">
                        <div className="flex flex-wrap items-center gap-3 text-xs">
                          <span
                            className={`px-3 py-1 rounded-full border font-semibold ${
                              (COLOR_STYLES[featuredProject.color] || COLOR_STYLES.purple).pill
                            }`}
                          >
                            {featuredProject.industry}
                          </span>
                          <span className="text-slate-300 font-semibold inline-flex items-center gap-1.5">
                            <Building2 className="w-3.5 h-3.5 text-purple-400" />
                            {featuredProject.clientName}
                          </span>
                          <span className="text-slate-400">• {featuredProject.timeline}</span>
                        </div>

                        <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white group-hover:text-gradient transition-colors leading-snug">
                          {featuredProject.title}
                        </h2>

                        <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                          {featuredProject.summary}
                        </p>

                        {Array.isArray(featuredProject.metrics) && featuredProject.metrics.length > 0 && (
                          <div className="grid grid-cols-3 gap-3 pt-2">
                            {featuredProject.metrics.slice(0, 3).map((m, idx) => (
                              <div key={idx} className="rounded-xl bg-white/[0.04] border border-white/10 p-3">
                                <div className="text-base sm:text-lg font-extrabold text-white">{m.value}</div>
                                <div className="text-[11px] text-slate-400">{m.label}</div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/10">
                        <div className="flex flex-wrap gap-1.5">
                          {(featuredProject.technologies || []).slice(0, 4).map((tech) => (
                            <span
                              key={tech}
                              className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-[11px] text-slate-300"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <span className="inline-flex items-center gap-2 text-sm font-semibold text-purple-300 group-hover:text-pink-300 transition-colors">
                          Explore Case Study
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" />
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </Reveal>
            </div>
          </section>
        )}

        {/* 3. FILTER & PROJECTS GRID */}
        <section className="py-12 pb-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
                <div>
                  <span className="text-xs font-bold tracking-[0.22em] uppercase text-purple-400">
                    — {settings.projectsSectionEyebrow}
                  </span>
                  <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white mt-2">
                    {settings.projectsSectionTitle}{' '}
                    <span className="text-gradient">{settings.projectsSectionTitleHighlight}</span>
                  </h2>
                </div>

                <div className="relative w-full lg:w-80">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search client, industry, tech..."
                    className="w-full rounded-xl bg-white/5 border border-white/10 pl-10 pr-9 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-purple-400 transition-colors"
                  />
                  {search && (
                    <button
                      type="button"
                      onClick={() => setSearch('')}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
                      aria-label="Clear search"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 mb-10">
                {industries.map((ind) => {
                  const active = activeIndustry === ind.name;
                  return (
                    <button
                      key={ind.name}
                      type="button"
                      onClick={() => setActiveIndustry(ind.name)}
                      className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-all duration-300 cursor-pointer ${
                        active
                          ? 'btn-gradient text-white shadow-lg shadow-purple-500/25'
                          : 'glass-card text-slate-300 hover:text-white hover:border-purple-400/40'
                      }`}
                    >
                      <span>{ind.name}</span>
                      <span
                        className={`px-1.5 py-0.5 rounded-full text-[10px] ${
                          active ? 'bg-white/20 text-white' : 'bg-white/5 text-slate-400'
                        }`}
                      >
                        {ind.count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </Reveal>

            {gridProjects.length === 0 && (activeIndustry !== 'All' || search.trim()) ? (
              <div className="glass-card rounded-3xl p-12 text-center max-w-lg mx-auto animate-fade-slide-up">
                <Layers className="w-10 h-10 text-purple-400 mx-auto mb-3" />
                <h3 className="text-lg font-bold text-white mb-2">No matching projects found</h3>
                <p className="text-sm text-slate-400 mb-5">
                  Try clearing your search or selecting another industry filter.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearch('');
                    setActiveIndustry('All');
                  }}
                  className="btn-gradient px-5 py-2.5 rounded-xl text-xs font-semibold text-white cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div
                key={`${activeIndustry}-${search}`}
                className="grid md:grid-cols-2 lg:grid-cols-3 gap-7 animate-fade-slide-up"
              >
                {gridProjects.map((project, idx) => {
                  const theme = COLOR_STYLES[project.color] || COLOR_STYLES.purple;
                  const topMetric = Array.isArray(project.metrics) && project.metrics[0];
                  return (
                    <Reveal key={project.id} delay={idx * 75}>
                      <Link
                        href={`/projects/${project.slug}`}
                        className="group glass-card blog-card-interactive rounded-2xl flex flex-col h-full border border-white/10"
                      >
                        <div className="relative h-48 overflow-hidden rounded-t-2xl">
                          {project.coverImageUrl ? (
                            <img
                              src={resolveMediaUrl(project.coverImageUrl)}
                              alt={`${project.clientName} — ${project.title}`}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                            />
                          ) : (
                            <div
                              className={`w-full h-full bg-gradient-to-br ${theme.banner} flex items-center justify-center p-6`}
                            >
                              {project.clientLogoUrl ? (
                                <img
                                  src={resolveMediaUrl(project.clientLogoUrl)}
                                  alt={project.clientName}
                                  className="h-14 w-auto object-contain rounded-xl bg-white/10 p-2 group-hover:scale-110 transition-transform duration-500"
                                />
                              ) : (
                                <div className="w-14 h-14 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center text-lg font-extrabold text-white group-hover:scale-110 transition-transform duration-500">
                                  {getInitials(project.clientName)}
                                </div>
                              )}
                            </div>
                          )}
                          <div className="absolute top-3 left-3">
                            <span className={`px-3 py-1 rounded-full border text-[11px] font-semibold backdrop-blur-md ${theme.pill}`}>
                              {project.industry}
                            </span>
                          </div>
                        </div>

                        <div className="p-6 flex flex-col flex-1 justify-between space-y-5">
                          <div className="space-y-3">
                            <div className="flex items-center justify-between text-xs text-slate-400">
                              <span className="font-semibold text-slate-200 inline-flex items-center gap-1.5">
                                <Building2 className="w-3.5 h-3.5 text-purple-400" />
                                {project.clientName}
                              </span>
                              <span>{project.timeline}</span>
                            </div>

                            <h3 className="font-display text-lg font-bold text-white group-hover:text-purple-200 transition-colors leading-snug line-clamp-2">
                              {project.title}
                            </h3>

                            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed line-clamp-3">
                              {project.summary}
                            </p>

                            {topMetric && (
                              <div className="rounded-xl bg-white/[0.04] border border-white/10 px-3.5 py-2.5 flex items-center justify-between">
                                <span className="text-[11px] text-slate-400 inline-flex items-center gap-1.5">
                                  <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
                                  {topMetric.label}
                                </span>
                                <span className="text-sm font-extrabold text-white">{topMetric.value}</span>
                              </div>
                            )}
                          </div>

                          <div className="flex items-center justify-between pt-4 border-t border-white/10 text-xs">
                            <span className="inline-flex items-center gap-1 text-emerald-300">
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              Delivered
                            </span>
                            <span className={`inline-flex items-center gap-1 font-semibold ${theme.accent}`}>
                              View Case Study
                              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-300" />
                            </span>
                          </div>
                        </div>
                      </Link>
                    </Reveal>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* 4. CTA SECTION */}
        <section className="pb-24">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="glass-card rounded-3xl p-8 sm:p-12 text-center border border-purple-500/25 relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(168,85,247,0.16),transparent_70%)] pointer-events-none" />
                <div className="relative z-10 space-y-4">
                  <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-white">
                    {settings.projectsCtaTitle}
                  </h2>
                  <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto">
                    {settings.projectsCtaSubtitle}
                  </p>
                  <div className="pt-3 flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => setConsultOpen(true)}
                      className="btn-gradient px-6 py-3 rounded-xl text-sm font-semibold text-white cursor-pointer"
                    >
                      Start Your Project
                    </button>
                    <Link
                      href="/services"
                      className="px-6 py-3 rounded-xl glass-card text-sm font-semibold text-slate-200 hover:text-white"
                    >
                      Explore Services
                    </Link>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

            <ConsultationModal open={consultOpen} onClose={() => setConsultOpen(false)} />
    </div>
  );
}
