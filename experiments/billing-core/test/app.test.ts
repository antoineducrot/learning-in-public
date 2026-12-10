import { describe, expect, it } from "vitest";
import { hc } from "hono/client";
import { createApp, type AppType } from "../src/app.js";
import { createDb } from "../src/db.js";
import { sign } from "../src/signature.js";
import { NOW, SECRET, postRaw } from "./helpers.js";

function setup() {
  const app = createApp(createDb(), { webhookSecret: SECRET, now: () => NOW });
  // Typed client straight off the server type: no codegen, no OpenAPI file.
  const client = hc<AppType>("http://localhost", { fetch: app.request as typeof fetch });
  return { app, client };
}
const post = (ctx: ReturnType<typeof setup>, json: Record<string, unknown>) => {
  const body = JSON.stringify(json);
  return postRaw(ctx.app, body, sign(body, SECRET, NOW / 1000));
};

describe("POST /webhooks/billing", () => {
  it("applies, then treats replays as success without re-applying", async () => {
    const ctx = setup();
    const { client } = ctx;
    const created = { id: "evt_1", customerId: "c1", type: "subscription.created", plan: "pro" };
    const r1 = await post(ctx, created);
    expect(r1.status).toBe(200);
    expect(await r1.json()).toMatchObject({ outcome: "applied" });

    await post(ctx, { id: "evt_2", customerId: "c1", type: "invoice.payment_failed" });
    // Replay evt_2 three times (Stripe retries!) -> failedPayments must stay 1.
    for (let i = 0; i < 3; i++) {
      const r = await post(ctx, { id: "evt_2", customerId: "c1", type: "invoice.payment_failed" });
      expect(await r.json()).toMatchObject({ outcome: "duplicate" });
    }
    const sub = await (await client.customers[":id"].subscription.$get({ param: { id: "c1" } })).json();
    expect(sub).toMatchObject({ subscription: { status: "past_due", failedPayments: 1 } });
  });

  it("maps domain errors to statuses and does NOT burn the event id on failure", async () => {
    const ctx = setup();
    const { client } = ctx;
    const early = { id: "evt_9", customerId: "ghost", type: "invoice.paid" };
    expect((await post(ctx, early)).status).toBe(404);
    // Out-of-order delivery: the creation arrives later, then the SAME paid event retried succeeds.
    expect((await post(ctx, { id: "evt_8", customerId: "ghost", type: "subscription.created", plan: "free" })).status).toBe(200);
    expect(await (await post(ctx, early)).json()).toMatchObject({ outcome: "applied" });
  });

  it("rejects malformed payloads with 400 before touching the domain", async () => {
    const ctx = setup();
    const { client } = ctx;
    const res = await post(ctx, { id: "x", customerId: "c", type: "nope" });
    expect(res.status).toBe(400);
    // Stable contract: a code and field paths, no ZodError internals leaking out.
    expect(await res.json()).toEqual({ error: { code: "invalid_payload", fields: ["type"] } });
  });

  it("422 on illegal transition", async () => {
    const ctx = setup();
    const { client } = ctx;
    await post(ctx, { id: "a", customerId: "c", type: "subscription.created", plan: "pro" });
    await post(ctx, { id: "b", customerId: "c", type: "subscription.canceled" });
    expect((await post(ctx, { id: "c1", customerId: "c", type: "invoice.paid" })).status).toBe(422);
  });
});
