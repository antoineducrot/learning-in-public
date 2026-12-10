import { describe, expect, it } from "vitest";
import Stripe from "stripe";
import { Hono } from "hono";
import { zValidator } from "@hono/zod-validator";
import { createHmac } from "node:crypto";
import { parseSecretList, sign, verifySignature } from "../src/signature.js";
import { createApp } from "../src/app.js";
import { createDb } from "../src/db.js";
import { BillingEvent } from "../src/domain.js";
import { NOW, SECRET, postRaw } from "./helpers.js";

// Tiny deterministic PRNG so a failing fuzz case can be replayed from its seed.
function rng(seed: number) {
  return () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 2 ** 32);
}

describe("verifySignature vs the official Stripe SDK (differential)", () => {
  const sdk = (body: string, header: string, nowMs: number) => {
    try {
      return Stripe.webhooks.signature!.verifyHeader(body, header, SECRET, 300, undefined, nowMs);
    } catch {
      return false;
    }
  };

  it("agrees on 4000 random cases except in three documented, deliberate categories", () => {
    const r = rng(42);
    const pick = <T,>(xs: readonly T[]) => xs[Math.floor(r() * xs.length)]!;
    const counts = new Map<string, number>();
    const unexplained: string[] = [];
    let total = 0;
    for (let i = 0; i < 4000; i++) {
      const body = pick(['{"a":1}', '{ "a": 1 }\n', '{"\u00e9":"\u00fc"}', "", "x".repeat(1 + Math.floor(r() * 50))]);
      const skew = pick([0, 1, 299, 300, 301, -1, -299, -300, -301, -3600, 3600]);
      const t = NOW / 1000 - skew;
      const good = sign(body, SECRET, t);
      const mac = good.split("v1=")[1]!;
      const variant = pick([
        "good", "good", "flip-body", "wrong-secret", "flip-mac", "two-v1-second-good", "two-v1-first-good",
        "with-v0", "space-after-comma", "garbage-timestamp-suffix", "no-v1", "no-t", "two-t", "upper-hex", "empty-header",
      ] as const);
      let header = good, b = body;
      switch (variant) {
        case "flip-body": b = body + " "; break;
        case "wrong-secret": header = `t=${t},v1=${createHmac("sha256", "whsec_other").update(`${t}.${body}`).digest("hex")}`; break;
        case "flip-mac": header = `t=${t},v1=${(mac[0] === "a" ? "b" : "a") + mac.slice(1)}`; break;
        case "two-v1-second-good": header = `t=${t},v1=${"0".repeat(64)},v1=${mac}`; break;
        case "two-v1-first-good": header = `t=${t},v1=${mac},v1=${"0".repeat(64)}`; break;
        case "with-v0": header = `${good},v0=${"1".repeat(64)}`; break;
        case "space-after-comma": header = `t=${t}, v1=${mac}`; break;
        case "garbage-timestamp-suffix": header = `t=${t}abc,v1=${mac}`; break;
        case "no-v1": header = `t=${t}`; break;
        case "no-t": header = `v1=${mac}`; break;
        case "two-t": header = `t=${t},t=${t},v1=${mac}`; break;
        case "upper-hex": header = `t=${t},v1=${mac.toUpperCase()}`; break;
        case "empty-header": header = ""; break;
      }
      const mine = verifySignature(b, header, SECRET, NOW).ok;
      const theirs = sdk(b, header, NOW);
      total++;
      if (mine === theirs) continue;
      // The only differences I accept, each a deliberate choice written down in the journal:
      const category =
        variant === "garbage-timestamp-suffix" && !mine && theirs ? "sdk accepts t=123abc (parseInt), I refuse" :
        variant === "two-t" && !mine && theirs ? "sdk takes the last t, I refuse ambiguity" :
        b === "" && mine && !theirs ? "sdk refuses an empty payload, I accept (zod rejects it later)" :
        null;
      if (category) counts.set(category, (counts.get(category) ?? 0) + 1);
      else unexplained.push(`${variant} skew=${skew} bodyLen=${b.length} mine=${mine} sdk=${theirs}`);
    }
    console.log(`DIFFERENTIAL total=${total}`, Object.fromEntries(counts), "unexplained:", unexplained.slice(0, 10));
    expect(unexplained).toEqual([]);
  });
});

