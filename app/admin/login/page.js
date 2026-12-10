'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Lock, User, ArrowLeft } from 'lucide-react';
import { api, setToken } from '@/lib/apiClient';
import BrandLogo from '@/components/admin/BrandLogo';
import SeoHead from '@/components/admin/SeoHead';

export default function AdminLogin() {
  const router = useRouter();
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await api.login(username, password);
      setToken(res.token);
      router.push('/admin', { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#070615] flex flex-col items-center justify-center px-4 relative overflow-hidden">
      <SeoHead title="Admin Login — Taruna Technology" description="Admin CMS login" path="/admin/login" noIndex />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(168,85,247,0.18),transparent_55%)] pointer-events-none" />

      <div className="w-full max-w-md glass-card rounded-2xl p-8 relative z-10">
        <div className="flex justify-center mb-6">
          <BrandLogo />
        </div>

        <h1 className="font-display text-2xl font-bold text-white text-center mb-1">Admin Panel Login</h1>
        <p className="text-xs text-slate-400 text-center mb-6">
          Sign in to manage website content, hero video, and leads
        </p>

        {error && (
          <div className="mb-4 rounded-xl bg-rose-500/15 border border-rose-400/30 px-4 py-2.5 text-xs text-rose-300">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">Username</label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5" />
              <input
                type="text"
                required
                suppressHydrationWarning
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full rounded-xl bg-white/5 border border-white/10 pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-purple-400"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5" />
              <input
                type="password"
                required
                suppressHydrationWarning
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full rounded-xl bg-white/5 border border-white/10 pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-purple-400"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            suppressHydrationWarning
            className="w-full btn-gradient py-3 rounded-xl text-sm font-bold text-white cursor-pointer disabled:opacity-60"
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div className="mt-6 pt-5 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
          <Link href="/" className="inline-flex items-center gap-1.5 hover:text-white">
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Website
          </Link>
        </div>
      </div>
    </div>
  );
}
