'use client';

import { useEffect, useState } from 'react';
import {
  Briefcase,
  CheckCircle2,
  Clock,
  Download,
  ExternalLink,
  Eye,
  FileText,
  Loader2,
  Plus,
  Save,
  X,
} from 'lucide-react';
import { api } from '@/lib/apiClient';
import { MediaUploadField } from '@/components/admin/AdminFormUI';
import ConfirmDeleteButton from './ConfirmDeleteButton';

function formatBytes(bytes = 0) {
  if (!bytes) return '0 B';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function daysRemaining(expiresAt) {
  if (!expiresAt) return null;
  const diff = new Date(expiresAt).getTime() - Date.now();
  return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
}

const STATUS_BADGE = {
  new: 'bg-sky-500/15 border-sky-400/30 text-sky-300',
  reviewing: 'bg-amber-500/15 border-amber-400/30 text-amber-300',
  reviewed: 'bg-purple-500/15 border-purple-400/30 text-purple-300',
  shortlisted: 'bg-emerald-500/15 border-emerald-400/30 text-emerald-300',
  rejected: 'bg-rose-500/15 border-rose-400/30 text-rose-300',
};

export default function CareersEditor({ onNotify }) {
  const [subTab, setSubTab] = useState('applications');
  const [loading, setLoading] = useState(true);
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [heroVideoUrl, setHeroVideoUrl] = useState('');
  const [uploadingVideo, setUploadingVideo] = useState(false);
  const [savingVideo, setSavingVideo] = useState(false);
  const [statusFilter, setStatusFilter] = useState('all');

  // PDF Viewer Modal state
  const [viewerApp, setViewerApp] = useState(null);
  const [viewerUrl, setViewerUrl] = useState('');
  const [viewerLoading, setViewerLoading] = useState(false);
  const [viewerError, setViewerError] = useState('');

  // Job drafts
  const [jobDrafts, setJobDrafts] = useState({});

  async function loadCareers() {
    setLoading(true);
    try {
      const res = await api.getAdminCareers();
      setJobs(res.jobs || []);
      setApplications(res.applications || []);
      setHeroVideoUrl(res.settings?.careersHeroBgVideoUrl || '');
      const map = {};
      (res.jobs || []).forEach((j) => {
        map[j.id] = {
          ...j,
          skillsText: Array.isArray(j.skills) ? j.skills.join(', ') : '',
          requirementsText: Array.isArray(j.requirements) ? j.requirements.join('\n') : '',
        };
      });
      setJobDrafts(map);
    } catch (err) {
      onNotify?.(err.message, 'error');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadCareers();
  }, []);

  useEffect(() => {
    return () => {
      if (viewerUrl) URL.revokeObjectURL(viewerUrl);
    };
  }, [viewerUrl]);

  async function openResumeViewer(app) {
    if (viewerUrl) URL.revokeObjectURL(viewerUrl);
    setViewerApp(app);
    setViewerUrl('');
    setViewerError('');
    setViewerLoading(true);
    try {
      const blob = await api.fetchCareerResumeBlob(app.id);
      const url = URL.createObjectURL(blob);
      setViewerUrl(url);
    } catch (err) {
      setViewerError(err.message);
    } finally {
      setViewerLoading(false);
    }
  }

  function closeViewer() {
    if (viewerUrl) URL.revokeObjectURL(viewerUrl);
    setViewerApp(null);
    setViewerUrl('');
    setViewerError('');
  }

  async function handleStatusChange(appId, status) {
    try {
      const { item } = await api.updateCareerApplicationStatus(appId, status);
      setApplications((prev) => prev.map((a) => (a.id === appId ? item : a)));
      if (viewerApp?.id === appId) setViewerApp(item);
      onNotify?.(
        ['reviewed', 'shortlisted', 'rejected'].includes(status)
          ? `Marked ${status} — 30-day resume auto-delete timer active.`
          : `Status updated to ${status}.`
      );
    } catch (err) {
      onNotify?.(err.message, 'error');
    }
  }

  async function handleDeleteResume(appId) {
    try {
      const { item } = await api.deleteCareerResume(appId);
      setApplications((prev) => prev.map((a) => (a.id === appId ? item : a)));
      if (viewerApp?.id === appId) closeViewer();
      onNotify?.('Resume file deleted from storage.');
    } catch (err) {
      onNotify?.(err.message, 'error');
    }
  }

  async function handleDeleteApplication(appId) {
    try {
      await api.deleteCareerApplication(appId);
      setApplications((prev) => prev.filter((a) => a.id !== appId));
      if (viewerApp?.id === appId) closeViewer();
      onNotify?.('Application removed.');
    } catch (err) {
      onNotify?.(err.message, 'error');
    }
  }

  async function handleAddJob() {
    try {
      await api.createCareerJob({
        title: 'New Open Role',
        department: 'Engineering',
        location: 'Vadodara / Hybrid',
        employmentType: 'Full-time',
        experience: '1–3 Years',
        salaryRange: 'Competitive',
        description: 'Role overview and responsibilities...',
        requirements: ['Requirement 1', 'Requirement 2'],
        skills: ['Skill 1', 'Skill 2'],
        isActive: true,
        sortOrder: jobs.length + 1,
      });
      await loadCareers();
      onNotify?.('Job opening added!');
    } catch (err) {
      onNotify?.(err.message, 'error');
    }
  }

  async function handleSaveJob(jobId) {
    const draft = jobDrafts[jobId];
    if (!draft) return;
    try {
      const { skillsText, requirementsText, ...rest } = draft;
      await api.updateCareerJob(jobId, {
        ...rest,
        skills: skillsText
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
        requirements: requirementsText
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
      });
      await loadCareers();
      onNotify?.('Job updated!');
    } catch (err) {
      onNotify?.(err.message, 'error');
    }
  }

  async function handleDeleteJob(jobId) {
    try {
      await api.deleteCareerJob(jobId);
      await loadCareers();
      onNotify?.('Job removed.');
    } catch (err) {
      onNotify?.(err.message, 'error');
    }
  }

  const filteredApps =
    statusFilter === 'all'
      ? applications
      : applications.filter((a) => a.status === statusFilter);

  if (loading) {
    return (
      <div className="glass-card rounded-2xl p-10 flex items-center justify-center gap-2 text-sm text-slate-400">
        <Loader2 className="w-4 h-4 animate-spin text-purple-400" />
        Loading careers &amp; applications...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Sub-navigation */}
      <div className="glass-card rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-xl font-bold text-white">Careers &amp; Resume Manager</h2>
          <p className="text-xs text-slate-400">
            Review compressed PDF resumes (auto-deleted 30 days after review) and manage open job positions.
          </p>
        </div>

        <div className="inline-flex rounded-xl bg-white/[0.04] border border-white/10 p-1">
          <button
            type="button"
            onClick={() => setSubTab('applications')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              subTab === 'applications' ? 'bg-purple-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            Applications ({applications.length})
          </button>
          <button
            type="button"
            onClick={() => setSubTab('jobs')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              subTab === 'jobs' ? 'bg-purple-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            Open Positions ({jobs.length})
          </button>
        </div>
      </div>

      {/* Careers Page Hero Background Video */}
      <div className="glass-card rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-base sm:text-lg font-bold text-white">Careers Page Hero Background Video</h3>
            <p className="text-xs text-slate-400">Upload an MP4/WebM or paste a URL for the /careers hero background</p>
          </div>
          <button
            type="button"
            disabled={savingVideo}
            onClick={async () => {
              setSavingVideo(true);
              try {
                await api.patchCareersSettings({ careersHeroBgVideoUrl: heroVideoUrl });
                onNotify?.('Careers hero video saved!', 'success');
              } catch (err) {
                onNotify?.(`Error: ${err.message}`, 'error');
              } finally {
                setSavingVideo(false);
              }
            }}
            className="btn-gradient px-4 py-2 rounded-xl text-xs font-bold text-white inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
          >
            {savingVideo ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
            {savingVideo ? 'Saving...' : 'Save Video'}
          </button>
        </div>

        <MediaUploadField
          label="Careers Hero Video (MP4 / WebM)"
          description="Displayed behind the Careers hero headline"
          urlValue={heroVideoUrl}
          onUrlChange={setHeroVideoUrl}
          onUploadFile={async (file) => {
            setUploadingVideo(true);
            try {
              const res = await api.uploadFile(file, heroVideoUrl);
              setHeroVideoUrl(res.url);
              onNotify?.('Video uploaded! Click Save Video to publish.', 'success');
            } catch (err) {
              onNotify?.(`Upload error: ${err.message}`, 'error');
            } finally {
              setUploadingVideo(false);
            }
          }}
          uploading={uploadingVideo}
          accept="video/mp4,video/webm"
          mediaType="video"
          uploadButtonText="Upload Video"
        />
      </div>

      {subTab === 'applications' ? (
        <div className="glass-card rounded-2xl p-6 space-y-5">
          {/* Status Filter */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {['all', 'new', 'reviewing', 'reviewed', 'shortlisted', 'rejected'].map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStatusFilter(st)}
                  className={`px-3 py-1 rounded-full text-xs font-semibold capitalize border cursor-pointer transition-colors ${
                    statusFilter === st
                      ? 'bg-purple-600/30 border-purple-400/50 text-white'
                      : 'bg-white/[0.03] border-white/10 text-slate-400 hover:text-white'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
            <span className="text-xs text-slate-400">
              Showing {filteredApps.length} application(s)
            </span>
          </div>

          {filteredApps.length === 0 ? (
            <div className="rounded-xl bg-white/[0.02] border border-white/10 p-10 text-center text-sm text-slate-400">
              No applications in this status yet.
            </div>
          ) : (
            <div className="space-y-4">
              {filteredApps.map((app) => {
                const daysLeft = daysRemaining(app.resumeExpiresAt);
                const hasResume = Boolean(app.resumePath) && !app.resumeDeletedAt;

                return (
                  <div
                    key={app.id}
                    className="rounded-xl bg-white/[0.03] border border-white/10 p-5 space-y-3"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <h3 className="text-base font-bold text-white">{app.fullName}</h3>
                          <span
                            className={`px-2.5 py-0.5 rounded-full border text-[10px] font-bold uppercase ${
                              STATUS_BADGE[app.status] || STATUS_BADGE.new
                            }`}
                          >
                            {app.status}
                          </span>
                          <span className="px-2.5 py-0.5 rounded-full bg-purple-500/15 border border-purple-400/25 text-[10px] font-semibold text-purple-200">
                            {app.jobTitle}
                          </span>
                        </div>

                        <p className="text-xs text-slate-400">
                          {app.email} • {app.phone}
                          {app.experience ? ` • Exp: ${app.experience}` : ''}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <select
                          value={app.status}
                          onChange={(e) => handleStatusChange(app.id, e.target.value)}
                          className="rounded-lg bg-[#161230] border border-white/15 px-3 py-1.5 text-xs text-white focus:outline-none focus:border-purple-400 cursor-pointer"
                        >
                          <option value="new">New</option>
                          <option value="reviewing">Reviewing</option>
                          <option value="reviewed">Reviewed (30d timer)</option>
                          <option value="shortlisted">Shortlisted (30d timer)</option>
                          <option value="rejected">Rejected (30d timer)</option>
                        </select>

                        <ConfirmDeleteButton
                          onConfirm={() => handleDeleteApplication(app.id)}
                          title="Delete application"
                          iconClassName="w-3.5 h-3.5"
                          className="p-2 rounded-lg bg-rose-500/10 border border-rose-500/25 text-rose-300 hover:bg-rose-500/20 cursor-pointer"
                        />
                      </div>
                    </div>

                    {app.coverLetter && (
                      <p className="text-xs text-slate-300 bg-white/[0.02] border border-white/[0.06] rounded-lg p-3 leading-relaxed">
                        {app.coverLetter}
                      </p>
                    )}

                    {/* Resume & Retention Bar */}
                    <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/10">
                      <div className="flex flex-wrap items-center gap-3 text-xs">
                        {hasResume ? (
                          <>
                            <span className="inline-flex items-center gap-1.5 text-slate-200 font-medium">
                              <FileText className="w-3.5 h-3.5 text-purple-400" />
                              {app.resumeOriginalName || 'resume.pdf'}
                            </span>
                            <span className="px-2 py-0.5 rounded-md bg-emerald-500/10 border border-emerald-400/25 text-[11px] text-emerald-300">
                              {formatBytes(app.resumeSizeBytes)}
                              {app.isCompressed ? ` → ${formatBytes(app.resumeCompressedBytes)} (compressed)` : ''}
                            </span>
                            {daysLeft !== null ? (
                              <span className="inline-flex items-center gap-1 text-[11px] text-amber-300">
                                <Clock className="w-3 h-3" />
                                Auto-deletes in {daysLeft} day(s)
                              </span>
                            ) : (
                              <span className="text-[11px] text-slate-400">
                                30-day auto-delete starts once reviewed
                              </span>
                            )}
                          </>
                        ) : (
                          <span className="text-xs text-slate-500 italic">
                            Resume file deleted (30-day post-review retention or manual purge).
                          </span>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        {app.portfolioUrl && (
                          <a
                            href={app.portfolioUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs text-slate-300 hover:text-white inline-flex items-center gap-1.5"
                          >
                            Portfolio <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                        {hasResume && (
                          <>
                            <button
                              type="button"
                              onClick={() => openResumeViewer(app)}
                              className="btn-gradient px-3.5 py-1.5 rounded-lg text-xs font-semibold text-white inline-flex items-center gap-1.5 cursor-pointer"
                            >
                              <Eye className="w-3.5 h-3.5" />
                              View Resume PDF
                            </button>
                            <ConfirmDeleteButton
                              onConfirm={() => handleDeleteResume(app.id)}
                              label="Purge PDF"
                              confirmLabel="Confirm Purge"
                              busyLabel="Purging..."
                              title="Purge resume PDF"
                              showIcon={false}
                              className="px-3 py-1.5 rounded-lg bg-rose-500/10 border border-rose-500/25 text-xs font-semibold text-rose-300 hover:bg-rose-500/20 cursor-pointer"
                            />
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      ) : (
        <div className="glass-card rounded-2xl p-6 space-y-5">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-lg font-bold text-white flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-purple-400" />
              Open Positions
            </h3>
            <button
              type="button"
              onClick={handleAddJob}
              className="btn-gradient px-4 py-2 rounded-xl text-xs font-bold text-white inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> Add Job
            </button>
          </div>

          <div className="space-y-4">
            {jobs.map((job) => {
              const draft = jobDrafts[job.id] || job;
              const setDraft = (patch) =>
                setJobDrafts((prev) => ({ ...prev, [job.id]: { ...draft, ...patch } }));

              return (
                <div key={job.id} className="rounded-xl bg-white/[0.03] border border-white/10 p-4 space-y-3">
                  <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    <Field label="Job Title" value={draft.title} onChange={(v) => setDraft({ title: v })} />
                    <Field label="Department" value={draft.department} onChange={(v) => setDraft({ department: v })} />
                    <Field label="Location" value={draft.location} onChange={(v) => setDraft({ location: v })} />
                    <Field label="Type (Full-time, Internship)" value={draft.employmentType} onChange={(v) => setDraft({ employmentType: v })} />
                    <Field label="Experience" value={draft.experience} onChange={(v) => setDraft({ experience: v })} />
                    <Field label="Salary / Stipend" value={draft.salaryRange} onChange={(v) => setDraft({ salaryRange: v })} />
                    <Field label="Skills (comma-separated)" value={draft.skillsText} onChange={(v) => setDraft({ skillsText: v })} />
                    <Field label="Order" type="number" value={draft.sortOrder} onChange={(v) => setDraft({ sortOrder: Number(v) })} />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-3">
                    <TextArea label="Description" value={draft.description} onChange={(v) => setDraft({ description: v })} rows={3} />
                    <TextArea label="Requirements (one per line)" value={draft.requirementsText} onChange={(v) => setDraft({ requirementsText: v })} rows={3} />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <label className="inline-flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={Boolean(draft.isActive)}
                        onChange={(e) => setDraft({ isActive: e.target.checked })}
                      />
                      Active (visible on /careers)
                    </label>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleSaveJob(job.id)}
                        className="px-3.5 py-1.5 rounded-lg bg-emerald-500/15 border border-emerald-400/30 text-xs font-semibold text-emerald-300 hover:bg-emerald-500/25 inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <Save className="w-3.5 h-3.5" /> Save
                      </button>
                      <ConfirmDeleteButton
                        onConfirm={() => handleDeleteJob(job.id)}
                        label="Delete"
                        title="Delete job opening"
                        iconClassName="w-3.5 h-3.5"
                        className="px-3 py-1.5 rounded-lg bg-rose-500/10 border border-rose-500/25 text-xs font-semibold text-rose-300 hover:bg-rose-500/20 inline-flex items-center gap-1.5 cursor-pointer"
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* IN-DASHBOARD PDF RESUME VIEWER MODAL */}
      {viewerApp && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
          onClick={closeViewer}
        >
          <div
            className="w-full max-w-5xl h-[90vh] flex flex-col rounded-2xl bg-[#0d0a1f] border border-purple-500/35 shadow-2xl overflow-hidden animate-[fadeIn_0.2s_ease-out]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="px-5 py-4 border-b border-white/10 bg-[#130f2b] flex flex-wrap items-center justify-between gap-3 shrink-0">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-display text-lg font-bold text-white">{viewerApp.fullName}</h3>
                  <span className="px-2 py-0.5 rounded-full bg-purple-500/20 border border-purple-400/30 text-[10px] font-semibold text-purple-200">
                    {viewerApp.jobTitle}
                  </span>
                </div>
                <p className="text-xs text-slate-400 mt-0.5">
                  {viewerApp.resumeOriginalName} • {formatBytes(viewerApp.resumeSizeBytes)}
                  {viewerApp.isCompressed ? ` → ${formatBytes(viewerApp.resumeCompressedBytes)} compressed` : ''}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleStatusChange(viewerApp.id, 'reviewed')}
                  className="px-3 py-1.5 rounded-lg bg-purple-500/20 border border-purple-400/30 text-xs font-semibold text-purple-200 hover:bg-purple-500/30 inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Mark Reviewed (30d timer)
                </button>
                <button
                  type="button"
                  onClick={() => handleStatusChange(viewerApp.id, 'shortlisted')}
                  className="px-3 py-1.5 rounded-lg bg-emerald-500/20 border border-emerald-400/30 text-xs font-semibold text-emerald-200 hover:bg-emerald-500/30 cursor-pointer"
                >
                  Shortlist
                </button>
                {viewerUrl && (
                  <a
                    href={viewerUrl}
                    download={viewerApp.resumeOriginalName || 'resume.pdf'}
                    className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/15 text-xs font-semibold text-slate-200 hover:text-white inline-flex items-center gap-1.5"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download
                  </a>
                )}
                <button
                  type="button"
                  onClick={closeViewer}
                  className="p-2 rounded-lg bg-white/5 border border-white/10 text-slate-400 hover:text-white cursor-pointer"
                  aria-label="Close PDF viewer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* PDF Frame */}
            <div className="flex-1 bg-[#070615] relative">
              {viewerLoading ? (
                <div className="h-full flex items-center justify-center gap-2 text-sm text-slate-400">
                  <Loader2 className="w-5 h-5 animate-spin text-purple-400" />
                  Decompressing &amp; loading PDF...
                </div>
              ) : viewerError ? (
                <div className="h-full flex items-center justify-center text-sm text-rose-300 px-6 text-center">
                  {viewerError}
                </div>
              ) : (
                <iframe
                  src={viewerUrl}
                  title={`${viewerApp.fullName} Resume`}
                  className="w-full h-full border-0"
                />
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Field({ label, value, onChange, type = 'text' }) {
  return (
    <div>
      <label className="block text-[11px] font-medium text-slate-400 mb-1">{label}</label>
      <input
        type={type}
        value={value ?? ''}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl bg-white/5 border border-white/10 px-3 py-2 text-xs text-white focus:outline-none focus:border-purple-400"
      />
    </div>
  );
}

function TextArea({ label, value, onChange, rows = 3 }) {
  return (
    <div>
      <label className="block text-[11px] font-medium text-slate-400 mb-1">{label}</label>
      <textarea
        rows={rows}
        value={value ?? ''}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl bg-white/5 border border-white/10 px-3 py-2 text-xs text-white focus:outline-none focus:border-purple-400"
      />
    </div>
  );
}
