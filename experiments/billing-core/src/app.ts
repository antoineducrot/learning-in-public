import { Hono } from "hono";
import { createMiddleware } from "hono/factory";
import { zValidator } from "@hono/zod-validator";
import { verifySignature } from "./signature.js";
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

export type AppOptions = {
  readonly webhookSecret: string | readonly string[]; // several = rotation window, newest first
  readonly now?: () => number; // injectable clock (ms), for tests
};

export function createApp(db: Db, opts: AppOptions) {
  const now = opts.now ?? Date.now;
  // Must run BEFORE anything that parses the body: the signature covers the exact bytes received.
  const verifyWebhook = createMiddleware(async (c, next) => {
    const raw = await c.req.text();
    const r = verifySignature(raw, c.req.header("stripe-signature"), opts.webhookSecret, now());
    // One opaque answer for every failure kind: don't tell an attacker which check failed.
    if (!r.ok) return c.json({ error: { code: "invalid_signature" as const } }, 400);
    await next();
  });
  return new Hono()
    .post("/webhooks/billing", verifyWebhook,
      // Own error contract instead of the validator's default raw ZodError dump (round-1 doubt #1).
      zValidator("json", BillingEvent, (result, c) => {
        if (!result.success) {
          const fields = [...new Set(result.error.issues.map((i) => i.path.join(".") || "(root)"))];
          return c.json({ error: { code: "invalid_payload" as const, fields } }, 400);
        }
      }),
      (c) => {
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
