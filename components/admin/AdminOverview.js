'use client';

import {
  ArrowRight,
  BookOpen,
  Briefcase,
  CheckCircle2,
  ExternalLink,
  GraduationCap,
  Inbox,
  LayoutGrid,
  MessageSquare,
  Sparkles,
} from 'lucide-react';
import Link from 'next/link';

const PAGE_GUIDE = [
  {
    tab: 'hero',
    title: 'Home Page & Brand Identity',
    where: 'Home Page (/) + Top Menu Bar',
    desc: 'Change your company logo, top navigation links, main hero headline, and background video.',
    livePath: '/',
  },
  {
    tab: 'about',
    title: 'About Us & 24/7 Support',
    where: 'About Page (/about) + Home Section',
    desc: 'Update your company story, mission statement, and support highlights.',
    livePath: '/about',
  },
  {
    tab: 'services',
    title: 'IT Services',
    where: 'Services Page (/services) + Home Section',
    desc: 'Add, edit, or reorder the services you offer to clients.',
    livePath: '/services',
  },
  {
    tab: 'products',
    title: 'Software Products',
    where: 'Products Page (/products)',
    desc: 'Manage your ERP, CRM, Billing, and custom software product listings.',
    livePath: '/products',
  },
  {
    tab: 'projects',
    title: 'Projects & Case Studies',
    where: 'Projects Page (/projects)',
    desc: 'Showcase client companies, research notes, problems solved, and business results.',
    livePath: '/projects',
  },
  {
    tab: 'education',
    title: 'Education & Courses',
    where: 'Education Page (/education)',
    desc: 'Update training courses, duration, skill tags, and spotlight cards.',
    livePath: '/education',
  },
  {
    tab: 'global-page',
    title: 'Global Reach Page',
    where: 'Global Reach Page (/global)',
    desc: 'Edit your international presence hubs, global services, standards, and impact numbers.',
    livePath: '/global',
  },
  {
    tab: 'blog',
    title: 'Blog & Articles',
    where: 'Blog Page (/blog)',
    desc: 'Write, publish, or save draft articles with cover images and categories.',
    livePath: '/blog',
  },
  {
    tab: 'contact',
    title: 'Contact Info & Footer',
    where: 'Contact Page (/contact) + Bottom Footer',
    desc: 'Edit phone numbers, email addresses, India & USA office addresses, and social links.',
    livePath: '/contact',
  },
];

export default function AdminOverview({ content, leads = [], demoRequests = [], onSelectTab }) {
  const newLeads = leads.filter((l) => l.status === 'new').length;
  const newDemos = demoRequests.filter((d) => d.status === 'new').length;

  const stats = [
    {
      label: 'Blog Articles',
      value: (content.blogPosts || []).length,
      icon: BookOpen,
      color: 'text-purple-300 bg-purple-500/15 border-purple-400/25',
      tab: 'blog',
    },
    {
      label: 'Client Projects',
      value: (content.projects || []).length,
      icon: Briefcase,
      color: 'text-cyan-300 bg-cyan-500/15 border-cyan-400/25',
      tab: 'projects',
    },
    {
      label: 'Software Products',
      value: (content.products || []).length,
      icon: LayoutGrid,
      color: 'text-pink-300 bg-pink-500/15 border-pink-400/25',
      tab: 'products',
    },
    {
      label: 'Courses',
      value: (content.courses || []).length,
      icon: GraduationCap,
      color: 'text-amber-300 bg-amber-500/15 border-amber-400/25',
      tab: 'education',
    },
    {
      label: 'Consultation Leads',
      value: leads.length,
      badge: newLeads > 0 ? `${newLeads} New` : null,
      icon: Inbox,
      color: 'text-emerald-300 bg-emerald-500/15 border-emerald-400/25',
      tab: 'leads',
    },
    {
      label: 'Demo Requests',
      value: demoRequests.length,
      badge: newDemos > 0 ? `${newDemos} New` : null,
      icon: MessageSquare,
      color: 'text-blue-300 bg-blue-500/15 border-blue-400/25',
      tab: 'demo-requests',
    },
  ];

  return (
    <div className="space-y-6 animate-fade-slide-up">
      {/* Welcome & 3-Step Simple Guide */}
      <div className="glass-card rounded-2xl p-6 sm:p-8 border border-purple-500/25 bg-gradient-to-br from-purple-600/15 via-[#100d24] to-pink-600/10">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-xs font-semibold text-purple-200">
              <Sparkles className="w-3.5 h-3.5 text-pink-400" />
              Easy Website Manager
            </span>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
              Welcome to Taruna Technology Admin
            </h1>
            <p className="text-sm text-slate-300 leading-relaxed">
              Manage every page, article, project, and customer inquiry in one place — no coding needed. Every section shows exactly where your changes appear on the live website.
            </p>
          </div>

          <div className="grid sm:grid-cols-3 lg:grid-cols-1 gap-2.5 shrink-0 text-xs">
            <div className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-white/5 border border-white/10">
              <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0" />
              <span>1. Pick a page from the menu</span>
            </div>
            <div className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-white/5 border border-white/10">
              <CheckCircle2 className="w-4 h-4 text-pink-400 shrink-0" />
              <span>2. Edit text or upload images</span>
            </div>
            <div className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-white/5 border border-white/10">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>3. Click Save Changes</span>
            </div>
          </div>
        </div>
      </div>

      {/* Live Stats Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <button
              key={s.label}
              type="button"
              onClick={() => onSelectTab(s.tab)}
              className="glass-card rounded-2xl p-4 sm:p-5 text-left hover:border-purple-400/40 transition-all group cursor-pointer"
            >
              <div className="flex items-center justify-between mb-3">
                <div className={`w-10 h-10 rounded-xl border flex items-center justify-center ${s.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                {s.badge && (
                  <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[11px] font-bold">
                    {s.badge}
                  </span>
                )}
              </div>
              <div className="font-display text-2xl font-extrabold text-white">{s.value}</div>
              <div className="text-xs text-slate-400 flex items-center justify-between mt-1">
                <span>{s.label}</span>
                <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all text-purple-300" />
              </div>
            </button>
          );
        })}
      </div>

      {/* Where Everything Lives Directory */}
      <div className="glass-card rounded-2xl p-6 space-y-4">
        <div>
          <h2 className="font-display text-lg font-bold text-white">What Would You Like to Update?</h2>
          <p className="text-xs text-slate-400">Choose any page below to edit its content or preview it live.</p>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          {PAGE_GUIDE.map((item) => (
            <div
              key={item.tab}
              className="rounded-xl bg-white/[0.03] border border-white/10 p-4 flex flex-col justify-between gap-3 hover:border-purple-400/35 transition-colors"
            >
              <div className="space-y-1">
                <div className="text-[11px] font-semibold text-purple-300">{item.where}</div>
                <h3 className="text-sm font-bold text-white">{item.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => onSelectTab(item.tab)}
                  className="text-xs font-semibold text-purple-300 hover:text-white inline-flex items-center gap-1 cursor-pointer"
                >
                  Edit This Page <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <Link
                  href={item.livePath}
                  target="_blank"
                  className="text-[11px] text-slate-400 hover:text-white inline-flex items-center gap-1"
                >
                  View Live <ExternalLink className="w-3 h-3" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
