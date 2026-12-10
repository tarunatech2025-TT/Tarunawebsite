'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  AlertCircle,
  Award,
  BarChart3,
  BookOpen,
  Briefcase,
  CheckCircle2,
  ExternalLink,
  Globe,
  GraduationCap,
  Home,
  Inbox,
  Info,
  LayoutDashboard,
  LayoutGrid,
  Loader2,
  LogOut,
  Menu,
  MessageSquare,
  Phone,
  Quote,
  RotateCcw,
  Save,
  Shield,
  Trash2,
  Wrench,
  X,
} from 'lucide-react';
import { api, clearToken, diffPatch } from '@/lib/apiClient';
import BrandLogo from '@/components/admin/BrandLogo';
import SeoHead from '@/components/admin/SeoHead';
import BlogPostsEditor from '@/components/admin/BlogPostsEditor';
import ProjectsEditor from '@/components/admin/ProjectsEditor';
import CoursesEditor from '@/components/admin/CoursesEditor';
import CareersEditor from '@/components/admin/CareersEditor';
import LegalPoliciesEditor from '@/components/admin/LegalPoliciesEditor';
import AdminOverview from '@/components/admin/AdminOverview';
import AdminSectionBanner from '@/components/admin/AdminSectionBanner';
import AdminSearchBar from '@/components/admin/AdminSearchBar';
import GlobalReachEditor from '@/components/admin/GlobalReachEditor';
import AdminLivePreview from '@/components/admin/AdminLivePreview';
import {
  AdminErrorCard,
  AdminSkeleton,
  CollectionPanel,
  Field,
  FormSection,
  MediaUploadField,
  ProcessStepsEditor,
  ProductsEditor,
  TextArea,
} from '@/components/admin/AdminFormUI';
import { useAdminTabData } from '@/lib/useAdminData';

function getSocialUrl(socialLinks, platform) {
  const list = Array.isArray(socialLinks) ? socialLinks : [];
  const found = list.find((s) => String(s?.platform || '').toLowerCase() === platform);
  return found?.url || '';
}

function setSocialUrl(socialLinks, platform, url) {
  const list = Array.isArray(socialLinks) ? socialLinks : [];
  const idx = list.findIndex((s) => String(s?.platform || '').toLowerCase() === platform);
  if (idx >= 0) {
    return list.map((item, i) => (i === idx ? { ...item, url } : item));
  }
  return [...list, { platform, url }];
}

const NAV_GROUPS = [
  {
    group: 'Start Here',
    items: [{ id: 'overview', label: 'Overview & Guide', icon: LayoutDashboard }],
  },
  {
    group: 'Website Pages',
    items: [
      { id: 'hero', label: 'Home & Brand', icon: Home },
      { id: 'about', label: 'About & Support', icon: Info },
      { id: 'services', label: 'Services', icon: Wrench },
      { id: 'products', label: 'Products', icon: LayoutGrid },
      { id: 'projects', label: 'Projects & Cases', icon: Briefcase },
      { id: 'education', label: 'Education', icon: GraduationCap },
      { id: 'global-page', label: 'Global Reach Page', icon: Globe },
      { id: 'blog', label: 'Blog & Articles', icon: BookOpen },
      { id: 'careers', label: 'Careers & Resumes', icon: Briefcase },
      { id: 'contact', label: 'Contact & Footer', icon: Phone },
    ],
  },
  {
    group: 'Homepage Sections',
    items: [
      { id: 'why-stats', label: 'Why Choose & Stats', icon: Award },
      { id: 'global', label: 'Global & Partners', icon: Globe },
      { id: 'analytics', label: 'Visitor Analytics', icon: BarChart3 },
      { id: 'testimonials', label: 'Testimonials', icon: Quote },
    ],
  },
  {
    group: 'Customer Inquiries',
    items: [
      { id: 'leads', label: 'Consultation Leads', icon: Inbox },
      { id: 'demo-requests', label: 'Demo Requests', icon: MessageSquare },
    ],
  },
  {
    group: 'Account',
    items: [{ id: 'security', label: 'Security & Password', icon: Shield }],
  },
];

const PREVIEWABLE_TABS = new Set([
  'hero',
  'about',
  'services',
  'products',
  'projects',
  'education',
  'global-page',
  'blog',
  'why-stats',
  'global',
  'analytics',
  'testimonials',
  'contact',
]);

const TAB_INFO = {
  hero: {
    title: 'Home Page Hero & Brand Identity',
    description: 'Update your company name, logo, main welcome headline, and hero background video.',
    locationLabel: 'Top Header (All Pages) & Home Page (/)',
    livePath: '/',
  },
  about: {
    title: 'About Us & 24/7 Support',
    description: 'Edit your company story, mission statement, and customer support highlights.',
    locationLabel: 'About Page (/about) & Home Page About Section',
    livePath: '/about',
  },
  services: {
    title: 'IT Services',
    description: 'Customize the Services page headline, process phases, and service offerings.',
    locationLabel: 'Services Page (/services) & Home Services Grid',
    livePath: '/services',
  },
  products: {
    title: 'Software Products',
    description: 'Manage your ERP, CRM, Billing, and custom software product cards and features.',
    locationLabel: 'Products Page (/products)',
    livePath: '/products',
  },
  projects: {
    title: 'Projects & Client Case Studies',
    description: 'Showcase worked projects, client logos, research notes, solutions solved, and business impact.',
    locationLabel: 'Projects Page (/projects) & Case Study Pages',
    livePath: '/projects',
  },
  education: {
    title: 'Education & Training Courses',
    description: 'Update your training hero, spotlight card, and course catalog.',
    locationLabel: 'Education Page (/education)',
    livePath: '/education',
  },
  'global-page': {
    title: 'Global Reach Page',
    description: 'Customize your international presence hubs, global services, standards, impact numbers, and CTA.',
    locationLabel: 'Global Reach Page (/global)',
    livePath: '/global',
  },
  blog: {
    title: 'Blog & Articles',
    description: 'Write and publish articles with cover images, categories, and tags, or save them as drafts.',
    locationLabel: 'Blog Page (/blog) & Article Pages',
    livePath: '/blog',
  },
  careers: {
    title: 'Careers & Resume Manager',
    description: 'Manage open positions, view compressed PDF resumes, and track 30-day post-review auto-deletion.',
    locationLabel: 'Careers Page (/careers)',
    livePath: '/careers',
  },
  'why-stats': {
    title: 'Why Choose Us & Key Numbers',
    description: 'Edit the trust highlights and animated counter numbers shown on the homepage.',
    locationLabel: 'Home Page (/) — Why Choose & Stats Sections',
    livePath: '/',
  },
  global: {
    title: 'Global Reach & Partner Logos',
    description: 'Manage the countries you serve and the scrolling partner logo strips.',
    locationLabel: 'Home Page (/) — Global Reach & Partners',
    livePath: '/#global-reach',
  },
  analytics: {
    title: 'Visitor Analytics Showcase',
    description: 'Update the regional visitor breakdown displayed on your homepage.',
    locationLabel: 'Home Page (/) — Visitor Analytics Section',
    livePath: '/',
  },
  testimonials: {
    title: 'Client Testimonials',
    description: 'Add or update client reviews, ratings, and quotes.',
    locationLabel: 'Home Page (/) — Client Testimonials',
    livePath: '/',
  },
  contact: {
    title: 'Contact Details & Footer',
    description: 'Update phone numbers, email addresses, India & USA office addresses, and legal policies.',
    locationLabel: 'Contact Page (/contact) & Bottom Footer (All Pages)',
    livePath: '/contact',
  },
  leads: {
    title: 'Consultation Leads',
    description: 'View and track visitors who requested a free consultation from your website.',
    locationLabel: 'Submitted via Contact & Consultation Forms',
    livePath: '/contact',
  },
  'demo-requests': {
    title: 'Product Demo Requests',
    description: 'Review and follow up with prospects who requested a software product demo.',
    locationLabel: 'Submitted via Products Page (/products)',
    livePath: '/products',
  },
  security: {
    title: 'Admin Security & Password',
    description: 'Change your admin login password to keep your website manager secure.',
    locationLabel: 'Admin Login (/admin/login)',
    livePath: '',
  },
};

