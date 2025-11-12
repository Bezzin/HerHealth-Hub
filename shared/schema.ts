import { pgTable, text, serial, integer, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  isDoctor: boolean("is_doctor").default(false),
  stripeCustomerId: text("stripe_customer_id"),
  medicalHistoryUrl: text("medical_history_url"),
  phoneNumber: text("phone_number"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const doctorProfiles = pgTable("doctor_profiles", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => users.id).notNull(),
  specialty: text("specialty").notNull(),
  qualifications: text("qualifications").notNull(),
  experience: text("experience").notNull(),
  rating: text("rating").default("4.9"),
  reviewCount: integer("review_count").default(0),
  bio: text("bio"),
  availability: text("availability").default("Available today"),
  stripeAccountId: text("stripe_account_id"),
  profileImage: text("profile_image"),
  indemnityConfirmed: boolean("indemnity_confirmed").default(false).notNull(),
});

export const slots = pgTable("slots", {
  id: serial("id").primaryKey(),
  doctorId: integer("doctor_id").references(() => doctorProfiles.id).notNull(),
  date: text("date").notNull(), // YYYY-MM-DD format
  time: text("time").notNull(), // HH:MM format
  isAvailable: boolean("is_available").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

export const bookings = pgTable("bookings", {
  id: serial("id").primaryKey(),
  patientId: integer("patient_id").references(() => users.id).notNull(),
  doctorId: integer("doctor_id").references(() => doctorProfiles.id).notNull(),
  slotId: integer("slot_id").references(() => slots.id).notNull(),
  appointmentDate: timestamp("appointment_date").notNull(),
  appointmentTime: text("appointment_time").notNull(),
  reasonForConsultation: text("reason_for_consultation"),
  patientPhone: text("patient_phone"), // Optional phone number for SMS reminders
  status: text("status").default("pending"), // pending, confirmed, completed, cancelled, rescheduled
  paymentIntentId: text("payment_intent_id"),
  meetingUrl: text("meeting_url"),
  remindersSent: boolean("reminders_sent").default(false),
  symptomData: text("symptom_data"), // JSON string of questionnaire answers
  symptomSummary: text("symptom_summary"), // AI-generated clinical summary
  intakeId: text("intake_id"), // Reference to intake assessment - using text to handle large timestamps
  createdAt: timestamp("created_at").defaultNow(),
});

export const doctorInvites = pgTable("doctor_invites", {
  id: serial("id").primaryKey(),
  email: text("email").notNull(),
  token: text("token").notNull().unique(),
  isUsed: boolean("is_used").notNull().default(false),
  expiresAt: timestamp("expires_at").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const feedbacks = pgTable("feedbacks", {
  id: serial("id").primaryKey(),
  bookingId: integer("booking_id").notNull().references(() => bookings.id),
  doctorId: integer("doctor_id").notNull().references(() => doctorProfiles.id),
  patientId: integer("patient_id").notNull().references(() => users.id),
  rating: integer("rating").notNull(), // 1-5 stars
  comment: text("comment"),
  isAnonymous: boolean("is_anonymous").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

// Pregnancy-focused tables
export const pregnancyProfiles = pgTable("pregnancy_profiles", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => users.id).notNull().unique(),
  dueDate: timestamp("due_date").notNull(),
  currentWeek: integer("current_week"),
  currentTrimester: integer("current_trimester"), // 1, 2, or 3
  pregnancyType: text("pregnancy_type").default("singleton"), // singleton, twins, triplets
  isHighRisk: boolean("is_high_risk").default(false),
  previousPregnancies: integer("previous_pregnancies").default(0),
  previousLiveBirths: integer("previous_live_births").default(0),
  complications: text("complications"), // JSON string of pregnancy complications
  bloodType: text("blood_type"),
  height: text("height"),
  prePregnancyWeight: text("pre_pregnancy_weight"),
  medicalConditions: text("medical_conditions"), // JSON string
  medications: text("medications"), // JSON string
  allergies: text("allergies"), // JSON string
  partnerInvolved: boolean("partner_involved").default(false),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const chatConversations = pgTable("chat_conversations", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => users.id).notNull(),
  title: text("title").default("Chat with Midwife"),
  lastMessageAt: timestamp("last_message_at").defaultNow(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const chatMessages = pgTable("chat_messages", {
  id: serial("id").primaryKey(),
  conversationId: integer("conversation_id").references(() => chatConversations.id).notNull(),
  role: text("role").notNull(), // 'user' or 'assistant'
  content: text("content").notNull(),
  attachments: text("attachments"), // JSON string of file URLs
  createdAt: timestamp("created_at").defaultNow(),
});

export const pregnancyMilestones = pgTable("pregnancy_milestones", {
  id: serial("id").primaryKey(),
  pregnancyProfileId: integer("pregnancy_profile_id").references(() => pregnancyProfiles.id).notNull(),
  week: integer("week").notNull(),
  type: text("type").notNull(), // 'appointment', 'ultrasound', 'test', 'symptom', 'weight', 'custom'
  title: text("title").notNull(),
  description: text("description"),
  completed: boolean("completed").default(false),
  date: timestamp("date"),
  attachments: text("attachments"), // JSON string of file URLs (ultrasounds, test results)
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  email: true,
  password: true,
  firstName: true,
  lastName: true,
  isDoctor: true,
  phoneNumber: true,
});

export const insertDoctorProfileSchema = createInsertSchema(doctorProfiles).pick({
  userId: true,
  specialty: true,
  qualifications: true,
  experience: true,
  bio: true,
  profileImage: true,
  indemnityConfirmed: true,
});

export const insertSlotSchema = createInsertSchema(slots).pick({
  doctorId: true,
  date: true,
  time: true,
  isAvailable: true,
});

export const insertBookingSchema = createInsertSchema(bookings).pick({
  patientId: true,
  doctorId: true,
  slotId: true,
  appointmentDate: true,
  appointmentTime: true,
  reasonForConsultation: true,
  patientPhone: true,
});

export const insertDoctorInviteSchema = createInsertSchema(doctorInvites).pick({
  email: true,
  token: true,
  expiresAt: true,
});

export const insertFeedbackSchema = createInsertSchema(feedbacks).pick({
  bookingId: true,
  doctorId: true,
  patientId: true,
  rating: true,
  comment: true,
  isAnonymous: true,
});

export const insertPregnancyProfileSchema = createInsertSchema(pregnancyProfiles).pick({
  userId: true,
  dueDate: true,
  pregnancyType: true,
  isHighRisk: true,
  previousPregnancies: true,
  previousLiveBirths: true,
  complications: true,
  bloodType: true,
  height: true,
  prePregnancyWeight: true,
  medicalConditions: true,
  medications: true,
  allergies: true,
  partnerInvolved: true,
});

export const insertChatConversationSchema = createInsertSchema(chatConversations).pick({
  userId: true,
  title: true,
});

export const insertChatMessageSchema = createInsertSchema(chatMessages).pick({
  conversationId: true,
  role: true,
  content: true,
  attachments: true,
});

export const insertPregnancyMilestoneSchema = createInsertSchema(pregnancyMilestones).pick({
  pregnancyProfileId: true,
  week: true,
  type: true,
  title: true,
  description: true,
  completed: true,
  date: true,
  attachments: true,
});

export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type DoctorProfile = typeof doctorProfiles.$inferSelect;
export type InsertDoctorProfile = z.infer<typeof insertDoctorProfileSchema>;
export type Slot = typeof slots.$inferSelect;
export type InsertSlot = z.infer<typeof insertSlotSchema>;
export type Booking = typeof bookings.$inferSelect;
export type InsertBooking = z.infer<typeof insertBookingSchema>;
export type DoctorInvite = typeof doctorInvites.$inferSelect;
export type InsertDoctorInvite = z.infer<typeof insertDoctorInviteSchema>;
export type Feedback = typeof feedbacks.$inferSelect;
export type InsertFeedback = z.infer<typeof insertFeedbackSchema>;
export type PregnancyProfile = typeof pregnancyProfiles.$inferSelect;
export type InsertPregnancyProfile = z.infer<typeof insertPregnancyProfileSchema>;
export type ChatConversation = typeof chatConversations.$inferSelect;
export type InsertChatConversation = z.infer<typeof insertChatConversationSchema>;
export type ChatMessage = typeof chatMessages.$inferSelect;
export type InsertChatMessage = z.infer<typeof insertChatMessageSchema>;
export type PregnancyMilestone = typeof pregnancyMilestones.$inferSelect;
export type InsertPregnancyMilestone = z.infer<typeof insertPregnancyMilestoneSchema>;
