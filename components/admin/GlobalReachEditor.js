'use client';

import { Plus, Save, Trash2, Upload } from 'lucide-react';
import { resolveMediaUrl } from '@/lib/apiClient';

function Input({ label, value, onChange }) {
  return (
    <div>
      <label className="block text-xs font-medium text-slate-300 mb-1.5">{label}</label>
      <input
        type="text"
        value={value ?? ''}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl bg-white/5 border border-white/10 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-purple-400"
      />
    </div>
  );
}

export default function GlobalReachEditor({ settings, setSettings, saving, onSave, onUpload }) {
  const hubs = settings.presenceHubs || [];
  const services = settings.globalServices || [];
  const stats = settings.impactStats || [];

  return (
    <form onSubmit={onSave} className="space-y-6">
      {/* Hero Settings */}
      <div className="glass-card rounded-2xl p-6 space-y-5">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl font-bold text-white">Global Reach Hero &amp; Headings</h2>
          <button
            type="submit"
            disabled={saving}
            className="btn-gradient px-5 py-2 rounded-xl text-xs font-bold text-white inline-flex items-center gap-2 cursor-pointer"
          >
            <Save className="w-4 h-4" /> {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </div>

        <div className="p-4 rounded-xl bg-purple-500/[0.06] border border-purple-500/25 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm font-bold text-white">Hero Background Video (Optional)</p>
              <p className="text-xs text-slate-400">Upload an MP4/WebM or paste a video URL for the /global hero</p>
            </div>
            <label className="inline-flex items-center gap-2 px-4 py-2 rounded-lg btn-gradient text-xs font-bold text-white cursor-pointer">
              <Upload className="w-3.5 h-3.5" /> Upload Video
              <input
                type="file"
                accept="video/mp4,video/webm"
                className="hidden"
                onChange={(e) =>
                  onUpload(e.target.files?.[0], settings.heroBgVideoUrl, (url) =>
                    setSettings((s) => ({ ...s, heroBgVideoUrl: url }))
                  )
                }
              />
            </label>
          </div>
          <Input
            label="Hero Video URL"
            value={settings.heroBgVideoUrl}
            onChange={(v) => setSettings({ ...settings, heroBgVideoUrl: v })}
          />
          {settings.heroBgVideoUrl && (
            <video
              key={settings.heroBgVideoUrl}
              src={resolveMediaUrl(settings.heroBgVideoUrl)}
              autoPlay
              muted
              loop
              playsInline
              className="w-full h-32 object-cover rounded-xl border border-white/10"
            />
          )}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Input label="Hero Badge" value={settings.heroBadge} onChange={(v) => setSettings({ ...settings, heroBadge: v })} />
          <Input label="Hero Title 1" value={settings.heroTitle1} onChange={(v) => setSettings({ ...settings, heroTitle1: v })} />
          <Input label="Hero Highlight" value={settings.heroTitleHighlight} onChange={(v) => setSettings({ ...settings, heroTitleHighlight: v })} />
          <Input label="Hero Title 2" value={settings.heroTitle2} onChange={(v) => setSettings({ ...settings, heroTitle2: v })} />
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">Hero Paragraph 1</label>
            <textarea
              rows={3}
              value={settings.heroDesc1 ?? ''}
              onChange={(e) => setSettings({ ...settings, heroDesc1: e.target.value })}
              className="w-full rounded-xl bg-white/5 border border-white/10 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-purple-400"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">Hero Paragraph 2</label>
            <textarea
              rows={3}
              value={settings.heroDesc2 ?? ''}
              onChange={(e) => setSettings({ ...settings, heroDesc2: e.target.value })}
              className="w-full rounded-xl bg-white/5 border border-white/10 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-purple-400"
            />
          </div>
        </div>

        <div className="grid sm:grid-cols-3 gap-4 pt-3 border-t border-white/10">
          <Input label="Bottom CTA Badge" value={settings.ctaBadge} onChange={(v) => setSettings({ ...settings, ctaBadge: v })} />
          <Input label="Bottom CTA Title" value={settings.ctaTitle} onChange={(v) => setSettings({ ...settings, ctaTitle: v })} />
          <Input label="Bottom CTA Highlight" value={settings.ctaTitleHighlight} onChange={(v) => setSettings({ ...settings, ctaTitleHighlight: v })} />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1.5">Bottom CTA Description</label>
          <textarea
            rows={2}
            value={settings.ctaSubtitle ?? ''}
            onChange={(e) => setSettings({ ...settings, ctaSubtitle: e.target.value })}
            className="w-full rounded-xl bg-white/5 border border-white/10 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-purple-400"
          />
        </div>
      </div>

      {/* Global Presence Hubs */}
      <div className="glass-card rounded-2xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-display text-lg font-bold text-white">Global Presence Hubs ({hubs.length})</h3>
            <p className="text-xs text-slate-400">Shown in the Hero live hub list and the Country Cards grid</p>
          </div>
          <button
            type="button"
            onClick={() =>
              setSettings({
                ...settings,
                presenceHubs: [
                  ...hubs,
                  { name: 'New Country', subtitle: 'Regional Hub', flag: '', flagUrl: '', color: 'purple', status: 'ACTIVE', description: '' },
                ],
              })
            }
            className="text-xs text-purple-300 hover:text-white inline-flex items-center gap-1 cursor-pointer"
          >
            <Plus className="w-4 h-4" /> Add Hub
          </button>
        </div>

        <div className="space-y-3">
          {hubs.map((hub, idx) => (
            <div key={idx} className="rounded-xl bg-white/[0.03] border border-white/10 p-4 space-y-3">
              <div className="grid sm:grid-cols-12 gap-3 items-end">
                <div className="sm:col-span-3">
                  <Input
                    label="Country Name"
                    value={hub.name}
                    onChange={(v) => {
                      const next = hubs.map((h, i) => (i === idx ? { ...h, name: v } : h));
                      setSettings({ ...settings, presenceHubs: next });
                    }}
                  />
                </div>
                <div className="sm:col-span-3">
                  <Input
                    label="Subtitle"
                    value={hub.subtitle}
                    onChange={(v) => {
                      const next = hubs.map((h, i) => (i === idx ? { ...h, subtitle: v } : h));
                      setSettings({ ...settings, presenceHubs: next });
                    }}
                  />
                </div>
                <div className="sm:col-span-3">
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">Country Flag Image</label>
                  <div className="flex items-center gap-2">
                    {hub.flagUrl && (
                      <img
                        src={resolveMediaUrl(hub.flagUrl)}
                        alt={hub.name}
                        className="w-9 h-6 rounded object-cover border border-white/15 shrink-0"
                      />
                    )}
                    <input
                      type="text"
                      value={hub.flagUrl ?? ''}
                      onChange={(e) => {
                        const next = hubs.map((h, i) => (i === idx ? { ...h, flagUrl: e.target.value } : h));
                        setSettings({ ...settings, presenceHubs: next });
                      }}
                      placeholder="https://... or upload"
                      className="w-full rounded-xl bg-white/5 border border-white/10 px-3 py-2 text-xs text-white focus:outline-none focus:border-purple-400"
                    />
                    <label className="px-2.5 py-2 rounded-lg btn-gradient text-[11px] font-bold text-white cursor-pointer shrink-0">
                      <Upload className="w-3.5 h-3.5" />
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) =>
                          onUpload(e.target.files?.[0], hub.flagUrl, (url) => {
                            const next = hubs.map((h, i) => (i === idx ? { ...h, flagUrl: url } : h));
                            setSettings({ ...settings, presenceHubs: next });
                          })
                        }
                      />
                    </label>
                  </div>
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">Color</label>
                  <select
                    value={hub.color || 'purple'}
                    onChange={(e) => {
                      const next = hubs.map((h, i) => (i === idx ? { ...h, color: e.target.value } : h));
                      setSettings({ ...settings, presenceHubs: next });
                    }}
                    className="w-full rounded-xl bg-[#100d24] border border-white/10 px-3 py-2.5 text-sm text-white"
                  >
                    <option value="purple">Purple</option>
                    <option value="blue">Blue</option>
                    <option value="cyan">Cyan</option>
                    <option value="emerald">Emerald</option>
                    <option value="amber">Amber</option>
                    <option value="pink">Pink</option>
                  </select>
                </div>
                <div className="sm:col-span-1">
                  <button
                    type="button"
                    onClick={() => setSettings({ ...settings, presenceHubs: hubs.filter((_, i) => i !== idx) })}
                    className="w-full py-2.5 rounded-xl bg-rose-500/10 text-rose-300 flex items-center justify-center cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <textarea
                rows={2}
                value={hub.description ?? ''}
                onChange={(e) => {
                  const next = hubs.map((h, i) => (i === idx ? { ...h, description: e.target.value } : h));
                  setSettings({ ...settings, presenceHubs: next });
                }}
                placeholder="Country description..."
                className="w-full rounded-xl bg-white/5 border border-white/10 px-3.5 py-2 text-xs text-white focus:outline-none focus:border-purple-400"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Global Impact Numbers */}
      <div className="glass-card rounded-2xl p-6 space-y-4">
        <h3 className="font-display text-lg font-bold text-white">Global Impact Numbers ({stats.length})</h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {stats.map((st, idx) => (
            <div key={idx} className="rounded-xl bg-white/[0.03] border border-white/10 p-3.5 space-y-2">
              <Input
                label="Number (e.g. 35+)"
                value={st.value}
                onChange={(v) => {
                  const next = stats.map((s, i) => (i === idx ? { ...s, value: v } : s));
                  setSettings({ ...settings, impactStats: next });
                }}
              />
              <Input
                label="Label"
                value={st.label}
                onChange={(v) => {
                  const next = stats.map((s, i) => (i === idx ? { ...s, label: v } : s));
                  setSettings({ ...settings, impactStats: next });
                }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Global Services */}
      <div className="glass-card rounded-2xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-lg font-bold text-white">Global Software Services ({services.length})</h3>
          <button
            type="submit"
            disabled={saving}
            className="btn-gradient px-5 py-2 rounded-xl text-xs font-bold text-white inline-flex items-center gap-2 cursor-pointer"
          >
            <Save className="w-4 h-4" /> {saving ? 'Saving...' : 'Save All Changes'}
          </button>
        </div>
        <div className="grid sm:grid-cols-2 gap-3">
          {services.map((srv, idx) => (
            <div key={idx} className="rounded-xl bg-white/[0.03] border border-white/10 p-3.5 space-y-2">
              <Input
                label={`Service ${idx + 1} Title`}
                value={srv.title}
                onChange={(v) => {
                  const next = services.map((s, i) => (i === idx ? { ...s, title: v } : s));
                  setSettings({ ...settings, globalServices: next });
                }}
              />
              <textarea
                rows={2}
                value={srv.description ?? ''}
                onChange={(e) => {
                  const next = services.map((s, i) => (i === idx ? { ...s, description: e.target.value } : s));
                  setSettings({ ...settings, globalServices: next });
                }}
                className="w-full rounded-xl bg-white/5 border border-white/10 px-3 py-2 text-xs text-white focus:outline-none focus:border-purple-400"
              />
            </div>
          ))}
        </div>
      </div>
    </form>
  );
}
