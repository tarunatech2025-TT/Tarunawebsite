import { asc, eq } from 'drizzle-orm';
import { db } from '../../../database/db.js';
import { productsSettings, products } from '../../../database/schema/index.js';

export const productsRepository = {
  async getPageData() {
    const [[settings], list] = await Promise.all([
      db.select().from(productsSettings).where(eq(productsSettings.id, 1)),
      db.select().from(products).orderBy(asc(products.sortOrder), asc(products.id)),
    ]);
    return { settings: settings || null, products: list };
  },
  async patchSettings(patch) {
    const [updated] = await db
      .update(productsSettings)
      .set({ ...patch, updatedAt: new Date() })
      .where(eq(productsSettings.id, 1))
      .returning();
    return updated;
  },
  async create(payload) {
    const [created] = await db.insert(products).values(payload).returning();
    return created;
  },
  async update(id, payload) {
    const [updated] = await db.update(products).set(payload).where(eq(products.id, id)).returning();
    return updated;
  },
  async remove(id) {
    await db.delete(products).where(eq(products.id, id));
  },
};
