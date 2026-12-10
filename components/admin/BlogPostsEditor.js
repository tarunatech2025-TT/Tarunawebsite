'use client';

import { useState } from 'react';
import { Eye, Plus, Save, Star, Upload } from 'lucide-react';
import ConfirmDeleteButton from './ConfirmDeleteButton';
import { api, resolveMediaUrl } from '@/lib/apiClient';

const EMPTY_DRAFT = {
  title: '',
  slug: '',
  category: 'Engineering',
  readTime: '5 min read',
  publishedAt: new Date().toISOString().slice(0, 10),
  authorName: 'Taruna Editorial',
  authorRole: 'Engineering Team',
  color: 'purple',
  sortOrder: 0,
  isFeatured: false,
  isPublished: true,
  coverImageUrl: '',
  seoTitle: '',
  seoDescription: '',
  seoKeywords: '',
  tagsText: 'ERP, Architecture',
  excerpt: '',
  content: '',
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

function buildDraftFromPost(post) {
  if (!post) return EMPTY_DRAFT;
  return {
    title: post.title || '',
    slug: post.slug || '',
    category: post.category || 'Engineering',
    readTime: post.readTime || '5 min read',
    publishedAt: post.publishedAt || new Date().toISOString().slice(0, 10),
    authorName: post.authorName || 'Taruna Editorial',
    authorRole: post.authorRole || 'Engineering Team',
    color: post.color || 'purple',
    sortOrder: post.sortOrder ?? 0,
    isFeatured: Boolean(post.isFeatured),
    isPublished: post.isPublished !== false,
    coverImageUrl: post.coverImageUrl || '',
    seoTitle: post.seoTitle || '',
    seoDescription: post.seoDescription || '',
    seoKeywords: post.seoKeywords || '',
    tagsText: Array.isArray(post.tags) ? post.tags.join(', ') : '',
    excerpt: post.excerpt || '',
    content: post.content || '',
  };
}

export default function BlogPostsEditor({ items = [], initialEditId = null, onCreate, onUpdate, onDelete, onNotify }) {
  const initialItem = initialEditId ? items.find((p) => p.id === initialEditId) : null;
  const [editingId, setEditingId] = useState(initialItem ? initialItem.id : null);
  const [draft, setDraft] = useState(() => buildDraftFromPost(initialItem));
  const [uploading, setUploading] = useState(false);

  function startEdit(post) {
    setEditingId(post.id);
    setDraft(buildDraftFromPost(post));
  }

  function resetForm() {
    setEditingId(null);
    setDraft({ ...EMPTY_DRAFT, publishedAt: new Date().toISOString().slice(0, 10) });
  }

  async function handleCoverUpload(file) {
    if (!file) return;
    setUploading(true);
    try {
      const res = await api.uploadFile(file, draft.coverImageUrl);
      setDraft((d) => ({ ...d, coverImageUrl: res.url }));
      onNotify?.('Cover image uploaded!');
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
      category: draft.category,
      readTime: draft.readTime,
      publishedAt: draft.publishedAt,
      authorName: draft.authorName,
      authorRole: draft.authorRole,
      color: draft.color,
      sortOrder: Number(draft.sortOrder) || 0,
      isFeatured: Boolean(draft.isFeatured),
      isPublished: Boolean(draft.isPublished),
      coverImageUrl: draft.coverImageUrl,
      seoTitle: draft.seoTitle,
      seoDescription: draft.seoDescription,
      seoKeywords: draft.seoKeywords,
      tags: draft.tagsText
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      excerpt: draft.excerpt,
      content: draft.content,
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
              {editingId ? 'Edit Blog Post' : 'Publish New Blog Post'}
            </h3>
            <p className="text-xs text-slate-400">
              Supports ## Headings, ### Subheadings, - Bullet lists, &gt; Quotes, and **bold** text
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
              {editingId ? 'Update Post' : 'Publish Post'}
            </button>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <Input
            label="Article Title *"
            value={draft.title}
            onChange={(v) => setDraft({ ...draft, title: v })}
            placeholder="e.g. Scaling Enterprise ERPs"
          />
          <Input
            label="URL Slug (auto if blank)"
            value={draft.slug}
            onChange={(v) => setDraft({ ...draft, slug: v })}
            placeholder="scaling-enterprise-erps"
          />
          <Input
            label="Category"
            value={draft.category}
            onChange={(v) => setDraft({ ...draft, category: v })}
            placeholder="Enterprise ERP"
          />
          <Input
            label="Author Name"
            value={draft.authorName}
            onChange={(v) => setDraft({ ...draft, authorName: v })}
          />
          <Input
            label="Author Role"
            value={draft.authorRole}
            onChange={(v) => setDraft({ ...draft, authorRole: v })}
          />
          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Read Time"
              value={draft.readTime}
              onChange={(v) => setDraft({ ...draft, readTime: v })}
            />
            <Input
              label="Publish Date"
              type="date"
              value={draft.publishedAt}
              onChange={(v) => setDraft({ ...draft, publishedAt: v })}
            />
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
          <Input
            label="Tags (comma separated)"
            value={draft.tagsText}
            onChange={(v) => setDraft({ ...draft, tagsText: v })}
            placeholder="ERP, AI, Cloud"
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
          <Input
            label="Sort Order"
            type="number"
            value={draft.sortOrder}
            onChange={(v) => setDraft({ ...draft, sortOrder: v })}
          />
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

        <div className="p-4 rounded-xl bg-emerald-500/[0.04] border border-emerald-500/20 space-y-3">
          <div>
            <p className="text-xs font-bold text-emerald-300">Search Engine Optimization (SEO)</p>
            <p className="text-[11px] text-slate-400">
              Optional custom meta tags for Google &amp; social sharing (defaults to Title, Excerpt, and Tags if left blank)
            </p>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            <Input
              label={`SEO Meta Title (${(draft.seoTitle || draft.title || '').length}/60 chars)`}
              value={draft.seoTitle}
              onChange={(v) => setDraft({ ...draft, seoTitle: v })}
              placeholder="Custom search title (recommended <= 60 chars)"
            />
            <Input
              label="SEO Keywords (comma separated)"
              value={draft.seoKeywords}
              onChange={(v) => setDraft({ ...draft, seoKeywords: v })}
              placeholder="e.g. custom ERP India, enterprise AI, cloud migration"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">
              SEO Meta Description ({(draft.seoDescription || draft.excerpt || '').length}/160 chars)
            </label>
            <textarea
              rows={2}
              value={draft.seoDescription ?? ''}
              onChange={(e) => setDraft({ ...draft, seoDescription: e.target.value })}
              placeholder="Concise summary for Google search snippets (recommended 120–160 chars)"
              className="w-full rounded-xl bg-white/5 border border-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-purple-400"
            />
          </div>
        </div>

        <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-bold text-white">Cover Image (Optional)</p>
              <p className="text-[11px] text-slate-400">Upload an image or paste a URL</p>
            </div>
            <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg btn-gradient text-xs font-bold text-white cursor-pointer">
              <Upload className="w-3.5 h-3.5" /> {uploading ? 'Uploading...' : 'Upload Image'}
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => handleCoverUpload(e.target.files?.[0])}
              />
            </label>
          </div>
          <Input
            label="Cover Image URL"
            value={draft.coverImageUrl}
            onChange={(v) => setDraft({ ...draft, coverImageUrl: v })}
            placeholder="https://... or /uploads/..."
          />
          {draft.coverImageUrl && (
            <img
              src={resolveMediaUrl(draft.coverImageUrl)}
              alt="Cover preview"
              className="h-32 w-full object-cover rounded-xl border border-white/10"
            />
          )}
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1.5">Short Excerpt *</label>
          <textarea
            rows={2}
            value={draft.excerpt}
            onChange={(e) => setDraft({ ...draft, excerpt: e.target.value })}
            placeholder="A concise 1-2 sentence summary shown on the blog listing card..."
            className="w-full rounded-xl bg-white/5 border border-white/10 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-purple-400"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1.5">Full Article Content *</label>
          <textarea
            rows={9}
            value={draft.content}
            onChange={(e) => setDraft({ ...draft, content: e.target.value })}
            placeholder="## Section Heading&#10;&#10;Write your article paragraphs here..."
            className="w-full rounded-xl bg-white/5 border border-white/10 px-3.5 py-2.5 text-sm text-white font-mono focus:outline-none focus:border-purple-400"
          />
        </div>
      </form>

      {/* Existing Posts List */}
      <div className="glass-card rounded-2xl p-6 space-y-4">
        <h3 className="font-display text-lg font-bold text-white">All Blog Posts ({items.length})</h3>
        {items.length === 0 ? (
          <p className="text-sm text-slate-400">No blog posts yet. Publish your first article above.</p>
        ) : (
          <div className="space-y-3">
            {items.map((post) => (
              <div
                key={post.id}
                className="rounded-xl bg-white/[0.03] border border-white/10 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-bold text-white text-sm">{post.title}</span>
                    <span className="text-[11px] px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300">
                      {post.category}
                    </span>
                    {post.isFeatured && (
                      <span className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300">
                        <Star className="w-3 h-3" /> Featured
                      </span>
                    )}
                    <span
                      className={`text-[11px] px-2 py-0.5 rounded-full ${
                        post.isPublished ? 'bg-emerald-500/20 text-emerald-300' : 'bg-slate-500/20 text-slate-300'
                      }`}
                    >
                      {post.isPublished ? 'Published' : 'Draft'}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400">
                    /{post.slug} • {post.authorName} • {post.publishedAt} • {post.readTime}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {post.isPublished && (
                    <a
                      href={`/blog/${post.slug}`}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2 rounded-lg bg-white/5 text-slate-300 hover:text-white"
                      title="View Post"
                    >
                      <Eye className="w-4 h-4" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => startEdit(post)}
                    className="px-3 py-1.5 rounded-lg bg-purple-500/20 text-purple-200 hover:bg-purple-500/30 text-xs font-semibold cursor-pointer"
                  >
                    Edit
                  </button>
                  <ConfirmDeleteButton
                    onConfirm={() => onDelete(post.id)}
                    title="Delete Post"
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
