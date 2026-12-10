import { and, asc, desc, eq, isNull, lte, ne } from 'drizzle-orm';
import { db } from '../../../database/db.js';
import { careerApplications, careerJobs, careerSettings } from '../../../database/schema/index.js';

export const careersRepository = {
  async getSettings() {
    const [settings] = await db.select().from(careerSettings).where(eq(careerSettings.id, 1));
    return settings || { id: 1, careersHeroBgVideoUrl: '' };
  },

  async patchSettings(patch) {
    const [updated] = await db
      .update(careerSettings)
      .set({ ...patch, updatedAt: new Date() })
      .where(eq(careerSettings.id, 1))
      .returning();
    return updated;
  },

  async getPublicJobs() {
    return db
      .select()
      .from(careerJobs)
      .where(eq(careerJobs.isActive, true))
      .orderBy(asc(careerJobs.sortOrder), desc(careerJobs.id));
  },

  async getAllJobs() {
    return db.select().from(careerJobs).orderBy(asc(careerJobs.sortOrder), desc(careerJobs.id));
  },

  async createJob(payload) {
    const [created] = await db.insert(careerJobs).values(payload).returning();
    return created;
  },

  async updateJob(id, payload) {
    const [updated] = await db
      .update(careerJobs)
      .set(payload)
      .where(eq(careerJobs.id, id))
      .returning();
    return updated;
  },

  async removeJob(id) {
    await db.delete(careerJobs).where(eq(careerJobs.id, id));
  },

  async createApplication(payload) {
    const [created] = await db.insert(careerApplications).values(payload).returning();
    return created;
  },

  async getAllApplications() {
    return db.select().from(careerApplications).orderBy(desc(careerApplications.createdAt));
  },

  async getApplicationById(id) {
    const [row] = await db.select().from(careerApplications).where(eq(careerApplications.id, id));
    return row || null;
  },

  async updateApplication(id, patch) {
    const [updated] = await db
      .update(careerApplications)
      .set(patch)
      .where(eq(careerApplications.id, id))
      .returning();
    return updated;
  },

  async removeApplication(id) {
    await db.delete(careerApplications).where(eq(careerApplications.id, id));
  },

  async findExpiredResumes(now = new Date()) {
    return db
      .select()
      .from(careerApplications)
      .where(
        and(
          lte(careerApplications.resumeExpiresAt, now),
          ne(careerApplications.resumePath, ''),
          isNull(careerApplications.resumeDeletedAt)
        )
      );
  },
};
