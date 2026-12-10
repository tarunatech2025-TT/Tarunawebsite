'use client';

import {
  Award,
  ExternalLink,
  Eye,
  Globe,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  Star,
} from 'lucide-react';
import Link from 'next/link';
import { resolveMediaUrl } from '@/lib/apiClient';
import PartnerLogo from '@/components/admin/PartnerLogo';

function PreviewFrame({ route = '/', label, children }) {
  return (
    <div className="glass-card rounded-2xl border border-purple-500/30 overflow-hidden shadow-2xl shadow-purple-950/30">
      {/* Mini Browser Chrome */}
      <div className="px-4 py-2.5 bg-[#0b081b] border-b border-white/10 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500/70" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400/70" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/70" />
          </div>
          <div className="ml-2 px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-[11px] text-slate-300 font-mono truncate flex items-center gap-1.5">
            <Eye className="w-3 h-3 text-purple-400 shrink-0" />
            <span className="truncate">{label || `tarunatech.com${route}`}</span>
          </div>
        </div>
        {route && (
          <Link
            href={route}
            target="_blank"
            className="inline-flex items-center gap-1 text-[11px] font-semibold text-purple-300 hover:text-white shrink-0"
          >
            Open <ExternalLink className="w-3 h-3" />
          </Link>
        )}
      </div>

      {/* Live Preview Canvas */}
      <div className="p-4 sm:p-5 bg-[#070615] space-y-4 max-h-[calc(100vh-12rem)] overflow-y-auto">
        {children}
      </div>
    </div>
  );
}

function HeroSectionPreview({
  videoUrl,
  badge,
  title1,
  titleHighlight,
  title2,
  description,
  ctaLabel,
  subnote,
}) {
  return (
    <div className="relative rounded-xl overflow-hidden border border-white/10 p-5 bg-gradient-to-br from-[#120d2d] via-[#0b091e] to-[#1a0b2e]">
      {videoUrl && (
        <video
          key={videoUrl}
          src={resolveMediaUrl(videoUrl)}
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-40 brightness-110 pointer-events-none"
        />
      )}
      <div className="relative z-10 space-y-2.5">
        {badge && (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-purple-500/20 border border-purple-400/30 text-[10px] font-semibold text-purple-200">
            <Sparkles className="w-2.5 h-2.5 text-pink-400" />
            {badge}
          </span>
        )}
        <h3 className="font-display text-lg font-extrabold text-white leading-tight">
          {title1}{' '}
          {titleHighlight && <span className="text-gradient">{titleHighlight}</span>}{' '}
          {title2}
        </h3>
        {description && <p className="text-xs text-slate-300 leading-relaxed line-clamp-3">{description}</p>}
        {subnote && <p className="text-[11px] font-medium text-cyan-300">{subnote}</p>}
        {ctaLabel && (
          <span className="inline-block mt-1 px-3.5 py-1.5 rounded-lg btn-gradient text-[11px] font-bold text-white">
            {ctaLabel}
          </span>
        )}
      </div>
    </div>
  );
}

