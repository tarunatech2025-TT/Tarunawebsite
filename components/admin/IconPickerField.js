'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, Loader2, Search, Sparkles, X } from 'lucide-react';
import IconResolver, { BUILTIN_ICONS } from '@/components/admin/IconResolver';

const BUILTIN_NAMES = Object.keys(BUILTIN_ICONS);

export default function IconPickerField({
  label = 'Icon',
  value = '',
  onChange,
  hint = 'Type to search icons (e.g. cloud, rocket, shield)',
  placeholder = 'e.g. Code2 or lucide:rocket',
}) {
  const [open, setOpen] = useState(false);
  const [remoteIcons, setRemoteIcons] = useState([]);
  const [searching, setSearching] = useState(false);
  const [apiError, setApiError] = useState('');
  const containerRef = useRef(null);

  const query = String(value || '').trim();

  useEffect(() => {
    const onOutsideClick = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onOutsideClick);
    return () => document.removeEventListener('mousedown', onOutsideClick);
  }, []);

  const localMatches = useMemo(() => {
    if (!query) return BUILTIN_NAMES;
    const clean = query.includes(':') ? query.split(':')[1] : query;
    const lower = clean.toLowerCase();
    return BUILTIN_NAMES.filter((name) => name.toLowerCase().includes(lower));
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const clean = query.includes(':') ? query.split(':')[1] : query;
    if (clean.length < 2) {
      return;
    }

    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setSearching(true);
      setApiError('');
      try {
        const res = await fetch(
          `https://api.iconify.design/search?query=${encodeURIComponent(clean)}&limit=24`,
          { signal: controller.signal }
        );
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        setRemoteIcons(Array.isArray(data.icons) ? data.icons : []);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setApiError('Offline or Iconify API unavailable — showing built-in icons.');
          setRemoteIcons([]);
        }
      } finally {
        setSearching(false);
      }
    }, 300);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [open, query]);

  const showRemoteSection = (query.includes(':') ? query.split(':')[1] : query).length >= 2;

  return (
    <div ref={containerRef} className="relative space-y-1.5">
      <div className="flex items-center justify-between gap-2">
        <label className="block text-xs font-semibold text-slate-200 tracking-wide">{label}</label>
        {hint && <span className="text-[11px] text-slate-400 truncate">{hint}</span>}
      </div>

      <div className="relative flex items-center">
        {/* Live Selected Icon Preview */}
        <span className="absolute left-3 w-6 h-6 rounded-lg bg-purple-500/15 border border-purple-400/25 flex items-center justify-center text-purple-300 pointer-events-none">
          <IconResolver name={value} className="w-3.5 h-3.5" />
        </span>

        <input
          type="text"
          value={value ?? ''}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            onChange(e.target.value);
            if (!open) setOpen(true);
          }}
          placeholder={placeholder}
          className="w-full rounded-xl bg-[#0b081b]/90 border border-white/12 hover:border-white/25 pl-11 pr-16 py-2.5 text-sm text-white placeholder:text-slate-500 transition-all focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-500/20"
        />

        <div className="absolute right-2 flex items-center gap-1">
          {value && (
            <button
              type="button"
              onClick={() => onChange('')}
              aria-label="Clear icon"
              className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle icon suggestions"
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 cursor-pointer"
          >
            <ChevronDown className={`w-4 h-4 transition-transform ${open ? 'rotate-180' : ''}`} />
          </button>
        </div>
      </div>

      {/* Suggestions Dropdown */}
      {open && (
        <div className="absolute left-0 right-0 top-full mt-1.5 z-50 rounded-2xl bg-[#100d24]/98 backdrop-blur-2xl border border-purple-500/35 shadow-2xl p-3 space-y-3 max-h-80 overflow-y-auto">
          {/* Built-in Lucide Icons */}
          {localMatches.length > 0 && (
            <div className="space-y-1.5">
              <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-purple-300 px-1">
                <Sparkles className="w-3 h-3" />
                <span>Built-in Icons ({localMatches.length})</span>
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-1.5">
                {localMatches.map((iconName) => {
                  const selected = value === iconName;
                  return (
                    <button
                      key={iconName}
                      type="button"
                      onClick={() => {
                        onChange(iconName);
                        setOpen(false);
                      }}
                      className={`flex items-center gap-2 px-2.5 py-2 rounded-xl border text-left text-xs transition-all cursor-pointer ${
                        selected
                          ? 'bg-purple-500/25 border-purple-400/60 text-white'
                          : 'bg-white/[0.03] border-white/10 text-slate-300 hover:text-white hover:bg-white/10'
                      }`}
                    >
                      <IconResolver name={iconName} className="w-4 h-4 shrink-0 text-purple-300" />
                      <span className="truncate text-[11px]">{iconName}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* External Iconify API Results */}
          <div className="space-y-1.5 pt-2 border-t border-white/10">
            <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-cyan-300 px-1">
              <span className="flex items-center gap-1.5">
                <Search className="w-3 h-3" />
                Iconify Web Icons
              </span>
              {searching && <Loader2 className="w-3 h-3 animate-spin text-purple-300" />}
            </div>

            {!showRemoteSection ? (
              <p className="text-[11px] text-slate-400 px-1 py-1">
                Type 2+ characters (e.g. &ldquo;cloud&rdquo;, &ldquo;rocket&rdquo;, &ldquo;database&rdquo;) to search 200,000+ icons.
              </p>
            ) : apiError ? (
              <p className="text-[11px] text-amber-300 px-1 py-1">{apiError}</p>
            ) : !searching && remoteIcons.length === 0 ? (
              <p className="text-[11px] text-slate-400 px-1 py-1">
                No external icons found for &ldquo;{query}&rdquo;.
              </p>
            ) : (
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-1.5">
                {remoteIcons.map((iconId) => {
                  const selected = value === iconId;
                  const shortLabel = iconId.split(':')[1] || iconId;
                  return (
                    <button
                      key={iconId}
                      type="button"
                      title={iconId}
                      onClick={() => {
                        onChange(iconId);
                        setOpen(false);
                      }}
                      className={`flex items-center gap-2 px-2.5 py-2 rounded-xl border text-left text-xs transition-all cursor-pointer ${
                        selected
                          ? 'bg-cyan-500/20 border-cyan-400/60 text-white'
                          : 'bg-white/[0.03] border-white/10 text-slate-300 hover:text-white hover:bg-white/10'
                      }`}
                    >
                      <IconResolver name={iconId} className="w-4 h-4 shrink-0 text-cyan-300" />
                      <span className="truncate text-[11px]">{shortLabel}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
