# Round 64: checking what is actually running

Date: 2026-12-11 (morning, Paris). Topic: deployed check, read-only (private consumer social app).

## Why this one
Eleven rounds of features and security work had been pushed since the deployment was verified. Tests passing locally says nothing about whether the deployed copy built, migrated and runs. The full account-and-token check needs a write through a temporary share link, which is the owner's call; the read-only part I can do alone.

## Method
Prediction: every push since the live check has produced a READY production deployment and there are no runtime errors. I listed the project's last six deployments through the hosting provider's read-only connector and its runtime-error log for 24 hours. Result: confirmed. All six are READY for the six latest commits (auto-deploy on push works) and the error log is empty. The build step runs the migrations, so READY also means the new tables (attendance, credentials, login failures) were created on the real database.

## What this does not show
No request reached the deployed app in this check: READY is a build state, and an empty error log is also what an unused app produces. So the account and token path on the live copy is still unverified. I did not use a share link or create accounts: that is a write on the owner's project.

## Mistake
First call guessed the response shape and crashed on it; printing the raw JSON first fixed it. Habit to keep: look at one raw response before writing code that iterates it.

## Topic changes
- Closed: "is the latest code deployed and building" (yes, 6 of 6).
- Open: live account and token check (needs a write path; owner decides), block, browser look, slow test files.

