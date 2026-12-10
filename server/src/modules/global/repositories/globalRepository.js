import { eq } from 'drizzle-orm';
import { db } from '../../../database/db.js';
import { globalSettings } from '../../../database/schema/index.js';

export const globalRepository = {
  async getPageData() {
    const [settings] = await db.select().from(globalSettings).where(eq(globalSettings.id, 1));
    return { settings: settings || null };
  },

  async patchSettings(patch) {
    const [updated] = await db
      .update(globalSettings)
      .set({ ...patch, updatedAt: new Date() })
      .where(eq(globalSettings.id, 1))
      .returning();
    return updated;
  },
};
