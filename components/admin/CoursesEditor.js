'use client';

import { useEffect, useState } from 'react';
import { ChevronDown, Plus, Save, Sparkles, Trash2 } from 'lucide-react';
import ConfirmDeleteButton from './ConfirmDeleteButton';
import { getSuggestedCourseDetails } from '@/lib/courseDetails';
import IconPickerField from '@/components/admin/IconPickerField';

function toDraft(item) {
  const suggested = getSuggestedCourseDetails(item);
  const d = item.details && typeof item.details === 'object' ? item.details : {};

  return {
    ...item,
    tagsText: Array.isArray(item.tags) ? item.tags.join(', ') : '',
    detailsDraft: {
      overview: d.overview || '',
      certificate: d.certificate || '',
      mode: d.mode || '',
      codeFile: d.codeFile || '',
      codeTagsText: Array.isArray(d.codeTags) ? d.codeTags.join(', ') : '',
      codeText: d.codeText || '',
      technologiesText: Array.isArray(d.technologies) ? d.technologies.join(', ') : '',
      curriculumText: Array.isArray(d.curriculum) ? d.curriculum.join('\n') : '',
      toolsText: Array.isArray(d.tools) ? d.tools.join(', ') : '',
      rolesText: Array.isArray(d.roles) ? d.roles.join(', ') : '',
      eligibilityText: Array.isArray(d.eligibility) ? d.eligibility.join('\n') : '',
      projects: Array.isArray(d.projects) ? d.projects : [],
      faqs: Array.isArray(d.faqs) ? d.faqs : [],
    },
    _suggested: suggested,
  };
}

function splitComma(text = '') {
  return String(text)
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
}

function splitLines(text = '') {
  return String(text)
    .split('\n')
    .map((s) => s.trim())
    .filter(Boolean);
}

