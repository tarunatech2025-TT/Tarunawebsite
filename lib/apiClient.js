import { env } from './env';

const TOKEN_KEY = 'taruna_admin_token';

export function resolveMediaUrl(url) {
  if (!url) return '';
  if (url.startsWith('/uploads/')) return `${env.apiBaseUrl}${url}`;
  return url;
}

export function getToken() {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(TOKEN_KEY, token);
}

export function clearToken() {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(TOKEN_KEY);
}

/**
 * Computes a shallow diff object containing only keys whose values changed
 * compared to initialSnapshot. Used so Admin PATCH requests send only dirty fields.
 */
export function diffPatch(initial, current) {
  if (!initial || !current) return current || {};
  const patch = {};
  for (const key of Object.keys(current)) {
    if (key === 'id' || key === 'updatedAt') continue;
    const prevVal = initial[key];
    const nextVal = current[key];
    if (JSON.stringify(prevVal) !== JSON.stringify(nextVal)) {
      patch[key] = nextVal;
    }
  }
  return patch;
}

async function request(path, options = {}) {
  const token = getToken();
  const headers = { ...(options.headers || {}) };
  if (!(options.body instanceof FormData)) {
    headers['Content-Type'] = 'application/json';
  }
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const url = path.startsWith('http') ? path : `${env.apiBaseUrl}${path}`;
  const res = await fetch(url, { ...options, headers });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    if (res.status === 401 && token) {
      clearToken();
    }
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data;
}

