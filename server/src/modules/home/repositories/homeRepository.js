import { asc, eq } from 'drizzle-orm';
import { db } from '../../../database/db.js';
import {
  homeSettings,
  whyChooseItems,
  services,
  stats,
  countries,
  partners,
  visitorRegions,
  testimonials,
} from '../../../database/schema/index.js';

const HOME_COLLECTIONS = {
  'why-choose': whyChooseItems,
  stats,
  countries,
  partners,
  'visitor-regions': visitorRegions,
  testimonials,
};

export const homeRepository = {
  getCollectionTable(name) {
    return HOME_COLLECTIONS[name] || null;
  },
  async getPageData() {
    const [
      [settings],
      whyChoose,
      servicesList,
      statsList,
      countriesList,
      partnersList,
      visitorRegionsList,
      testimonialsList,
    ] = await Promise.all([
      db.select().from(homeSettings).where(eq(homeSettings.id, 1)),
      db.select().from(whyChooseItems).orderBy(asc(whyChooseItems.sortOrder), asc(whyChooseItems.id)),
      db.select().from(services).orderBy(asc(services.sortOrder), asc(services.id)),
      db.select().from(stats).orderBy(asc(stats.sortOrder), asc(stats.id)),
      db.select().from(countries).orderBy(asc(countries.sortOrder), asc(countries.id)),
      db.select().from(partners).orderBy(asc(partners.sortOrder), asc(partners.id)),
      db.select().from(visitorRegions).orderBy(asc(visitorRegions.sortOrder), asc(visitorRegions.id)),
      db.select().from(testimonials).orderBy(asc(testimonials.sortOrder), asc(testimonials.id)),
    ]);

    return {
      settings: settings || null,
      whyChoose,
      services: servicesList,
      stats: statsList,
      countries: countriesList,
      partners: partnersList,
      visitorRegions: visitorRegionsList,
      testimonials: testimonialsList,
    };
  },
  async patchSettings(patch) {
    const [updated] = await db
      .update(homeSettings)
      .set({ ...patch, updatedAt: new Date() })
      .where(eq(homeSettings.id, 1))
      .returning();
    return updated;
  },
  async createItem(table, payload) {
    const [created] = await db.insert(table).values(payload).returning();
    return created;
  },
  async updateItem(table, id, payload) {
    const [updated] = await db.update(table).set(payload).where(eq(table.id, id)).returning();
    return updated;
  },
  async removeItem(table, id) {
    await db.delete(table).where(eq(table.id, id));
  },
};
