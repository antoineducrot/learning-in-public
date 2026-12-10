import { Hono } from "hono";
import { zValidator } from "@hono/zod-validator";
import { BillingEvent, type DomainError } from "./domain.js";
import type { Db } from "./db.js";
import { getSubscription, handleEvent } from "./service.js";

// Exhaustive by construction: add a DomainError variant and this stops compiling.
export function statusFor(e: DomainError): 404 | 409 | 422 {
  switch (e.kind) {
    case "subscription_not_found": return 404;
    case "subscription_already_exists": return 409;
    case "invalid_transition": return 422;
  }
}

export function createApp(db: Db) {
  return new Hono()
    .post("/webhooks/billing", zValidator("json", BillingEvent), (c) => {
      const result = handleEvent(db, c.req.valid("json"));
      if (!result.ok) return c.json({ error: result.error }, statusFor(result.error));
      // 200 for both: for a webhook sender a duplicate IS success, retrying must converge.
      return c.json(result.value, 200);
    })
    .get("/customers/:id/subscription", (c) => {
      const sub = getSubscription(db, c.req.param("id"));
      return sub ? c.json({ subscription: sub }, 200) : c.json({ error: "not_found" as const }, 404);
    });
}
export type AppType = ReturnType<typeof createApp>;