export const api = {
  // Public per-page endpoints
  getBrand: () => request('/api/brand'),
  getHome: () => request('/api/home'),
  getAbout: () => request('/api/about'),
  getServices: () => request('/api/services'),
  getServiceBySlug: (slug) => request(`/api/services/${encodeURIComponent(slug)}`),
  getProducts: () => request('/api/products'),
  getProjects: () => request('/api/projects'),
  getProject: (slug) => request(`/api/projects/${encodeURIComponent(slug)}`),
  getEducation: () => request('/api/education'),
  getGlobal: () => request('/api/global'),
  getBlog: () => request('/api/blog'),
  getBlogPost: (slug) => request(`/api/blog/${encodeURIComponent(slug)}`),
  getContact: () => request('/api/contact'),

  // Public submissions
  submitConsultation: (payload) =>
    request('/api/consultations', { method: 'POST', body: JSON.stringify(payload) }),
  submitDemoRequest: (payload) =>
    request('/api/demo-requests', { method: 'POST', body: JSON.stringify(payload) }),

  // Auth
  login: (username, password) =>
    request('/api/auth/login', { method: 'POST', body: JSON.stringify({ username, password }) }),
  me: () => request('/api/auth/me'),
  changePassword: (currentPassword, newPassword) =>
    request('/api/auth/change-password', {
      method: 'POST',
      body: JSON.stringify({ currentPassword, newPassword }),
    }),

  // Media upload
  uploadFile: (file, previousUrl = '') => {
    const formData = new FormData();
    if (previousUrl) {
      formData.append('previousUrl', previousUrl);
    }
    formData.append('file', file);
    return request('/api/admin/upload', { method: 'POST', body: formData });
  },

  // Admin partial PATCH endpoints
  patchBrand: (patch) =>
    request('/api/admin/brand', { method: 'PATCH', body: JSON.stringify(patch) }),
  patchHomeSettings: (patch) =>
    request('/api/admin/home/settings', { method: 'PATCH', body: JSON.stringify(patch) }),
  patchAbout: (patch) =>
    request('/api/admin/about', { method: 'PATCH', body: JSON.stringify(patch) }),
  patchServicesSettings: (patch) =>
    request('/api/admin/services/settings', { method: 'PATCH', body: JSON.stringify(patch) }),
  patchProductsSettings: (patch) =>
    request('/api/admin/products/settings', { method: 'PATCH', body: JSON.stringify(patch) }),
  getAdminProjects: () => request('/api/admin/projects'),
  patchProjectsSettings: (patch) =>
    request('/api/admin/projects/settings', { method: 'PATCH', body: JSON.stringify(patch) }),
  createProject: (payload) =>
    request('/api/admin/projects', { method: 'POST', body: JSON.stringify(payload) }),
  updateProject: (id, payload) =>
    request(`/api/admin/projects/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  deleteProject: (id) =>
    request(`/api/admin/projects/${id}`, { method: 'DELETE' }),
  patchEducationSettings: (patch) =>
    request('/api/admin/education/settings', { method: 'PATCH', body: JSON.stringify(patch) }),
  patchGlobalSettings: (patch) =>
    request('/api/admin/global', { method: 'PATCH', body: JSON.stringify(patch) }),
  getAdminBlog: () => request('/api/admin/blog'),
  patchBlogSettings: (patch) =>
    request('/api/admin/blog/settings', { method: 'PATCH', body: JSON.stringify(patch) }),
  createBlogPost: (payload) =>
    request('/api/admin/blog', { method: 'POST', body: JSON.stringify(payload) }),
  updateBlogPost: (id, payload) =>
    request(`/api/admin/blog/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  deleteBlogPost: (id) =>
    request(`/api/admin/blog/${id}`, { method: 'DELETE' }),
  patchContact: (patch) =>
    request('/api/admin/contact', { method: 'PATCH', body: JSON.stringify(patch) }),

  // Admin Home collections CRUD
  createHomeItem: (collection, payload) =>
    request(`/api/admin/home/${collection}`, { method: 'POST', body: JSON.stringify(payload) }),
  updateHomeItem: (collection, id, payload) =>
    request(`/api/admin/home/${collection}/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  deleteHomeItem: (collection, id) =>
    request(`/api/admin/home/${collection}/${id}`, { method: 'DELETE' }),

  // Admin Services / Products / Courses CRUD
  createService: (payload) =>
    request('/api/admin/services', { method: 'POST', body: JSON.stringify(payload) }),
  updateService: (id, payload) =>
    request(`/api/admin/services/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  deleteService: (id) =>
    request(`/api/admin/services/${id}`, { method: 'DELETE' }),

  createProduct: (payload) =>
    request('/api/admin/products', { method: 'POST', body: JSON.stringify(payload) }),
  updateProduct: (id, payload) =>
    request(`/api/admin/products/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  deleteProduct: (id) =>
    request(`/api/admin/products/${id}`, { method: 'DELETE' }),

  createCourse: (payload) =>
    request('/api/admin/courses', { method: 'POST', body: JSON.stringify(payload) }),
  updateCourse: (id, payload) =>
    request(`/api/admin/courses/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  deleteCourse: (id) =>
    request(`/api/admin/courses/${id}`, { method: 'DELETE' }),

  // Admin Leads & Demo Requests
  getConsultations: () => request('/api/admin/consultations'),
  updateConsultationStatus: (id, status) =>
    request(`/api/admin/consultations/${id}`, { method: 'PATCH', body: JSON.stringify({ status }) }),
  deleteConsultation: (id) =>
    request(`/api/admin/consultations/${id}`, { method: 'DELETE' }),
  getDemoRequests: () => request('/api/admin/demo-requests'),
  updateDemoRequestStatus: (id, status) =>
    request(`/api/admin/demo-requests/${id}`, { method: 'PATCH', body: JSON.stringify({ status }) }),
  deleteDemoRequest: (id) =>
    request(`/api/admin/demo-requests/${id}`, { method: 'DELETE' }),

  // Careers (Public + Admin)
  getCareers: () => request('/api/careers'),
  submitCareerApplication: (formData) =>
    request('/api/careers/apply', { method: 'POST', body: formData }),
  getAdminCareers: () => request('/api/admin/careers'),
  patchCareersSettings: (patch) =>
    request('/api/admin/careers/settings', { method: 'PATCH', body: JSON.stringify(patch) }),
  createCareerJob: (payload) =>
    request('/api/admin/careers/jobs', { method: 'POST', body: JSON.stringify(payload) }),
  updateCareerJob: (id, payload) =>
    request(`/api/admin/careers/jobs/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  deleteCareerJob: (id) =>
    request(`/api/admin/careers/jobs/${id}`, { method: 'DELETE' }),
  updateCareerApplicationStatus: (id, status) =>
    request(`/api/admin/careers/applications/${id}`, { method: 'PATCH', body: JSON.stringify({ status }) }),
  deleteCareerResume: (id) =>
    request(`/api/admin/careers/applications/${id}/resume`, { method: 'DELETE' }),
  deleteCareerApplication: (id) =>
    request(`/api/admin/careers/applications/${id}`, { method: 'DELETE' }),
  async fetchCareerResumeBlob(id) {
    const token = getToken();
    const res = await fetch(`${env.apiBaseUrl}/api/admin/careers/applications/${id}/resume`, {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    });
    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      throw new Error(errData.error || 'Unable to load resume PDF');
    }
    return res.blob();
  },
};
