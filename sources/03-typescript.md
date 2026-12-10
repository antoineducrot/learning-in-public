## TypeScript

10. ★ Total TypeScript (Matt Pocock) — tip *noUncheckedIndexedAccess* — https://www.totaltypescript.com/tips/make-accessing-objects-safer-by-enabling-nouncheckedindexedaccess-in-tsconfig
    Default `false`; enabling it makes `obj[key]` possibly `undefined`. I enabled it in my tsconfig (in my random test I had to write an explicit `!` on `types[i]`, which shows the real cost: a bit of noise for real safety).
11. ★ Zod docs — https://zod.dev/
    Zod 4 stable; requires `"strict": true`; `schema.parse(untrusted)` returns typed data. Takeaway: schema = source of truth of the type (`z.infer`).
12. ★ Hono — home docs (https://hono.dev/docs/) and RPC guide (https://hono.dev/docs/guides/rpc)
    Web Standards, multi-runtime; RPC: `export type AppType = typeof app` + `hc<AppType>` client = shared types without codegen. Detail read in the docs: a handler that returns a `.then()` chain loses its response type; prefer async/await.
13. ★ Drizzle ORM — *Why Drizzle?* — https://orm.drizzle.team/docs/overview
    "If you know SQL, you know Drizzle." "SQL-like" ORM, 0 dependencies. To weigh against Hickey (who puts "ORM" on the complex side, according to the InfoQ notes).
