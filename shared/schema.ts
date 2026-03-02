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
  lackOfCulturalMeans: text("lack_of_cultural_means"),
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

export const survey2Responses = pgTable("survey2_responses", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  timestamp: timestamp("timestamp").defaultNow().notNull(),
  gender: text("gender").notNull(),
  age: text("age").notNull(),
  region: text("region").notNull(),
  city: text("city").notNull(),
  interestLevel: text("interest_level").notNull(),
  heritageAttraction: text("heritage_attraction").notNull(),
  heritageVisitExperience: text("heritage_visit_experience").notNull(),
  contentEngagementReason: text("content_engagement_reason").notNull(),
  preferredGameType: text("preferred_game_type").notNull(),
  gamePlayMode: text("game_play_mode").notNull(),
  sessionDuration: text("session_duration").notNull(),
  continuationMotivation: text("continuation_motivation").notNull(),
  experienceStyle: text("experience_style").notNull(),
  challengeLevel: text("challenge_level").notNull(),
  culturalPassportInterest: text("cultural_passport_interest").notNull(),
  passportContent: text("passport_content").notNull(),
  passportRewards: text("passport_rewards").notNull(),
  livingExperienceMethod: text("living_experience_method").notNull(),
  biggestBarrier: text("biggest_barrier").notNull(),
  platformPreference: text("platform_preference").notNull(),
  digitalFeatureAttraction: text("digital_feature_attraction").notNull(),
  boardGameAttraction: text("board_game_attraction").notNull(),
  dailyGamingHours: text("daily_gaming_hours").notNull(),
  digitalLearningBetter: text("digital_learning_better").notNull(),
  gameChoiceFactor: text("game_choice_factor").notNull(),
  worldCupInterest: text("world_cup_interest"),
  worldCupCulturalVisit: text("world_cup_cultural_visit"),
  worldCupGameVersion: text("world_cup_game_version"),
  worldCupContentType: text("world_cup_content_type"),
  worldCupCulturalStamps: text("world_cup_cultural_stamps"),
  worldCupBesideMatches: text("world_cup_beside_matches"),
  worldCupAppSuggestions: text("world_cup_app_suggestions"),
  worldCupRealRewards: text("world_cup_real_rewards"),
  worldCupReturnVisit: text("world_cup_return_visit"),
  worldCupFanCompetition: text("world_cup_fan_competition"),
  worldCupCulturalElement: text("world_cup_cultural_element"),
  worldCupExperienceDepth: text("world_cup_experience_depth"),
  storyExperienceOpinion: text("story_experience_opinion"),
  improvementSuggestion: text("improvement_suggestion"),
  recommendationReason: text("recommendation_reason"),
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

export const insertSurvey2Schema = createInsertSchema(survey2Responses).omit({
  id: true,
  timestamp: true,
});

export type InsertSurveyResponse = z.infer<typeof insertSurveySchema>;
export type SurveyResponse = typeof surveyResponses.$inferSelect;
export type InsertSurvey2Response = z.infer<typeof insertSurvey2Schema>;
export type Survey2Response = typeof survey2Responses.$inferSelect;
export type ExcelFile = typeof excelFiles.$inferSelect;
