import { desc, eq } from 'drizzle-orm';
import { db } from '../../../database/db.js';
import { demoRequests } from '../../../database/schema/index.js';

export const demoRequestRepository = {
  async create(payload) {
    const [created] = await db.insert(demoRequests).values(payload).returning();
    return created;
  },
  async findAll() {
    return db.select().from(demoRequests).orderBy(desc(demoRequests.createdAt));
  },
  async updateStatus(id, status) {
    const [updated] = await db
      .update(demoRequests)
      .set({ status })
      .where(eq(demoRequests.id, id))
      .returning();
    return updated;
  },
  async remove(id) {
    await db.delete(demoRequests).where(eq(demoRequests.id, id));
  },
};
