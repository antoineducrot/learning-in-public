// The "other" approach, written honestly in the idiomatic exception style,
// to compare against domain.ts. Same rules, errors are thrown classes.
import type { BillingEvent, Subscription } from "./domain.js";

export class SubscriptionNotFound extends Error {}
export class SubscriptionAlreadyExists extends Error {}
export class InvalidTransition extends Error {}

export function applyEventThrowing(current: Subscription | undefined, event: BillingEvent): Subscription {
  if (event.type === "subscription.created") {
    if (current) throw new SubscriptionAlreadyExists(event.customerId);
    return event.trialDays > 0
      ? { status: "trialing", customerId: event.customerId, plan: event.plan, trialDays: event.trialDays }
      : { status: "active", customerId: event.customerId, plan: event.plan };
  }
  if (!current) throw new SubscriptionNotFound(event.customerId);
  switch (event.type) {
    case "invoice.paid":
      if (current.status === "canceled") throw new InvalidTransition(`${current.status} -> ${event.type}`);
      return { status: "active", customerId: current.customerId, plan: current.plan };
    case "invoice.payment_failed":
      if (current.status === "canceled") throw new InvalidTransition(`${current.status} -> ${event.type}`);
      return {
        status: "past_due",
        customerId: current.customerId,
        plan: current.plan,
        failedPayments: current.status === "past_due" ? current.failedPayments + 1 : 1,
      };
    case "subscription.canceled":
      return { status: "canceled", customerId: current.customerId, plan: current.plan };
  }
}
