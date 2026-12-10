import { asc, eq } from 'drizzle-orm';
import { db } from '../../../database/db.js';
import { educationSettings, courses } from '../../../database/schema/index.js';

export const educationRepository = {
  async getPageData() {
    const [[settings], list] = await Promise.all([
      db.select().from(educationSettings).where(eq(educationSettings.id, 1)),
      db.select().from(courses).orderBy(asc(courses.sortOrder), asc(courses.id)),
    ]);
    return { settings: settings || null, courses: list };
  },
  async patchSettings(patch) {
    const [updated] = await db
      .update(educationSettings)
      .set({ ...patch, updatedAt: new Date() })
      .where(eq(educationSettings.id, 1))
      .returning();
    return updated;
  },
  async createCourse(payload) {
    const [created] = await db.insert(courses).values(payload).returning();
    return created;
  },
  async updateCourse(id, payload) {
    const [updated] = await db.update(courses).set(payload).where(eq(courses.id, id)).returning();
    return updated;
  },
  async removeCourse(id) {
    await db.delete(courses).where(eq(courses.id, id));
  },
};
