'use client';

import { useEffect, useState } from 'react';
import { resolveMediaUrl } from '@/lib/apiClient';

const logoWhiteBgCache = new Map();

function detectDarkTransparentLogo(img) {
  try {
    const size = 32;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return false;

    ctx.drawImage(img, 0, 0, size, size);
    const { data } = ctx.getImageData(0, 0, size, size);

    let visibleCount = 0;
    let transparentCount = 0;
    let luminanceSum = 0;

    for (let i = 0; i < data.length; i += 4) {
      const alpha = data[i + 3];
      if (alpha <= 20) {
        transparentCount++;
        continue;
      }
      visibleCount++;
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      luminanceSum += 0.2126 * r + 0.7152 * g + 0.0722 * b;
    }

    if (visibleCount === 0 || transparentCount === 0) return false;
    const avgLuminance = luminanceSum / visibleCount;
    return avgLuminance < 110;
  } catch {
    return false;
  }
}

/**
 * Renders a partner logo and automatically adds a white background box
 * only when the image has transparency and predominantly dark pixels.
 */
export default function PartnerLogo({
  logoUrl,
  name,
  compact = false,
  className = '',
}) {
  const src = resolveMediaUrl(logoUrl);
  const [needsWhiteBg, setNeedsWhiteBg] = useState(() =>
    src ? logoWhiteBgCache.get(src) ?? false : false
  );

  useEffect(() => {
    if (!src) return;
    if (logoWhiteBgCache.has(src)) {
      setNeedsWhiteBg(logoWhiteBgCache.get(src));
      return;
    }

    let cancelled = false;
    const probe = new Image();
    probe.crossOrigin = 'anonymous';
    probe.onload = () => {
      if (cancelled) return;
      const result = detectDarkTransparentLogo(probe);
      logoWhiteBgCache.set(src, result);
      setNeedsWhiteBg(result);
    };
    probe.onerror = () => {
      if (cancelled) return;
      logoWhiteBgCache.set(src, false);
      setNeedsWhiteBg(false);
    };
    probe.src = src;

    return () => {
      cancelled = true;
    };
  }, [src]);

  if (!src) return null;

  if (compact) {
    return (
      <img
        src={src}
        alt={name}
        className={`h-7 w-7 object-contain rounded p-0.5 shrink-0 ${
          needsWhiteBg ? 'bg-white' : 'bg-white/5'
        } ${className}`}
      />
    );
  }

  if (needsWhiteBg) {
    return (
      <div className="w-16 h-16 rounded-xl bg-white p-2 flex items-center justify-center shadow-sm shrink-0">
        <img
          src={src}
          alt={name}
          className={`w-full h-full object-contain ${className}`}
        />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={name}
      className={`h-14 w-auto object-contain rounded ${className}`}
    />
  );
}
