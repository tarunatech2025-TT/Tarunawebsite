'use client';

import { resolveMediaUrl } from '@/lib/apiClient';

export function CircuitTMark({ className = 'w-10 h-10' }) {
  return (
    <svg viewBox="0 0 64 72" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="tarunaGrad" x1="0" y1="0" x2="64" y2="72" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ec4899" />
          <stop offset="50%" stopColor="#a855f7" />
          <stop offset="100%" stopColor="#3b82f6" />
        </linearGradient>
      </defs>
      {/* Left T-arm */}
      <path
        d="M8 10C8 7.8 9.8 6 12 6H27V44L17 54"
        stroke="url(#tarunaGrad)"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8 10V18C8 20.2 9.8 22 12 22H21V42"
        stroke="url(#tarunaGrad)"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Right T-arm */}
      <path
        d="M56 10C56 7.8 54.2 6 52 6H37V44L47 54"
        stroke="url(#tarunaGrad)"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M56 10V18C56 20.2 54.2 22 52 22H43V42"
        stroke="url(#tarunaGrad)"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Center trace */}
      <path
        d="M32 14V58"
        stroke="url(#tarunaGrad)"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      {/* Circuit nodes */}
      <circle cx="15" cy="57" r="4" stroke="url(#tarunaGrad)" strokeWidth="3" fill="#070615" />
      <circle cx="32" cy="63" r="4" stroke="url(#tarunaGrad)" strokeWidth="3" fill="#070615" />
      <circle cx="49" cy="57" r="4" stroke="url(#tarunaGrad)" strokeWidth="3" fill="#070615" />
    </svg>
  );
}

export default function BrandLogo({
  brandName = 'TARUNA',
  brandSubtext = 'TECHNOLOGY',
  brandTagline = 'INSPIRING THE INTELLIGENCE',
  logoUrl = '',
  compact = false,
}) {
  const resolvedLogo = logoUrl ? resolveMediaUrl(logoUrl) : '/logo.png';

  if (resolvedLogo) {
    return (
      <div className="inline-flex items-center justify-center">
        <img
          src={resolvedLogo}
          alt={brandName}
          className={
            compact
              ? 'h-11 sm:h-12 w-auto object-contain'
              : 'h-14 sm:h-16 w-auto object-contain'
          }
        />
      </div>
    );
  }

  return (
    <div className="inline-flex items-center gap-3 select-none">
      <CircuitTMark className={compact ? 'w-11 h-12' : 'w-12 h-14'} />
      <div className="flex flex-col leading-none">
        <span
          className={`font-display font-extrabold tracking-[0.18em] bg-gradient-to-r from-pink-500 via-purple-400 to-blue-400 bg-clip-text text-transparent ${
            compact ? 'text-xl sm:text-2xl' : 'text-2xl sm:text-3xl'
          }`}
        >
          {brandName}
        </span>
        <span
          className={`font-display font-bold tracking-[0.22em] text-white mt-0.5 ${
            compact ? 'text-[10px]' : 'text-xs'
          }`}
        >
          {brandSubtext}
        </span>
        <span className="text-[8px] tracking-[0.22em] text-slate-400 mt-0.5 uppercase">
          {brandTagline}
        </span>
      </div>
    </div>
  );
}
