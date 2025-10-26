import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp } from "drizzle-orm/pg-core";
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

export const contactSubmissions = pgTable("contact_submissions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  email: text("email").notNull(),
  message: text("message").notNull(),
  submissionType: text("submission_type").notNull(),
  interest: text("interest"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertContactSchema = createInsertSchema(contactSubmissions).omit({
  id: true,
  createdAt: true,
});

export const partnerFormSchema = insertContactSchema.extend({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  interest: z.enum(["Sponsor", "Skill Partner", "Community Partner"], {
    required_error: "Please select your partnership interest",
  }),
  message: z.string().min(10, "Please provide more details (at least 10 characters)"),
  submissionType: z.literal("partner"),
});

export const volunteerFormSchema = insertContactSchema.extend({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  interest: z.enum(["Sponsor", "Partner", "Volunteer"], {
    required_error: "Please select your interest",
  }),
  message: z.string().min(10, "Please tell us more about how you'd like to help"),
  submissionType: z.literal("volunteer"),
});

export const contactFormSchema = insertContactSchema.extend({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  message: z.string().min(10, "Please provide more details (at least 10 characters)"),
  submissionType: z.literal("contact"),
  interest: z.string().optional(),
});

export type InsertContact = z.infer<typeof insertContactSchema>;
export type ContactSubmission = typeof contactSubmissions.$inferSelect;
export type PartnerFormData = z.infer<typeof partnerFormSchema>;
export type VolunteerFormData = z.infer<typeof volunteerFormSchema>;
export type ContactFormData = z.infer<typeof contactFormSchema>;
