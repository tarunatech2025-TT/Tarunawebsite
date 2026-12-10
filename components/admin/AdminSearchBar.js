'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  GraduationCap,
  Inbox,
  LayoutGrid,
  MessageSquare,
  Search,
  Sparkles,
  Wrench,
  X,
} from 'lucide-react';

const SECTION_SHORTCUTS = [
  { tab: 'overview', label: 'Overview & Guide', hint: 'Dashboard summary and quick start' },
  { tab: 'hero', label: 'Home & Brand', hint: 'Logo, navigation menu, hero title, video' },
  { tab: 'about', label: 'About & Support', hint: 'Company story, mission, 24/7 support' },
  { tab: 'services', label: 'Services', hint: 'IT services list and descriptions' },
  { tab: 'products', label: 'Products', hint: 'ERP, CRM, Billing, custom software' },
  { tab: 'projects', label: 'Projects & Case Studies', hint: 'Client projects, solutions, research, SEO' },
  { tab: 'education', label: 'Education & Courses', hint: 'Training courses and spotlight' },
  { tab: 'global-page', label: 'Global Reach Page', hint: 'International hubs, global services, impact stats (/global)' },
  { tab: 'blog', label: 'Blog & Articles', hint: 'Articles, cover images, drafts' },
  { tab: 'careers', label: 'Careers & Resumes', hint: 'Open positions, PDF resumes, hiring pipeline' },
  { tab: 'why-stats', label: 'Why Choose & Stats', hint: 'Trust pillars and animated counters' },
  { tab: 'global', label: 'Global & Partners', hint: 'Countries served and partner logos' },
  { tab: 'analytics', label: 'Visitor Analytics', hint: 'Regional traffic showcase' },
  { tab: 'testimonials', label: 'Testimonials', hint: 'Client reviews and ratings' },
  { tab: 'contact', label: 'Contact & Footer', hint: 'Phone, email, India/USA offices, social links' },
  { tab: 'leads', label: 'Consultation Leads', hint: 'Contact form submissions' },
  { tab: 'demo-requests', label: 'Demo Requests', hint: 'Product demo inquiries' },
  { tab: 'security', label: 'Security & Password', hint: 'Change admin password' },
];

