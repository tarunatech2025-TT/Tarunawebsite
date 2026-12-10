'use client';

import { useState } from 'react';
import {
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  Loader2,
  Plus,
  RefreshCw,
  Save,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { resolveMediaUrl } from '@/lib/apiClient';
import IconPickerField from '@/components/admin/IconPickerField';
import ConfirmDeleteButton from './ConfirmDeleteButton';

export function Field({
  label,
  value,
  onChange,
  type = 'text',
  placeholder = '',
  hint = '',
  required = false,
  error = '',
}) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-2">
        <label className="block text-xs font-semibold text-slate-200 tracking-wide">
          {label}
          {required && <span className="text-pink-400 ml-1">*</span>}
        </label>
        {hint && <span className="text-[11px] text-slate-400 truncate">{hint}</span>}
      </div>
      <input
        type={type}
        value={value ?? ''}
        onChange={(e) => onChange(type === 'number' ? Number(e.target.value) : e.target.value)}
        placeholder={placeholder}
        className={`w-full rounded-xl bg-[#0b081b]/90 border px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 transition-all focus:outline-none focus:ring-2 ${
          error
            ? 'border-rose-500/60 focus:border-rose-400 focus:ring-rose-500/20'
            : 'border-white/12 hover:border-white/25 focus:border-purple-400 focus:ring-purple-500/20'
        }`}
      />
      {error && <p className="text-[11px] text-rose-400">{error}</p>}
    </div>
  );
}

export function TextArea({
  label,
  value,
  onChange,
  rows = 3,
  placeholder = '',
  hint = '',
}) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-2">
        <label className="block text-xs font-semibold text-slate-200 tracking-wide">
          {label}
        </label>
        {hint && <span className="text-[11px] text-slate-400 truncate">{hint}</span>}
      </div>
      <textarea
        rows={rows}
        value={value ?? ''}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-xl bg-[#0b081b]/90 border border-white/12 hover:border-white/25 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 leading-relaxed transition-all focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-500/20 resize-y"
      />
    </div>
  );
}

export function FormSection({
  title,
  subtitle,
  badge,
  defaultOpen = true,
  children,
}) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="rounded-2xl bg-white/[0.025] border border-white/10 overflow-hidden transition-colors hover:border-white/15">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="w-full px-5 py-4 flex items-center justify-between gap-3 text-left bg-white/[0.02] hover:bg-white/[0.04] transition-colors cursor-pointer"
      >
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-display text-sm sm:text-base font-bold text-white">{title}</h3>
            {badge && (
              <span className="px-2.5 py-0.5 rounded-full bg-purple-500/15 border border-purple-400/25 text-[10px] font-semibold text-purple-200">
                {badge}
              </span>
            )}
          </div>
          {subtitle && <p className="text-xs text-slate-400 mt-0.5 truncate">{subtitle}</p>}
        </div>
        <span className="p-1.5 rounded-lg bg-white/5 text-slate-300 shrink-0">
          {open ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </span>
      </button>

      {open && <div className="p-5 space-y-4 border-t border-white/10">{children}</div>}
    </div>
  );
}

