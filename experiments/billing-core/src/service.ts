import { eq } from "drizzle-orm";
import { applyEvent, type BillingEvent, type DomainError, type Subscription } from "./domain.js";
import type { Db } from "./db.js";
import { processedEvents, subscriptions } from "./schema.js";
import { err, ok, type Result } from "./result.js";

export type Handled = { outcome: "applied" | "duplicate"; subscription: Subscription | undefined };

/** Imperative shell: load -> pure decide -> persist, atomically. Idempotent per event id. */
export function handleEvent(db: Db, event: BillingEvent, now = new Date()): Result<Handled, DomainError> {
  return db.transaction((tx) => {
    const seen = tx.select().from(processedEvents).where(eq(processedEvents.eventId, event.id)).get();
    const row = tx.select().from(subscriptions).where(eq(subscriptions.customerId, event.customerId)).get();
    if (seen) return ok<Handled>({ outcome: "duplicate", subscription: row?.state });

    const next = applyEvent(row?.state, event);
    // A domain failure must NOT mark the event as processed: no write at all.
    if (!next.ok) return err(next.error);

    tx.insert(subscriptions)
      .values({ customerId: event.customerId, state: next.value })
      .onConflictDoUpdate({ target: subscriptions.customerId, set: { state: next.value } })
      .run();
    tx.insert(processedEvents).values({ eventId: event.id, processedAt: now }).run();
    return ok<Handled>({ outcome: "applied", subscription: next.value });
  });
}

export function getSubscription(db: Db, customerId: string): Subscription | undefined {
  return db.select().from(subscriptions).where(eq(subscriptions.customerId, customerId)).get()?.state;
}
