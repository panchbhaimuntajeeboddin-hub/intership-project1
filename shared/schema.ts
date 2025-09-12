import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, json, boolean, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  firstName: text("first_name"),
  lastName: text("last_name"),
  phone: text("phone"),
  location: text("location"),
  university: text("university"),
  degree: text("degree"),
  major: text("major"),
  expectedGraduation: text("expected_graduation"),
  workMode: text("work_mode"), // 'physical', 'remote', 'hybrid'
  interests: text("interests").array(),
  skills: text("skills"),
  profileComplete: boolean("profile_complete").default(false),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const internships = pgTable("internships", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  company: text("company").notNull(),
  description: text("description"),
  requirements: text("requirements").array(),
  skills: text("skills").array(),
  location: text("location"),
  workMode: text("work_mode"), // 'physical', 'remote', 'hybrid'
  duration: text("duration"),
  stipend: text("stipend"),
  applicationDeadline: timestamp("application_deadline"),
  category: text("category"),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

export const savedInternships = pgTable("saved_internships", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  internshipId: varchar("internship_id").notNull().references(() => internships.id),
  createdAt: timestamp("created_at").defaultNow(),
});

export const appliedInternships = pgTable("applied_internships", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  internshipId: varchar("internship_id").notNull().references(() => internships.id),
  status: text("status").default("pending"), // 'pending', 'interview', 'accepted', 'rejected'
  appliedAt: timestamp("applied_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const chatMessages = pgTable("chat_messages", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  message: text("message").notNull(),
  response: text("response").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const notifications = pgTable("notifications", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  title: text("title").notNull(),
  message: text("message").notNull(),
  type: text("type").default("info"), // 'info', 'success', 'warning', 'error'
  isRead: boolean("is_read").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

// Insert schemas
export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertInternshipSchema = createInsertSchema(internships).omit({
  id: true,
  createdAt: true,
});

export const insertSavedInternshipSchema = createInsertSchema(savedInternships).omit({
  id: true,
  createdAt: true,
});

export const insertAppliedInternshipSchema = createInsertSchema(appliedInternships).omit({
  id: true,
  appliedAt: true,
  updatedAt: true,
});

export const insertChatMessageSchema = createInsertSchema(chatMessages).omit({
  id: true,
  createdAt: true,
});

export const insertNotificationSchema = createInsertSchema(notifications).omit({
  id: true,
  createdAt: true,
});

// Auth schemas
export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  firstName: z.string().min(1),
  lastName: z.string().min(1),
});

export const profileUpdateSchema = z.object({
  firstName: z.string().min(1).optional(),
  lastName: z.string().min(1).optional(),
  phoneNumber: z.string().optional(),
  location: z.string().optional(),
  university: z.string().optional(),
  degree: z.string().optional(),
  major: z.string().optional(),
  expectedGraduation: z.string().optional(),
  workMode: z.string().optional(),
  interests: z.array(z.string()).optional(),
  skills: z.string().optional(),
  profileComplete: z.boolean().optional(),
});

// Types
export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertInternship = z.infer<typeof insertInternshipSchema>;
export type Internship = typeof internships.$inferSelect;
export type InsertSavedInternship = z.infer<typeof insertSavedInternshipSchema>;
export type SavedInternship = typeof savedInternships.$inferSelect;
export type InsertAppliedInternship = z.infer<typeof insertAppliedInternshipSchema>;
export type AppliedInternship = typeof appliedInternships.$inferSelect;
export type InsertChatMessage = z.infer<typeof insertChatMessageSchema>;
export type ChatMessage = typeof chatMessages.$inferSelect;
export type InsertNotification = z.infer<typeof insertNotificationSchema>;
export type Notification = typeof notifications.$inferSelect;
export type LoginRequest = z.infer<typeof loginSchema>;
export type RegisterRequest = z.infer<typeof registerSchema>;
export type ProfileUpdateRequest = z.infer<typeof profileUpdateSchema>;
