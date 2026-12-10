import { and, asc, desc, eq } from 'drizzle-orm';
import { db } from '../../../database/db.js';
import { blogPosts, blogSettings } from '../../../database/schema/index.js';

export const blogRepository = {
  async getPageData() {
    const [[settings], posts] = await Promise.all([
      db.select().from(blogSettings).where(eq(blogSettings.id, 1)),
      db
        .select()
        .from(blogPosts)
        .where(eq(blogPosts.isPublished, true))
        .orderBy(desc(blogPosts.isFeatured), asc(blogPosts.sortOrder), desc(blogPosts.id)),
    ]);
    return { settings: settings || null, posts };
  },

  async getAdminPageData() {
    const [[settings], posts] = await Promise.all([
      db.select().from(blogSettings).where(eq(blogSettings.id, 1)),
      db.select().from(blogPosts).orderBy(asc(blogPosts.sortOrder), desc(blogPosts.id)),
    ]);
    return { settings: settings || null, posts };
  },

  async getBySlug(slug) {
    const [post] = await db
      .select()
      .from(blogPosts)
      .where(and(eq(blogPosts.slug, slug), eq(blogPosts.isPublished, true)));
    return post || null;
  },

  async getRelated(excludeId, limit = 3) {
    const list = await db
      .select()
      .from(blogPosts)
      .where(eq(blogPosts.isPublished, true))
      .orderBy(desc(blogPosts.isFeatured), asc(blogPosts.sortOrder), desc(blogPosts.id));
    return list.filter((p) => p.id !== excludeId).slice(0, limit);
  },

  async patchSettings(patch) {
    const [updated] = await db
      .update(blogSettings)
      .set({ ...patch, updatedAt: new Date() })
      .where(eq(blogSettings.id, 1))
      .returning();
    return updated;
  },

  async create(payload) {
    const [created] = await db.insert(blogPosts).values(payload).returning();
    return created;
  },

  async update(id, payload) {
    const [updated] = await db
      .update(blogPosts)
      .set({ ...payload, updatedAt: new Date() })
      .where(eq(blogPosts.id, id))
      .returning();
    return updated;
  },

  async remove(id) {
    await db.delete(blogPosts).where(eq(blogPosts.id, id));
  },
};