describe("webhook ordering and verification", () => {
  const event = { id: "evt_1", customerId: "c1", type: "subscription.created", plan: "pro" };
  const pretty = JSON.stringify(event, null, 2); // a sender is free to format its JSON however it likes

  it("P2: a pretty-printed signed body passes with verify-first", async () => {
    const app = createApp(createDb(), { webhookSecret: SECRET, now: () => NOW });
    const res = await postRaw(app, pretty, sign(pretty, SECRET, NOW / 1000));
    expect(res.status).toBe(200);
  });

  it("P2 (CONTRADICTED): in Hono 5.0.1 the validator-before-verify order does NOT break the raw text", async () => {
    // I predicted this would fail. Real result: Hono's req.json() parses the cached *text*, so text() stays raw.
    const wrongOrder = new Hono().post("/webhooks/billing", zValidator("json", BillingEvent), async (c) => {
      const raw = await c.req.text();
      return c.json({ ok: verifySignature(raw, c.req.header("stripe-signature"), SECRET, NOW).ok });
    });
    const res = await postRaw(wrongOrder, pretty, sign(pretty, SECRET, NOW / 1000));
    expect(await res.json()).toEqual({ ok: true });
  });

  it("the REAL trap is user code: verifying JSON.stringify(await c.req.json()) fails on a pretty-printed body", async () => {
    const reserialized = new Hono().post("/webhooks/billing", async (c) => {
      const raw = JSON.stringify(await c.req.json());
      return c.json({ ok: verifySignature(raw, c.req.header("stripe-signature"), SECRET, NOW).ok });
    });
    const res = await postRaw(reserialized, pretty, sign(pretty, SECRET, NOW / 1000));
    expect(await res.json()).toEqual({ ok: false });
  });

  it("P3: bad signature + already processed event id -> 400, never 'duplicate'", async () => {
    const app = createApp(createDb(), { webhookSecret: SECRET, now: () => NOW });
    const body = JSON.stringify(event);
    expect((await postRaw(app, body, sign(body, SECRET, NOW / 1000))).status).toBe(200);
    const bad = await postRaw(app, body, sign(body, "whsec_attacker", NOW / 1000));
    expect(bad.status).toBe(400);
    expect(await bad.json()).toEqual({ error: { code: "invalid_signature" } });
  });

  it("a replay older than the tolerance is refused, and the error names the age", () => {
    const body = JSON.stringify(event);
    const r = verifySignature(body, sign(body, SECRET, NOW / 1000 - 301), SECRET, NOW);
    expect(r).toEqual({ ok: false, error: { kind: "timestamp_outside_tolerance", ageSeconds: 301 } });
  });
});

describe("error kinds (added after mutation M6 survived: no test looked at WHICH error came back)", () => {
  const body = '{"a":1}';
  const t = NOW / 1000;
  const kind = (header: string | undefined) => {
    const r = verifySignature(body, header, SECRET, NOW);
    return r.ok ? "ok" : r.error.kind;
  };
  it.each([
    [undefined, "missing_header"],
    ["", "missing_header"],
    [`t=${t}`, "malformed_header"],
    [`v1=${"0".repeat(64)}`, "malformed_header"],
    [`t=${t},v1=nothex`, "malformed_header"],
    [`t=${t},v1=${"0".repeat(64)}`, "signature_mismatch"],
    [sign(body, SECRET, t - 1000), "timestamp_outside_tolerance"],
    [sign(body, SECRET, t), "ok"],
  ])("%s -> %s", (header, expected) => {
    expect(kind(header)).toBe(expected);
  });
});

describe("secret rotation (round 3)", () => {
  const OLD = "whsec_old_secret";
  const NEW = "whsec_new_secret";
  const body = '{"a":1}';
  const t = NOW / 1000;
  const mac = (secret: string) => sign(body, secret, t).split("v1=")[1]!;
  const both = `t=${t},v1=${mac(NEW)},v1=${mac(OLD)}`; // what a sender emits during the overlap window

  it("accepts a request signed with either active secret, rejects a retired one", () => {
    expect(verifySignature(body, both, [NEW, OLD], NOW).ok).toBe(true);
    expect(verifySignature(body, sign(body, OLD, t), [NEW, OLD], NOW).ok).toBe(true); // receiver not yet switched
    expect(verifySignature(body, sign(body, NEW, t), [NEW, OLD], NOW).ok).toBe(true);
    expect(verifySignature(body, sign(body, OLD, t), [NEW], NOW).ok).toBe(false); // old secret retired
  });

  it("a dual-signed request passes with only one of the two secrets (receiver swapped before or after)", () => {
    expect(verifySignature(body, both, NEW, NOW).ok).toBe(true);
    expect(verifySignature(body, both, OLD, NOW).ok).toBe(true);
  });

  it("fails closed: empty list or blank secrets never verify, even a forgery made with the empty key", () => {
    const forged = `t=${t},v1=${createHmac("sha256", "").update(`${t}.${body}`).digest("hex")}`;
    for (const list of [[], [""], [NEW, ""], ["  "]]) {
      expect(verifySignature(body, forged, list, NOW).ok).toBe(false);
    }
    expect(verifySignature(body, forged, "", NOW).ok).toBe(false);
  });

  it("parseSecretList refuses blanks, including what an unset env var produces", () => {
    expect(parseSecretList("a,b")).toEqual(["a", "b"]);
    expect(() => parseSecretList(undefined)).toThrow();
    expect(() => parseSecretList("")).toThrow();
    expect(() => parseSecretList("a,")).toThrow();
  });

  it("works end to end through the HTTP middleware with a rotated list", async () => {
    const app = createApp(createDb(), { webhookSecret: [NEW, OLD], now: () => NOW });
    const ev = JSON.stringify({ id: "evt_rot_1", type: "subscription.created", customerId: "c1", plan: "pro" });
    const res = await postRaw(app, ev, sign(ev, OLD, t));
    expect(res.status).not.toBe(400);
  });
});
