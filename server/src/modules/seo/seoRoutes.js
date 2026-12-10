import { Router } from 'express';
import { eq } from 'drizzle-orm';
import { db } from '../../database/db.js';
import { blogPosts, courses, projects, services } from '../../database/schema/index.js';
import { env } from '../../config/env.js';

const router = Router();

const STATIC_ROUTES = [
  { path: '/', changefreq: 'weekly', priority: '1.0' },
  { path: '/about', changefreq: 'monthly', priority: '0.8' },
  { path: '/services', changefreq: 'weekly', priority: '0.9' },
  { path: '/products', changefreq: 'weekly', priority: '0.9' },
  { path: '/projects', changefreq: 'weekly', priority: '0.9' },
  { path: '/education', changefreq: 'weekly', priority: '0.8' },
  { path: '/careers', changefreq: 'weekly', priority: '0.8' },
  { path: '/global', changefreq: 'weekly', priority: '0.9' },
  { path: '/blog', changefreq: 'weekly', priority: '0.9' },
  { path: '/contact', changefreq: 'monthly', priority: '0.8' },
];

function slugifyCourse(title) {
  return String(title || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

router.get('/sitemap.xml', async (req, res, next) => {
  try {
    const primaryOrigin =
      (env.clientUrl || '')
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean)[0] || `${req.protocol}://${req.get('host')}`;
    const baseUrl = primaryOrigin.replace(/\/+$/, '');

    const [publishedPosts, serviceRows, projectRows, courseRows] = await Promise.all([
      db.select({ slug: blogPosts.slug, updatedAt: blogPosts.updatedAt }).from(blogPosts).where(eq(blogPosts.isPublished, true)),
      db.select({ slug: services.slug }).from(services),
      db.select({ slug: projects.slug, updatedAt: projects.updatedAt }).from(projects),
      db.select({ title: courses.title }).from(courses),
    ]);

    const urls = [
      ...STATIC_ROUTES.map((r) => ({
        loc: `${baseUrl}${r.path}`,
        changefreq: r.changefreq,
        priority: r.priority,
      })),
      ...serviceRows
        .filter((s) => s.slug)
        .map((s) => ({
          loc: `${baseUrl}/services/${s.slug}`,
          changefreq: 'monthly',
          priority: '0.8',
        })),
      ...projectRows
        .filter((p) => p.slug)
        .map((p) => ({
          loc: `${baseUrl}/projects/${p.slug}`,
          lastmod: p.updatedAt ? new Date(p.updatedAt).toISOString().slice(0, 10) : undefined,
          changefreq: 'monthly',
          priority: '0.8',
        })),
      ...courseRows
        .filter((c) => c.title)
        .map((c) => ({
          loc: `${baseUrl}/education/${slugifyCourse(c.title)}`,
          changefreq: 'monthly',
          priority: '0.7',
        })),
      ...publishedPosts
        .filter((b) => b.slug)
        .map((b) => ({
          loc: `${baseUrl}/blog/${b.slug}`,
          lastmod: b.updatedAt ? new Date(b.updatedAt).toISOString().slice(0, 10) : undefined,
          changefreq: 'weekly',
          priority: '0.8',
        })),
    ];

    const xml = [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
      ...urls.map((u) =>
        [
          '  <url>',
          `    <loc>${escapeXml(u.loc)}</loc>`,
          u.lastmod ? `    <lastmod>${u.lastmod}</lastmod>` : '',
          `    <changefreq>${u.changefreq}</changefreq>`,
          `    <priority>${u.priority}</priority>`,
          '  </url>',
        ]
          .filter(Boolean)
          .join('\n')
      ),
      '</urlset>',
    ].join('\n');

    res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    res.send(xml);
  } catch (err) {
    next(err);
  }
});

export default router;