export default function AdminSearchBar({ content, leads = [], demoRequests = [], onNavigateResult }) {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);
  const containerRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        inputRef.current?.focus();
        setOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const onClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];

    const matches = [];

    // 1. Projects (direct edit)
    (content?.projects || []).forEach((p) => {
      const hay = `${p.title} ${p.clientName} ${p.industry} ${(p.technologies || []).join(' ')}`.toLowerCase();
      if (hay.includes(q)) {
        matches.push({
          key: `project-${p.id}`,
          category: 'Project',
          title: p.title,
          subtitle: `${p.clientName} • ${p.industry}`,
          icon: Briefcase,
          color: 'text-cyan-300 bg-cyan-500/15',
          tab: 'projects',
          editTarget: { type: 'project', id: p.id },
        });
      }
    });

    // 2. Blog Posts (direct edit)
    (content?.blogPosts || []).forEach((b) => {
      const hay = `${b.title} ${b.category} ${b.authorName} ${(b.tags || []).join(' ')}`.toLowerCase();
      if (hay.includes(q)) {
        matches.push({
          key: `blog-${b.id}`,
          category: 'Blog Post',
          title: b.title,
          subtitle: `${b.category} • ${b.isPublished ? 'Published' : 'Draft'}`,
          icon: BookOpen,
          color: 'text-purple-300 bg-purple-500/15',
          tab: 'blog',
          editTarget: { type: 'blog', id: b.id },
        });
      }
    });

    // 3. Products
    (content?.products || []).forEach((pr) => {
      if (`${pr.title} ${pr.subtitle}`.toLowerCase().includes(q)) {
        matches.push({
          key: `product-${pr.id}`,
          category: 'Product',
          title: pr.title,
          subtitle: pr.subtitle,
          icon: LayoutGrid,
          color: 'text-pink-300 bg-pink-500/15',
          tab: 'products',
        });
      }
    });

    // 4. Services
    (content?.services || []).forEach((sv) => {
      if (`${sv.title} ${sv.subtitle || ''}`.toLowerCase().includes(q)) {
        matches.push({
          key: `service-${sv.id}`,
          category: 'Service',
          title: sv.title,
          subtitle: 'Services Page',
          icon: Wrench,
          color: 'text-blue-300 bg-blue-500/15',
          tab: 'services',
        });
      }
    });

    // 5. Courses
    (content?.courses || []).forEach((c) => {
      if (`${c.title} ${c.description || ''}`.toLowerCase().includes(q)) {
        matches.push({
          key: `course-${c.id}`,
          category: 'Course',
          title: c.title,
          subtitle: `${c.duration} • ${c.level}`,
          icon: GraduationCap,
          color: 'text-amber-300 bg-amber-500/15',
          tab: 'education',
        });
      }
    });

    // 6. Leads & Demo Requests
    leads.forEach((l) => {
      if (`${l.fullName} ${l.email} ${l.service || ''}`.toLowerCase().includes(q)) {
        matches.push({
          key: `lead-${l.id}`,
          category: 'Lead',
          title: l.fullName,
          subtitle: `${l.email} • ${l.status}`,
          icon: Inbox,
          color: 'text-emerald-300 bg-emerald-500/15',
          tab: 'leads',
        });
      }
    });

    demoRequests.forEach((d) => {
      if (`${d.fullName} ${d.email} ${d.product || ''}`.toLowerCase().includes(q)) {
        matches.push({
          key: `demo-${d.id}`,
          category: 'Demo Request',
          title: d.fullName,
          subtitle: `${d.product || 'Product Demo'} • ${d.status}`,
          icon: MessageSquare,
          color: 'text-indigo-300 bg-indigo-500/15',
          tab: 'demo-requests',
        });
      }
    });

    // 7. Page / Section Shortcuts
    SECTION_SHORTCUTS.forEach((sec) => {
      if (`${sec.label} ${sec.hint}`.toLowerCase().includes(q)) {
        matches.push({
          key: `section-${sec.tab}`,
          category: 'Section',
          title: sec.label,
          subtitle: sec.hint,
          icon: Sparkles,
          color: 'text-slate-200 bg-white/10',
          tab: sec.tab,
        });
      }
    });

    return matches.slice(0, 10);
  }, [query, content, leads, demoRequests]);

  function selectResult(item) {
    if (!item) return;
    onNavigateResult(item);
    setOpen(false);
    setQuery('');
    setActiveIdx(0);
  }

  function handleKeyDown(e) {
    if (!open || results.length === 0) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIdx((i) => (i + 1) % results.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIdx((i) => (i - 1 + results.length) % results.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      selectResult(results[activeIdx] || results[0]);
    } else if (e.key === 'Escape') {
      setOpen(false);
    }
  }

  return (
    <div ref={containerRef} className="relative w-full max-w-md">
      <div className="relative flex items-center">
        <Search className="w-4 h-4 text-purple-300 absolute left-3.5 pointer-events-none" />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
            setActiveIdx(0);
          }}
          onKeyDown={handleKeyDown}
          placeholder="Search projects, blog, pages, leads..."
          className="w-full rounded-xl bg-white/[0.06] border border-purple-500/25 pl-10 pr-16 py-2 text-xs sm:text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-purple-400 focus:bg-white/[0.09] transition-all"
        />
        {query ? (
          <button
            type="button"
            onClick={() => {
              setQuery('');
              inputRef.current?.focus();
            }}
            className="absolute right-2.5 p-1 text-slate-400 hover:text-white cursor-pointer"
            aria-label="Clear search"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        ) : (
          <span className="hidden sm:inline-block absolute right-2.5 px-1.5 py-0.5 rounded bg-white/10 text-[10px] font-semibold text-slate-400 pointer-events-none">
            Ctrl K
          </span>
        )}
      </div>

      {open && query.trim().length > 0 && (
        <div className="absolute left-0 right-0 mt-2 rounded-2xl bg-[#0e0b24]/95 backdrop-blur-xl border border-purple-500/30 shadow-2xl overflow-hidden z-50 animate-fade-slide-up">
          {results.length === 0 ? (
            <div className="p-4 text-center text-xs text-slate-400">
              No matching pages, projects, or articles for &ldquo;{query}&rdquo;.
            </div>
          ) : (
            <div className="max-h-80 overflow-y-auto divide-y divide-white/5">
              {results.map((item, idx) => {
                const Icon = item.icon;
                const active = idx === activeIdx;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onMouseEnter={() => setActiveIdx(idx)}
                    onClick={() => selectResult(item)}
                    className={`w-full px-4 py-3 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer ${
                      active ? 'bg-purple-500/20' : 'hover:bg-white/5'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${item.color}`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-xs sm:text-sm font-semibold text-white truncate">{item.title}</span>
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-white/10 text-slate-300 shrink-0">
                            {item.category}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-400 truncate">{item.subtitle}</p>
                      </div>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-purple-300 shrink-0" />
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
