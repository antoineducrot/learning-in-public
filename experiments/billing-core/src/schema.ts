import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const subscriptions = sqliteTable("subscriptions", {
  customerId: text("customer_id").primaryKey(),
  // Whole domain state as JSON: the domain type is the source of truth, the table is just storage.
  state: text("state", { mode: "json" }).$type<import("./domain.js").Subscription>().notNull(),
});

// The primary key IS the idempotency guarantee (Stripe: "side effects only occur once").
export const processedEvents = sqliteTable("processed_events", {
  eventId: text("event_id").primaryKey(),
  processedAt: integer("processed_at", { mode: "timestamp_ms" }).notNull(),
});
