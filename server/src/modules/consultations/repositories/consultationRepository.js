import { desc, eq } from 'drizzle-orm';
import { db } from '../../../database/db.js';
import { consultations } from '../../../database/schema/index.js';

export const consultationRepository = {
  async create(payload) {
    const [created] = await db.insert(consultations).values(payload).returning();
    return created;
  },
  async findAll() {
    return db.select().from(consultations).orderBy(desc(consultations.createdAt));
  },
  async updateStatus(id, status) {
    const [updated] = await db
      .update(consultations)
      .set({ status })
      .where(eq(consultations.id, id))
      .returning();
    return updated;
  },
  async remove(id) {
    await db.delete(consultations).where(eq(consultations.id, id));
  },
};
