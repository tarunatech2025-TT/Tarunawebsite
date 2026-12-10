'use client';

import {
  Award,
  Code2,
  Globe,
  Layout,
  LayoutGrid,
  Package,
  RefreshCw,
  Server,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Target,
  TrendingUp,
  Users,
  Zap,
} from 'lucide-react';

export const BUILTIN_ICONS = {
  Award,
  Code2,
  Globe,
  Layout,
  LayoutGrid,
  Package,
  RefreshCw,
  Server,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Target,
  TrendingUp,
  Users,
  Zap,
};

export function getIconifySvgUrl(iconId) {
  const [prefix, iconName] = String(iconId || '').split(':');
  if (!prefix || !iconName) return '';
  return `https://api.iconify.design/${encodeURIComponent(prefix)}/${encodeURIComponent(iconName)}.svg`;
}

export default function IconResolver({ name, className = 'w-5 h-5' }) {
  const raw = String(name || '').trim();

  if (raw.includes(':')) {
    const svgUrl = getIconifySvgUrl(raw);
    if (svgUrl) {
      return (
        <span
          role="img"
          aria-hidden="true"
          className={`inline-block shrink-0 bg-current ${className}`}
          style={{
            WebkitMaskImage: `url("${svgUrl}")`,
            maskImage: `url("${svgUrl}")`,
            WebkitMaskRepeat: 'no-repeat',
            maskRepeat: 'no-repeat',
            WebkitMaskPosition: 'center',
            maskPosition: 'center',
            WebkitMaskSize: 'contain',
            maskSize: 'contain',
          }}
        />
      );
    }
  }

  const Icon = BUILTIN_ICONS[raw] || Sparkles;
  return <Icon className={className} />;
}
