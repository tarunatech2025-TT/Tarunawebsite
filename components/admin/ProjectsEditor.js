'use client';

import { useState } from 'react';
import { Eye, Plus, Save, Star, Trash2, Upload } from 'lucide-react';
import ConfirmDeleteButton from './ConfirmDeleteButton';
import { api, resolveMediaUrl } from '@/lib/apiClient';

const EMPTY_DRAFT = {
  title: '',
  slug: '',
  clientName: '',
  industry: 'Enterprise Software',
  timeline: '12 Weeks',
  liveUrl: '',
  color: 'purple',
  sortOrder: 0,
  isFeatured: false,
  isPublished: true,
  clientLogoUrl: '',
  coverImageUrl: '',
  summary: '',
  challenge: '',
  solution: '',
  businessImpact: '',
  researchNotes: '',
  technologiesText: 'React, Node.js, PostgreSQL',
  metrics: [{ label: 'Efficiency Gain', value: '3x Faster' }],
  seoTitle: '',
  seoDescription: '',
};

function Input({ label, value, onChange, type = 'text', placeholder = '' }) {
  return (
    <div>
      <label className="block text-xs font-medium text-slate-300 mb-1.5">{label}</label>
      <input
        type={type}
        value={value ?? ''}
        onChange={(e) => onChange(type === 'number' ? Number(e.target.value) : e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-xl bg-white/5 border border-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-purple-400"
      />
    </div>
  );
}

function buildDraftFromProject(proj) {
  if (!proj) return EMPTY_DRAFT;
  return {
    title: proj.title || '',
    slug: proj.slug || '',
    clientName: proj.clientName || '',
    industry: proj.industry || 'Enterprise Software',
    timeline: proj.timeline || '12 Weeks',
    liveUrl: proj.liveUrl || '',
    color: proj.color || 'purple',
    sortOrder: proj.sortOrder ?? 0,
    isFeatured: Boolean(proj.isFeatured),
    isPublished: proj.isPublished !== false,
    clientLogoUrl: proj.clientLogoUrl || '',
    coverImageUrl: proj.coverImageUrl || '',
    summary: proj.summary || '',
    challenge: proj.challenge || '',
    solution: proj.solution || '',
    businessImpact: proj.businessImpact || '',
    researchNotes: proj.researchNotes || '',
    technologiesText: Array.isArray(proj.technologies) ? proj.technologies.join(', ') : '',
    metrics: Array.isArray(proj.metrics) && proj.metrics.length ? proj.metrics : [{ label: '', value: '' }],
    seoTitle: proj.seoTitle || '',
    seoDescription: proj.seoDescription || '',
  };
}

export default function ProjectsEditor({ items = [], initialEditId = null, onCreate, onUpdate, onDelete, onNotify }) {
  const initialItem = initialEditId ? items.find((p) => p.id === initialEditId) : null;
  const [editingId, setEditingId] = useState(initialItem ? initialItem.id : null);
  const [draft, setDraft] = useState(() => buildDraftFromProject(initialItem));
  const [uploading, setUploading] = useState(false);

  function startEdit(proj) {
    setEditingId(proj.id);
    setDraft(buildDraftFromProject(proj));
  }

  function resetForm() {
    setEditingId(null);
    setDraft(EMPTY_DRAFT);
  }

  async function handleImageUpload(file, fieldKey) {
    if (!file) return;
    setUploading(true);
    try {
      const res = await api.uploadFile(file, draft[fieldKey]);
      setDraft((d) => ({ ...d, [fieldKey]: res.url }));
      onNotify?.('Image uploaded!');
    } catch (err) {
      onNotify?.(`Upload error: ${err.message}`);
    } finally {
      setUploading(false);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const payload = {
      title: draft.title,
      slug: draft.slug,
      clientName: draft.clientName,
      industry: draft.industry,
      timeline: draft.timeline,
      liveUrl: draft.liveUrl,
      color: draft.color,
      sortOrder: Number(draft.sortOrder) || 0,
      isFeatured: Boolean(draft.isFeatured),
      isPublished: Boolean(draft.isPublished),
      clientLogoUrl: draft.clientLogoUrl,
      coverImageUrl: draft.coverImageUrl,
      summary: draft.summary,
      challenge: draft.challenge,
      solution: draft.solution,
      businessImpact: draft.businessImpact,
      researchNotes: draft.researchNotes,
      technologies: draft.technologiesText
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      metrics: draft.metrics.filter((m) => m.label?.trim() || m.value?.trim()),
      seoTitle: draft.seoTitle,
      seoDescription: draft.seoDescription,
    };

    if (editingId) {
      await onUpdate(editingId, payload);
    } else {
      await onCreate(payload);
    }
    resetForm();
  }

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-lg font-bold text-white">
              {editingId ? 'Edit Project Case Study' : 'Add New Project Case Study'}
            </h3>
            <p className="text-xs text-slate-400">
              Document the client company, research, problem solved, business impact, and SEO metadata
            </p>
          </div>
          <div className="flex items-center gap-2">
            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-semibold text-slate-300 hover:text-white cursor-pointer"
              >
                Cancel Edit
              </button>
            )}
            <button
              type="submit"
              disabled={uploading}
              className="btn-gradient px-5 py-2 rounded-xl text-xs font-bold text-white inline-flex items-center gap-2 cursor-pointer"
            >
              {editingId ? <Save className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              {editingId ? 'Update Project' : 'Publish Project'}
            </button>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <Input label="Project Title *" value={draft.title} onChange={(v) => setDraft({ ...draft, title: v })} />
          <Input label="Client / Company Name *" value={draft.clientName} onChange={(v) => setDraft({ ...draft, clientName: v })} />
          <Input label="URL Slug (auto if blank)" value={draft.slug} onChange={(v) => setDraft({ ...draft, slug: v })} />
          <Input label="Industry" value={draft.industry} onChange={(v) => setDraft({ ...draft, industry: v })} />
          <Input label="Timeline" value={draft.timeline} onChange={(v) => setDraft({ ...draft, timeline: v })} />
          <Input label="Live URL (optional)" value={draft.liveUrl} onChange={(v) => setDraft({ ...draft, liveUrl: v })} placeholder="https://..." />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
          <Input
            label="Technologies (comma separated)"
            value={draft.technologiesText}
            onChange={(v) => setDraft({ ...draft, technologiesText: v })}
          />
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">Accent Theme</label>
            <select
              value={draft.color}
              onChange={(e) => setDraft({ ...draft, color: e.target.value })}
              className="w-full rounded-xl bg-[#100d24] border border-white/10 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-purple-400"
            >
              <option value="purple">Purple</option>
              <option value="pink">Pink</option>
              <option value="blue">Blue</option>
              <option value="cyan">Cyan</option>
              <option value="amber">Amber</option>
            </select>
          </div>
          <Input label="Sort Order" type="number" value={draft.sortOrder} onChange={(v) => setDraft({ ...draft, sortOrder: v })} />
          <div className="flex items-center gap-4 pb-2">
            <label className="inline-flex items-center gap-2 text-xs text-slate-200 cursor-pointer">
              <input
                type="checkbox"
                checked={draft.isFeatured}
                onChange={(e) => setDraft({ ...draft, isFeatured: e.target.checked })}
                className="accent-purple-500"
              />
              Featured
            </label>
            <label className="inline-flex items-center gap-2 text-xs text-slate-200 cursor-pointer">
              <input
                type="checkbox"
                checked={draft.isPublished}
                onChange={(e) => setDraft({ ...draft, isPublished: e.target.checked })}
                className="accent-emerald-500"
              />
              Published
            </label>
          </div>
        </div>

        {/* Company Logo & Project Showcase Image */}
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-bold text-white">Company / Client Logo</p>
              <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg btn-gradient text-[11px] font-bold text-white cursor-pointer">
                <Upload className="w-3.5 h-3.5" /> Upload Logo
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => handleImageUpload(e.target.files?.[0], 'clientLogoUrl')}
                />
              </label>
            </div>
            <Input label="Client Logo URL" value={draft.clientLogoUrl} onChange={(v) => setDraft({ ...draft, clientLogoUrl: v })} />
            {draft.clientLogoUrl && (
              <img src={resolveMediaUrl(draft.clientLogoUrl)} alt="Client logo" className="h-16 object-contain rounded-lg bg-white/10 p-1.5" />
            )}
          </div>

          <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-bold text-white">Project Showcase / Research Image</p>
              <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg btn-gradient text-[11px] font-bold text-white cursor-pointer">
                <Upload className="w-3.5 h-3.5" /> Upload Image
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => handleImageUpload(e.target.files?.[0], 'coverImageUrl')}
                />
              </label>
            </div>
            <Input label="Cover Image URL" value={draft.coverImageUrl} onChange={(v) => setDraft({ ...draft, coverImageUrl: v })} />
            {draft.coverImageUrl && (
              <img src={resolveMediaUrl(draft.coverImageUrl)} alt="Project cover" className="h-24 w-full object-cover rounded-lg border border-white/10" />
            )}
          </div>
        </div>

        {/* Impact Metrics */}
        <div className="space-y-2.5 pt-2 border-t border-white/10">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-300">Key Business Impact Metrics</span>
            <button
              type="button"
              onClick={() => setDraft({ ...draft, metrics: [...draft.metrics, { label: '', value: '' }] })}
              className="text-xs text-purple-300 hover:text-white inline-flex items-center gap-1 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> Add Metric
            </button>
          </div>
          {draft.metrics.map((m, idx) => (
            <div key={idx} className="grid sm:grid-cols-12 gap-2 items-end">
              <div className="sm:col-span-5">
                <Input
                  label="Metric Label"
                  value={m.label}
                  onChange={(v) => {
                    const next = draft.metrics.map((item, i) => (i === idx ? { ...item, label: v } : item));
                    setDraft({ ...draft, metrics: next });
                  }}
                  placeholder="e.g. Revenue Growth"
                />
              </div>
              <div className="sm:col-span-6">
                <Input
                  label="Metric Value"
                  value={m.value}
                  onChange={(v) => {
                    const next = draft.metrics.map((item, i) => (i === idx ? { ...item, value: v } : item));
                    setDraft({ ...draft, metrics: next });
                  }}
                  placeholder="e.g. +45%"
                />
              </div>
              <div className="sm:col-span-1">
                <button
                  type="button"
                  onClick={() => setDraft({ ...draft, metrics: draft.metrics.filter((_, i) => i !== idx) })}
                  className="w-full py-2.5 rounded-xl bg-rose-500/10 text-rose-300 flex items-center justify-center cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Narrative Fields */}
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">Project Summary *</label>
            <textarea
              rows={2}
              value={draft.summary}
              onChange={(e) => setDraft({ ...draft, summary: e.target.value })}
              className="w-full rounded-xl bg-white/5 border border-white/10 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-purple-400"
            />
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">1. Client Challenge *</label>
              <textarea
                rows={4}
                value={draft.challenge}
                onChange={(e) => setDraft({ ...draft, challenge: e.target.value })}
                className="w-full rounded-xl bg-white/5 border border-white/10 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-purple-400"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">Research &amp; Discovery Notes</label>
              <textarea
                rows={4}
                value={draft.researchNotes}
                onChange={(e) => setDraft({ ...draft, researchNotes: e.target.value })}
                className="w-full rounded-xl bg-white/5 border border-white/10 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-purple-400"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">2. Solution We Solved *</label>
              <textarea
                rows={4}
                value={draft.solution}
                onChange={(e) => setDraft({ ...draft, solution: e.target.value })}
                className="w-full rounded-xl bg-white/5 border border-white/10 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-purple-400"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">3. Business Impact (How We Helped) *</label>
              <textarea
                rows={4}
                value={draft.businessImpact}
                onChange={(e) => setDraft({ ...draft, businessImpact: e.target.value })}
                className="w-full rounded-xl bg-white/5 border border-white/10 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-purple-400"
              />
            </div>
          </div>
        </div>

        {/* SEO Overrides */}
        <div className="grid sm:grid-cols-2 gap-4 pt-3 border-t border-white/10">
          <Input
            label="SEO Meta Title (optional override)"
            value={draft.seoTitle}
            onChange={(v) => setDraft({ ...draft, seoTitle: v })}
          />
          <Input
            label="SEO Meta Description (optional override)"
            value={draft.seoDescription}
            onChange={(v) => setDraft({ ...draft, seoDescription: v })}
          />
        </div>
      </form>

      {/* Existing Projects List */}
      <div className="glass-card rounded-2xl p-6 space-y-4">
        <h3 className="font-display text-lg font-bold text-white">All Client Projects ({items.length})</h3>
        {items.length === 0 ? (
          <p className="text-sm text-slate-400">No projects yet. Add your first case study above.</p>
        ) : (
          <div className="space-y-3">
            {items.map((proj) => (
              <div
                key={proj.id}
                className="rounded-xl bg-white/[0.03] border border-white/10 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-bold text-white text-sm">{proj.title}</span>
                    <span className="text-[11px] px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300">
                      {proj.industry}
                    </span>
                    {proj.isFeatured && (
                      <span className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300">
                        <Star className="w-3 h-3" /> Featured
                      </span>
                    )}
                    <span
                      className={`text-[11px] px-2 py-0.5 rounded-full ${
                        proj.isPublished ? 'bg-emerald-500/20 text-emerald-300' : 'bg-slate-500/20 text-slate-300'
                      }`}
                    >
                      {proj.isPublished ? 'Published' : 'Draft'}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400">
                    {proj.clientName} • /projects/{proj.slug} • {proj.timeline}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {proj.isPublished && (
                    <a
                      href={`/projects/${proj.slug}`}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2 rounded-lg bg-white/5 text-slate-300 hover:text-white"
                      title="View Case Study"
                    >
                      <Eye className="w-4 h-4" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => startEdit(proj)}
                    className="px-3 py-1.5 rounded-lg bg-purple-500/20 text-purple-200 hover:bg-purple-500/30 text-xs font-semibold cursor-pointer"
                  >
                    Edit
                  </button>
                  <ConfirmDeleteButton
                    onConfirm={() => onDelete(proj.id)}
                    title="Delete Project"
                    className="p-2 rounded-lg bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 cursor-pointer"
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
