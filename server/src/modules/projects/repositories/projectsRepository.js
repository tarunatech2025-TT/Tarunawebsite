import { and, asc, desc, eq } from 'drizzle-orm';
import { db } from '../../../database/db.js';
import { projects, projectsSettings } from '../../../database/schema/index.js';

export const projectsRepository = {
  async getPageData() {
    const [[settings], list] = await Promise.all([
      db.select().from(projectsSettings).where(eq(projectsSettings.id, 1)),
      db
        .select()
        .from(projects)
        .where(eq(projects.isPublished, true))
        .orderBy(desc(projects.isFeatured), asc(projects.sortOrder), desc(projects.id)),
    ]);
    return { settings: settings || null, projects: list };
  },

  async getAdminPageData() {
    const [[settings], list] = await Promise.all([
      db.select().from(projectsSettings).where(eq(projectsSettings.id, 1)),
      db.select().from(projects).orderBy(asc(projects.sortOrder), desc(projects.id)),
    ]);
    return { settings: settings || null, projects: list };
  },

  async getBySlug(slug) {
    const [project] = await db
      .select()
      .from(projects)
      .where(and(eq(projects.slug, slug), eq(projects.isPublished, true)));
    return project || null;
  },

  async getRelated(excludeId, limit = 3) {
    const list = await db
      .select()
      .from(projects)
      .where(eq(projects.isPublished, true))
      .orderBy(desc(projects.isFeatured), asc(projects.sortOrder), desc(projects.id));
    return list.filter((p) => p.id !== excludeId).slice(0, limit);
  },

  async patchSettings(patch) {
    const [updated] = await db
      .update(projectsSettings)
      .set({ ...patch, updatedAt: new Date() })
      .where(eq(projectsSettings.id, 1))
      .returning();
    return updated;
  },

  async create(payload) {
    const [created] = await db.insert(projects).values(payload).returning();
    return created;
  },

  async update(id, payload) {
    const [updated] = await db
      .update(projects)
      .set({ ...payload, updatedAt: new Date() })
      .where(eq(projects.id, id))
      .returning();
    return updated;
  },

  async remove(id) {
    await db.delete(projects).where(eq(projects.id, id));
  },
};
