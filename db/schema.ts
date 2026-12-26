// Équivalent Drizzle de schema.sql, à placer dans db/schema.ts
import { sql } from "drizzle-orm";
import { integer, sqliteTable, text, uniqueIndex } from "drizzle-orm/sqlite-core";

export const messages = sqliteTable("messages", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  createdAt: text("created_at").notNull(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  subject: text("subject").notNull().default(""),
  body: text("body").notNull(),
  lang: text("lang").notNull().default("fr"),
  status: text("status").notNull().default("nouveau"),
});

export const rdv = sqliteTable(
  "rdv",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    createdAt: text("created_at").notNull(),
    slot: text("slot").notNull(),
    name: text("name").notNull(),
    email: text("email").notNull(),
    phone: text("phone").notNull().default(""),
    mode: text("mode").notNull().default("visio"),
    topic: text("topic").notNull().default(""),
    lang: text("lang").notNull().default("fr"),
    status: text("status").notNull().default("demande"),
    note: text("note").notNull().default(""),
  },
  (t) => [
    uniqueIndex("rdv_creneau_actif")
      .on(t.slot)
      .where(sql`status IN ('demande', 'confirme', 'bloque')`),
  ],
);
