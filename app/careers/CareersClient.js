'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  ChevronDown,
  Clock,
  Globe,
  Laptop,
  MapPin,
  Rocket,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { resolveMediaUrl } from '@/lib/apiClient';
import { useCareersQuery } from '@/lib/useSiteData';
import SeoHead from '@/components/admin/SeoHead';
import { CircuitLines } from '@/components/ui/BackgroundEffects';
import OptimizedBackgroundVideo from '@/components/ui/OptimizedBackgroundVideo';
import { Reveal } from '@/components/ui/Reveal';
import GlossyCard from '@/components/ui/GlossyCard';
import CareerApplyModal from '@/components/CareerApplyModal';

const PERKS = [
  {
    icon: Rocket,
    title: 'High-Impact Projects',
    desc: 'Ship real ERP, AI, and SaaS platforms used by businesses across 35+ countries.',
  },
  {
    icon: Laptop,
    title: 'Flexible Hybrid Culture',
    desc: 'Work with modern tooling, async clarity, and balanced hybrid/remote flexibility.',
  },
  {
    icon: TrendingUp,
    title: 'Fast Career Growth',
    desc: 'Direct mentorship from senior architects, regular reviews, and rapid ownership.',
  },
  {
    icon: Sparkles,
    title: 'Continuous Learning',
    desc: 'Access internal workshops, AI/ML labs, and paid certification support.',
  },
];

