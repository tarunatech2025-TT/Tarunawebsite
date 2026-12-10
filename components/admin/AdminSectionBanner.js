'use client';

import { ExternalLink, Eye, EyeOff, MapPin } from 'lucide-react';
import Link from 'next/link';

export default function AdminSectionBanner({
  title,
  description,
  locationLabel,
  livePath = '/',
  hasPreview = false,
  showPreview = false,
  onTogglePreview,
}) {
  return (
    <div className="glass-card rounded-2xl p-5 sm:p-6 border border-purple-500/25 bg-gradient-to-r from-purple-600/10 via-transparent to-pink-600/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div className="space-y-1.5 min-w-0">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/15 border border-purple-400/25 text-[11px] font-semibold text-purple-200">
          <MapPin className="w-3.5 h-3.5 text-pink-400 shrink-0" />
          <span className="truncate">Updates on: {locationLabel}</span>
        </div>
        <h1 className="font-display text-xl sm:text-2xl font-extrabold text-white">{title}</h1>
        <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">{description}</p>
      </div>

      <div className="flex flex-wrap items-center gap-2 shrink-0">
        {hasPreview && onTogglePreview && (
          <button
            type="button"
            onClick={onTogglePreview}
            className={`inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
              showPreview
                ? 'bg-purple-500/25 border-purple-400/45 text-white shadow-lg shadow-purple-500/15'
                : 'bg-white/5 hover:bg-white/10 border-white/15 text-slate-200'
            }`}
          >
            {showPreview ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            <span>{showPreview ? 'Hide Preview' : 'Show Preview'}</span>
          </button>
        )}

        {livePath && (
          <Link
            href={livePath}
            target="_blank"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-semibold text-white transition-colors"
          >
            Live Page <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        )}
      </div>
    </div>
  );
}