export function MediaUploadField({
  label,
  description,
  urlValue,
  onUrlChange,
  onUploadFile,
  uploading = false,
  accept = 'video/mp4,video/webm',
  mediaType = 'video',
  uploadButtonText = 'Upload File',
}) {
  return (
    <div className="p-4 rounded-xl bg-purple-500/[0.05] border border-purple-500/25 space-y-3.5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-bold text-white">{label}</p>
          {description && <p className="text-xs text-slate-400 mt-0.5">{description}</p>}
        </div>
        <div className="flex items-center gap-2">
          {urlValue && (
            <button
              type="button"
              onClick={() => onUrlChange('')}
              className="inline-flex items-center gap-1 px-2.5 py-2 rounded-lg bg-white/5 hover:bg-rose-500/15 text-xs text-slate-300 hover:text-rose-300 border border-white/10 transition-colors cursor-pointer"
              title="Clear media URL"
            >
              <X className="w-3.5 h-3.5" />
              Clear
            </button>
          )}
          <label
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg btn-gradient text-xs font-bold text-white cursor-pointer ${
              uploading ? 'opacity-70 pointer-events-none' : ''
            }`}
          >
            {uploading ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Upload className="w-3.5 h-3.5" />
            )}
            <span>{uploading ? 'Uploading...' : uploadButtonText}</span>
            <input
              type="file"
              accept={accept}
              disabled={uploading}
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) onUploadFile(file);
                e.target.value = '';
              }}
            />
          </label>
        </div>
      </div>

      <Field
        label="Media URL"
        value={urlValue}
        onChange={onUrlChange}
        placeholder="https://... or /uploads/..."
      />

      {urlValue && mediaType === 'video' && (
        <div className="relative rounded-xl overflow-hidden border border-white/10 bg-black/40">
          <video
            key={urlValue}
            src={resolveMediaUrl(urlValue)}
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-36 object-cover"
          />
          <span className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-black/60 backdrop-blur text-[10px] font-semibold text-slate-200 border border-white/10">
            Video Preview
          </span>
        </div>
      )}

      {urlValue && mediaType === 'image' && (
        <div className="relative rounded-xl overflow-hidden border border-white/10 bg-black/40 p-2 flex items-center gap-3">
          <img
            src={resolveMediaUrl(urlValue)}
            alt="Uploaded preview"
            className="h-14 w-auto max-w-[160px] object-contain rounded-lg bg-white/5 p-1"
          />
          <span className="text-xs text-slate-400 truncate">{urlValue}</span>
        </div>
      )}
    </div>
  );
}

export function AdminSkeleton() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="glass-card rounded-2xl p-6 border border-white/10 space-y-3">
        <div className="h-5 w-44 rounded-full bg-white/10" />
        <div className="h-7 w-72 rounded-lg bg-white/10" />
        <div className="h-4 w-full max-w-xl rounded-lg bg-white/5" />
      </div>
      <div className="glass-card rounded-2xl p-6 border border-white/10 space-y-5">
        <div className="flex items-center justify-between">
          <div className="h-6 w-52 rounded-lg bg-white/10" />
          <div className="h-9 w-32 rounded-xl bg-purple-500/20" />
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div key={idx} className="space-y-2">
              <div className="h-3.5 w-24 rounded bg-white/10" />
              <div className="h-10 w-full rounded-xl bg-white/5 border border-white/10" />
            </div>
          ))}
        </div>
        <div className="space-y-2">
          <div className="h-3.5 w-28 rounded bg-white/10" />
          <div className="h-24 w-full rounded-xl bg-white/5 border border-white/10" />
        </div>
      </div>
    </div>
  );
}

export function AdminErrorCard({ error, onRetry, retrying = false }) {
  return (
    <div className="glass-card rounded-2xl p-6 sm:p-8 border border-rose-500/35 bg-rose-500/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div className="flex items-start gap-3.5">
        <div className="w-10 h-10 rounded-xl bg-rose-500/20 border border-rose-500/30 flex items-center justify-center text-rose-300 shrink-0">
          <AlertTriangle className="w-5 h-5" />
        </div>
        <div className="space-y-1">
          <h3 className="font-display text-base font-bold text-white">Failed to load section data</h3>
          <p className="text-xs sm:text-sm text-rose-200/80">
            {error?.message || 'Unable to reach the server. Please check your connection and try again.'}
          </p>
        </div>
      </div>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          disabled={retrying}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 border border-rose-400/40 text-xs font-bold text-white shrink-0 cursor-pointer disabled:opacity-60"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${retrying ? 'animate-spin' : ''}`} />
          {retrying ? 'Retrying...' : 'Retry'}
        </button>
      )}
    </div>
  );
}

