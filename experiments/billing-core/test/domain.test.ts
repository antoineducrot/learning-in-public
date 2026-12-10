import { describe, expect, it } from "vitest";
import { applyEvent, BillingEvent, type Subscription } from "../src/domain.js";
import { applyEventThrowing, InvalidTransition, SubscriptionAlreadyExists, SubscriptionNotFound } from "../src/domain.throwing.js";

const created = (id = "e1", trialDays = 0): BillingEvent => ({ id, customerId: "c1", type: "subscription.created", plan: "pro", trialDays });
const ev = (type: "invoice.paid" | "invoice.payment_failed" | "subscription.canceled", id = "e"): BillingEvent => ({ id, customerId: "c1", type });

describe("applyEvent (Result style)", () => {
  it("creates active or trialing", () => {
    expect(applyEvent(undefined, created())).toEqual({ ok: true, value: { status: "active", customerId: "c1", plan: "pro" } });
    const t = applyEvent(undefined, created("e1", 14));
    expect(t.ok && t.value.status).toBe("trialing");
  });
  it("counts consecutive failed payments, paying resets", () => {
    let s: Subscription | undefined = undefined;
    for (const e of [created(), ev("invoice.payment_failed"), ev("invoice.payment_failed")]) {
      const r = applyEvent(s, e);
      if (!r.ok) throw new Error("unexpected");
      s = r.value;
    }
    expect(s).toMatchObject({ status: "past_due", failedPayments: 2 });
    const paid = applyEvent(s, ev("invoice.paid"));
    expect(paid).toEqual({ ok: true, value: { status: "active", customerId: "c1", plan: "pro" } });
  });
  it("returns typed errors", () => {
    expect(applyEvent(undefined, ev("invoice.paid"))).toEqual({ ok: false, error: { kind: "subscription_not_found", customerId: "c1" } });
    const c = { status: "canceled", customerId: "c1", plan: "pro" } as const;
    expect(applyEvent(c, ev("invoice.paid"))).toEqual({ ok: false, error: { kind: "invalid_transition", from: "canceled", event: "invoice.paid" } });
  });
  it("cancel is idempotent: error defined out of existence", () => {
    const c = { status: "canceled", customerId: "c1", plan: "pro" } as const;
    expect(applyEvent(c, ev("subscription.canceled")).ok).toBe(true);
  });
});

describe("boundary parsing", () => {
  it("rejects garbage and applies defaults", () => {
    expect(BillingEvent.safeParse({ id: "", customerId: "c", type: "invoice.paid" }).success).toBe(false);
    expect(BillingEvent.safeParse({ id: "x", customerId: "c", type: "nope" }).success).toBe(false);
    const p = BillingEvent.parse({ id: "x", customerId: "c", type: "subscription.created", plan: "pro" });
    expect(p.type === "subscription.created" && p.trialDays).toBe(0);
  });
});

// Differential test: two implementations of the same rules must agree on random event streams.
function lcg(seed: number) { let s = seed; return () => (s = (s * 1664525 + 1013904223) >>> 0) / 2 ** 32; }
describe("Result vs throwing: same semantics on 2000 random streams", () => {
  it("agree", () => {
    const rnd = lcg(42);
    const types = ["subscription.created", "invoice.paid", "invoice.payment_failed", "subscription.canceled"] as const;
    for (let run = 0; run < 2000; run++) {
      let a: Subscription | undefined, b: Subscription | undefined;
      for (let i = 0; i < 8; i++) {
        const t = types[Math.floor(rnd() * types.length)]!;
        const e: BillingEvent = t === "subscription.created"
          ? { id: `${run}-${i}`, customerId: "c1", type: t, plan: "pro", trialDays: Math.floor(rnd() * 3) }
          : { id: `${run}-${i}`, customerId: "c1", type: t };
        const r = applyEvent(a, e);
        let thrown: unknown;
        try { b = applyEventThrowing(b, e); } catch (x) { thrown = x; }
        if (r.ok) { expect(thrown).toBeUndefined(); a = r.value; expect(b).toEqual(a); }
        else {
          const cls = { subscription_not_found: SubscriptionNotFound, subscription_already_exists: SubscriptionAlreadyExists, invalid_transition: InvalidTransition }[r.error.kind];
          expect(thrown).toBeInstanceOf(cls);
        }
      }
    }
  });
});
