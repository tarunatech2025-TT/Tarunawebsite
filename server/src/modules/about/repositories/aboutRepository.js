import { asc, eq } from 'drizzle-orm';
import { db } from '../../../database/db.js';
import { aboutSettings, whyChooseItems, countries } from '../../../database/schema/index.js';

export const aboutRepository = {
  async getPageData() {
    const [[settings], whyChoose, countriesList] = await Promise.all([
      db.select().from(aboutSettings).where(eq(aboutSettings.id, 1)),
      db.select().from(whyChooseItems).orderBy(asc(whyChooseItems.sortOrder), asc(whyChooseItems.id)),
      db.select().from(countries).orderBy(asc(countries.sortOrder), asc(countries.id)),
    ]);
    return { settings: settings || null, whyChoose, countries: countriesList };
  },
  async patch(patch) {
    const [updated] = await db
      .update(aboutSettings)
      .set({ ...patch, updatedAt: new Date() })
      .where(eq(aboutSettings.id, 1))
      .returning();
    return updated;
  },
};
