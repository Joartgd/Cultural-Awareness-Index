import { db } from "./storage";
import { surveyResponses } from "@shared/schema";
import { sql } from "drizzle-orm";
// @ts-ignore
import seedData from "./seed-data.json";

async function removeDuplicates() {
  try {
    const result = await db.execute(sql`
      DELETE FROM survey_responses
      WHERE id NOT IN (
        SELECT DISTINCT ON (
          gender, age, region, city, knowledge_level, most_important_habit,
          understanding_score, coffee_reason_score, education_score,
          knowledge_source, new_gen_missing, tourist_must_know
        ) id
        FROM survey_responses
        ORDER BY gender, age, region, city, knowledge_level, most_important_habit,
          understanding_score, coffee_reason_score, education_score,
          knowledge_source, new_gen_missing, tourist_must_know, timestamp ASC
      )
    `);
    const remaining = await db.select().from(surveyResponses);
    console.log(`[sync] Deduplication complete. Remaining: ${remaining.length} records`);
  } catch (error) {
    console.error("[sync] Error removing duplicates:", error);
  }
}

export async function syncSeedData() {
  try {
    await removeDuplicates();

    const existing = await db.select().from(surveyResponses);
    const existingKeys = new Set(
      existing.map(e => `${e.gender}|${e.age}|${e.region}|${e.city}|${e.knowledgeLevel}|${e.mostImportantHabit}|${e.understandingScore}|${e.coffeeReasonScore}|${e.educationScore}|${e.newGenMissing}|${e.touristMustKnow}`)
    );

    const records: any[] = seedData;
    console.log(`[sync] Seed data has ${records.length} records, existing has ${existing.length} records`);

    let imported = 0;
    for (const record of records) {
      const key = `${record.gender}|${record.age}|${record.region}|${record.city}|${record.knowledgeLevel}|${record.mostImportantHabit}|${record.understandingScore}|${record.coffeeReasonScore}|${record.educationScore}|${record.newGenMissing}|${record.touristMustKnow}`;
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
