import { asc, eq } from 'drizzle-orm';
import { db } from '../../../database/db.js';
import { contactSettings, countries, services } from '../../../database/schema/index.js';

export const contactRepository = {
  async getPageData() {
    const [[settings], countriesList, servicesList] = await Promise.all([
      db.select().from(contactSettings).where(eq(contactSettings.id, 1)),
      db.select().from(countries).orderBy(asc(countries.sortOrder), asc(countries.id)),
      db.select({
        id: services.id,
        slug: services.slug,
        title: services.title,
        description: services.description,
        icon: services.icon,
        color: services.color,
      })
        .from(services)
        .orderBy(asc(services.sortOrder), asc(services.id)),
    ]);
    return { settings: settings || null, countries: countriesList, services: servicesList };
  },
  async patch(patch) {
    const [updated] = await db
      .update(contactSettings)
      .set({ ...patch, updatedAt: new Date() })
      .where(eq(contactSettings.id, 1))
      .returning();
    return updated;
  },
};
