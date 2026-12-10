import { eq } from 'drizzle-orm';
import { db } from '../../../database/db.js';
import { brandSettings } from '../../../database/schema/index.js';

export const brandRepository = {
  async get() {
    const [row] = await db.select().from(brandSettings).where(eq(brandSettings.id, 1));
    return row || null;
  },
  async patch(patch) {
    const [updated] = await db
      .update(brandSettings)
      .set({ ...patch, updatedAt: new Date() })
      .where(eq(brandSettings.id, 1))
      .returning();
    return updated;
  },
};
