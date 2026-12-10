import { serve } from "@hono/node-server";
import { createApp } from "./app.js";
import { createDb } from "./db.js";
import { parseSecretList } from "./signature.js";

// Throws on missing/blank: refusing to start with an unauthenticated webhook.
const webhookSecret = parseSecretList(process.env.WEBHOOK_SECRET);
const app = createApp(createDb(process.env.DB_FILE ?? "billing.db"), { webhookSecret });
serve({ fetch: app.fetch, port: Number(process.env.PORT ?? 3000) });
console.log("billing-core listening");
