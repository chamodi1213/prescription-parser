import { sql } from "drizzle-orm";
import { pgTable, text, varchar } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// Prescription Analysis Types
export const analysisResultSchema = z.object({
  medicine: z.string(),
  dosage: z.string(),
  frequency: z.string(),
  rxnorm_valid: z.boolean(),
  dosage_valid: z.boolean(),
  llm_confidence: z.number(),
  final_accuracy: z.number(),
});

export type AnalysisResult = z.infer<typeof analysisResultSchema>;

export const analyzeRequestSchema = z.object({
  models: z.object({
    llm: z.boolean(),
    trocr: z.boolean(),
  }),
});

export type AnalyzeRequest = z.infer<typeof analyzeRequestSchema>;
