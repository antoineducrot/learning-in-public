import { serve } from "@hono/node-server";
import { createApp } from "./app.js";
import { createDb } from "./db.js";

const app = createApp(createDb(process.env.DB_FILE ?? "billing.db"));
serve({ fetch: app.fetch, port: Number(process.env.PORT ?? 3000) });
console.log("billing-core listening");
