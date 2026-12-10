export const SECRET = "whsec_test_secret";
export const NOW = 1_800_000_000_000; // fixed clock (ms)

type Requester = { request: (input: string, init?: RequestInit) => Response | Promise<Response> };

// Signed POST of the exact bytes we send (the signature covers raw bytes, so no hc client here).
export const postRaw = (app: Requester, body: string, header: string) =>
  app.request("/webhooks/billing", {
    method: "POST",
    body,
    headers: { "content-type": "application/json", "stripe-signature": header },
  });
