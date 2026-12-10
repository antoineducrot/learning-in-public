import { createHmac, timingSafeEqual } from "node:crypto";
import { err, ok, type Result } from "./result.js";

// Stripe-style webhook signature: header `t=<unix seconds>,v1=<hex hmac>[,v1=...]`,
// signed material is `${t}.${rawBody}`, key is the WHOLE `whsec_...` string.
// Pure function: the clock is a parameter, so tests never sleep and never flake.

export type SignatureError =
  | { readonly kind: "missing_header" }
  | { readonly kind: "malformed_header" }
  | { readonly kind: "timestamp_outside_tolerance"; readonly ageSeconds: number }
  | { readonly kind: "signature_mismatch" };

export const DEFAULT_TOLERANCE_SECONDS = 300;

type Parsed = { readonly timestamp: number; readonly signatures: readonly Buffer[] };

function parseHeader(header: string): Parsed | null {
  let timestamp: number | null = null;
  const signatures: Buffer[] = [];
  for (const part of header.split(",")) {
    const i = part.indexOf("=");
    if (i < 0) continue; // tolerate unknown/odd entries (docs: must not depend on count or order)
    const key = part.slice(0, i);
    const value = part.slice(i + 1);
    if (key === "t") {
      if (!/^\d{1,12}$/.test(value)) return null; // strict: no "123abc"
      if (timestamp !== null) return null; // two timestamps = ambiguous, refuse
      timestamp = Number(value);
    } else if (key === "v1" && /^[0-9a-f]{64}$/.test(value)) {
      signatures.push(Buffer.from(value, "hex"));
    }
    // v0, secret=, destination=, payload= (debug metadata) are ignored on purpose
  }
  if (timestamp === null || signatures.length === 0) return null;
  return { timestamp, signatures };
}

export function sign(rawBody: string, secret: string, timestamp: number): string {
  const mac = createHmac("sha256", secret).update(`${timestamp}.`).update(rawBody).digest("hex");
  return `t=${timestamp},v1=${mac}`;
}

export function verifySignature(
  rawBody: string,
  header: string | null | undefined,
  secret: string | readonly string[],
  nowMs: number,
  toleranceSeconds = DEFAULT_TOLERANCE_SECONDS,
): Result<{ timestamp: number }, SignatureError> {
  if (!header) return err({ kind: "missing_header" });
  const parsed = parseHeader(header);
  if (!parsed) return err({ kind: "malformed_header" });

  // Rotation: several secrets can be active at once (newest first). Blank secrets NEVER match: HMAC accepts
  // an empty key, so a "" in the list (e.g. an unset env var) would let anyone forge a signature (round 3, P6).
  // Every secret is checked (no short-circuit) so the work done doesn't depend on which secret matched.
  const secrets = (typeof secret === "string" ? [secret] : secret).filter((s) => s.trim() !== "");
  let match = false;
  for (const s of secrets) {
    const expected = createHmac("sha256", s).update(`${parsed.timestamp}.`).update(rawBody).digest();
    for (const sig of parsed.signatures) {
      if (sig.length === expected.length && timingSafeEqual(sig, expected)) match = true;
    }
  }
  if (!match) return err({ kind: "signature_mismatch" });

  // Order: signature first, then age. A wrong signature must never reveal anything about our clock.
  // One-sided on purpose (same as the official SDK): only OLD signatures are a replay risk. A timestamp
  // in the future can't be produced without the secret, and rejecting it would only turn a clock
  // drift on our side into dropped events. (Earlier I used Math.abs(): see journal, opinion change.)
  const ageSeconds = Math.floor(nowMs / 1000) - parsed.timestamp;
  if (ageSeconds > toleranceSeconds) return err({ kind: "timestamp_outside_tolerance", ageSeconds });
  return ok({ timestamp: parsed.timestamp });
}

// Config parsing: "whsec_new,whsec_old" (newest first). Throws at startup on a blank entry, so a typo or an
// unset variable crashes the boot instead of silently weakening verification.
export function parseSecretList(raw: string | undefined): readonly string[] {
  const list = (raw ?? "").split(",").map((s) => s.trim());
  if (list.some((s) => s === "")) {
    throw new Error("WEBHOOK_SECRET must be a comma-separated list of non-empty secrets (newest first)");
  }
  return list;
}