export default function CoursesEditor({ items, onCreate, onUpdate, onDelete }) {
  const [drafts, setDrafts] = useState({});
  const [expanded, setExpanded] = useState({});

  useEffect(() => {
    const map = {};
    items.forEach((it) => {
      map[it.id] = toDraft(it);
    });
    setDrafts(map);
  }, [items]);

  function handleAddCourse() {
    const baseCourse = {
      title: 'New Course',
      badge: '',
      description: 'Hands-on training program designed to make you job-ready.',
      duration: '3 Months',
      level: 'Beginner Friendly',
      icon: 'Code2',
      color: 'purple',
      tags: ['Skill 1', 'Skill 2', 'Skill 3'],
      sortOrder: items.length + 1,
    };
    const sug = getSuggestedCourseDetails(baseCourse);
    onCreate({
      ...baseCourse,
      details: {
        overview: sug.overview,
        certificate: sug.certificate,
        mode: sug.mode,
        codeFile: sug.codeFile,
        codeTags: sug.codeTags,
        codeText: sug.codeText,
        technologies: sug.technologies,
        curriculum: sug.curriculum,
        projects: sug.projects,
        tools: sug.tools,
        roles: sug.roles,
        eligibility: sug.eligibility,
        faqs: sug.faqs,
      },
    });
  }

  return (
    <div className="glass-card rounded-2xl p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-bold text-white">Featured Courses</h2>
          <p className="text-xs text-slate-400">
            Add or edit courses shown on /education and their full /education/:slug detail pages. Empty detail fields automatically use suggested defaults.
          </p>
        </div>
        <button
          type="button"
          onClick={handleAddCourse}
          className="btn-gradient px-4 py-2 rounded-xl text-xs font-bold text-white inline-flex items-center gap-1.5 cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" /> Add Course
        </button>
      </div>

      <div className="space-y-4">
        {items.map((item) => {
          const draft = drafts[item.id] || toDraft(item);
          const sug = draft._suggested || getSuggestedCourseDetails(draft);
          const dd = draft.detailsDraft;
          const isOpen = !!expanded[item.id];

          const setDraft = (patch) =>
            setDrafts((prev) => ({ ...prev, [item.id]: { ...draft, ...patch } }));

          const setDetails = (patch) =>
            setDraft({ detailsDraft: { ...dd, ...patch } });

          const fillSuggestedDefaults = () => {
            const freshSug = getSuggestedCourseDetails({
              ...draft,
              tags: splitComma(draft.tagsText),
            });
            setDetails({
              overview: freshSug.overview,
              certificate: freshSug.certificate,
              mode: freshSug.mode,
              codeFile: freshSug.codeFile,
              codeTagsText: freshSug.codeTags.join(', '),
              codeText: freshSug.codeText,
              technologiesText: freshSug.technologies.join(', '),
              curriculumText: freshSug.curriculum.join('\n'),
              toolsText: freshSug.tools.join(', '),
              rolesText: freshSug.roles.join(', '),
              eligibilityText: freshSug.eligibility.join('\n'),
              projects: freshSug.projects,
              faqs: freshSug.faqs,
            });
          };

          const handleSave = () => {
            const tags = splitComma(draft.tagsText);
            const detailsPayload = {
              overview: dd.overview.trim(),
              certificate: dd.certificate.trim(),
              mode: dd.mode.trim(),
              codeFile: dd.codeFile.trim(),
              codeTags: splitComma(dd.codeTagsText),
              codeText: dd.codeText,
              technologies: splitComma(dd.technologiesText),
              curriculum: splitLines(dd.curriculumText),
              tools: splitComma(dd.toolsText),
              roles: splitComma(dd.rolesText),
              eligibility: splitLines(dd.eligibilityText),
              projects: (dd.projects || []).filter((p) => p.title?.trim() || p.description?.trim()),
              faqs: (dd.faqs || []).filter((f) => f.q?.trim() || f.a?.trim()),
            };
            const { tagsText: _t, detailsDraft: _dd, _suggested: _s, ...payload } = draft;
            onUpdate(item.id, { ...payload, tags, details: detailsPayload });
          };

          return (
            <div key={item.id} className="rounded-xl bg-white/[0.03] border border-white/10 p-4 space-y-3">
              {/* Basic Card Fields */}
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <SmallField label="Title" value={draft.title} onChange={(v) => setDraft({ title: v })} />
                <SmallField label="Badge (Most Popular, Hot, Trending)" value={draft.badge} onChange={(v) => setDraft({ badge: v })} />
                <SmallField label="Duration" value={draft.duration} onChange={(v) => setDraft({ duration: v })} />
                <SmallField label="Level" value={draft.level} onChange={(v) => setDraft({ level: v })} />
                <IconPickerField label="Icon" hint="Type to search" value={draft.icon} onChange={(v) => setDraft({ icon: v })} />
                <SmallField label="Color (purple, violet, blue, cyan, emerald, sky, amber, pink)" value={draft.color} onChange={(v) => setDraft({ color: v })} />
                <SmallField label="Card Tags (comma-separated)" value={draft.tagsText} onChange={(v) => setDraft({ tagsText: v })} />
                <SmallField label="Order" type="number" value={draft.sortOrder} onChange={(v) => setDraft({ sortOrder: Number(v) })} />
              </div>

              <SmallTextArea label="Short Card Description" value={draft.description} onChange={(v) => setDraft({ description: v })} rows={2} />

              {/* Collapsible Full Course Details Section */}
              <div className="rounded-xl border border-purple-500/20 bg-purple-500/[0.03] overflow-hidden">
                <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5">
                  <button
                    type="button"
                    onClick={() => setExpanded((prev) => ({ ...prev, [item.id]: !isOpen }))}
                    className="flex items-center gap-2 text-xs font-semibold text-purple-300 hover:text-purple-200 cursor-pointer"
                  >
                    <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                    Course Details Page Content (Overview, Curriculum, Projects, Tools, Roles, Eligibility, FAQs)
                  </button>

                  {isOpen && (
                    <button
                      type="button"
                      onClick={fillSuggestedDefaults}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-purple-500/15 border border-purple-400/30 text-[11px] font-semibold text-purple-200 hover:bg-purple-500/25 cursor-pointer"
                    >
                      <Sparkles className="w-3 h-3" />
                      Fill Suggested Defaults
                    </button>
                  )}
                </div>

                {isOpen && (
                  <div className="p-4 pt-2 border-t border-white/10 space-y-4">
                    <SmallTextArea
                      label="About This Course (Overview)"
                      value={dd.overview}
                      placeholder={sug.overview}
                      onChange={(v) => setDetails({ overview: v })}
                      rows={3}
                    />

                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
                      <SmallField
                        label="Certificate"
                        value={dd.certificate}
                        placeholder={sug.certificate}
                        onChange={(v) => setDetails({ certificate: v })}
                      />
                      <SmallField
                        label="Mode"
                        value={dd.mode}
                        placeholder={sug.mode}
                        onChange={(v) => setDetails({ mode: v })}
                      />
                      <SmallField
                        label="Code Window Filename"
                        value={dd.codeFile}
                        placeholder={sug.codeFile}
                        onChange={(v) => setDetails({ codeFile: v })}
                      />
                      <SmallField
                        label="Code Window Tags (comma-separated)"
                        value={dd.codeTagsText}
                        placeholder={sug.codeTags.join(', ')}
                        onChange={(v) => setDetails({ codeTagsText: v })}
                      />
                    </div>

                    <SmallTextArea
                      label="Hero Code Preview Snippet"
                      value={dd.codeText}
                      placeholder={sug.codeText}
                      onChange={(v) => setDetails({ codeText: v })}
                      rows={5}
                      mono
                    />

                    <div className="grid sm:grid-cols-3 gap-3">
                      <SmallField
                        label="Technologies You'll Master (comma-separated)"
                        value={dd.technologiesText}
                        placeholder={sug.technologies.join(', ')}
                        onChange={(v) => setDetails({ technologiesText: v })}
                      />
                      <SmallField
                        label="Industry Tools (comma-separated)"
                        value={dd.toolsText}
                        placeholder={sug.tools.join(', ')}
                        onChange={(v) => setDetails({ toolsText: v })}
                      />
                      <SmallField
                        label="Career Roles (comma-separated)"
                        value={dd.rolesText}
                        placeholder={sug.roles.join(', ')}
                        onChange={(v) => setDetails({ rolesText: v })}
                      />
                    </div>

                    <div className="grid sm:grid-cols-2 gap-3">
                      <SmallTextArea
                        label="Curriculum / What You'll Learn (one per line)"
                        value={dd.curriculumText}
                        placeholder={sug.curriculum.join('\n')}
                        onChange={(v) => setDetails({ curriculumText: v })}
                        rows={5}
                      />
                      <SmallTextArea
                        label="Eligibility / Who Should Join (one per line)"
                        value={dd.eligibilityText}
                        placeholder={sug.eligibility.join('\n')}
                        onChange={(v) => setDetails({ eligibilityText: v })}
                        rows={5}
                      />
                    </div>

                    {/* Real-World Projects */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-semibold text-slate-300">
                          Real-World Projects ({dd.projects.length || `Suggested: ${sug.projects.length}`})
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setDetails({
                              projects: [...dd.projects, { title: '', description: '' }],
                            })
                          }
                          className="text-[11px] font-semibold text-purple-300 hover:text-purple-200 inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Plus className="w-3 h-3" /> Add Project
                        </button>
                      </div>
                      {dd.projects.map((proj, pIdx) => (
                        <div key={pIdx} className="grid sm:grid-cols-12 gap-2 items-start bg-white/[0.02] p-2.5 rounded-lg border border-white/10">
                          <div className="sm:col-span-4">
                            <input
                              type="text"
                              value={proj.title || ''}
                              placeholder="Project title"
                              onChange={(e) => {
                                const next = [...dd.projects];
                                next[pIdx] = { ...proj, title: e.target.value };
                                setDetails({ projects: next });
                              }}
                              className="w-full rounded-lg bg-white/5 border border-white/10 px-3 py-1.5 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-purple-400"
                            />
                          </div>
                          <div className="sm:col-span-7">
                            <input
                              type="text"
                              value={proj.description || ''}
                              placeholder="Short project description"
                              onChange={(e) => {
                                const next = [...dd.projects];
                                next[pIdx] = { ...proj, description: e.target.value };
                                setDetails({ projects: next });
                              }}
                              className="w-full rounded-lg bg-white/5 border border-white/10 px-3 py-1.5 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-purple-400"
                            />
                          </div>
                          <div className="sm:col-span-1 flex justify-end">
                            <button
                              type="button"
                              onClick={() => {
                                const next = dd.projects.filter((_, i) => i !== pIdx);
                                setDetails({ projects: next });
                              }}
                              className="p-1.5 rounded-lg text-rose-400 hover:bg-rose-500/10 cursor-pointer"
                              aria-label="Remove project"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* FAQs */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-semibold text-slate-300">
                          Frequently Asked Questions ({dd.faqs.length || `Suggested: ${sug.faqs.length}`})
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setDetails({
                              faqs: [...dd.faqs, { q: '', a: '' }],
                            })
                          }
                          className="text-[11px] font-semibold text-purple-300 hover:text-purple-200 inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Plus className="w-3 h-3" /> Add FAQ
                        </button>
                      </div>
                      {dd.faqs.map((faq, fIdx) => (
                        <div key={fIdx} className="grid sm:grid-cols-12 gap-2 items-start bg-white/[0.02] p-2.5 rounded-lg border border-white/10">
                          <div className="sm:col-span-5">
                            <input
                              type="text"
                              value={faq.q || ''}
                              placeholder="Question"
                              onChange={(e) => {
                                const next = [...dd.faqs];
                                next[fIdx] = { ...faq, q: e.target.value };
                                setDetails({ faqs: next });
                              }}
                              className="w-full rounded-lg bg-white/5 border border-white/10 px-3 py-1.5 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-purple-400"
                            />
                          </div>
                          <div className="sm:col-span-6">
                            <input
                              type="text"
                              value={faq.a || ''}
                              placeholder="Answer"
                              onChange={(e) => {
                                const next = [...dd.faqs];
                                next[fIdx] = { ...faq, a: e.target.value };
                                setDetails({ faqs: next });
                              }}
                              className="w-full rounded-lg bg-white/5 border border-white/10 px-3 py-1.5 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-purple-400"
                            />
                          </div>
                          <div className="sm:col-span-1 flex justify-end">
                            <button
                              type="button"
                              onClick={() => {
                                const next = dd.faqs.filter((_, i) => i !== fIdx);
                                setDetails({ faqs: next });
                              }}
                              className="p-1.5 rounded-lg text-rose-400 hover:bg-rose-500/10 cursor-pointer"
                              aria-label="Remove FAQ"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={handleSave}
                  className="px-3.5 py-1.5 rounded-lg bg-emerald-500/15 border border-emerald-400/30 text-xs font-semibold text-emerald-300 hover:bg-emerald-500/25 inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" /> Save
                </button>
                <ConfirmDeleteButton
                  onConfirm={() => onDelete(item.id)}
                  label="Delete"
                  title="Delete Course"
                  iconClassName="w-3.5 h-3.5"
                  className="px-3 py-1.5 rounded-lg bg-rose-500/10 border border-rose-500/25 text-xs font-semibold text-rose-300 hover:bg-rose-500/20 inline-flex items-center gap-1.5 cursor-pointer"
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function SmallField({ label, value, onChange, type = 'text', placeholder = '' }) {
  return (
    <div>
      <label className="block text-[11px] font-medium text-slate-400 mb-1">{label}</label>
      <input
        type={type}
        value={value ?? ''}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl bg-white/5 border border-white/10 px-3 py-2 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-purple-400"
      />
    </div>
  );
}

function SmallTextArea({ label, value, onChange, rows = 3, placeholder = '', mono = false }) {
  return (
    <div>
      <label className="block text-[11px] font-medium text-slate-400 mb-1">{label}</label>
      <textarea
        rows={rows}
        value={value ?? ''}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full rounded-xl bg-white/5 border border-white/10 px-3 py-2 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-purple-400 ${
          mono ? 'font-mono' : ''
        }`}
      />
    </div>
  );
}
