'use client';

import { useState } from 'react';
import { Plus, Sparkles } from 'lucide-react';
import ConfirmDeleteButton from './ConfirmDeleteButton';
import { getDefaultLegalDoc, resolveLegalDoc } from '@/lib/legalDefaults';

const ICON_OPTIONS = [
  'CheckSquare',
  'Cpu',
  'Users',
  'Shield',
  'Briefcase',
  'CreditCard',
  'Share2',
  'AlertTriangle',
  'Info',
  'Lock',
  'XCircle',
  'FileEdit',
  'Scale',
  'FileText',
];

export default function LegalPoliciesEditor({ settings, onChange }) {
  const [activeDoc, setActiveDoc] = useState('terms');

  const key = activeDoc === 'privacy' ? 'privacyPolicy' : 'termsOfService';
  const doc = resolveLegalDoc(activeDoc, settings[key]);

  const updateDoc = (patch) => {
    onChange({
      ...settings,
      [key]: {
        ...doc,
        ...patch,
      },
    });
  };

  const loadDefaults = () => {
    onChange({
      ...settings,
      [key]: getDefaultLegalDoc(activeDoc),
    });
  };

  return (
    <div className="p-4 sm:p-5 rounded-xl bg-purple-500/[0.05] border border-purple-500/25 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-display text-base font-bold text-white">
            Legal Policies (Footer Modals)
          </h3>
          <p className="text-xs text-slate-400">
            Customize Terms of Service and Privacy Policy shown when users click the footer links.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-xl bg-white/[0.04] border border-white/10 p-1">
            <button
              type="button"
              onClick={() => setActiveDoc('terms')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                activeDoc === 'terms'
                  ? 'bg-purple-600 text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Terms of Service
            </button>
            <button
              type="button"
              onClick={() => setActiveDoc('privacy')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                activeDoc === 'privacy'
                  ? 'bg-purple-600 text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Privacy Policy
            </button>
          </div>

          <button
            type="button"
            onClick={loadDefaults}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-purple-500/15 border border-purple-400/30 text-xs font-semibold text-purple-200 hover:bg-purple-500/25 cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Load Suggested Defaults
          </button>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <SmallField label="Badge" value={doc.badge} onChange={(v) => updateDoc({ badge: v })} />
        <SmallField label="Modal Title" value={doc.title} onChange={(v) => updateDoc({ title: v })} />
        <SmallField label="Last Updated" value={doc.lastUpdated} onChange={(v) => updateDoc({ lastUpdated: v })} />
        <SmallField
          label="Highlights (comma-separated)"
          value={(doc.highlights || []).join(', ')}
          onChange={(v) =>
            updateDoc({
              highlights: v
                .split(',')
                .map((s) => s.trim())
                .filter(Boolean),
            })
          }
        />
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-300">
            Sections ({doc.sections.length})
          </span>
          <button
            type="button"
            onClick={() =>
              updateDoc({
                sections: [
                  ...doc.sections,
                  {
                    icon: 'FileText',
                    title: `${doc.sections.length + 1}. New Section`,
                    intro: '',
                    bullets: [],
                    note: '',
                    noteType: 'text',
                  },
                ],
              })
            }
            className="inline-flex items-center gap-1 text-xs font-semibold text-purple-300 hover:text-purple-200 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" /> Add Section
          </button>
        </div>

        <div className="space-y-3 max-h-[520px] overflow-y-auto pr-1">
          {doc.sections.map((sec, idx) => {
            const setSec = (patch) => {
              const next = [...doc.sections];
              next[idx] = { ...sec, ...patch };
              updateDoc({ sections: next });
            };

            return (
              <div
                key={idx}
                className="rounded-xl bg-white/[0.03] border border-white/10 p-3.5 space-y-2.5"
              >
                <div className="grid sm:grid-cols-12 gap-2.5 items-end">
                  <div className="sm:col-span-3">
                    <label className="block text-[11px] font-medium text-slate-400 mb-1">Icon</label>
                    <select
                      value={sec.icon || 'FileText'}
                      onChange={(e) => setSec({ icon: e.target.value })}
                      className="w-full rounded-xl bg-[#161230] border border-white/10 px-3 py-2 text-xs text-white focus:outline-none focus:border-purple-400"
                    >
                      {ICON_OPTIONS.map((ic) => (
                        <option key={ic} value={ic} className="bg-[#100d24]">
                          {ic}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="sm:col-span-7">
                    <SmallField
                      label="Section Title"
                      value={sec.title}
                      onChange={(v) => setSec({ title: v })}
                    />
                  </div>
                  <div className="sm:col-span-2 flex justify-end">
                    <ConfirmDeleteButton
                      onConfirm={() =>
                        updateDoc({
                          sections: doc.sections.filter((_, i) => i !== idx),
                        })
                      }
                      confirmLabel="Confirm"
                      busyLabel="Removing..."
                      title="Remove section"
                      ariaLabel="Remove section"
                      className="p-2 rounded-lg text-rose-400 hover:bg-rose-500/10 cursor-pointer"
                    />
                  </div>
                </div>

                <SmallTextArea
                  label="Intro Paragraph"
                  value={sec.intro}
                  onChange={(v) => setSec({ intro: v })}
                  rows={2}
                />

                <div className="grid sm:grid-cols-2 gap-2.5">
                  <SmallTextArea
                    label="Bullet Points (one per line)"
                    value={(sec.bullets || []).join('\n')}
                    onChange={(v) =>
                      setSec({
                        bullets: v
                          .split('\n')
                          .map((s) => s.trim())
                          .filter(Boolean),
                      })
                    }
                    rows={3}
                  />
                  <div className="space-y-2">
                    <SmallTextArea
                      label="Closing Note / Callout"
                      value={sec.note}
                      onChange={(v) => setSec({ note: v })}
                      rows={2}
                    />
                    <div className="flex items-center gap-3 text-[11px] text-slate-400">
                      <span>Note style:</span>
                      <label className="inline-flex items-center gap-1 cursor-pointer">
                        <input
                          type="radio"
                          name={`noteType-${activeDoc}-${idx}`}
                          checked={(sec.noteType || 'text') === 'text'}
                          onChange={() => setSec({ noteType: 'text' })}
                        />
                        Plain text
                      </label>
                      <label className="inline-flex items-center gap-1 cursor-pointer">
                        <input
                          type="radio"
                          name={`noteType-${activeDoc}-${idx}`}
                          checked={sec.noteType === 'callout'}
                          onChange={() => setSec({ noteType: 'callout' })}
                        />
                        Amber Callout
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function SmallField({ label, value, onChange }) {
  return (
    <div>
      <label className="block text-[11px] font-medium text-slate-400 mb-1">{label}</label>
      <input
        type="text"
        value={value ?? ''}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl bg-white/5 border border-white/10 px-3 py-2 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-purple-400"
      />
    </div>
  );
}

function SmallTextArea({ label, value, onChange, rows = 2 }) {
  return (
    <div>
      <label className="block text-[11px] font-medium text-slate-400 mb-1">{label}</label>
      <textarea
        rows={rows}
        value={value ?? ''}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl bg-white/5 border border-white/10 px-3 py-2 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-purple-400"
      />
    </div>
  );
}
