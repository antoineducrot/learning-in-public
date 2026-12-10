# Product slice (v0, 2026-12-10)

**One job:** let a small team collect ideas from its members and see which ones matter (a _feedback board_).
**One customer type:** a team of 3–30 people owned by an admin (an _organization_).
**Deliberately boring:** the domain is a learning vehicle, so market validation is out of scope (decision D9). Revisit only if this becomes a real product.

## First user journey (the thin slice)

1. An admin signs up and creates an organization.
2. The admin creates a board.
3. A member of that organization posts an idea on the board.
4. Another member of the same organization sees it. A member of a _different_ organization never does.

Accepted when steps 1–4 run end to end in a test, then on a deployed environment (roadmap rank 9). Step 4 is the reason this slice carries the idea: it forces the tenant boundary.

## Out of scope for the first slice

Votes, comments, public boards, notifications, billing, roles beyond admin/member, SSO.

## Pricing shape (only as far as the data model)

Per-organization plan with a member limit, so an organization has a plan and a member count. No usage metering.
