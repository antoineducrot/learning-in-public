## TypeScript

10. ★ Total TypeScript (Matt Pocock) — tip *noUncheckedIndexedAccess* — https://www.totaltypescript.com/tips/make-accessing-objects-safer-by-enabling-nouncheckedindexedaccess-in-tsconfig
    Default `false`; enabling it makes `obj[key]` possibly `undefined`. I enabled it in my tsconfig (in my random test I had to write an explicit `!` on `types[i]`, which shows the real cost: a bit of noise for real safety).
11. ★ Zod docs — https://zod.dev/
    Zod 4 stable; requires `"strict": true`; `schema.parse(untrusted)` returns typed data. Takeaway: schema = source of truth of the type (`z.infer`).
12. ★ Hono — home docs (https://hono.dev/docs/) and RPC guide (https://hono.dev/docs/guides/rpc)
    Web Standards, multi-runtime; RPC: `export type AppType = typeof app` + `hc<AppType>` client = shared types without codegen. Detail read in the docs: a handler that returns a `.then()` chain loses its response type; prefer async/await.
13. ★ Drizzle ORM — *Why Drizzle?* — https://orm.drizzle.team/docs/overview
    "If you know SQL, you know Drizzle." "SQL-like" ORM, 0 dependencies. To weigh against Hickey (who puts "ORM" on the complex side, according to the InfoQ notes).

## Morning scan 2026-12-11
14. ◐ Visual Studio Magazine — "TypeScript 7.1 RC Brings Its Native Compiler to Browsers" (2026-12-04) — https://visualstudiomagazine.com/articles/2026/12/04/typescript-7-1-rc-brings-its-native-compiler-to-browsers
    Status: read in part (first ~5000 characters). Claims: Go-based native compiler as WASM in the Playground; on VS Code's codebase (4 threads, --noEmit) check time 14.9 s vs 19.4 s for TS 7.0, memory -26.6%. These numbers are Microsoft's, relayed by a magazine; not verified by me.
15. ★ Node.js docs — Modules: TypeScript (v26.15.0) — https://nodejs.org/api/typescript.html
    Status: read in part (enabling, type stripping, features). Type stripping is stable (v24.12 / v25.2); --experimental-transform-types removed in v26; enums, runtime namespaces and parameter properties fail; recommended tsconfig: erasableSyntaxOnly, verbatimModuleSyntax, noEmit; tsconfig is ignored at runtime.
16. ★ Effect docs — "Effect vs neverthrow" — https://effect.website/docs/additional-resources/effect-vs-neverthrow/
    Status: extracted (first sections: sync API comparison). Written by the Effect team, so it favours Effect; useful as an API mapping, not as a neutral comparison.
