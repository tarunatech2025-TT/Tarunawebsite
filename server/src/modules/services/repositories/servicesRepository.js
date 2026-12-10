import { asc, eq } from 'drizzle-orm';
import { db } from '../../../database/db.js';
import { servicesSettings, services } from '../../../database/schema/index.js';

export const servicesRepository = {
  async getPageData() {
    const [[settings], list] = await Promise.all([
      db.select().from(servicesSettings).where(eq(servicesSettings.id, 1)),
      db.select().from(services).orderBy(asc(services.sortOrder), asc(services.id)),
    ]);
    return { settings: settings || null, services: list };
  },
  async patchSettings(patch) {
    const [updated] = await db
      .update(servicesSettings)
      .set({ ...patch, updatedAt: new Date() })
      .where(eq(servicesSettings.id, 1))
      .returning();
    return updated;
  },
  async create(payload) {
    const [created] = await db.insert(services).values(payload).returning();
    return created;
  },
  async update(id, payload) {
    const [updated] = await db.update(services).set(payload).where(eq(services.id, id)).returning();
    return updated;
  },
  async remove(id) {
    await db.delete(services).where(eq(services.id, id));
  },
};
