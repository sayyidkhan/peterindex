import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const contacts = sqliteTable("contacts", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  role: text("role").notNull(),
  company: text("company").notNull(),
  linkedinUrl: text("linkedin_url"),
  bio: text("bio"),
  skills: text("skills").notNull().default("[]"),
  interests: text("interests").notNull().default("[]"),
  needs: text("needs").notNull().default("[]"),
  createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
});

export const conversations = sqliteTable("conversations", {
  id: text("id").primaryKey(),
  contactId: text("contact_id").notNull(),
  summary: text("summary").notNull(),
  event: text("event"),
  followUp: text("follow_up"),
  occurredAt: integer("occurred_at", { mode: "timestamp" }).notNull(),
});

export const relationships = sqliteTable("relationships", {
  id: text("id").primaryKey(),
  sourceContactId: text("source_contact_id").notNull(),
  targetContactId: text("target_contact_id").notNull(),
  type: text("type").notNull(),
  evidence: text("evidence").notNull(),
  createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
});

export const opportunities = sqliteTable("opportunities", {
  id: text("id").primaryKey(),
  title: text("title").notNull(),
  type: text("type").notNull(),
  reason: text("reason").notNull(),
  evidence: text("evidence").notNull().default("[]"),
  status: text("status").notNull().default("new"),
  createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
});

export const mcpApiKeys = sqliteTable("mcp_api_keys", {
  id: text("id").primaryKey(),
  ownerEmail: text("owner_email").notNull(),
  tokenHash: text("token_hash").notNull(),
  createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
  lastUsedAt: integer("last_used_at", { mode: "timestamp" }),
  revokedAt: integer("revoked_at", { mode: "timestamp" }),
});
