'use client';

import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, FileText, Loader2, Send, UploadCloud, X } from 'lucide-react';
import { api } from '@/lib/apiClient';

const MAX_PDF_BYTES = 10 * 1024 * 1024; // 10 MB

function formatBytes(bytes = 0) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export default function CareerApplyModal({ job, jobs = [], onClose }) {
  const fileInputRef = useRef(null);
  const [form, setForm] = useState({
    jobId: job?.id || '',
    jobTitle: job?.title || 'General Application',
    fullName: '',
    email: '',
    phone: '',
    experience: '',
    portfolioUrl: '',
    coverLetter: '',
  });
  const [resumeFile, setResumeFile] = useState(null);
  const [dragOver, setDragOver] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  function handleFileSelect(file) {
    setError('');
    if (!file) return;
    const isPdf = file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
    if (!isPdf) {
      setError('Only PDF files are accepted for resumes.');
      return;
    }
    if (file.size > MAX_PDF_BYTES) {
      setError('Resume file exceeds the 10 MB maximum limit.');
      return;
    }
    setResumeFile(file);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    if (!resumeFile) {
      setError('Please upload your resume (PDF, max 10 MB).');
      return;
    }

    setSubmitting(true);
    try {
      const fd = new FormData();
      if (form.jobId) fd.append('jobId', String(form.jobId));
      fd.append('jobTitle', form.jobTitle);
      fd.append('fullName', form.fullName);
      fd.append('email', form.email);
      fd.append('phone', form.phone);
      fd.append('experience', form.experience);
      fd.append('portfolioUrl', form.portfolioUrl);
      fd.append('coverLetter', form.coverLetter);
      fd.append('resume', resumeFile);

      await api.submitCareerApplication(fd);
      setSubmitted(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl bg-[#100d24] border border-purple-500/30 p-6 sm:p-7 shadow-[0_20px_60px_rgba(0,0,0,0.7)] relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 flex items-center justify-center cursor-pointer"
          aria-label="Close"
        >
          <X className="w-4 h-4" />
        </button>

        {submitted ? (
          <div className="py-8 text-center space-y-4">
            <div className="w-14 h-14 mx-auto rounded-full bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-400">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-white">Application Received!</h3>
            <p className="text-sm text-slate-400">
              Thank you for applying for <span className="text-purple-300 font-semibold">{form.jobTitle}</span>. Our HR team will review your resume and reach out soon.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-pink-600 to-purple-600 text-sm font-bold text-white cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <h3 className="text-xl font-bold text-white">Apply for Role</h3>
              <p className="text-xs text-slate-400 mt-0.5">Upload your PDF resume and details below.</p>
            </div>

            {error && (
              <div className="rounded-xl bg-rose-500/15 border border-rose-400/30 px-3.5 py-2 text-xs text-rose-300">
                {error}
              </div>
            )}

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Role *</label>
              <select
                value={form.jobTitle}
                onChange={(e) => {
                  const chosen = jobs.find((j) => j.title === e.target.value);
                  setForm((f) => ({
                    ...f,
                    jobId: chosen?.id || '',
                    jobTitle: e.target.value,
                  }));
                }}
                className="w-full rounded-xl bg-[#0b091e] border border-white/15 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-purple-400"
              >
                {jobs.map((j) => (
                  <option key={j.id} value={j.title}>
                    {j.title} ({j.department})
                  </option>
                ))}
                <option value="General Application">General Application</option>
              </select>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  value={form.fullName}
                  onChange={(e) => setForm((f) => ({ ...f, fullName: e.target.value }))}
                  placeholder="Your full name"
                  className="w-full rounded-xl bg-white/5 border border-white/15 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-purple-400"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Email *</label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  placeholder="you@email.com"
                  className="w-full rounded-xl bg-white/5 border border-white/15 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-purple-400"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Phone *</label>
                <input
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                  placeholder="+91 XXXXX XXXXX"
                  className="w-full rounded-xl bg-white/5 border border-white/15 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-purple-400"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Experience</label>
                <input
                  type="text"
                  value={form.experience}
                  onChange={(e) => setForm((f) => ({ ...f, experience: e.target.value }))}
                  placeholder="e.g. 2 years"
                  className="w-full rounded-xl bg-white/5 border border-white/15 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-purple-400"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Portfolio / LinkedIn URL</label>
              <input
                type="url"
                value={form.portfolioUrl}
                onChange={(e) => setForm((f) => ({ ...f, portfolioUrl: e.target.value }))}
                placeholder="https://linkedin.com/in/..."
                className="w-full rounded-xl bg-white/5 border border-white/15 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-purple-400"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Resume (PDF, max 10 MB) *</label>
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragOver(true);
                }}
                onDragLeave={() => setDragOver(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setDragOver(false);
                  handleFileSelect(e.dataTransfer.files?.[0]);
                }}
                onClick={() => fileInputRef.current?.click()}
                className={`rounded-xl border border-dashed p-4 text-center cursor-pointer transition-colors ${
                  dragOver
                    ? 'border-purple-400 bg-purple-500/15'
                    : 'border-white/20 bg-white/[0.03] hover:border-purple-400/50'
                }`}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="application/pdf,.pdf"
                  className="hidden"
                  onChange={(e) => handleFileSelect(e.target.files?.[0])}
                />
                {resumeFile ? (
                  <div className="flex items-center justify-center gap-2 text-xs text-emerald-300 font-medium">
                    <FileText className="w-4 h-4 shrink-0" />
                    <span className="truncate max-w-[260px]">{resumeFile.name}</span>
                    <span className="text-slate-400">({formatBytes(resumeFile.size)})</span>
                  </div>
                ) : (
                  <div className="flex flex-col items-center gap-1 text-xs text-slate-400">
                    <UploadCloud className="w-5 h-5 text-purple-400" />
                    <span>Click or drag &amp; drop your PDF resume</span>
                  </div>
                )}
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Cover Letter</label>
              <textarea
                rows={3}
                value={form.coverLetter}
                onChange={(e) => setForm((f) => ({ ...f, coverLetter: e.target.value }))}
                placeholder="Tell us why you'd be a great fit..."
                className="w-full rounded-xl bg-white/5 border border-white/15 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-purple-400"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-pink-600 to-purple-600 text-sm font-bold text-white flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
            >
              {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
              {submitting ? 'Submitting Application...' : 'Submit Application'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