export function CollectionPanel({
  title,
  subtitle = '',
  items,
  fields,
  defaultNew,
  onCreate,
  onUpdate,
  onDelete,
  onUploadFile,
  onNotify,
  getItemTitle,
  getItemSubtitle,
}) {
  const [draftOverrides, setDraftOverrides] = useState({});
  const [expandedId, setExpandedId] = useState(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);
  const [busyId, setBusyId] = useState(null);
  const [uploadingKey, setUploadingKey] = useState('');
  const [creating, setCreating] = useState(false);

  const getDraft = (item) => ({ ...item, ...(draftOverrides[item.id] || {}) });

  const updateDraftField = (id, key, val) => {
    setDraftOverrides((prev) => ({
      ...prev,
      [id]: { ...(prev[id] || {}), [key]: val },
    }));
  };

  const handleSaveItem = async (item) => {
    setBusyId(item.id);
    try {
      await onUpdate(item.id, getDraft(item));
      setDraftOverrides((prev) => {
        const next = { ...prev };
        delete next[item.id];
        return next;
      });
    } finally {
      setBusyId(null);
    }
  };

  const handleDeleteItem = async (id) => {
    setBusyId(id);
    try {
      await onDelete(id);
      setConfirmDeleteId(null);
      if (expandedId === id) setExpandedId(null);
    } finally {
      setBusyId(null);
    }
  };

  const handleCreateItem = async () => {
    setCreating(true);
    try {
      await onCreate(defaultNew);
    } finally {
      setCreating(false);
    }
  };

  return (
    <div className="glass-card rounded-2xl p-5 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-lg sm:text-xl font-bold text-white">
            {title} <span className="text-xs font-normal text-slate-400">({items.length})</span>
          </h2>
          {subtitle && <p className="text-xs text-slate-400 mt-0.5">{subtitle}</p>}
        </div>
        <button
          type="button"
          disabled={creating}
          onClick={handleCreateItem}
          className="btn-gradient px-4 py-2 rounded-xl text-xs font-bold text-white inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
        >
          {creating ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Plus className="w-3.5 h-3.5" />}
          {creating ? 'Adding...' : 'Add Item'}
        </button>
      </div>

      {items.length === 0 ? (
        <div className="rounded-xl border border-dashed border-white/15 p-8 text-center text-xs text-slate-400">
          No items added yet. Click &ldquo;Add Item&rdquo; above to create one.
        </div>
      ) : (
        <div className="space-y-3">
          {items.map((item) => {
            const draft = getDraft(item);
            const isExpanded = expandedId === item.id;
            const isDirty = Boolean(draftOverrides[item.id]);
            const isBusy = busyId === item.id;
            const displayTitle = getItemTitle
              ? getItemTitle(draft)
              : draft.title || draft.name || draft.region || draft.authorName || draft.value || `Item #${item.id}`;
            const displaySub = getItemSubtitle
              ? getItemSubtitle(draft)
              : draft.label || draft.authorRole || draft.flagCode || '';

            return (
              <div
                key={item.id}
                className={`rounded-xl border transition-colors ${
                  isExpanded
                    ? 'bg-white/[0.04] border-purple-500/35'
                    : 'bg-white/[0.02] border-white/10 hover:border-white/20'
                }`}
              >
                <div className="px-4 py-3 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setExpandedId(isExpanded ? null : item.id)}
                    className="flex items-center gap-3 min-w-0 flex-1 text-left cursor-pointer"
                  >
                    <span className="p-1.5 rounded-lg bg-white/5 text-slate-300 shrink-0">
                      {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                    </span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-sm text-white truncate">{displayTitle}</span>
                        {isDirty && (
                          <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[10px] font-bold">
                            Unsaved
                          </span>
                        )}
                      </div>
                      {displaySub && (
                        <p className="text-xs text-slate-400 truncate">{displaySub}</p>
                      )}
                    </div>
                  </button>

                  <div className="flex items-center gap-2 shrink-0">
                    {isExpanded && (
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => handleSaveItem(item)}
                        className="px-3 py-1.5 rounded-lg bg-emerald-500/15 border border-emerald-400/30 text-xs font-semibold text-emerald-300 hover:bg-emerald-500/25 inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
                      >
                        {isBusy ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
                        Save
                      </button>
                    )}

                    {confirmDeleteId === item.id ? (
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => handleDeleteItem(item.id)}
                          className="px-2.5 py-1.5 rounded-lg bg-rose-500 text-white text-xs font-bold hover:bg-rose-600 cursor-pointer disabled:opacity-60"
                        >
                          {isBusy ? 'Deleting...' : 'Confirm'}
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="px-2.5 py-1.5 rounded-lg bg-white/10 text-slate-300 text-xs hover:bg-white/15 cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(item.id)}
                        className="p-2 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-300 hover:bg-rose-500/20 cursor-pointer"
                        title="Delete item"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                {isExpanded && (
                  <div className="px-4 pb-4 pt-3 border-t border-white/10 space-y-4">
                    <div className="grid sm:grid-cols-2 gap-3.5">
                      {fields
                        .filter((f) => f.type !== 'image')
                        .map((f) =>
                          f.type === 'icon' ? (
                            <IconPickerField
                              key={f.key}
                              label={f.label}
                              hint={f.hint}
                              placeholder={f.placeholder}
                              value={draft[f.key]}
                              onChange={(val) => updateDraftField(item.id, f.key, val)}
                            />
                          ) : (
                            <Field
                              key={f.key}
                              label={f.label}
                              type={f.type || 'text'}
                              hint={f.hint}
                              placeholder={f.placeholder}
                              value={draft[f.key]}
                              onChange={(val) => updateDraftField(item.id, f.key, val)}
                            />
                          )
                        )}
                    </div>
                    {fields
                      .filter((f) => f.type === 'image')
                      .map((f) => {
                        const uploadId = `${item.id}-${f.key}`;
                        return (
                          <MediaUploadField
                            key={f.key}
                            label={f.label}
                            description={f.hint || 'Upload PNG/SVG/WebP logo or paste an image URL'}
                            urlValue={draft[f.key]}
                            onUrlChange={(val) => updateDraftField(item.id, f.key, val)}
                            onUploadFile={async (file) => {
                              if (!onUploadFile) return;
                              setUploadingKey(uploadId);
                              try {
                                const res = await onUploadFile(file, draft[f.key]);
                                updateDraftField(item.id, f.key, res.url);
                                onNotify?.('Image uploaded! Click Save Item to persist.', 'success');
                              } catch (err) {
                                onNotify?.(`Upload error: ${err.message}`, 'error');
                              } finally {
                                setUploadingKey('');
                              }
                            }}
                            uploading={uploadingKey === uploadId}
                            accept="image/*"
                            mediaType="image"
                            uploadButtonText="Upload Logo"
                          />
                        );
                      })}
                    <div className="flex items-center justify-end gap-2 pt-1">
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => handleSaveItem(item)}
                        className="px-4 py-2 rounded-xl bg-emerald-500/15 border border-emerald-400/35 text-xs font-bold text-emerald-300 hover:bg-emerald-500/25 inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
                      >
                        {isBusy ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
                        {isBusy ? 'Saving...' : 'Save Item'}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function ProductsEditor({ items, onCreate, onUpdate, onDelete }) {
  const [draftOverrides, setDraftOverrides] = useState({});
  const [expandedId, setExpandedId] = useState(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);
  const [busyId, setBusyId] = useState(null);
  const [creating, setCreating] = useState(false);

  const getDraft = (item) => {
    const base = {
      ...item,
      featuresText: Array.isArray(item.features) ? item.features.join('\n') : '',
    };
    return { ...base, ...(draftOverrides[item.id] || {}) };
  };

  const setDraft = (id, patch) => {
    setDraftOverrides((prev) => ({
      ...prev,
      [id]: { ...(prev[id] || {}), ...patch },
    }));
  };

  const handleSave = async (item) => {
    setBusyId(item.id);
    try {
      const draft = getDraft(item);
      const features = draft.featuresText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean);
      const { featuresText: _, ...payload } = draft;
      await onUpdate(item.id, { ...payload, features });
      setDraftOverrides((prev) => {
        const next = { ...prev };
        delete next[item.id];
        return next;
      });
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (id) => {
    setBusyId(id);
    try {
      await onDelete(id);
      setConfirmDeleteId(null);
      if (expandedId === id) setExpandedId(null);
    } finally {
      setBusyId(null);
    }
  };

  const handleCreate = async () => {
    setCreating(true);
    try {
      await onCreate({
        title: 'New Product',
        badge: '',
        subtitle: 'Software Solution',
        description: 'Product description...',
        icon: 'LayoutGrid',
        color: 'purple',
        features: ['Feature 1', 'Feature 2', 'Feature 3', 'Feature 4'],
        sortOrder: items.length + 1,
      });
    } finally {
      setCreating(false);
    }
  };

  return (
    <div className="glass-card rounded-2xl p-5 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-lg sm:text-xl font-bold text-white">
            Products Catalog <span className="text-xs font-normal text-slate-400">({items.length})</span>
          </h2>
          <p className="text-xs text-slate-400">Add or edit software solutions shown on /products</p>
        </div>
        <button
          type="button"
          disabled={creating}
          onClick={handleCreate}
          className="btn-gradient px-4 py-2 rounded-xl text-xs font-bold text-white inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
        >
          {creating ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Plus className="w-3.5 h-3.5" />}
          {creating ? 'Adding...' : 'Add Product'}
        </button>
      </div>

      <div className="space-y-3">
        {items.map((item) => {
          const draft = getDraft(item);
          const isExpanded = expandedId === item.id;
          const isDirty = Boolean(draftOverrides[item.id]);
          const isBusy = busyId === item.id;

          return (
            <div
              key={item.id}
              className={`rounded-xl border transition-colors ${
                isExpanded
                  ? 'bg-white/[0.04] border-purple-500/35'
                  : 'bg-white/[0.02] border-white/10 hover:border-white/20'
              }`}
            >
              <div className="px-4 py-3 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setExpandedId(isExpanded ? null : item.id)}
                  className="flex items-center gap-3 min-w-0 flex-1 text-left cursor-pointer"
                >
                  <span className="p-1.5 rounded-lg bg-white/5 text-slate-300 shrink-0">
                    {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                  </span>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-semibold text-sm text-white truncate">{draft.title}</span>
                      {draft.badge && (
                        <span className="px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 text-[10px] font-semibold">
                          {draft.badge}
                        </span>
                      )}
                      {isDirty && (
                        <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[10px] font-bold">
                          Unsaved
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-400 truncate">{draft.subtitle}</p>
                  </div>
                </button>

                <div className="flex items-center gap-2 shrink-0">
                  {confirmDeleteId === item.id ? (
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => handleDelete(item.id)}
                        className="px-2.5 py-1.5 rounded-lg bg-rose-500 text-white text-xs font-bold hover:bg-rose-600 cursor-pointer"
                      >
                        {isBusy ? 'Deleting...' : 'Confirm'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(null)}
                        className="px-2.5 py-1.5 rounded-lg bg-white/10 text-slate-300 text-xs cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(item.id)}
                      className="p-2 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-300 hover:bg-rose-500/20 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              {isExpanded && (
                <div className="px-4 pb-4 pt-3 border-t border-white/10 space-y-4">
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                    <Field label="Title" value={draft.title} onChange={(v) => setDraft(item.id, { title: v })} />
                    <Field label="Badge" hint="e.g. Most Popular" value={draft.badge} onChange={(v) => setDraft(item.id, { badge: v })} />
                    <Field label="Subtitle Pill" value={draft.subtitle} onChange={(v) => setDraft(item.id, { subtitle: v })} />
                    <IconPickerField label="Icon" value={draft.icon} onChange={(v) => setDraft(item.id, { icon: v })} />
                    <Field label="Color" hint="purple, pink, blue, amber, cyan" value={draft.color} onChange={(v) => setDraft(item.id, { color: v })} />
                    <Field label="Sort Order" type="number" value={draft.sortOrder} onChange={(v) => setDraft(item.id, { sortOrder: v })} />
                  </div>
                  <TextArea label="Description" value={draft.description} onChange={(v) => setDraft(item.id, { description: v })} rows={2} />
                  <TextArea
                    label="Key Features"
                    hint="One feature per line"
                    value={draft.featuresText}
                    onChange={(v) => setDraft(item.id, { featuresText: v })}
                    rows={4}
                  />
                  <div className="flex items-center justify-end gap-2 pt-1">
                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => handleSave(item)}
                      className="px-4 py-2 rounded-xl bg-emerald-500/15 border border-emerald-400/35 text-xs font-bold text-emerald-300 hover:bg-emerald-500/25 inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
                    >
                      {isBusy ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
                      {isBusy ? 'Saving...' : 'Save Product'}
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function ProcessStepsEditor({ steps, saving, onChange, onSave }) {
  const [openIdx, setOpenIdx] = useState(0);

  function updateStep(idx, patch) {
    const next = steps.map((s, i) => (i === idx ? { ...s, ...patch } : s));
    onChange(next);
  }

  function addStep() {
    const num = String(steps.length + 1).padStart(2, '0');
    const next = [
      ...steps,
      {
        step: num,
        tabLabel: `Phase ${num}`,
        phaseLabel: `PHASE ${num}: NEW PHASE`,
        tags: 'Tag 1 • Tag 2 • Tag 3',
        title: 'New Phase Title',
        description: 'Describe what happens in this phase.',
        pillars: [{ title: 'Key Pillar 1', desc: 'Description of pillar 1' }],
        deliverables: ['Deliverable 1'],
      },
    ];
    onChange(next);
    setOpenIdx(next.length - 1);
  }

  function removeStep(idx) {
    const next = steps.filter((_, i) => i !== idx);
    onChange(next);
    setOpenIdx(Math.max(0, idx - 1));
  }

  return (
    <div className="glass-card rounded-2xl p-5 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-lg sm:text-xl font-bold text-white">How We Work — Process Phases</h2>
          <p className="text-xs text-slate-400">Edit existing phases (Discover, Plan, Design, etc.) or add new phases</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={addStep}
            className="glass-card px-3.5 py-2 rounded-xl text-xs font-bold text-purple-300 hover:text-white inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" /> Add Phase
          </button>
          <button
            type="button"
            disabled={saving}
            onClick={onSave}
            className="btn-gradient px-4 py-2 rounded-xl text-xs font-bold text-white inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
          >
            {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
            {saving ? 'Saving...' : 'Save Phases'}
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {steps.map((st, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => setOpenIdx(idx)}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold cursor-pointer transition-all ${
              openIdx === idx ? 'btn-gradient text-white' : 'bg-white/5 text-slate-300 hover:bg-white/10'
            }`}
          >
            {st.step} {st.tabLabel}
          </button>
        ))}
      </div>

      {steps[openIdx] && (
        <div className="rounded-xl bg-white/[0.03] border border-white/10 p-5 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-purple-300">
              Editing Phase {steps[openIdx].step}: {steps[openIdx].tabLabel}
            </span>
            <ConfirmDeleteButton
              onConfirm={() => removeStep(openIdx)}
              label="Remove Phase"
              confirmLabel="Confirm"
              busyLabel="Removing..."
              title="Remove Phase"
              iconClassName="w-3.5 h-3.5"
              className="px-3 py-1 rounded-lg bg-rose-500/10 border border-rose-500/25 text-xs text-rose-300 hover:bg-rose-500/20 inline-flex items-center gap-1 cursor-pointer"
            />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <Field label="Step Number" value={steps[openIdx].step} onChange={(v) => updateStep(openIdx, { step: v })} />
            <Field label="Tab Label" value={steps[openIdx].tabLabel} onChange={(v) => updateStep(openIdx, { tabLabel: v })} />
            <Field label="Phase Label" value={steps[openIdx].phaseLabel} onChange={(v) => updateStep(openIdx, { phaseLabel: v })} />
            <Field label="Top Tags" value={steps[openIdx].tags} onChange={(v) => updateStep(openIdx, { tags: v })} />
          </div>

          <Field label="Phase Title" value={steps[openIdx].title} onChange={(v) => updateStep(openIdx, { title: v })} />
          <TextArea label="Phase Description" value={steps[openIdx].description} onChange={(v) => updateStep(openIdx, { description: v })} rows={2} />

          <div className="space-y-2.5 pt-2 border-t border-white/10">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-300">Key Focus Pillars</span>
              <button
                type="button"
                onClick={() =>
                  updateStep(openIdx, {
                    pillars: [...(steps[openIdx].pillars || []), { title: 'New Pillar', desc: 'Details...' }],
                  })
                }
                className="text-xs text-purple-300 hover:text-white inline-flex items-center gap-1 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Add Pillar
              </button>
            </div>
            {(steps[openIdx].pillars || []).map((p, pIdx) => (
              <div key={pIdx} className="grid sm:grid-cols-12 gap-2 items-end">
                <div className="sm:col-span-4">
                  <Field
                    label={`Pillar ${pIdx + 1} Title`}
                    value={p.title}
                    onChange={(v) => {
                      const nextP = steps[openIdx].pillars.map((item, i) => (i === pIdx ? { ...item, title: v } : item));
                      updateStep(openIdx, { pillars: nextP });
                    }}
                  />
                </div>
                <div className="sm:col-span-7">
                  <Field
                    label="Description"
                    value={p.desc}
                    onChange={(v) => {
                      const nextP = steps[openIdx].pillars.map((item, i) => (i === pIdx ? { ...item, desc: v } : item));
                      updateStep(openIdx, { pillars: nextP });
                    }}
                  />
                </div>
                <div className="sm:col-span-1">
                  <button
                    type="button"
                    onClick={() =>
                      updateStep(openIdx, {
                        pillars: steps[openIdx].pillars.filter((_, i) => i !== pIdx),
                      })
                    }
                    className="w-full py-2.5 rounded-xl bg-rose-500/10 text-rose-300 flex items-center justify-center cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-2.5 pt-2 border-t border-white/10">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-300">Key Deliverables</span>
              <button
                type="button"
                onClick={() =>
                  updateStep(openIdx, {
                    deliverables: [...(steps[openIdx].deliverables || []), 'New Deliverable'],
                  })
                }
                className="text-xs text-emerald-300 hover:text-white inline-flex items-center gap-1 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Add Deliverable
              </button>
            </div>
            <div className="grid sm:grid-cols-3 gap-2">
              {(steps[openIdx].deliverables || []).map((del, dIdx) => (
                <div key={dIdx} className="flex items-center gap-1.5">
                  <input
                    type="text"
                    value={del}
                    onChange={(e) => {
                      const nextD = steps[openIdx].deliverables.map((item, i) => (i === dIdx ? e.target.value : item));
                      updateStep(openIdx, { deliverables: nextD });
                    }}
                    className="w-full rounded-xl bg-[#0b081b]/90 border border-white/12 px-3 py-2 text-xs text-white focus:outline-none focus:border-purple-400"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      updateStep(openIdx, {
                        deliverables: steps[openIdx].deliverables.filter((_, i) => i !== dIdx),
                      })
                    }
                    className="p-2 rounded-lg bg-rose-500/10 text-rose-300 cursor-pointer shrink-0"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
