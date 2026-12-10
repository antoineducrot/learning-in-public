import * as z from "zod";
import { err, ok, type Result } from "./result.js";

// ---------- Boundary: parse, don't validate ----------
// The webhook payload is untrusted. We parse it ONCE into a precise type;
// everything downstream works with BillingEvent and never re-checks.
const base = { id: z.string().min(1), customerId: z.string().min(1) };

export const BillingEvent = z.discriminatedUnion("type", [
  z.object({ ...base, type: z.literal("subscription.created"), plan: z.enum(["free", "pro", "team"]), trialDays: z.number().int().min(0).max(90).default(0) }),
  z.object({ ...base, type: z.literal("invoice.paid") }),
  z.object({ ...base, type: z.literal("invoice.payment_failed") }),
  z.object({ ...base, type: z.literal("subscription.canceled") }),
]);
export type BillingEvent = z.infer<typeof BillingEvent>;

// ---------- State: make illegal states unrepresentable ----------
export type Plan = "free" | "pro" | "team";
export type Subscription =
  | { status: "trialing"; customerId: string; plan: Plan; trialDays: number }
  | { status: "active"; customerId: string; plan: Plan }
  | { status: "past_due"; customerId: string; plan: Plan; failedPayments: number }
  | { status: "canceled"; customerId: string; plan: Plan };

// ---------- Errors are part of the interface, so they're data ----------
export type DomainError =
  | { kind: "subscription_not_found"; customerId: string }
  | { kind: "subscription_already_exists"; customerId: string }
  | { kind: "invalid_transition"; from: Subscription["status"]; event: BillingEvent["type"] };

/**
 * Pure core: (state, event) -> Result<state, DomainError>. No I/O, no clock, no throw.
 * Note "subscription.canceled" on an already-canceled sub is a no-op success:
 * I define that error out of existence (Ousterhout) rather than adding a variant.
 */
export function applyEvent(current: Subscription | undefined, event: BillingEvent): Result<Subscription, DomainError> {
  if (event.type === "subscription.created") {
    if (current) return err({ kind: "subscription_already_exists", customerId: event.customerId });
    return ok(
      event.trialDays > 0
        ? { status: "trialing", customerId: event.customerId, plan: event.plan, trialDays: event.trialDays }
        : { status: "active", customerId: event.customerId, plan: event.plan },
    );
  }
  if (!current) return err({ kind: "subscription_not_found", customerId: event.customerId });

  switch (event.type) {
    case "invoice.paid":
      if (current.status === "canceled") return invalid(current, event);
      return ok({ status: "active", customerId: current.customerId, plan: current.plan });
    case "invoice.payment_failed":
      if (current.status === "canceled") return invalid(current, event);
      return ok({
        status: "past_due",
        customerId: current.customerId,
        plan: current.plan,
        failedPayments: current.status === "past_due" ? current.failedPayments + 1 : 1,
      });
    case "subscription.canceled":
      return ok({ status: "canceled", customerId: current.customerId, plan: current.plan });
  }
}

const invalid = (current: Subscription, event: BillingEvent): Result<never, DomainError> =>
  err({ kind: "invalid_transition", from: current.status, event: event.type });
