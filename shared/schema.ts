import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const surveyResponses = pgTable("survey_responses", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  timestamp: timestamp("timestamp").defaultNow().notNull(),
  email: text("email"),
  gender: text("gender").notNull(),
  age: text("age").notNull(),
  region: text("region").notNull(),
  city: text("city").notNull(),
  knowledgeLevel: text("knowledge_level").notNull(),
  identityRepresentation: text("identity_representation").notNull(),
  mostImportantHabit: text("most_important_habit").notNull(),
  understandingScore: integer("understanding_score").notNull(),
  coffeeReasonScore: integer("coffee_reason_score").notNull(),
  educationScore: integer("education_score").notNull(),
  knowledgeSource: text("knowledge_source").notNull(),
  habitsDisappearing: text("habits_disappearing").notNull(),
  newGenInterest: text("new_gen_interest").notNull(),
  participatedInEvent: text("participated_in_event").notNull(),
  visualsAttractive: text("visuals_attractive").notNull(),
  preferredVisualStyle: text("preferred_visual_style").notNull(),
  preferredCulturalElement: text("preferred_cultural_element").notNull(),
  preservationMethod: text("preservation_method").notNull(),
  visualContentOpinion: text("visual_content_opinion").notNull(),
  regionalStoriesInterest: text("regional_stories_interest").notNull(),
  transmissionImportance: text("transmission_importance").notNull(),
  touristClarity: text("tourist_clarity").notNull(),
  touristConfusion: text("tourist_confusion").notNull(),
  touristAttraction: text("tourist_attraction").notNull(),
  touristExperienceReal: text("tourist_experience_real").notNull(),
  touristIntroductionMethod: text("tourist_introduction_method").notNull(),
  touristVisualImportance: text("tourist_visual_importance").notNull(),
  storyExperienceLink: text("story_experience_link").notNull(),
  newGenMissing: text("new_gen_missing").notNull(),
  touristMustKnow: text("tourist_must_know").notNull(),
});

export const excelFiles = pgTable("excel_files", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  filename: text("filename").notNull(),
  data: text("data").notNull(),
  uploadedAt: timestamp("uploaded_at").defaultNow().notNull(),
});

export const insertSurveySchema = createInsertSchema(surveyResponses).omit({
  id: true,
  timestamp: true,
  email: true,
});

export type InsertSurveyResponse = z.infer<typeof insertSurveySchema>;
export type SurveyResponse = typeof surveyResponses.$inferSelect;
export type ExcelFile = typeof excelFiles.$inferSelect;