export default function AdminLivePreview({ tab, settings, content, livePath = '/' }) {
  return (
    <PreviewFrame
      route={livePath || '/'}
      label={`Live Preview • ${livePath || '/'}`}
    >
      {tab === 'hero' && (
        <div className="space-y-4">
          {/* Navbar Preview */}
          <div className="rounded-xl bg-[#0b091e] border border-white/10 px-3.5 py-2.5 flex items-center justify-between">
            <div className="flex items-center gap-2.5 min-w-0">
              {settings.logoUrl ? (
                <img
                  src={resolveMediaUrl(settings.logoUrl)}
                  alt="Logo"
                  className="h-7 w-7 object-contain rounded"
                />
              ) : (
                <div className="w-7 h-7 rounded-lg btn-gradient flex items-center justify-center text-xs font-bold text-white shrink-0">
                  {(settings.brandName || 'T').charAt(0)}
                </div>
              )}
              <div className="min-w-0">
                <p className="text-xs font-bold text-white truncate">
                  {settings.brandName || 'Taruna Technology'}
                </p>
                <p className="text-[10px] text-purple-300 truncate">
                  {settings.brandSubtext || 'IT Solutions & Consulting'}
                </p>
              </div>
            </div>
            <span className="text-[10px] text-slate-400 truncate max-w-[120px]">
              {settings.brandTagline}
            </span>
          </div>

          {/* Home Hero Preview */}
          <div className="relative rounded-xl overflow-hidden border border-white/10 p-5 bg-gradient-to-br from-[#140e33] via-[#09071a] to-[#1e0b2e]">
            {settings.heroBgVideoUrl && (
              <video
                key={settings.heroBgVideoUrl}
                src={resolveMediaUrl(settings.heroBgVideoUrl)}
                autoPlay
                muted
                loop
                playsInline
                className="absolute inset-0 w-full h-full object-cover opacity-40 brightness-110 pointer-events-none"
              />
            )}
            <div className="relative z-10 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-purple-300">
                  {settings.heroEyebrow || 'HERO EYEBROW'}
                </span>
                {settings.heroBadgeText && (
                  <span className="px-2 py-0.5 rounded-full bg-white/10 text-[10px] text-slate-200">
                    {settings.heroBadgeText}
                  </span>
                )}
              </div>

              <h3 className="font-display text-xl font-extrabold text-white leading-tight">
                {settings.heroTitleLine1}
                {settings.heroTitleLine2 && (
                  <>
                    <br />
                    {settings.heroTitleLine2}
                  </>
                )}
                {settings.heroTitleGradient && (
                  <>
                    <br />
                    <span className="text-gradient">{settings.heroTitleGradient}</span>
                  </>
                )}
              </h3>

              <p className="text-xs text-slate-300 leading-relaxed">
                {settings.heroSubtitleBefore}{' '}
                {settings.heroHighlight1 && (
                  <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-semibold">
                    {settings.heroHighlight1}
                  </span>
                )}{' '}
                {settings.heroHighlight2 && (
                  <span className="px-1.5 py-0.5 rounded bg-purple-500/20 text-purple-300 font-semibold">
                    {settings.heroHighlight2}
                  </span>
                )}
              </p>

              <div className="pt-1 flex flex-wrap items-center gap-3">
                <span className="px-3.5 py-1.5 rounded-lg btn-gradient text-xs font-bold text-white">
                  {settings.heroCtaLabel || 'Get Started'}
                </span>
              </div>

              {(settings.heroBottomStat1 || settings.heroBottomStat2) && (
                <div className="pt-3 border-t border-white/10 flex flex-wrap gap-4 text-[11px] text-slate-300">
                  <span>{settings.heroBottomStat1}</span>
                  <span>{settings.heroBottomStat2}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {tab === 'about' && (
        <div className="space-y-4">
          <HeroSectionPreview
            videoUrl={settings.aboutHeroBgVideoUrl}
            badge={settings.aboutHeroEyebrow}
            title1={settings.aboutHeroTitleLine1}
            titleHighlight={settings.aboutHeroTitleGradient}
            title2={settings.aboutHeroTitleLine2}
            description={settings.aboutHeroDescription}
            ctaLabel={settings.aboutHeroCtaLabel}
          />
          <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4 space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-purple-300">
              {settings.aboutTransformEyebrow || 'Digital Transformation'}
            </span>
            <h4 className="font-display text-sm font-bold text-white">
              {settings.aboutTransformTitle}{' '}
              <span className="text-gradient">{settings.aboutTransformTitleHighlight}</span>
            </h4>
            <p className="text-xs text-slate-400 line-clamp-2">{settings.aboutTransformPara1}</p>
          </div>
          <div className="rounded-xl bg-gradient-to-r from-purple-600/20 to-pink-600/20 border border-purple-500/30 p-4 space-y-1.5">
            <h4 className="font-display text-sm font-bold text-white">{settings.aboutCtaTitle}</h4>
            <p className="text-xs text-slate-300">{settings.aboutCtaSubtitle}</p>
            <span className="inline-block mt-1 px-3 py-1 rounded-lg btn-gradient text-[11px] font-bold text-white">
              {settings.aboutCtaButtonLabel || 'Contact Us'}
            </span>
          </div>
        </div>
      )}

      {tab === 'services' && (
        <div className="space-y-4">
          <HeroSectionPreview
            videoUrl={settings.servicesHeroBgVideoUrl}
            badge={settings.servicesHeroBadge}
            title1={settings.servicesHeroTitle}
            titleHighlight={settings.servicesHeroTitleHighlight}
            description={settings.servicesHeroDescription}
          />
          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-xl bg-white/[0.03] border border-white/10 p-3">
              <div className="font-display text-base font-extrabold text-white">
                {settings.servicesPerfStat1Value || '99.9%'}
              </div>
              <div className="text-[11px] text-slate-400">{settings.servicesPerfStat1Label}</div>
            </div>
            <div className="rounded-xl bg-white/[0.03] border border-white/10 p-3">
              <div className="font-display text-base font-extrabold text-white">
                {settings.servicesPerfStat2Value || '24/7'}
              </div>
              <div className="text-[11px] text-slate-400">{settings.servicesPerfStat2Label}</div>
            </div>
          </div>
          <div className="space-y-2">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Service Cards ({(content.services || []).length})
            </p>
            <div className="grid sm:grid-cols-2 gap-2.5">
              {(content.services || []).slice(0, 4).map((svc) => (
                <div key={svc.id} className="rounded-xl bg-white/[0.03] border border-white/10 p-3 space-y-1">
                  <div className="text-xs font-bold text-white truncate">{svc.title}</div>
                  <div className="text-[11px] text-slate-400 line-clamp-2">{svc.description}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === 'products' && (
        <div className="space-y-4">
          <HeroSectionPreview
            videoUrl={settings.productsHeroBgVideoUrl}
            badge={settings.productsHeroBadge}
            title1={settings.productsHeroTitle}
            titleHighlight={settings.productsHeroTitleHighlight}
            description={settings.productsHeroDescription}
          />
          <div className="space-y-2">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Product Cards ({(content.products || []).length})
            </p>
            {(content.products || []).slice(0, 3).map((prod) => (
              <div key={prod.id} className="rounded-xl bg-white/[0.03] border border-white/10 p-3.5 space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-white">{prod.title}</span>
                  {prod.badge && (
                    <span className="px-2 py-0.5 rounded-full bg-pink-500/20 text-pink-300 text-[10px] font-semibold">
                      {prod.badge}
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-slate-400 line-clamp-2">{prod.description}</p>
                <div className="flex flex-wrap gap-1 pt-1">
                  {(prod.features || []).slice(0, 3).map((f, i) => (
                    <span key={i} className="px-2 py-0.5 rounded bg-white/5 text-[10px] text-slate-300">
                      {f}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'projects' && (
        <div className="space-y-4">
          <HeroSectionPreview
            videoUrl={settings.projectsHeroBgVideoUrl}
            badge={settings.projectsHeroBadge}
            title1={settings.projectsHeroTitle}
            titleHighlight={settings.projectsHeroTitleHighlight}
            description={settings.projectsHeroDescription}
          />
          <div className="space-y-2">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Case Studies ({(content.projects || []).length})
            </p>
            {(content.projects || []).slice(0, 3).map((p) => (
              <div key={p.id} className="rounded-xl bg-white/[0.03] border border-white/10 p-3 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-xs font-bold text-white truncate">{p.title}</div>
                  <div className="text-[11px] text-slate-400 truncate">
                    {p.clientName} • {p.industry}
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-cyan-500/15 text-cyan-300 text-[10px] shrink-0">
                  Case Study
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'education' && (
        <div className="space-y-4">
          <HeroSectionPreview
            videoUrl={settings.eduHeroBgVideoUrl}
            badge={settings.eduHeroBadge}
            title1={settings.eduHeroTitleLine1}
            titleHighlight={settings.eduHeroTitleGradient}
            title2={settings.eduHeroTitleLine2}
            description={settings.eduHeroDescription}
            subnote={settings.eduHeroSubnote}
          />
          <div className="space-y-2">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Courses ({(content.courses || []).length})
            </p>
            {(content.courses || []).slice(0, 3).map((c) => (
              <div key={c.id} className="rounded-xl bg-white/[0.03] border border-white/10 p-3 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-white truncate">{c.title}</span>
                  <span className="text-[10px] text-amber-300 shrink-0">{c.duration}</span>
                </div>
                <p className="text-[11px] text-slate-400 line-clamp-1">{c.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'global-page' && (
        <div className="space-y-4">
          <HeroSectionPreview
            videoUrl={settings.heroBgVideoUrl}
            badge={settings.heroBadge}
            title1={settings.heroTitle1}
            titleHighlight={settings.heroTitleHighlight}
            title2={settings.heroTitle2}
            description={settings.heroDesc1}
          />
          <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4 space-y-2">
            <p className="text-xs font-bold text-white flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5 text-cyan-400" />
              Global Presence Hubs ({(settings.presenceHubs || []).length})
            </p>
            <div className="grid grid-cols-2 gap-2">
              {(settings.presenceHubs || []).slice(0, 4).map((hub, idx) => (
                <div key={idx} className="rounded-lg bg-white/5 px-2.5 py-2 text-[11px] text-slate-200 truncate">
                  {hub.region || hub.title}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === 'blog' && (
        <div className="space-y-4">
          <HeroSectionPreview
            videoUrl={settings.blogHeroBgVideoUrl}
            badge={settings.blogHeroBadge}
            title1={settings.blogHeroTitle}
            titleHighlight={settings.blogHeroTitleHighlight}
            description={settings.blogHeroDescription}
          />
          <div className="space-y-2">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Recent Articles ({(content.blogPosts || []).length})
            </p>
            {(content.blogPosts || []).slice(0, 3).map((post) => (
              <div key={post.id} className="rounded-xl bg-white/[0.03] border border-white/10 p-3 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <div className="text-xs font-bold text-white truncate">{post.title}</div>
                  <div className="text-[11px] text-slate-400 truncate">{post.category}</div>
                </div>
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-semibold shrink-0 ${
                    post.isPublished
                      ? 'bg-emerald-500/20 text-emerald-300'
                      : 'bg-amber-500/20 text-amber-300'
                  }`}
                >
                  {post.isPublished ? 'Published' : 'Draft'}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'why-stats' && (
        <div className="space-y-4">
          <div className="space-y-2">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Why Choose Cards ({(content.whyChoose || []).length})
            </p>
            {(content.whyChoose || []).map((w) => (
              <div key={w.id} className="rounded-xl bg-white/[0.03] border border-white/10 p-3 flex items-start gap-3">
                <span className="font-display text-sm font-extrabold text-gradient shrink-0">
                  {w.numberLabel}
                </span>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-white">{w.title}</div>
                  <div className="text-[11px] text-slate-400 line-clamp-2">{w.description}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="space-y-2">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Accomplishment Counters ({(content.stats || []).length})
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              {(content.stats || []).map((st) => (
                <div key={st.id} className="rounded-xl bg-white/[0.03] border border-white/10 p-3 text-center">
                  <Award className="w-4 h-4 text-purple-400 mx-auto mb-1" />
                  <div className="font-display text-base font-extrabold text-white">{st.value}</div>
                  <div className="text-[11px] text-slate-400 truncate">{st.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === 'global' && (
        <div className="space-y-4">
          <div className="space-y-2">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Countries Served ({(content.countries || []).length})
            </p>
            <div className="flex flex-wrap gap-2">
              {(content.countries || []).map((c) => (
                <span
                  key={c.id}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-slate-200"
                >
                  <span className="uppercase text-[10px] font-bold text-purple-300">{c.flagCode}</span>
                  {c.name}
                </span>
              ))}
            </div>
          </div>
          <div className="space-y-2">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Partner Logos ({(content.partners || []).length})
            </p>
            <div className="grid grid-cols-2 gap-2">
              {(content.partners || []).slice(0, 6).map((p) => (
                <div key={p.id} className="rounded-xl bg-white/[0.03] border border-white/10 p-2.5 flex items-center gap-2.5">
                  {p.logoUrl ? (
                    <PartnerLogo logoUrl={p.logoUrl} name={p.name} compact />
                  ) : (
                    <div className="w-7 h-7 rounded-lg bg-purple-500/20 flex items-center justify-center text-[10px] font-bold text-purple-200 shrink-0">
                      {(p.name || 'P').slice(0, 2).toUpperCase()}
                    </div>
                  )}
                  <span className="text-xs font-semibold text-slate-200 truncate">{p.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === 'analytics' && (
        <div className="space-y-4">
          <div className="rounded-xl bg-gradient-to-br from-purple-600/20 to-pink-600/10 border border-purple-500/30 p-4 text-center">
            <p className="text-[11px] uppercase tracking-wider text-purple-200 font-semibold">
              Total Global Visitors
            </p>
            <p className="font-display text-2xl font-extrabold text-white mt-1">
              {Number(settings.totalVisitors || 0).toLocaleString()}
            </p>
          </div>
          <div className="space-y-2.5">
            {(content.visitorRegions || []).map((reg) => (
              <div key={reg.id} className="rounded-xl bg-white/[0.03] border border-white/10 p-3 space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-white">{reg.region}</span>
                  <span className="text-slate-300">
                    {Number(reg.visitorsCount || 0).toLocaleString()} ({reg.percentage}%)
                  </span>
                </div>
                <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      width: `${Math.min(100, Math.max(0, Number(reg.percentage || 0)))}%`,
                      backgroundColor: reg.color || '#a855f7',
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'testimonials' && (
        <div className="space-y-3">
          {(content.testimonials || []).map((t) => (
            <div key={t.id} className="rounded-xl bg-white/[0.03] border border-white/10 p-4 space-y-2.5">
              <div className="flex items-center gap-1 text-amber-400">
                {Array.from({ length: Math.min(5, Math.max(1, Number(t.rating || 5))) }).map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-current" />
                ))}
              </div>
              <p className="text-xs text-slate-200 italic leading-relaxed">{t.quote}</p>
              <div className="flex items-center gap-2.5 pt-1">
                <div className="w-7 h-7 rounded-full btn-gradient flex items-center justify-center text-[10px] font-bold text-white">
                  {t.initials || 'CL'}
                </div>
                <div>
                  <div className="text-xs font-bold text-white">{t.authorName}</div>
                  <div className="text-[10px] text-slate-400">{t.authorRole}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'contact' && (
        <div className="space-y-4">
          <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4 space-y-2.5 text-xs">
            <p className="font-bold text-white">Consultation & Contact</p>
            <div className="flex items-center gap-2 text-slate-300">
              <Phone className="w-3.5 h-3.5 text-purple-400 shrink-0" />
              <span>{settings.consultPhone || '—'}</span>
            </div>
            <div className="flex items-center gap-2 text-slate-300">
              <Mail className="w-3.5 h-3.5 text-pink-400 shrink-0" />
              <span>{settings.consultEmail || '—'}</span>
            </div>
            <div className="pt-2 border-t border-white/10 space-y-1.5">
              <div className="flex items-start gap-2 text-slate-300">
                <MapPin className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-white">India: </span>
                  {settings.footerIndiaAddress}
                </div>
              </div>
              <div className="flex items-start gap-2 text-slate-300">
                <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-white">USA: </span>
                  {settings.footerUsaAddress}
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-[#0b091e] border border-white/10 p-4 space-y-1.5 text-[11px] text-slate-400">
            <p className="text-slate-200 font-semibold">{settings.footerTagline}</p>
            <p className="line-clamp-2">{settings.footerDescription}</p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {(settings.socialLinks || [])
                .filter((s) => s?.url && String(s.url).trim() !== '')
                .map((s, idx) => (
                  <span
                    key={s.platform || idx}
                    className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[10px] text-purple-300 capitalize"
                  >
                    {s.platform}
                  </span>
                ))}
            </div>
            <p className="pt-1 text-slate-500">{settings.footerCopyright}</p>
          </div>
        </div>
      )}
    </PreviewFrame>
  );
}
