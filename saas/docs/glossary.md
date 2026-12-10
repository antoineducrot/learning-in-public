# Glossary (domain language)

The product is not defined yet (roadmap rank 3). Terms are added here _before_ they appear in code, so code, tests and prompts use one word per concept.

| Term  | Meaning                                                                                                     | Not to be confused with  |
| ----- | ----------------------------------------------------------------------------------------------------------- | ------------------------ |
| Cents | A non-negative safe integer amount of money in the smallest currency unit (branded type in `src/money.ts`). | A floating-point amount. |

| Organization | The tenant: a team that owns boards and has members. Every row of tenant data carries its id. | A user account; a company in the legal sense. |
| Member | A user belonging to one organization with a role (admin or member). | A user (a person may belong to several organizations later). |
| Board | A named collection of ideas inside one organization. | A Kanban board. |
| Idea | A short title and description posted by a member on a board. | A task. |
