'use client';

import { usePathname } from 'next/navigation';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from '@/lib/queryClient';
import { useRealtimeSync } from '@/lib/socketClient';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SmoothScroll from '@/components/SmoothScroll';
import RoutePreloader from '@/components/RoutePreloader';
import ClientLayout from '@/components/ClientLayout';
import ConsultationManager from '@/components/ConsultationManager';

function RealtimeBridge() {
  useRealtimeSync();
  return null;
}

export default function AppProviders({ children }) {
  const pathname = usePathname();
  const isAdminRoute = pathname?.startsWith('/admin');

  return (
    <QueryClientProvider client={queryClient}>
      <RealtimeBridge />
      {isAdminRoute ? (
        <div className="min-h-screen bg-[#070615] text-slate-200">{children}</div>
      ) : (
        <>
          <RoutePreloader />
          <ConsultationManager />
          <ClientLayout>
            <SmoothScroll>
              <Navbar />
              <main>{children}</main>
              <Footer />
            </SmoothScroll>
          </ClientLayout>
        </>
      )}
    </QueryClientProvider>
  );
}