export default function CareersPage() {
  const { data, isLoading: loading, error: queryError } = useCareersQuery();
  const error = queryError?.message || '';
  const [department, setDepartment] = useState('All');
  const [expandedJob, setExpandedJob] = useState(null);
  const [applyModalJob, setApplyModalJob] = useState(null);

  const settings = data?.settings || {};
  const jobs = data?.jobs || [];
  const departments = useMemo(() => {
    const unique = Array.from(new Set(jobs.map((j) => j.department).filter(Boolean)));
    return ['All', ...unique];
  }, [jobs]);

  const filteredJobs = useMemo(() => {
    if (department === 'All') return jobs;
    return jobs.filter((j) => j.department === department);
  }, [jobs, department]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#080818] flex items-center justify-center">
        <div className="w-10 h-10 rounded-full border-2 border-purple-500 border-t-transparent animate-spin" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#070615] flex items-center justify-center px-6 text-center">
        <div className="glass-card rounded-2xl p-8 max-w-md">
          <h2 className="text-xl font-bold text-white mb-2">Backend Connection Needed</h2>
          <p className="text-sm text-slate-400 mb-4">{error || 'Unable to load careers.'}</p>
          <Link href="/" className="btn-gradient inline-block px-5 py-2.5 rounded-lg text-sm font-semibold text-white">
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#070615] text-slate-200 relative overflow-x-hidden">
      <SeoHead
        title="Careers — Taruna Technology | Join Our Engineering, AI & Design Teams"
        description="Explore open roles at Taruna Technology. Build next-gen software, AI/ML platforms, and digital products with a global engineering team."
        path="/careers"
        keywords="Taruna Technology careers, software engineer jobs Vadodara, AI ML jobs, React developer jobs, IT jobs"
        structuredData={jobs.map((job) => ({
          '@context': 'https://schema.org',
          '@type': 'JobPosting',
          title: job.title,
          description: job.description,
          employmentType: job.employmentType || 'FULL_TIME',
          hiringOrganization: {
            '@type': 'Organization',
            name: 'Taruna Technology',
          },
          jobLocation: {
            '@type': 'Place',
            address: {
              '@type': 'PostalAddress',
              addressLocality: job.location || 'Vadodara',
              addressCountry: 'IN',
            },
          },
        }))}
      />
      
      <main>
        {/* 1. HERO SECTION */}
        <section className="relative pt-32 pb-20 overflow-hidden">
          {settings.careersHeroBgVideoUrl ? (
            <OptimizedBackgroundVideo
              src={resolveMediaUrl(settings.careersHeroBgVideoUrl)}
              className="absolute inset-0 w-full h-full object-cover opacity-60 brightness-110"
            />
          ) : null}
          <div className="absolute inset-0 bg-gradient-to-b from-[#070615]/60 via-[#0b0820]/45 to-[#070615]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_center,rgba(147,51,234,0.16),transparent_60%)]" />
          <CircuitLines />

          <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">
            <Reveal>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-400/30 text-[11px] font-bold tracking-[0.2em] uppercase text-purple-300 mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                CAREERS AT TARUNA TECHNOLOGY
              </span>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-extrabold leading-[1.08] text-white mb-6">
                Build the <span className="text-gradient">Future of Software</span> With Us
              </h1>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto mb-8">
                Join a team of builders, designers, and AI engineers crafting enterprise software and intelligent digital products for clients across 35+ countries.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3.5 mb-10">
                <a
                  href="#open-positions"
                  className="btn-gradient inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-xs sm:text-sm font-bold text-white"
                >
                  Explore Open Roles ({jobs.length})
                  <ArrowRight className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={() => setApplyModalJob({ title: 'General Application' })}
                  className="glass-card px-6 py-3.5 rounded-xl text-xs sm:text-sm font-semibold text-white hover:border-purple-400/40 cursor-pointer"
                >
                  Submit General Resume
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2.5 text-xs text-slate-300">
                <span className="px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 inline-flex items-center gap-1.5">
                  <Globe className="w-3.5 h-3.5 text-purple-400" /> 35+ Global Markets
                </span>
                <span className="px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-pink-400" /> Vadodara &amp; Remote
                </span>
                <span className="px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 inline-flex items-center gap-1.5">
                  <Briefcase className="w-3.5 h-3.5 text-cyan-400" /> Full-time &amp; Internships
                </span>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 2. WHY WORK WITH US */}
        <section className="py-20 border-t border-white/[0.06]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal className="text-center max-w-2xl mx-auto mb-12">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-500/10 border border-purple-400/25 text-[11px] font-bold tracking-[0.18em] uppercase text-purple-300 mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                LIFE AT TARUNA TECH
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
                Why Builders <span className="text-gradient">Choose Us</span>
              </h2>
            </Reveal>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {PERKS.map((perk, idx) => {
                const Icon = perk.icon;
                return (
                  <Reveal key={perk.title} delay={idx * 60}>
                    <GlossyCard className="p-6 h-full">
                      <div className="w-10 h-10 rounded-xl bg-purple-500/15 border border-purple-400/25 flex items-center justify-center text-purple-300 mb-4">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="font-display text-base font-bold text-white mb-2">{perk.title}</h3>
                      <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">{perk.desc}</p>
                    </GlossyCard>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. OPEN POSITIONS */}
        <section id="open-positions" className="py-24 border-t border-white/[0.06]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal className="text-center max-w-2xl mx-auto mb-10">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-500/10 border border-purple-400/25 text-[11px] font-bold tracking-[0.18em] uppercase text-purple-300 mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                OPEN ROLES
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white mb-3">
                Current <span className="text-gradient">Openings</span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-400">
                Upload your PDF resume directly (up to 10 MB). Every application is personally reviewed by our engineering &amp; hiring leads.
              </p>
            </Reveal>

            {/* Department Filter */}
            <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
              {departments.map((dept) => (
                <button
                  key={dept}
                  type="button"
                  onClick={() => setDepartment(dept)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                    department === dept
                      ? 'bg-purple-600/30 border-purple-400/60 text-white'
                      : 'bg-white/[0.03] border-white/10 text-slate-400 hover:text-white'
                  }`}
                >
                  {dept}
                </button>
              ))}
            </div>

            {filteredJobs.length === 0 ? (
              <GlossyCard lift={false} className="p-10 text-center">
                <p className="text-sm text-slate-300 mb-4">
                  No active openings in this department right now, but we always welcome talented builders!
                </p>
                <button
                  type="button"
                  onClick={() => setApplyModalJob({ title: 'General Application' })}
                  className="btn-gradient px-5 py-2.5 rounded-xl text-xs font-bold text-white cursor-pointer"
                >
                  Submit General Resume
                </button>
              </GlossyCard>
            ) : (
              <div className="space-y-4">
                {filteredJobs.map((job, idx) => {
                  const isExpanded = expandedJob === job.id;
                  const reqs = Array.isArray(job.requirements) ? job.requirements : [];
                  const skills = Array.isArray(job.skills) ? job.skills : [];

                  return (
                    <Reveal key={job.id} delay={idx * 50}>
                      <GlossyCard className="p-6">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                          <div className="space-y-2">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="px-2.5 py-0.5 rounded-full bg-purple-500/15 border border-purple-400/25 text-[10px] font-bold uppercase tracking-wider text-purple-300">
                                {job.department}
                              </span>
                              <span className="px-2.5 py-0.5 rounded-full bg-white/[0.05] border border-white/10 text-[10px] text-slate-300">
                                {job.employmentType}
                              </span>
                              {job.salaryRange && (
                                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-400/25 text-[10px] text-emerald-300">
                                  {job.salaryRange}
                                </span>
                              )}
                            </div>

                            <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                              {job.title}
                            </h3>

                            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400">
                              <span className="inline-flex items-center gap-1.5">
                                <MapPin className="w-3.5 h-3.5 text-purple-400" />
                                {job.location}
                              </span>
                              <span className="inline-flex items-center gap-1.5">
                                <Clock className="w-3.5 h-3.5 text-purple-400" />
                                {job.experience}
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center gap-2.5 shrink-0">
                            <button
                              type="button"
                              onClick={() => setExpandedJob(isExpanded ? null : job.id)}
                              className="glass-card px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-200 inline-flex items-center gap-1.5 cursor-pointer"
                            >
                              Details
                              <ChevronDown
                                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                                  isExpanded ? 'rotate-180' : ''
                                }`}
                              />
                            </button>
                            <button
                              type="button"
                              onClick={() => setApplyModalJob(job)}
                              className="btn-gradient px-5 py-2.5 rounded-xl text-xs font-bold text-white inline-flex items-center gap-1.5 cursor-pointer"
                            >
                              Apply Now
                              <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        <p className="mt-3 text-xs sm:text-sm text-slate-300 leading-relaxed">
                          {job.description}
                        </p>

                        {skills.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 mt-4">
                            {skills.map((sk, sIdx) => (
                              <span
                                key={sIdx}
                                className="px-2.5 py-0.5 rounded-md bg-purple-500/10 border border-purple-400/20 text-[11px] font-medium text-purple-200"
                              >
                                {sk}
                              </span>
                            ))}
                          </div>
                        )}

                        {isExpanded && reqs.length > 0 && (
                          <div className="mt-5 pt-4 border-t border-white/10 space-y-2">
                            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">
                              What We&apos;re Looking For
                            </h4>
                            <ul className="space-y-1.5">
                              {reqs.map((r, rIdx) => (
                                <li key={rIdx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-300">
                                  <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                                  <span>{r}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </GlossyCard>
                    </Reveal>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      </main>

      
      {applyModalJob && (
        <CareerApplyModal
          job={applyModalJob}
          jobs={jobs}
          onClose={() => setApplyModalJob(null)}
        />
      )}
    </div>
  );
}
