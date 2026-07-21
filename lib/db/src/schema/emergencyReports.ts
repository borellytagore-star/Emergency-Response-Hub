import { pgTable, text, serial, timestamp, integer, real, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const emergencyReportsTable = pgTable("emergency_reports", {
  id: serial("id").primaryKey(),
  emergencyType: text("emergency_type").notNull(),
  severity: text("severity").notNull(),
  confidence: integer("confidence").notNull(),
  category: text("category"),
  firstAid: jsonb("first_aid").notNull().$type<string[]>(),
  avoid: jsonb("avoid").notNull().$type<string[]>(),
  sosMessage: text("sos_message").notNull(),
  latitude: real("latitude"),
  longitude: real("longitude"),
  inputType: text("input_type"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertEmergencyReportSchema = createInsertSchema(emergencyReportsTable).omit({
  id: true,
  createdAt: true,
});
export type InsertEmergencyReport = z.infer<typeof insertEmergencyReportSchema>;
export type EmergencyReport = typeof emergencyReportsTable.$inferSelect;
