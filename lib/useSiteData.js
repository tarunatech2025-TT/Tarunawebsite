'use client';

import { useQuery } from '@tanstack/react-query';
import { api } from './apiClient';
import {
  companyInfo,
  countries as fallbackCountries,
  educationCourses as fallbackCourses,
  navLinks as fallbackNavLinks,
  partners as fallbackPartners,
  products as fallbackProducts,
  services as fallbackServices,
  stats as fallbackStats,
  testimonials as fallbackTestimonials,
  visitorAnalytics as fallbackVisitorAnalytics,
  whyChooseUs as fallbackWhyChooseUs,
} from './data';

export function useBrandQuery() {
  return useQuery({
    queryKey: ['page', 'brand'],
    queryFn: api.getBrand,
    staleTime: 60_000,
  });
}

export function useContactQuery() {
  return useQuery({
    queryKey: ['page', 'contact'],
    queryFn: api.getContact,
    staleTime: 60_000,
  });
}

export function useHomeQuery() {
  return useQuery({
    queryKey: ['page', 'home'],
    queryFn: api.getHome,
  });
}

export function useAboutQuery() {
  return useQuery({
    queryKey: ['page', 'about'],
    queryFn: api.getAbout,
  });
}

export function useServicesQuery() {
  return useQuery({
    queryKey: ['page', 'services'],
    queryFn: api.getServices,
  });
}

export function useServiceDetailQuery(slug) {
  return useQuery({
    queryKey: ['page', 'services', slug],
    queryFn: () => api.getServiceBySlug(slug),
    enabled: Boolean(slug),
  });
}

export function useProductsQuery() {
  return useQuery({
    queryKey: ['page', 'products'],
    queryFn: api.getProducts,
  });
}

export function useProjectsQuery() {
  return useQuery({
    queryKey: ['page', 'projects'],
    queryFn: api.getProjects,
  });
}

export function useProjectDetailQuery(slug) {
  return useQuery({
    queryKey: ['page', 'projects', slug],
    queryFn: () => api.getProject(slug),
    enabled: Boolean(slug),
  });
}

export function useEducationQuery() {
  return useQuery({
    queryKey: ['page', 'education'],
    queryFn: api.getEducation,
  });
}

export function useGlobalQuery() {
  return useQuery({
    queryKey: ['page', 'global'],
    queryFn: api.getGlobal,
  });
}

export function useBlogQuery() {
  return useQuery({
    queryKey: ['page', 'blog'],
    queryFn: api.getBlog,
  });
}

export function useBlogPostQuery(slug) {
  return useQuery({
    queryKey: ['page', 'blog', slug],
    queryFn: () => api.getBlogPost(slug),
    enabled: Boolean(slug),
  });
}

export function useCareersQuery() {
  return useQuery({
    queryKey: ['page', 'careers'],
    queryFn: api.getCareers,
  });
}

export function useResolvedBrand() {
  const { data } = useBrandQuery();
  const s = data?.settings;
  return {
    brandName: s?.brandName || companyInfo.name,
    brandSubtext: s?.brandSubtext || 'TECHNOLOGY',
    brandTagline: s?.brandTagline || companyInfo.tagline,
    logoUrl: s?.logoUrl || '/logo.png',
    navLinks: Array.isArray(s?.navLinks) && s.navLinks.length > 0 ? s.navLinks : fallbackNavLinks,
    navCtaLabel: s?.navCtaLabel || 'Contact Us',
    navCtaHref: s?.navCtaHref || '/contact',
    footerDescription: s?.footerDescription || companyInfo.description,
    footerCopyright: s?.footerCopyright || companyInfo.copyright,
    footerTagline: s?.footerTagline || 'INSPIRING THE INTELLIGENCE',
    socialLinks: Array.isArray(s?.socialLinks) ? s.socialLinks : [],
  };
}

export function useResolvedHome() {
  const { data } = useHomeQuery();
  return {
    settings: data?.settings || {},
    whyChoose: data?.whyChoose?.length ? data.whyChoose : fallbackWhyChooseUs,
    services: data?.services?.length ? data.services : fallbackServices,
    stats: data?.stats?.length ? data.stats : fallbackStats,
    countries: data?.countries?.length ? data.countries : fallbackCountries,
    partners: data?.partners?.length ? data.partners : fallbackPartners,
    visitorRegions: data?.visitorRegions?.length ? data.visitorRegions : fallbackVisitorAnalytics,
    testimonials: data?.testimonials?.length ? data.testimonials : fallbackTestimonials,
  };
}

export const FALLBACK_SETS = {
  services: fallbackServices,
  products: fallbackProducts,
  courses: fallbackCourses,
};