function SaveButton({ saving, label = 'Save Changes' }) {
  return (
    <button
      type="submit"
      disabled={saving}
      className="btn-gradient px-4 sm:px-5 py-2 rounded-xl text-xs font-bold text-white inline-flex items-center gap-2 cursor-pointer disabled:opacity-60"
    >
      {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
      <span>{saving ? 'Saving...' : label}</span>
    </button>
  );
}

export default function AdminDashboard() {
  const router = useRouter();
  const mainScrollRef = useRef(null);
  const [tab, setTab] = useState('overview');

  useEffect(() => {
    mainScrollRef.current?.scrollTo({ top: 0, behavior: 'instant' });
  }, [tab]);
  const [editTarget, setEditTarget] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showPreview, setShowPreview] = useState(true);
  const [draftEdits, setDraftEdits] = useState({});
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState(null);
  const [uploadingField, setUploadingField] = useState('');
  const [pwForm, setPwForm] = useState({ currentPassword: '', newPassword: '' });
  const [pwError, setPwError] = useState('');
  const [pwSaving, setPwSaving] = useState(false);
  const [confirmDeleteLeadId, setConfirmDeleteLeadId] = useState(null);
  const [confirmDeleteDemoId, setConfirmDeleteDemoId] = useState(null);

  const {
    snapshots,
    content,
    leads,
    demoRequests,
    isTabInitialLoading,
    isTabFetching,
    tabError,
    refetchTab,
    invalidateDomain,
    updateLeadStatus,
    deleteLead,
    updateDemoStatus,
    deleteDemo,
  } = useAdminTabData(tab);

  const serverSettings = useMemo(
    () => ({
      ...snapshots.brand,
      ...snapshots.home,
      ...snapshots.about,
      ...snapshots.services,
      ...snapshots.products,
      ...snapshots.projects,
      ...snapshots.education,
      ...snapshots.global,
      ...snapshots.blog,
      ...snapshots.contact,
    }),
    [snapshots]
  );

  const settings = useMemo(
    () => ({ ...serverSettings, ...draftEdits }),
    [serverSettings, draftEdits]
  );

  const setSettings = (updater) => {
    setDraftEdits((prev) => {
      const currentMerged = { ...serverSettings, ...prev };
      const nextFull = typeof updater === 'function' ? updater(currentMerged) : updater;
      const nextDraft = { ...prev };
      for (const k of Object.keys(nextFull)) {
        if (JSON.stringify(nextFull[k]) !== JSON.stringify(serverSettings[k])) {
          nextDraft[k] = nextFull[k];
        } else {
          delete nextDraft[k];
        }
      }
      return nextDraft;
    });
  };

  const notify = (msg, explicitType) => {
    const isErr = explicitType === 'error' || (typeof msg === 'string' && msg.toLowerCase().startsWith('error'));
    const type = explicitType || (isErr ? 'error' : 'success');
    setToast({ type, message: msg });
    setTimeout(() => {
      setToast((curr) => (curr?.message === msg ? null : curr));
    }, 3600);
  };

  async function saveSettings(e) {
    if (e) e.preventDefault();
    setSaving(true);
    try {
      const patchers = [
        ['brand', api.patchBrand],
        ['home', api.patchHomeSettings],
        ['about', api.patchAbout],
        ['services', api.patchServicesSettings],
        ['products', api.patchProductsSettings],
        ['projects', api.patchProjectsSettings],
        ['education', api.patchEducationSettings],
        ['global', api.patchGlobalSettings],
        ['blog', api.patchBlogSettings],
        ['contact', api.patchContact],
      ];

      let updatedCount = 0;
      const savedKeys = new Set();

      for (const [domain, patchFn] of patchers) {
        const initialSlice = snapshots[domain] || {};
        if (Object.keys(initialSlice).length === 0) continue;
        const currentSlice = {};
        for (const key of Object.keys(initialSlice)) {
          currentSlice[key] = settings[key];
        }
        const patch = diffPatch(initialSlice, currentSlice);
        if (Object.keys(patch).length > 0) {
          await patchFn(patch);
          invalidateDomain(domain);
          Object.keys(patch).forEach((k) => savedKeys.add(k));
          updatedCount += Object.keys(patch).length;
        }
      }

      if (updatedCount === 0) {
        notify('No changes to save', 'info');
      } else {
        setDraftEdits((prev) => {
          const next = { ...prev };
          savedKeys.forEach((k) => delete next[k]);
          return next;
        });
        notify(`Saved ${updatedCount} update${updatedCount > 1 ? 's' : ''} to your live website!`, 'success');
      }
    } catch (err) {
      notify(`Error: ${err.message}`, 'error');
    } finally {
      setSaving(false);
    }
  }

  async function handleFileUpload(file, previousUrl, onUrl, fieldKey = 'media') {
    if (!file) return;
    setUploadingField(fieldKey);
    try {
      const res = await api.uploadFile(file, previousUrl);
      onUrl(res.url);
      notify('Media uploaded! Click Save Changes to publish.', 'success');
    } catch (err) {
      notify(`Upload error: ${err.message}`, 'error');
    } finally {
      setUploadingField('');
    }
  }

  const domainForResource = (resource) => {
    if (resource === 'services') return 'services';
    if (resource === 'products') return 'products';
    if (resource === 'projects') return 'projects';
    if (resource === 'courses') return 'education';
    if (resource === 'blogPosts') return 'blog';
    return 'home';
  };

  async function handleCreate(resource, payload) {
    try {
      if (resource === 'services') await api.createService(payload);
      else if (resource === 'products') await api.createProduct(payload);
      else if (resource === 'projects') await api.createProject(payload);
      else if (resource === 'courses') await api.createCourse(payload);
      else if (resource === 'blogPosts') await api.createBlogPost(payload);
      else await api.createHomeItem(resource, payload);
      invalidateDomain(domainForResource(resource));
      notify('Item added!', 'success');
    } catch (err) {
      notify(`Error: ${err.message}`, 'error');
    }
  }

  async function handleUpdate(resource, id, payload) {
    try {
      if (resource === 'services') await api.updateService(id, payload);
      else if (resource === 'products') await api.updateProduct(id, payload);
      else if (resource === 'projects') await api.updateProject(id, payload);
      else if (resource === 'courses') await api.updateCourse(id, payload);
      else if (resource === 'blogPosts') await api.updateBlogPost(id, payload);
      else await api.updateHomeItem(resource, id, payload);
      invalidateDomain(domainForResource(resource));
      notify('Item updated!', 'success');
    } catch (err) {
      notify(`Error: ${err.message}`, 'error');
    }
  }

  async function handleDelete(resource, id) {
    try {
      if (resource === 'services') await api.deleteService(id);
      else if (resource === 'products') await api.deleteProduct(id);
      else if (resource === 'projects') await api.deleteProject(id);
      else if (resource === 'courses') await api.deleteCourse(id);
      else if (resource === 'blogPosts') await api.deleteBlogPost(id);
      else await api.deleteHomeItem(resource, id);
      invalidateDomain(domainForResource(resource));
      notify('Item deleted!', 'success');
    } catch (err) {
      notify(`Error: ${err.message}`, 'error');
    }
  }

  function logout() {
    clearToken();
    router.replace('/admin/login');
  }

  const dirtyCount = useMemo(() => Object.keys(draftEdits).length, [draftEdits]);
  const activeBanner = TAB_INFO[tab];
  const hasPreview = PREVIEWABLE_TABS.has(tab);

  const renderSidebarNav = (isMobile = false) => (
    <div className="space-y-5">
      {NAV_GROUPS.map((grp) => (
        <div key={grp.group} className="space-y-1">
          <div className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-500">
            {grp.group}
          </div>
          {grp.items.map((t) => {
            const Icon = t.icon;
            const isActive = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setTab(t.id);
                  if (isMobile) setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                  isActive
                    ? 'btn-gradient text-white shadow-lg shadow-purple-500/20'
                    : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
              >
                <span className="flex items-center gap-2.5 truncate">
                  <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-purple-400/80'}`} />
                  <span className="truncate">{t.label}</span>
                </span>
                {t.id === 'leads' && leads.length > 0 && (
                  <span className={`text-[11px] px-2 py-0.5 rounded-full ${isActive ? 'bg-white/20 text-white' : 'bg-purple-500/20 text-purple-300'}`}>
                    {leads.length}
                  </span>
                )}
                {t.id === 'demo-requests' && demoRequests.length > 0 && (
                  <span className={`text-[11px] px-2 py-0.5 rounded-full ${isActive ? 'bg-white/20 text-white' : 'bg-pink-500/20 text-pink-300'}`}>
                    {demoRequests.length}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );

  function handleSearchNavigate(item) {
    setTab(item.tab);
    setEditTarget(item.editTarget ? { ...item.editTarget, ts: Date.now() } : null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <div className="min-h-screen lg:h-screen lg:overflow-hidden flex flex-col bg-[#070615] text-slate-200">
      <SeoHead title="Admin CMS — Taruna Technology" description="Admin CMS Dashboard" path="/admin" noIndex />

      {/* Top Bar */}
      <header className="sticky top-0 lg:static shrink-0 z-40 bg-[#0b091e]/90 backdrop-blur-xl border-b border-purple-500/20">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="lg:hidden p-2 rounded-lg glass-card text-slate-200 hover:text-white cursor-pointer"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <BrandLogo compact />
          </div>

          <div className="hidden md:flex flex-1 justify-center px-2">
            <AdminSearchBar
              content={content}
              leads={leads}
              demoRequests={demoRequests}
              onNavigateResult={handleSearchNavigate}
            />
          </div>

          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            {isTabFetching && (
              <span className="hidden sm:inline-flex items-center gap-1.5 text-[11px] font-medium text-purple-300 px-2.5 py-1 rounded-full bg-purple-500/10 border border-purple-500/20">
                <Loader2 className="w-3 h-3 animate-spin" />
                Syncing
              </span>
            )}
            {dirtyCount > 0 && (
              <div className="flex items-center gap-1.5 animate-fade-slide-up">
                <button
                  type="button"
                  onClick={() => setDraftEdits({})}
                  title="Discard unsaved changes"
                  className="p-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => saveSettings()}
                  disabled={saving}
                  className="btn-gradient px-3.5 py-2 rounded-lg text-xs font-bold text-white inline-flex items-center gap-1.5 shadow-lg shadow-pink-500/25 cursor-pointer disabled:opacity-60"
                >
                  {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
                  <span>{saving ? 'Saving...' : `Save ${dirtyCount}`}</span>
                </button>
              </div>
            )}
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 hover:text-white px-3 py-2 rounded-lg glass-card"
            >
              <span className="hidden sm:inline">Live Site</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
            <button
              type="button"
              onClick={logout}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-rose-300 hover:text-rose-200 px-3 py-2 rounded-lg bg-rose-500/10 border border-rose-500/25 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="md:hidden px-4 pb-3">
          <AdminSearchBar
            content={content}
            leads={leads}
            demoRequests={demoRequests}
            onNavigateResult={handleSearchNavigate}
          />
        </div>
      </header>

      {/* Mobile Slide-over Sidebar */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative z-10 w-72 max-w-[82vw] h-full bg-[#0b091e] border-r border-purple-500/25 p-5 overflow-y-auto">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
              <span className="font-display font-bold text-white text-base">Navigation</span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="p-1.5 rounded-lg bg-white/5 text-slate-300"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            {renderSidebarNav(true)}
          </aside>
        </div>
      )}

      {/* Toast Notification */}
      {toast && (
        <div
          className={`fixed bottom-5 right-5 z-50 glass-card px-4 py-3 rounded-xl text-sm flex items-center gap-2.5 shadow-2xl animate-fade-slide-up max-w-md ${
            toast.type === 'error'
              ? 'border-rose-500/50 text-rose-200 bg-rose-950/80'
              : toast.type === 'info'
                ? 'border-purple-400/50 text-purple-200 bg-[#140e33]/90'
                : 'border-emerald-400/40 text-emerald-300 bg-emerald-950/80'
          }`}
        >
          {toast.type === 'error' ? (
            <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
          ) : toast.type === 'info' ? (
            <Info className="w-4 h-4 shrink-0 text-purple-400" />
          ) : (
            <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400" />
          )}
          <span className="text-xs sm:text-sm font-medium">{toast.message}</span>
          <button
            type="button"
            onClick={() => setToast(null)}
            className="ml-2 p-1 rounded-lg hover:bg-white/10 text-current opacity-70 hover:opacity-100 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Main Layout */}
      <div className="flex-1 min-h-0 w-full max-w-[1440px] mx-auto px-4 sm:px-6 py-4 sm:py-6 grid lg:grid-cols-12 gap-6">
        {/* Desktop Independent Scrollable Sidebar */}
        <aside className="hidden lg:flex lg:flex-col lg:col-span-3 xl:col-span-2 min-h-0 h-full">
          <div className="glass-card rounded-2xl border border-white/10 h-full flex flex-col min-h-0">
            <div className="flex-1 min-h-0 overflow-y-auto p-3.5 pr-2">
              {renderSidebarNav(false)}
            </div>
          </div>
        </aside>

        {/* Main Independent Scrollable Content Area */}
        <main ref={mainScrollRef} className="lg:col-span-9 xl:col-span-10 space-y-6 min-w-0 min-h-0 lg:h-full lg:overflow-y-auto lg:pr-2">
          {tab === 'overview' && (
            <AdminOverview
              content={content}
              leads={leads}
              demoRequests={demoRequests}
              onSelectTab={(nextTab) => setTab(nextTab)}
            />
          )}

          {activeBanner && (
            <AdminSectionBanner
              title={activeBanner.title}
              description={activeBanner.description}
              locationLabel={activeBanner.locationLabel}
              livePath={activeBanner.livePath}
              hasPreview={hasPreview}
              showPreview={showPreview}
              onTogglePreview={() => setShowPreview((v) => !v)}
            />
          )}

          {tabError && (
            <AdminErrorCard error={tabError} onRetry={refetchTab} retrying={isTabFetching} />
          )}

          {isTabInitialLoading ? (
            <AdminSkeleton />
          ) : (
            <div className={hasPreview && showPreview ? 'grid xl:grid-cols-12 gap-6 items-start' : 'space-y-6'}>
              {/* Left Column: Clean Editor */}
              <div className={hasPreview && showPreview ? 'xl:col-span-7 space-y-6 min-w-0' : 'space-y-6 min-w-0'}>
                {tab === 'hero' && (
                  <form onSubmit={saveSettings} className="glass-card rounded-2xl p-5 sm:p-6 space-y-5">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <h2 className="font-display text-lg sm:text-xl font-bold text-white">Home &amp; Brand Editor</h2>
                        <p className="text-xs text-slate-400">Changes reflect live in the preview panel</p>
                      </div>
                      <SaveButton saving={saving} />
                    </div>

                    <FormSection title="Brand Identity & Logo" badge="Top Header (All Pages)" defaultOpen>
                      <div className="grid sm:grid-cols-3 gap-4">
                        <Field
                          label="Brand Name"
                          value={settings.brandName}
                          onChange={(v) => setSettings({ ...settings, brandName: v })}
                        />
                        <Field
                          label="Brand Subtext"
                          value={settings.brandSubtext}
                          onChange={(v) => setSettings({ ...settings, brandSubtext: v })}
                        />
                        <Field
                          label="Brand Tagline"
                          value={settings.brandTagline}
                          onChange={(v) => setSettings({ ...settings, brandTagline: v })}
                        />
                      </div>
                      <MediaUploadField
                        label="Custom Logo (Optional)"
                        description="Upload PNG/SVG or leave empty for default circuit logo"
                        urlValue={settings.logoUrl}
                        onUrlChange={(v) => setSettings({ ...settings, logoUrl: v })}
                        onUploadFile={(file) =>
                          handleFileUpload(
                            file,
                            settings.logoUrl,
                            (url) => setSettings((s) => ({ ...s, logoUrl: url })),
                            'logoUrl'
                          )
                        }
                        uploading={uploadingField === 'logoUrl'}
                        accept="image/*"
                        mediaType="image"
                        uploadButtonText="Upload Logo"
                      />
                    </FormSection>

                    <FormSection title="Hero Headlines & Call to Action" badge="Home Page (/)" defaultOpen>
                      <div className="grid sm:grid-cols-2 gap-4">
                        <Field
                          label="Hero Eyebrow"
                          value={settings.heroEyebrow}
                          onChange={(v) => setSettings({ ...settings, heroEyebrow: v })}
                        />
                        <Field
                          label="Rotating Badge Text"
                          value={settings.heroBadgeText}
                          onChange={(v) => setSettings({ ...settings, heroBadgeText: v })}
                        />
                        <Field
                          label="Title Line 1"
                          value={settings.heroTitleLine1}
                          onChange={(v) => setSettings({ ...settings, heroTitleLine1: v })}
                        />
                        <Field
                          label="Title Line 2"
                          value={settings.heroTitleLine2}
                          onChange={(v) => setSettings({ ...settings, heroTitleLine2: v })}
                        />
                        <Field
                          label="Title Line 3 (Gradient)"
                          value={settings.heroTitleGradient}
                          onChange={(v) => setSettings({ ...settings, heroTitleGradient: v })}
                        />
                        <Field
                          label="CTA Button Label"
                          value={settings.heroCtaLabel}
                          onChange={(v) => setSettings({ ...settings, heroCtaLabel: v })}
                        />
                      </div>
                      <div className="grid sm:grid-cols-3 gap-4">
                        <Field
                          label="Subtitle Intro"
                          value={settings.heroSubtitleBefore}
                          onChange={(v) => setSettings({ ...settings, heroSubtitleBefore: v })}
                        />
                        <Field
                          label="Green Highlight"
                          value={settings.heroHighlight1}
                          onChange={(v) => setSettings({ ...settings, heroHighlight1: v })}
                        />
                        <Field
                          label="Purple Highlight"
                          value={settings.heroHighlight2}
                          onChange={(v) => setSettings({ ...settings, heroHighlight2: v })}
                        />
                      </div>
                      <div className="grid sm:grid-cols-2 gap-4">
                        <Field
                          label="Bottom Stat 1"
                          value={settings.heroBottomStat1}
                          onChange={(v) => setSettings({ ...settings, heroBottomStat1: v })}
                        />
                        <Field
                          label="Bottom Stat 2"
                          value={settings.heroBottomStat2}
                          onChange={(v) => setSettings({ ...settings, heroBottomStat2: v })}
                        />
                      </div>
                    </FormSection>

                    <FormSection title="Hero Background Video" badge="Home Background" defaultOpen={false}>
                      <MediaUploadField
                        label="Hero Background Video (MP4 / WebM)"
                        description="Upload a video file or paste an MP4 URL"
                        urlValue={settings.heroBgVideoUrl}
                        onUrlChange={(v) => setSettings({ ...settings, heroBgVideoUrl: v })}
                        onUploadFile={(file) =>
                          handleFileUpload(
                            file,
                            settings.heroBgVideoUrl,
                            (url) => setSettings((s) => ({ ...s, heroBgVideoUrl: url })),
                            'heroBgVideoUrl'
                          )
                        }
                        uploading={uploadingField === 'heroBgVideoUrl'}
                        uploadButtonText="Upload Video"
                      />
                    </FormSection>
                  </form>
                )}

                {tab === 'about' && (
                  <form onSubmit={saveSettings} className="glass-card rounded-2xl p-5 sm:p-6 space-y-5">
                    <div className="flex items-center justify-between gap-3">
                      <h2 className="font-display text-lg sm:text-xl font-bold text-white">About &amp; Support Settings</h2>
                      <SaveButton saving={saving} />
                    </div>

                    <FormSection title="About Page Hero" badge="/about Top Banner" defaultOpen>
                      <MediaUploadField
                        label="About Hero Background Video"
                        description="MP4/WebM background video for /about"
                        urlValue={settings.aboutHeroBgVideoUrl}
                        onUrlChange={(v) => setSettings({ ...settings, aboutHeroBgVideoUrl: v })}
                        onUploadFile={(file) =>
                          handleFileUpload(
                            file,
                            settings.aboutHeroBgVideoUrl,
                            (url) => setSettings((s) => ({ ...s, aboutHeroBgVideoUrl: url })),
                            'aboutHeroBgVideoUrl'
                          )
                        }
                        uploading={uploadingField === 'aboutHeroBgVideoUrl'}
                        uploadButtonText="Upload Video"
                      />
                      <div className="grid sm:grid-cols-2 gap-4">
                        <Field label="Hero Eyebrow" value={settings.aboutHeroEyebrow} onChange={(v) => setSettings({ ...settings, aboutHeroEyebrow: v })} />
                        <Field label="Hero Title 1" value={settings.aboutHeroTitleLine1} onChange={(v) => setSettings({ ...settings, aboutHeroTitleLine1: v })} />
                        <Field label="Hero Gradient" value={settings.aboutHeroTitleGradient} onChange={(v) => setSettings({ ...settings, aboutHeroTitleGradient: v })} />
                        <Field label="Hero Title 2" value={settings.aboutHeroTitleLine2} onChange={(v) => setSettings({ ...settings, aboutHeroTitleLine2: v })} />
                        <Field label="Hero CTA Button" value={settings.aboutHeroCtaLabel} onChange={(v) => setSettings({ ...settings, aboutHeroCtaLabel: v })} />
                      </div>
                      <TextArea label="Hero Description" value={settings.aboutHeroDescription} onChange={(v) => setSettings({ ...settings, aboutHeroDescription: v })} />
                    </FormSection>

                    <FormSection title="Digital Transformation Story" badge="/about Story" defaultOpen={false}>
                      <div className="grid sm:grid-cols-3 gap-4">
                        <Field label="Eyebrow" value={settings.aboutTransformEyebrow} onChange={(v) => setSettings({ ...settings, aboutTransformEyebrow: v })} />
                        <Field label="Title" value={settings.aboutTransformTitle} onChange={(v) => setSettings({ ...settings, aboutTransformTitle: v })} />
                        <Field label="Highlight" value={settings.aboutTransformTitleHighlight} onChange={(v) => setSettings({ ...settings, aboutTransformTitleHighlight: v })} />
                      </div>
                      <TextArea label="Paragraph 1" value={settings.aboutTransformPara1} onChange={(v) => setSettings({ ...settings, aboutTransformPara1: v })} />
                      <TextArea label="Paragraph 2" value={settings.aboutTransformPara2} onChange={(v) => setSettings({ ...settings, aboutTransformPara2: v })} />
                    </FormSection>

                    <FormSection title="Home About & 24/7 Support" badge="Home Page (/)" defaultOpen={false}>
                      <div className="grid sm:grid-cols-3 gap-4">
                        <Field label="Home About Eyebrow" value={settings.aboutEyebrow} onChange={(v) => setSettings({ ...settings, aboutEyebrow: v })} />
                        <Field label="Home About Title" value={settings.aboutTitle} onChange={(v) => setSettings({ ...settings, aboutTitle: v })} />
                        <Field label="Home About Highlight" value={settings.aboutTitleHighlight} onChange={(v) => setSettings({ ...settings, aboutTitleHighlight: v })} />
                      </div>
                      <TextArea label="Home About Paragraph 1" value={settings.aboutPara1} onChange={(v) => setSettings({ ...settings, aboutPara1: v })} />
                      <TextArea label="Home About Paragraph 2" value={settings.aboutPara2} onChange={(v) => setSettings({ ...settings, aboutPara2: v })} />
                      <div className="grid sm:grid-cols-2 gap-4">
                        <Field label="Support Eyebrow" value={settings.supportEyebrow} onChange={(v) => setSettings({ ...settings, supportEyebrow: v })} />
                        <Field label="Support Title" value={settings.supportTitle} onChange={(v) => setSettings({ ...settings, supportTitle: v })} />
                      </div>
                    </FormSection>

                    <FormSection title="Bottom CTA Card" badge="/about Footer CTA" defaultOpen={false}>
                      <div className="grid sm:grid-cols-3 gap-4">
                        <Field label="CTA Title" value={settings.aboutCtaTitle} onChange={(v) => setSettings({ ...settings, aboutCtaTitle: v })} />
                        <Field label="CTA Subtitle" value={settings.aboutCtaSubtitle} onChange={(v) => setSettings({ ...settings, aboutCtaSubtitle: v })} />
                        <Field label="CTA Button" value={settings.aboutCtaButtonLabel} onChange={(v) => setSettings({ ...settings, aboutCtaButtonLabel: v })} />
                      </div>
                    </FormSection>
                  </form>
                )}

                {tab === 'services' && (
                  <div className="space-y-6">
                    <form onSubmit={saveSettings} className="glass-card rounded-2xl p-5 sm:p-6 space-y-5">
                      <div className="flex items-center justify-between gap-3">
                        <h2 className="font-display text-lg sm:text-xl font-bold text-white">Services Page Settings</h2>
                        <SaveButton saving={saving} />
                      </div>

                      <FormSection title="Services Hero & Video" badge="/services Top" defaultOpen>
                        <MediaUploadField
                          label="Services Hero Background Video"
                          description="MP4/WebM background video for /services"
                          urlValue={settings.servicesHeroBgVideoUrl}
                          onUrlChange={(v) => setSettings({ ...settings, servicesHeroBgVideoUrl: v })}
                          onUploadFile={(file) =>
                            handleFileUpload(
                              file,
                              settings.servicesHeroBgVideoUrl,
                              (url) => setSettings((s) => ({ ...s, servicesHeroBgVideoUrl: url })),
                              'servicesHeroBgVideoUrl'
                            )
                          }
                          uploading={uploadingField === 'servicesHeroBgVideoUrl'}
                          uploadButtonText="Upload Video"
                        />
                        <div className="grid sm:grid-cols-3 gap-4">
                          <Field label="Hero Badge" value={settings.servicesHeroBadge} onChange={(v) => setSettings({ ...settings, servicesHeroBadge: v })} />
                          <Field label="Hero Title" value={settings.servicesHeroTitle} onChange={(v) => setSettings({ ...settings, servicesHeroTitle: v })} />
                          <Field label="Hero Highlight" value={settings.servicesHeroTitleHighlight} onChange={(v) => setSettings({ ...settings, servicesHeroTitleHighlight: v })} />
                        </div>
                        <TextArea label="Hero Description" value={settings.servicesHeroDescription} onChange={(v) => setSettings({ ...settings, servicesHeroDescription: v })} rows={2} />
                      </FormSection>

                      <FormSection title="Performance Stats & Bottom CTA" badge="/services Sections" defaultOpen={false}>
                        <div className="grid sm:grid-cols-2 gap-4">
                          <Field label="Perf Stat 1 Value" value={settings.servicesPerfStat1Value} onChange={(v) => setSettings({ ...settings, servicesPerfStat1Value: v })} />
                          <Field label="Perf Stat 1 Label" value={settings.servicesPerfStat1Label} onChange={(v) => setSettings({ ...settings, servicesPerfStat1Label: v })} />
                          <Field label="Perf Stat 2 Value" value={settings.servicesPerfStat2Value} onChange={(v) => setSettings({ ...settings, servicesPerfStat2Value: v })} />
                          <Field label="Perf Stat 2 Label" value={settings.servicesPerfStat2Label} onChange={(v) => setSettings({ ...settings, servicesPerfStat2Label: v })} />
                        </div>
                        <div className="grid sm:grid-cols-3 gap-4">
                          <Field label="Process Badge" value={settings.servicesProcessBadge} onChange={(v) => setSettings({ ...settings, servicesProcessBadge: v })} />
                          <Field label="Process Title" value={settings.servicesProcessTitle} onChange={(v) => setSettings({ ...settings, servicesProcessTitle: v })} />
                          <Field label="Process Highlight" value={settings.servicesProcessTitleHighlight} onChange={(v) => setSettings({ ...settings, servicesProcessTitleHighlight: v })} />
                          <Field label="Bottom CTA Title" value={settings.servicesCtaTitle} onChange={(v) => setSettings({ ...settings, servicesCtaTitle: v })} />
                          <Field label="Bottom CTA Subtitle" value={settings.servicesCtaSubtitle} onChange={(v) => setSettings({ ...settings, servicesCtaSubtitle: v })} />
                          <Field label="Bottom CTA Button" value={settings.servicesCtaButtonLabel} onChange={(v) => setSettings({ ...settings, servicesCtaButtonLabel: v })} />
                        </div>
                      </FormSection>
                    </form>

                    <ProcessStepsEditor
                      steps={settings.servicesProcessSteps || []}
                      saving={saving}
                      onChange={(nextSteps) => setSettings({ ...settings, servicesProcessSteps: nextSteps })}
                      onSave={() => saveSettings()}
                    />

                    <CollectionPanel
                      title="IT Services & Solutions"
                      subtitle="Click any service card to edit its details"
                      items={content.services}
                      fields={[
                        { key: 'title', label: 'Title' },
                        { key: 'description', label: 'Description' },
                        { key: 'icon', label: 'Icon', type: 'icon' },
                        { key: 'color', label: 'Color', hint: 'purple, blue, pink, emerald, amber, cyan, violet, sky' },
                        { key: 'sortOrder', label: 'Order', type: 'number' },
                      ]}
                      defaultNew={{ title: 'New Service', description: 'Service description', icon: 'Code2', color: 'purple', link: '#consultation', sortOrder: 9 }}
                      onCreate={(p) => handleCreate('services', p)}
                      onUpdate={(id, p) => handleUpdate('services', id, p)}
                      onDelete={(id) => handleDelete('services', id)}
                      getItemSubtitle={(it) => it.description}
                    />
                  </div>
                )}

                {tab === 'why-stats' && (
                  <div className="space-y-6">
                    <CollectionPanel
                      title="Why Choose Cards (01, 02, 03)"
                      subtitle="Trust pillars displayed on the homepage"
                      items={content.whyChoose}
                      fields={[
                        { key: 'numberLabel', label: 'Number', hint: 'e.g. 01' },
                        { key: 'icon', label: 'Icon', type: 'icon' },
                        { key: 'title', label: 'Title' },
                        { key: 'description', label: 'Description' },
                        { key: 'sortOrder', label: 'Order', type: 'number' },
                      ]}
                      defaultNew={{ numberLabel: '04', icon: 'Sparkles', title: 'New Advantage:', description: 'Details...', sortOrder: 4 }}
                      onCreate={(p) => handleCreate('why-choose', p)}
                      onUpdate={(id, p) => handleUpdate('why-choose', id, p)}
                      onDelete={(id) => handleDelete('why-choose', id)}
                      getItemTitle={(it) => `${it.numberLabel || ''} ${it.title || ''}`.trim()}
                      getItemSubtitle={(it) => it.description}
                    />

                    <CollectionPanel
                      title="Accomplishment Stats"
                      subtitle="Animated counter numbers on the homepage"
                      items={content.stats}
                      fields={[
                        { key: 'icon', label: 'Icon', type: 'icon' },
                        { key: 'value', label: 'Value', hint: 'e.g. 1,250+' },
                        { key: 'label', label: 'Label' },
                        { key: 'sortOrder', label: 'Order', type: 'number' },
                      ]}
                      defaultNew={{ icon: 'Award', value: '500+', label: 'Happy Clients', sortOrder: 5 }}
                      onCreate={(p) => handleCreate('stats', p)}
                      onUpdate={(id, p) => handleUpdate('stats', id, p)}
                      onDelete={(id) => handleDelete('stats', id)}
                      getItemTitle={(it) => `${it.value} — ${it.label}`}
                    />
                  </div>
                )}

                {tab === 'global' && (
                  <div className="space-y-6">
                    <CollectionPanel
                      title="Global Reach Countries"
                      subtitle="Country flag pills shown on the homepage"
                      items={content.countries}
                      fields={[
                        { key: 'name', label: 'Country Name' },
                        { key: 'flagCode', label: 'ISO 2-Letter Code', hint: 'us, gb, ae, sg, de, in' },
                        { key: 'sortOrder', label: 'Order', type: 'number' },
                      ]}
                      defaultNew={{ name: 'Japan', flagCode: 'jp', sortOrder: 9 }}
                      onCreate={(p) => handleCreate('countries', p)}
                      onUpdate={(id, p) => handleUpdate('countries', id, p)}
                      onDelete={(id) => handleDelete('countries', id)}
                      getItemSubtitle={(it) => `Flag code: ${(it.flagCode || '').toUpperCase()}`}
                    />

                    <CollectionPanel
                      title="Associate Partners"
                      subtitle="Logos shown in the scrolling partner strips"
                      items={content.partners}
                      fields={[
                        { key: 'name', label: 'Partner Name' },
                        { key: 'websiteUrl', label: 'Website URL' },
                        { key: 'rowGroup', label: 'Marquee Row (1 or 2)', type: 'number' },
                        { key: 'logoUrl', label: 'Partner Logo (Image)', type: 'image', hint: 'Upload PNG/SVG/WebP logo or paste URL' },
                      ]}
                      defaultNew={{ name: 'New Partner', logoUrl: '', websiteUrl: '#', rowGroup: 1, sortOrder: 11 }}
                      onCreate={(p) => handleCreate('partners', p)}
                      onUpdate={(id, p) => handleUpdate('partners', id, p)}
                      onDelete={(id) => handleDelete('partners', id)}
                      onUploadFile={(file, prevUrl) => api.uploadFile(file, prevUrl)}
                      onNotify={notify}
                      getItemSubtitle={(it) => `Row ${it.rowGroup || 1} • ${it.logoUrl ? 'Logo uploaded' : 'Initials fallback'}`}
                    />
                  </div>
                )}

                {tab === 'analytics' && (
                  <div className="space-y-6">
                    <form onSubmit={saveSettings} className="glass-card rounded-2xl p-5 sm:p-6 flex flex-wrap items-end justify-between gap-4">
                      <div className="flex-1 min-w-[200px]">
                        <Field
                          label="Total Visitors Counter"
                          type="number"
                          hint="Displayed on homepage"
                          value={settings.totalVisitors}
                          onChange={(v) => setSettings({ ...settings, totalVisitors: v })}
                        />
                      </div>
                      <SaveButton saving={saving} label="Save Total" />
                    </form>

                    <CollectionPanel
                      title="Visitor Regions"
                      subtitle="Regional traffic bars shown in the analytics widget"
                      items={content.visitorRegions}
                      fields={[
                        { key: 'region', label: 'Region Name' },
                        { key: 'visitorsCount', label: 'Visitors Count', type: 'number' },
                        { key: 'percentage', label: 'Percentage (%)', type: 'number' },
                        { key: 'color', label: 'Bar Color Hex', hint: 'e.g. #ec4899' },
                      ]}
                      defaultNew={{ region: 'Middle East', visitorsCount: 1200, percentage: 5, color: '#a855f7', sortOrder: 5 }}
                      onCreate={(p) => handleCreate('visitor-regions', p)}
                      onUpdate={(id, p) => handleUpdate('visitor-regions', id, p)}
                      onDelete={(id) => handleDelete('visitor-regions', id)}
                      getItemTitle={(it) => it.region}
                      getItemSubtitle={(it) => `${Number(it.visitorsCount || 0).toLocaleString()} visitors (${it.percentage}%)`}
                    />
                  </div>
                )}

                {tab === 'testimonials' && (
                  <CollectionPanel
                    title="Client Testimonials"
                    subtitle="Reviews & quotes displayed on the homepage"
                    items={content.testimonials}
                    fields={[
                      { key: 'quote', label: 'Quote' },
                      { key: 'authorName', label: 'Author Name' },
                      { key: 'authorRole', label: 'Author Role' },
                      { key: 'initials', label: 'Initials', hint: 'e.g. SP' },
                      { key: 'rating', label: 'Rating (1-5)', type: 'number' },
                    ]}
                    defaultNew={{ quote: '“Great service!”', authorName: 'Client Name', authorRole: 'CEO', initials: 'CN', rating: 5, sortOrder: 5 }}
                    onCreate={(p) => handleCreate('testimonials', p)}
                    onUpdate={(id, p) => handleUpdate('testimonials', id, p)}
                    onDelete={(id) => handleDelete('testimonials', id)}
                    getItemTitle={(it) => it.authorName}
                    getItemSubtitle={(it) => `${it.authorRole} • ${it.rating || 5}★`}
                  />
                )}

                {tab === 'contact' && (
                  <form onSubmit={saveSettings} className="glass-card rounded-2xl p-5 sm:p-6 space-y-5">
                    <div className="flex items-center justify-between gap-3">
                      <h2 className="font-display text-lg sm:text-xl font-bold text-white">Contact &amp; Footer Settings</h2>
                      <SaveButton saving={saving} />
                    </div>

                    <FormSection title="Direct Contact & Consultation" badge="/contact Page" defaultOpen>
                      <div className="grid sm:grid-cols-2 gap-4">
                        <Field label="Consultation Phone" value={settings.consultPhone} onChange={(v) => setSettings({ ...settings, consultPhone: v })} />
                        <Field label="Consultation Email" value={settings.consultEmail} onChange={(v) => setSettings({ ...settings, consultEmail: v })} />
                        <Field label="Office Hours" value={settings.contactOfficeHours} onChange={(v) => setSettings({ ...settings, contactOfficeHours: v })} />
                        <Field label="Open in Maps Link URL" value={settings.contactMapLinkUrl} onChange={(v) => setSettings({ ...settings, contactMapLinkUrl: v })} />
                      </div>
                      <Field label="Google Maps Embed Iframe URL" value={settings.contactMapEmbedUrl} onChange={(v) => setSettings({ ...settings, contactMapEmbedUrl: v })} />
                    </FormSection>

                    <FormSection title="Office Addresses & Footer" badge="Footer (All Pages)" defaultOpen={false}>
                      <div className="grid sm:grid-cols-2 gap-4">
                        <Field label="India Address" value={settings.footerIndiaAddress} onChange={(v) => setSettings({ ...settings, footerIndiaAddress: v })} />
                        <Field label="India Phone" value={settings.footerIndiaPhone} onChange={(v) => setSettings({ ...settings, footerIndiaPhone: v })} />
                        <Field label="USA Address" value={settings.footerUsaAddress} onChange={(v) => setSettings({ ...settings, footerUsaAddress: v })} />
                        <Field label="USA Phone" value={settings.footerUsaPhone} onChange={(v) => setSettings({ ...settings, footerUsaPhone: v })} />
                        <Field label="Footer Copyright" value={settings.footerCopyright} onChange={(v) => setSettings({ ...settings, footerCopyright: v })} />
                        <Field label="Footer Tagline" value={settings.footerTagline} onChange={(v) => setSettings({ ...settings, footerTagline: v })} />
                      </div>
                      <TextArea label="Footer Description" value={settings.footerDescription} onChange={(v) => setSettings({ ...settings, footerDescription: v })} />
                    </FormSection>

                    <FormSection title="Social Media Links" badge="Footer (All Pages)" defaultOpen>
                      <div className="grid sm:grid-cols-3 gap-4">
                        <Field
                          label="LinkedIn URL"
                          value={getSocialUrl(settings.socialLinks, 'linkedin')}
                          onChange={(v) =>
                            setSettings({
                              ...settings,
                              socialLinks: setSocialUrl(settings.socialLinks, 'linkedin', v),
                            })
                          }
                          placeholder="https://linkedin.com/company/..."
                        />
                        <Field
                          label="Instagram URL"
                          value={getSocialUrl(settings.socialLinks, 'instagram')}
                          onChange={(v) =>
                            setSettings({
                              ...settings,
                              socialLinks: setSocialUrl(settings.socialLinks, 'instagram', v),
                            })
                          }
                          placeholder="https://instagram.com/..."
                        />
                        <Field
                          label="Facebook URL"
                          value={getSocialUrl(settings.socialLinks, 'facebook')}
                          onChange={(v) =>
                            setSettings({
                              ...settings,
                              socialLinks: setSocialUrl(settings.socialLinks, 'facebook', v),
                            })
                          }
                          placeholder="https://facebook.com/..."
                        />
                      </div>
                    </FormSection>

                    <FormSection title="Legal Policies" badge="Privacy & Terms" defaultOpen={false}>
                      <LegalPoliciesEditor settings={settings} onChange={setSettings} />
                    </FormSection>
                  </form>
                )}

                {tab === 'products' && (
                  <div className="space-y-6">
                    <form onSubmit={saveSettings} className="glass-card rounded-2xl p-5 sm:p-6 space-y-5">
                      <div className="flex items-center justify-between gap-3">
                        <h2 className="font-display text-lg sm:text-xl font-bold text-white">Products Page Settings</h2>
                        <SaveButton saving={saving} />
                      </div>

                      <FormSection title="Products Hero & Video" badge="/products Top" defaultOpen>
                        <MediaUploadField
                          label="Products Hero Background Video"
                          description="MP4/WebM background video for /products"
                          urlValue={settings.productsHeroBgVideoUrl}
                          onUrlChange={(v) => setSettings({ ...settings, productsHeroBgVideoUrl: v })}
                          onUploadFile={(file) =>
                            handleFileUpload(
                              file,
                              settings.productsHeroBgVideoUrl,
                              (url) => setSettings((s) => ({ ...s, productsHeroBgVideoUrl: url })),
                              'productsHeroBgVideoUrl'
                            )
                          }
                          uploading={uploadingField === 'productsHeroBgVideoUrl'}
                          uploadButtonText="Upload Video"
                        />
                        <div className="grid sm:grid-cols-3 gap-4">
                          <Field label="Hero Badge" value={settings.productsHeroBadge} onChange={(v) => setSettings({ ...settings, productsHeroBadge: v })} />
                          <Field label="Hero Title" value={settings.productsHeroTitle} onChange={(v) => setSettings({ ...settings, productsHeroTitle: v })} />
                          <Field label="Hero Highlight" value={settings.productsHeroTitleHighlight} onChange={(v) => setSettings({ ...settings, productsHeroTitleHighlight: v })} />
                        </div>
                        <TextArea label="Hero Description" value={settings.productsHeroDescription} onChange={(v) => setSettings({ ...settings, productsHeroDescription: v })} />
                      </FormSection>

                      <FormSection title="Section Headers & Bottom CTA" badge="/products Sections" defaultOpen={false}>
                        <div className="grid sm:grid-cols-3 gap-4">
                          <Field label="Section Eyebrow" value={settings.productsSectionEyebrow} onChange={(v) => setSettings({ ...settings, productsSectionEyebrow: v })} />
                          <Field label="Section Title" value={settings.productsSectionTitle} onChange={(v) => setSettings({ ...settings, productsSectionTitle: v })} />
                          <Field label="Section Highlight" value={settings.productsSectionTitleHighlight} onChange={(v) => setSettings({ ...settings, productsSectionTitleHighlight: v })} />
                        </div>
                        <div className="grid sm:grid-cols-2 gap-4">
                          <Field label="Bottom CTA Title" value={settings.productsCtaTitle} onChange={(v) => setSettings({ ...settings, productsCtaTitle: v })} />
                          <Field label="Bottom CTA Subtitle" value={settings.productsCtaSubtitle} onChange={(v) => setSettings({ ...settings, productsCtaSubtitle: v })} />
                        </div>
                      </FormSection>
                    </form>

                    <ProductsEditor
                      items={content.products || []}
                      onCreate={(p) => handleCreate('products', p)}
                      onUpdate={(id, p) => handleUpdate('products', id, p)}
                      onDelete={(id) => handleDelete('products', id)}
                    />
                  </div>
                )}

                {tab === 'projects' && (
                  <div className="space-y-6">
                    <form onSubmit={saveSettings} className="glass-card rounded-2xl p-5 sm:p-6 space-y-5">
                      <div className="flex items-center justify-between gap-3">
                        <h2 className="font-display text-lg sm:text-xl font-bold text-white">Projects Page Settings</h2>
                        <SaveButton saving={saving} />
                      </div>

                      <FormSection title="Projects Hero & Video" badge="/projects Top" defaultOpen>
                        <MediaUploadField
                          label="Projects Hero Background Video"
                          description="MP4/WebM background video for /projects"
                          urlValue={settings.projectsHeroBgVideoUrl}
                          onUrlChange={(v) => setSettings({ ...settings, projectsHeroBgVideoUrl: v })}
                          onUploadFile={(file) =>
                            handleFileUpload(
                              file,
                              settings.projectsHeroBgVideoUrl,
                              (url) => setSettings((s) => ({ ...s, projectsHeroBgVideoUrl: url })),
                              'projectsHeroBgVideoUrl'
                            )
                          }
                          uploading={uploadingField === 'projectsHeroBgVideoUrl'}
                          uploadButtonText="Upload Video"
                        />
                        <div className="grid sm:grid-cols-3 gap-4">
                          <Field label="Hero Badge" value={settings.projectsHeroBadge} onChange={(v) => setSettings({ ...settings, projectsHeroBadge: v })} />
                          <Field label="Hero Title" value={settings.projectsHeroTitle} onChange={(v) => setSettings({ ...settings, projectsHeroTitle: v })} />
                          <Field label="Hero Highlight" value={settings.projectsHeroTitleHighlight} onChange={(v) => setSettings({ ...settings, projectsHeroTitleHighlight: v })} />
                        </div>
                        <TextArea label="Hero Description" value={settings.projectsHeroDescription} onChange={(v) => setSettings({ ...settings, projectsHeroDescription: v })} rows={2} />
                      </FormSection>

                      <FormSection title="Section Headers & Bottom CTA" badge="/projects Sections" defaultOpen={false}>
                        <div className="grid sm:grid-cols-3 gap-4">
                          <Field label="Section Eyebrow" value={settings.projectsSectionEyebrow} onChange={(v) => setSettings({ ...settings, projectsSectionEyebrow: v })} />
                          <Field label="Section Title" value={settings.projectsSectionTitle} onChange={(v) => setSettings({ ...settings, projectsSectionTitle: v })} />
                          <Field label="Section Highlight" value={settings.projectsSectionTitleHighlight} onChange={(v) => setSettings({ ...settings, projectsSectionTitleHighlight: v })} />
                        </div>
                        <div className="grid sm:grid-cols-2 gap-4">
                          <Field label="Bottom CTA Title" value={settings.projectsCtaTitle} onChange={(v) => setSettings({ ...settings, projectsCtaTitle: v })} />
                          <Field label="Bottom CTA Subtitle" value={settings.projectsCtaSubtitle} onChange={(v) => setSettings({ ...settings, projectsCtaSubtitle: v })} />
                        </div>
                      </FormSection>
                    </form>

                    <ProjectsEditor
                      key={`projects-${editTarget?.type === 'project' ? `${editTarget.id}-${editTarget.ts}` : 'default'}`}
                      initialEditId={editTarget?.type === 'project' ? editTarget.id : null}
                      items={content.projects || []}
                      onCreate={(p) => handleCreate('projects', p)}
                      onUpdate={(id, p) => handleUpdate('projects', id, p)}
                      onDelete={(id) => handleDelete('projects', id)}
                      onNotify={notify}
                    />
                  </div>
                )}

                {tab === 'education' && (
                  <div className="space-y-6">
                    <form onSubmit={saveSettings} className="glass-card rounded-2xl p-5 sm:p-6 space-y-5">
                      <div className="flex items-center justify-between gap-3">
                        <h2 className="font-display text-lg sm:text-xl font-bold text-white">Education Page Settings</h2>
                        <SaveButton saving={saving} />
                      </div>

                      <FormSection title="Education Hero & Video" badge="/education Top" defaultOpen>
                        <MediaUploadField
                          label="Education Hero Background Video"
                          description="MP4/WebM background video for /education"
                          urlValue={settings.eduHeroBgVideoUrl}
                          onUrlChange={(v) => setSettings({ ...settings, eduHeroBgVideoUrl: v })}
                          onUploadFile={(file) =>
                            handleFileUpload(
                              file,
                              settings.eduHeroBgVideoUrl,
                              (url) => setSettings((s) => ({ ...s, eduHeroBgVideoUrl: url })),
                              'eduHeroBgVideoUrl'
                            )
                          }
                          uploading={uploadingField === 'eduHeroBgVideoUrl'}
                          uploadButtonText="Upload Video"
                        />
                        <div className="grid sm:grid-cols-2 gap-4">
                          <Field label="Hero Badge" value={settings.eduHeroBadge} onChange={(v) => setSettings({ ...settings, eduHeroBadge: v })} />
                          <Field label="Hero Title 1" value={settings.eduHeroTitleLine1} onChange={(v) => setSettings({ ...settings, eduHeroTitleLine1: v })} />
                          <Field label="Hero Gradient" value={settings.eduHeroTitleGradient} onChange={(v) => setSettings({ ...settings, eduHeroTitleGradient: v })} />
                          <Field label="Hero Title 2" value={settings.eduHeroTitleLine2} onChange={(v) => setSettings({ ...settings, eduHeroTitleLine2: v })} />
                        </div>
                        <TextArea label="Hero Description" value={settings.eduHeroDescription} onChange={(v) => setSettings({ ...settings, eduHeroDescription: v })} rows={2} />
                        <Field label="Hero Cyan Subnote" value={settings.eduHeroSubnote} onChange={(v) => setSettings({ ...settings, eduHeroSubnote: v })} />
                      </FormSection>

                      <FormSection title="Courses Section & Bottom CTA" badge="/education Sections" defaultOpen={false}>
                        <div className="grid sm:grid-cols-3 gap-4">
                          <Field label="Courses Badge" value={settings.eduSectionBadge} onChange={(v) => setSettings({ ...settings, eduSectionBadge: v })} />
                          <Field label="Courses Title" value={settings.eduSectionTitle} onChange={(v) => setSettings({ ...settings, eduSectionTitle: v })} />
                          <Field label="Courses Highlight" value={settings.eduSectionTitleHighlight} onChange={(v) => setSettings({ ...settings, eduSectionTitleHighlight: v })} />
                        </div>
                        <TextArea label="Courses Subtitle" value={settings.eduSectionSubtitle} onChange={(v) => setSettings({ ...settings, eduSectionSubtitle: v })} rows={2} />
                        <div className="grid sm:grid-cols-3 gap-4">
                          <Field label="Bottom CTA Badge" value={settings.eduCtaBadge} onChange={(v) => setSettings({ ...settings, eduCtaBadge: v })} />
                          <Field label="Bottom CTA Title" value={settings.eduCtaTitle} onChange={(v) => setSettings({ ...settings, eduCtaTitle: v })} />
                          <Field label="Bottom CTA Subtitle" value={settings.eduCtaSubtitle} onChange={(v) => setSettings({ ...settings, eduCtaSubtitle: v })} />
                        </div>
                      </FormSection>
                    </form>

                    <CoursesEditor
                      items={content.courses || []}
                      onCreate={(p) => handleCreate('courses', p)}
                      onUpdate={(id, p) => handleUpdate('courses', id, p)}
                      onDelete={(id) => handleDelete('courses', id)}
                    />
                  </div>
                )}

                {tab === 'global-page' && (
                  <GlobalReachEditor
                    settings={settings}
                    setSettings={setSettings}
                    saving={saving}
                    onSave={saveSettings}
                    onUpload={handleFileUpload}
                  />
                )}

                {tab === 'blog' && (
                  <div className="space-y-6">
                    <form onSubmit={saveSettings} className="glass-card rounded-2xl p-5 sm:p-6 space-y-5">
                      <div className="flex items-center justify-between gap-3">
                        <h2 className="font-display text-lg sm:text-xl font-bold text-white">Blog Page Settings</h2>
                        <SaveButton saving={saving} />
                      </div>

                      <FormSection title="Blog Hero & Video" badge="/blog Top" defaultOpen>
                        <MediaUploadField
                          label="Blog Hero Background Video"
                          description="MP4/WebM background video for /blog"
                          urlValue={settings.blogHeroBgVideoUrl}
                          onUrlChange={(v) => setSettings({ ...settings, blogHeroBgVideoUrl: v })}
                          onUploadFile={(file) =>
                            handleFileUpload(
                              file,
                              settings.blogHeroBgVideoUrl,
                              (url) => setSettings((s) => ({ ...s, blogHeroBgVideoUrl: url })),
                              'blogHeroBgVideoUrl'
                            )
                          }
                          uploading={uploadingField === 'blogHeroBgVideoUrl'}
                          uploadButtonText="Upload Video"
                        />
                        <div className="grid sm:grid-cols-3 gap-4">
                          <Field label="Hero Badge" value={settings.blogHeroBadge} onChange={(v) => setSettings({ ...settings, blogHeroBadge: v })} />
                          <Field label="Hero Title" value={settings.blogHeroTitle} onChange={(v) => setSettings({ ...settings, blogHeroTitle: v })} />
                          <Field label="Hero Highlight" value={settings.blogHeroTitleHighlight} onChange={(v) => setSettings({ ...settings, blogHeroTitleHighlight: v })} />
                        </div>
                        <TextArea label="Hero Description" value={settings.blogHeroDescription} onChange={(v) => setSettings({ ...settings, blogHeroDescription: v })} rows={2} />
                      </FormSection>

                      <FormSection title="Section Headers & Bottom CTA" badge="/blog Sections" defaultOpen={false}>
                        <div className="grid sm:grid-cols-2 gap-4">
                          <Field label="Featured Eyebrow" value={settings.blogFeaturedEyebrow} onChange={(v) => setSettings({ ...settings, blogFeaturedEyebrow: v })} />
                          <Field label="Section Eyebrow" value={settings.blogSectionEyebrow} onChange={(v) => setSettings({ ...settings, blogSectionEyebrow: v })} />
                          <Field label="Section Title" value={settings.blogSectionTitle} onChange={(v) => setSettings({ ...settings, blogSectionTitle: v })} />
                          <Field label="Section Highlight" value={settings.blogSectionTitleHighlight} onChange={(v) => setSettings({ ...settings, blogSectionTitleHighlight: v })} />
                          <Field label="Bottom CTA Title" value={settings.blogCtaTitle} onChange={(v) => setSettings({ ...settings, blogCtaTitle: v })} />
                          <Field label="Bottom CTA Subtitle" value={settings.blogCtaSubtitle} onChange={(v) => setSettings({ ...settings, blogCtaSubtitle: v })} />
                        </div>
                      </FormSection>
                    </form>

                    <BlogPostsEditor
                      key={`blog-${editTarget?.type === 'blog' ? `${editTarget.id}-${editTarget.ts}` : 'default'}`}
                      initialEditId={editTarget?.type === 'blog' ? editTarget.id : null}
                      items={content.blogPosts || []}
                      onCreate={(p) => handleCreate('blogPosts', p)}
                      onUpdate={(id, p) => handleUpdate('blogPosts', id, p)}
                      onDelete={(id) => handleDelete('blogPosts', id)}
                      onNotify={notify}
                    />
                  </div>
                )}

                {tab === 'careers' && <CareersEditor onNotify={notify} />}

                {tab === 'leads' && (
                  <div className="glass-card rounded-2xl p-5 sm:p-6 space-y-4">
                    <h2 className="font-display text-xl font-bold text-white">Consultation Leads ({leads.length})</h2>
                    {leads.length === 0 ? (
                      <div className="rounded-xl border border-dashed border-white/15 p-8 text-center text-sm text-slate-400">
                        No consultation requests yet.
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {leads.map((lead) => (
                          <div key={lead.id} className="rounded-xl bg-white/[0.03] border border-white/10 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                            <div className="space-y-1">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="font-bold text-white text-sm">{lead.fullName}</span>
                                <span className="text-xs px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300">
                                  {lead.service || 'General'}
                                </span>
                                <span
                                  className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                                    lead.status === 'new'
                                      ? 'bg-emerald-500/20 text-emerald-300'
                                      : lead.status === 'contacted'
                                        ? 'bg-amber-500/20 text-amber-300'
                                        : 'bg-white/10 text-slate-400'
                                  }`}
                                >
                                  {lead.status}
                                </span>
                              </div>
                              <p className="text-xs text-slate-400">
                                {lead.email} {lead.phone ? `• ${lead.phone}` : ''}
                              </p>
                              {lead.message && <p className="text-xs text-slate-300 pt-1">{lead.message}</p>}
                            </div>
                            <div className="flex items-center gap-2 shrink-0">
                              <select
                                value={lead.status}
                                onChange={async (e) => {
                                  try {
                                    await updateLeadStatus(lead.id, e.target.value);
                                    notify('Lead status updated', 'success');
                                  } catch (err) {
                                    notify(`Error: ${err.message}`, 'error');
                                  }
                                }}
                                className="rounded-lg bg-[#100d24] border border-white/15 px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-purple-400"
                              >
                                <option value="new">New</option>
                                <option value="contacted">Contacted</option>
                                <option value="closed">Closed</option>
                              </select>
                              {confirmDeleteLeadId === lead.id ? (
                                <div className="flex items-center gap-1">
                                  <button
                                    type="button"
                                    onClick={async () => {
                                      try {
                                        await deleteLead(lead.id);
                                        setConfirmDeleteLeadId(null);
                                        notify('Lead deleted', 'success');
                                      } catch (err) {
                                        notify(`Error: ${err.message}`, 'error');
                                      }
                                    }}
                                    className="px-2.5 py-1.5 rounded-lg bg-rose-500 text-white text-xs font-bold cursor-pointer"
                                  >
                                    Confirm
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setConfirmDeleteLeadId(null)}
                                    className="px-2 py-1.5 rounded-lg bg-white/10 text-slate-300 text-xs cursor-pointer"
                                  >
                                    Cancel
                                  </button>
                                </div>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteLeadId(lead.id)}
                                  className="p-2 rounded-lg bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 cursor-pointer"
                                  title="Delete lead"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {tab === 'demo-requests' && (
                  <div className="glass-card rounded-2xl p-5 sm:p-6 space-y-4">
                    <h2 className="font-display text-xl font-bold text-white">Product Demo Requests ({demoRequests.length})</h2>
                    {demoRequests.length === 0 ? (
                      <div className="rounded-xl border border-dashed border-white/15 p-8 text-center text-sm text-slate-400">
                        No demo requests submitted yet.
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {demoRequests.map((req) => (
                          <div key={req.id} className="rounded-xl bg-white/[0.03] border border-white/10 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                            <div className="space-y-1">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="font-bold text-white text-sm">{req.fullName}</span>
                                <span className="text-xs px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 font-semibold">
                                  {req.productName}
                                </span>
                                {req.companyName && (
                                  <span className="text-xs px-2 py-0.5 rounded-full bg-white/10 text-slate-300">
                                    {req.companyName}
                                  </span>
                                )}
                              </div>
                              <p className="text-xs text-slate-400">
                                {req.email} • {req.phone}
                              </p>
                              {req.message && <p className="text-xs text-slate-300 pt-1">{req.message}</p>}
                            </div>
                            <div className="flex items-center gap-2 shrink-0">
                              <select
                                value={req.status}
                                onChange={async (e) => {
                                  try {
                                    await updateDemoStatus(req.id, e.target.value);
                                    notify('Demo request status updated', 'success');
                                  } catch (err) {
                                    notify(`Error: ${err.message}`, 'error');
                                  }
                                }}
                                className="rounded-lg bg-[#100d24] border border-white/15 px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-purple-400"
                              >
                                <option value="new">New</option>
                                <option value="contacted">Contacted</option>
                                <option value="closed">Closed</option>
                              </select>
                              {confirmDeleteDemoId === req.id ? (
                                <div className="flex items-center gap-1">
                                  <button
                                    type="button"
                                    onClick={async () => {
                                      try {
                                        await deleteDemo(req.id);
                                        setConfirmDeleteDemoId(null);
                                        notify('Demo request deleted', 'success');
                                      } catch (err) {
                                        notify(`Error: ${err.message}`, 'error');
                                      }
                                    }}
                                    className="px-2.5 py-1.5 rounded-lg bg-rose-500 text-white text-xs font-bold cursor-pointer"
                                  >
                                    Confirm
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setConfirmDeleteDemoId(null)}
                                    className="px-2 py-1.5 rounded-lg bg-white/10 text-slate-300 text-xs cursor-pointer"
                                  >
                                    Cancel
                                  </button>
                                </div>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteDemoId(req.id)}
                                  className="p-2 rounded-lg bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 cursor-pointer"
                                  title="Delete demo request"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {tab === 'security' && (
                  <form
                    onSubmit={async (e) => {
                      e.preventDefault();
                      setPwError('');
                      if (!pwForm.currentPassword) {
                        setPwError('Please enter your current password.');
                        return;
                      }
                      if (pwForm.newPassword.length < 6) {
                        setPwError('New password must be at least 6 characters.');
                        return;
                      }
                      setPwSaving(true);
                      try {
                        await api.changePassword(pwForm.currentPassword, pwForm.newPassword);
                        setPwForm({ currentPassword: '', newPassword: '' });
                        notify('Admin password updated!', 'success');
                      } catch (err) {
                        setPwError(err.message);
                        notify(`Error: ${err.message}`, 'error');
                      } finally {
                        setPwSaving(false);
                      }
                    }}
                    className="glass-card rounded-2xl p-6 space-y-4 max-w-md"
                  >
                    <h2 className="font-display text-xl font-bold text-white">Change Admin Password</h2>
                    {pwError && (
                      <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/35 text-xs text-rose-200 flex items-center gap-2">
                        <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
                        <span>{pwError}</span>
                      </div>
                    )}
                    <Field
                      label="Current Password"
                      type="password"
                      required
                      value={pwForm.currentPassword}
                      onChange={(v) => setPwForm({ ...pwForm, currentPassword: v })}
                    />
                    <Field
                      label="New Password"
                      type="password"
                      hint="Minimum 6 characters"
                      required
                      value={pwForm.newPassword}
                      onChange={(v) => setPwForm({ ...pwForm, newPassword: v })}
                    />
                    <button
                      type="submit"
                      disabled={pwSaving}
                      className="btn-gradient px-5 py-2.5 rounded-xl text-xs font-bold text-white inline-flex items-center gap-2 cursor-pointer disabled:opacity-60"
                    >
                      {pwSaving && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                      {pwSaving ? 'Updating...' : 'Update Password'}
                    </button>
                  </form>
                )}
              </div>

              {/* Right Column: Live Visual Preview */}
              {hasPreview && showPreview && (
                <div className="xl:col-span-5 xl:sticky xl:top-0 min-w-0">
                  <AdminLivePreview
                    tab={tab}
                    settings={settings}
                    content={content}
                    livePath={activeBanner?.livePath || '/'}
                  />
                </div>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
