'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/apiClient';

const TAB_TO_DOMAINS = {
  overview: [
    'brand',
    'home',
    'services',
    'products',
    'projects',
    'education',
    'blog',
    'consultations',
    'demo-requests',
  ],
  hero: ['brand', 'home'],
  about: ['about'],
  services: ['services'],
  products: ['products'],
  projects: ['projects'],
  education: ['education'],
  'global-page': ['global'],
  blog: ['blog'],
  'why-stats': ['home'],
  global: ['home'],
  analytics: ['home'],
  testimonials: ['home'],
  contact: ['brand', 'contact'],
  leads: ['consultations'],
  'demo-requests': ['demo-requests'],
  security: [],
};

export function useAdminTabData(activeTab) {
  const qc = useQueryClient();
  const needed = TAB_TO_DOMAINS[activeTab] || [];
  const isNeeded = (domain) => needed.includes(domain);

  const opts = (domain, queryFn) => ({
    queryKey: ['admin', domain],
    queryFn,
    enabled: isNeeded(domain),
    staleTime: 0,
    refetchOnMount: 'always',
  });

  const brandQ = useQuery(opts('brand', api.getBrand));
  const homeQ = useQuery(opts('home', api.getHome));
  const aboutQ = useQuery(opts('about', api.getAbout));
  const servicesQ = useQuery(opts('services', api.getServices));
  const productsQ = useQuery(opts('products', api.getProducts));
  const projectsQ = useQuery(opts('projects', api.getAdminProjects));
  const eduQ = useQuery(opts('education', api.getEducation));
  const globalQ = useQuery(opts('global', api.getGlobal));
  const blogQ = useQuery(opts('blog', api.getAdminBlog));
  const contactQ = useQuery(opts('contact', api.getContact));
  const leadsQ = useQuery(opts('consultations', api.getConsultations));
  const demosQ = useQuery(opts('demo-requests', api.getDemoRequests));

  const queryMap = {
    brand: brandQ,
    home: homeQ,
    about: aboutQ,
    services: servicesQ,
    products: productsQ,
    projects: projectsQ,
    education: eduQ,
    global: globalQ,
    blog: blogQ,
    contact: contactQ,
    consultations: leadsQ,
    'demo-requests': demosQ,
  };

  const isTabInitialLoading = needed.some((d) => queryMap[d]?.isLoading && !queryMap[d]?.data);
  const isTabFetching = needed.some((d) => queryMap[d]?.isFetching);
  const failedQuery = needed.map((d) => queryMap[d]).find((q) => q?.isError);
  const tabError = failedQuery?.error || null;
  const refetchTab = () => {
    needed.forEach((d) => queryMap[d]?.refetch());
  };

  // Optimistic mutation for consultation lead status
  const updateLeadStatusMutation = useMutation({
    mutationFn: ({ id, status }) => api.updateConsultationStatus(id, status),
    onMutate: async ({ id, status }) => {
      await qc.cancelQueries({ queryKey: ['admin', 'consultations'] });
      const previous = qc.getQueryData(['admin', 'consultations']);
      qc.setQueryData(['admin', 'consultations'], (old) => {
        if (!old?.consultations) return old;
        return {
          ...old,
          consultations: old.consultations.map((l) => (l.id === id ? { ...l, status } : l)),
        };
      });
      return { previous };
    },
    onError: (_err, _vars, ctx) => {
      if (ctx?.previous) qc.setQueryData(['admin', 'consultations'], ctx.previous);
    },
    onSettled: () => {
      qc.invalidateQueries({ queryKey: ['admin', 'consultations'] });
    },
  });

  // Optimistic mutation for deleting consultation lead
  const deleteLeadMutation = useMutation({
    mutationFn: (id) => api.deleteConsultation(id),
    onMutate: async (id) => {
      await qc.cancelQueries({ queryKey: ['admin', 'consultations'] });
      const previous = qc.getQueryData(['admin', 'consultations']);
      qc.setQueryData(['admin', 'consultations'], (old) => {
        if (!old?.consultations) return old;
        return {
          ...old,
          consultations: old.consultations.filter((l) => l.id !== id),
        };
      });
      return { previous };
    },
    onError: (_err, _vars, ctx) => {
      if (ctx?.previous) qc.setQueryData(['admin', 'consultations'], ctx.previous);
    },
    onSettled: () => {
      qc.invalidateQueries({ queryKey: ['admin', 'consultations'] });
    },
  });

  // Optimistic mutation for demo request status
  const updateDemoStatusMutation = useMutation({
    mutationFn: ({ id, status }) => api.updateDemoRequestStatus(id, status),
    onMutate: async ({ id, status }) => {
      await qc.cancelQueries({ queryKey: ['admin', 'demo-requests'] });
      const previous = qc.getQueryData(['admin', 'demo-requests']);
      qc.setQueryData(['admin', 'demo-requests'], (old) => {
        if (!old?.demoRequests) return old;
        return {
          ...old,
          demoRequests: old.demoRequests.map((d) => (d.id === id ? { ...d, status } : d)),
        };
      });
      return { previous };
    },
    onError: (_err, _vars, ctx) => {
      if (ctx?.previous) qc.setQueryData(['admin', 'demo-requests'], ctx.previous);
    },
    onSettled: () => {
      qc.invalidateQueries({ queryKey: ['admin', 'demo-requests'] });
    },
  });

  // Optimistic mutation for deleting demo request
  const deleteDemoMutation = useMutation({
    mutationFn: (id) => api.deleteDemoRequest(id),
    onMutate: async (id) => {
      await qc.cancelQueries({ queryKey: ['admin', 'demo-requests'] });
      const previous = qc.getQueryData(['admin', 'demo-requests']);
      qc.setQueryData(['admin', 'demo-requests'], (old) => {
        if (!old?.demoRequests) return old;
        return {
          ...old,
          demoRequests: old.demoRequests.filter((d) => d.id !== id),
        };
      });
      return { previous };
    },
    onError: (_err, _vars, ctx) => {
      if (ctx?.previous) qc.setQueryData(['admin', 'demo-requests'], ctx.previous);
    },
    onSettled: () => {
      qc.invalidateQueries({ queryKey: ['admin', 'demo-requests'] });
    },
  });

  const snapshots = {
    brand: brandQ.data?.settings || {},
    home: homeQ.data?.settings || {},
    about: aboutQ.data?.settings || {},
    services: servicesQ.data?.settings || {},
    products: productsQ.data?.settings || {},
    projects: projectsQ.data?.settings || {},
    education: eduQ.data?.settings || {},
    global: globalQ.data?.settings || {},
    blog: blogQ.data?.settings || {},
    contact: contactQ.data?.settings || {},
  };

  const content = {
    whyChoose: homeQ.data?.whyChoose || [],
    stats: homeQ.data?.stats || [],
    countries: homeQ.data?.countries || [],
    partners: homeQ.data?.partners || [],
    visitorRegions: homeQ.data?.visitorRegions || [],
    testimonials: homeQ.data?.testimonials || [],
    services: servicesQ.data?.services || [],
    products: productsQ.data?.products || [],
    projects: projectsQ.data?.projects || [],
    courses: eduQ.data?.courses || [],
    blogPosts: blogQ.data?.posts || [],
  };

  const invalidateDomain = (domain) => {
    qc.invalidateQueries({ queryKey: ['admin', domain] });
    qc.invalidateQueries({ queryKey: ['page', domain] });
  };

  return {
    snapshots,
    content,
    leads: leadsQ.data?.consultations || [],
    demoRequests: demosQ.data?.demoRequests || [],
    isTabInitialLoading,
    isTabFetching,
    tabError,
    refetchTab,
    invalidateDomain,
    updateLeadStatus: (id, status) => updateLeadStatusMutation.mutateAsync({ id, status }),
    deleteLead: (id) => deleteLeadMutation.mutateAsync(id),
    updateDemoStatus: (id, status) => updateDemoStatusMutation.mutateAsync({ id, status }),
    deleteDemo: (id) => deleteDemoMutation.mutateAsync(id),
  };
}
