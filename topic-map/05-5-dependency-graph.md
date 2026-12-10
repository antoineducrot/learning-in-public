## 5. Dependency graph

Solid arrows are **needs** (prerequisite knowledge). Dotted arrows are **reopens** (a change in the source can invalidate the target). Dashed boxes are triggered topics (S6).

```mermaid
flowchart TD
  T1[T1 TypeScript + types]
  T2[T2 Setup + tooling + verify loop]
  T3[T3 Product slice + domain language]
  T16a[T16a Agent harness v0: AGENTS.md, ADRs]
  T4[T4 Code organization + architecture]
  T16b[T16b Mechanical guards for agents]
  T5[T5 Testing + verification strategy]
  T6[T6 Data modeling + DB + migrations]
  T9a[T9a Tenancy model decision]
  T7[T7 API design + boundaries]
  T12[T12 CI/CD + deploy thin]
  T13[T13 Observability thin]
  T11[T11 Frontend thin]
  T8[T8 Auth + authorization]
  T9b[T9b Tenant isolation enforcement - FK, RLS, tests]
  T10[T10 Billing + webhooks + idempotency]
  T14[T14 Security deep]
  T15[T15 Async jobs, email, outbox]
  T17[T17 AI features in the product]
  T19[T19 Performance, scale]
  T20[T20 Compliance, privacy]
  T18[T18 Product, pricing, growth]

  T1 --> T2
  T2 --> T16a
  T3 --> T4
  T1 --> T4
  T2 --> T4
  T4 --> T16b
  T16a --> T16b
  T2 --> T5
  T4 --> T5
  T3 --> T6
  T4 --> T6
  T3 --> T9a
  T9a --> T6
  T6 --> T7
  T4 --> T7
  T5 --> T12
  T2 --> T12
  T12 --> T13
  T7 --> T11
  T7 --> T8
  T6 --> T8
  T8 --> T9b
  T9a --> T9b
  T6 --> T9b
  T8 --> T10
  T9b --> T10
  T7 --> T10
  T10 --> T14
  T9b --> T14
  T13 --> T15
  T12 --> T15
  T10 -.-> T18
  T8 --> T17
  T10 --> T17

  T6 -. engine change reopens .-> T5
  T9a -. model change reopens .-> T6
  T6 -. engine change reopens .-> T9b
  T4 -. new boundary reopens .-> T16b
  T7 -. framework choice shrinks .-> T11
  T10 -. pricing change reopens .-> T3

  classDef trig stroke-dasharray: 5 5;
  class T17,T19,T20,T18,T15 trig;
```

(There is deliberately no edge from T9b/T10 back to T1–T6: if I find myself needing one, that is an ordering error to record in section 6.)
