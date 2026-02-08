import { drizzle } from "drizzle-orm/node-postgres";
import pg from "pg";
import { eq } from "drizzle-orm";
import {
  surveyResponses,
  excelFiles,
  type InsertSurveyResponse,
  type SurveyResponse,
  type ExcelFile,
} from "@shared/schema";

const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
});

export const db = drizzle(pool);

export interface IStorage {
  createSurveyResponse(data: InsertSurveyResponse): Promise<SurveyResponse>;
  getAllSurveyResponses(): Promise<SurveyResponse[]>;
  getSurveyResponseCount(): Promise<number>;
  saveExcelFile(filename: string, data: string): Promise<ExcelFile>;
  getLatestExcelFile(): Promise<ExcelFile | undefined>;
}

export class DatabaseStorage implements IStorage {
  async createSurveyResponse(data: InsertSurveyResponse): Promise<SurveyResponse> {
    const [result] = await db.insert(surveyResponses).values(data).returning();
    return result;
  }

  async bulkImportResponses(records: any[]): Promise<number> {
    let imported = 0;
    for (const record of records) {
      const existing = await db.select().from(surveyResponses).where(
        eq(surveyResponses.newGenMissing, record.newGenMissing)
      );
      const isDuplicate = existing.some(e => 
        e.gender === record.gender && 
        e.age === record.age && 
        e.region === record.region &&
        e.touristMustKnow === record.touristMustKnow
      );
      if (!isDuplicate) {
        const { id, ...rest } = record;
        await db.insert(surveyResponses).values(rest);
        imported++;
      }
    }
    return imported;
  }

  async getAllSurveyResponses(): Promise<SurveyResponse[]> {
    const { desc } = await import("drizzle-orm");
    return await db.select().from(surveyResponses).orderBy(desc(surveyResponses.timestamp));
  }

  async getSurveyResponseCount(): Promise<number> {
    const results = await db.select().from(surveyResponses);
    return results.length;
  }

  async saveExcelFile(filename: string, data: string): Promise<ExcelFile> {
    const [result] = await db.insert(excelFiles).values({ filename, data }).returning();
    return result;
  }

  async getLatestExcelFile(): Promise<ExcelFile | undefined> {
    const results = await db.select().from(excelFiles).orderBy(excelFiles.uploadedAt);
    return results[results.length - 1];
  }
}

export const storage = new DatabaseStorage();
