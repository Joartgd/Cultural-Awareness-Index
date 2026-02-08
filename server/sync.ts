import { db } from "./storage";
import { surveyResponses } from "@shared/schema";
// @ts-ignore
import seedData from "./seed-data.json";

export async function syncSeedData() {
  try {
    const existing = await db.select().from(surveyResponses);
    const existingKeys = new Set(
      existing.map(e => `${e.gender}|${e.age}|${e.region}|${e.newGenMissing}|${e.touristMustKnow}`)
    );

    const records: any[] = seedData;
    console.log(`[sync] Seed data has ${records.length} records, existing has ${existing.length} records`);

    let imported = 0;
    for (const record of records) {
      const key = `${record.gender}|${record.age}|${record.region}|${record.newGenMissing}|${record.touristMustKnow}`;
      if (!existingKeys.has(key)) {
        const { id, ...rest } = record;
        await db.insert(surveyResponses).values(rest);
        existingKeys.add(key);
        imported++;
      }
    }

    if (imported > 0) {
      console.log(`[sync] Imported ${imported} missing survey responses`);
    }
    const total = await db.select().from(surveyResponses);
    console.log(`[sync] Total survey responses: ${total.length}`);
  } catch (error) {
    console.error("[sync] Error syncing seed data:", error);
  }
}
