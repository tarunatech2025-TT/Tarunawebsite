import { eq } from 'drizzle-orm';
import { db } from '../../../database/db.js';
import { admins } from '../../../database/schema/index.js';

export const authRepository = {
  async findByUsername(username) {
    const [admin] = await db.select().from(admins).where(eq(admins.username, username));
    return admin || null;
  },
  async findById(id) {
    const [admin] = await db.select().from(admins).where(eq(admins.id, id));
    return admin || null;
  },
  async updatePassword(id, passwordHash) {
    await db.update(admins).set({ passwordHash }).where(eq(admins.id, id));
  },
};
