import { serve } from "@hono/node-server";
import { createApp } from "./app.js";
import { createDb } from "./db.js";

const webhookSecret = process.env.WEBHOOK_SECRET;
if (!webhookSecret) throw new Error("WEBHOOK_SECRET is required (refusing to start with an unauthenticated webhook)");
const app = createApp(createDb(process.env.DB_FILE ?? "billing.db"), { webhookSecret });
serve({ fetch: app.fetch, port: Number(process.env.PORT ?? 3000) });
console.log("billing-core listening");
