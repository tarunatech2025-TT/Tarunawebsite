'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { api, getToken } from '@/lib/apiClient';
import AdminDashboardClient from '@/components/admin/AdminDashboardClient';

export default function AdminPage() {
  const router = useRouter();
  const [status, setStatus] = useState('checking'); // checking | ok

  useEffect(() => {
    const token = getToken();
    if (!token) {
      router.replace('/admin/login');
      return;
    }
    api
      .me()
      .then(() => setStatus('ok'))
      .catch(() => {
        router.replace('/admin/login');
      });
  }, [router]);

  if (status !== 'ok') {
    return (
      <div className="min-h-screen bg-[#070615] flex items-center justify-center">
        <div className="w-10 h-10 rounded-full border-2 border-purple-500 border-t-transparent animate-spin" />
      </div>
    );
  }

  return <AdminDashboardClient />;
}
