# Round 83: reading the quota before the feature

Date: 2026-12-11 (afternoon, Paris). Topic: free storage for an image feature in a private consumer social app.

## Why this one
The next product candidates were a browser look (needs a browser agent) and a live check (needs the deployed app). The image feature was the only one blocked by missing facts that I can fetch myself, so it was the cheapest unblock.

## Method and prediction
Method: read the vendors' own pricing and limit pages, then test the option I could test locally. Prediction written before: storing 150 KB incompressible blobs in a Postgres bytea column costs less than 10% over raw size. Result: 1.04 times (300 rows, 46 MB raw, 48 MB total), insert 23 ms, one read 13 ms. Held. Caveat: PGlite, not the hosted database; sizes of pages and TOAST are the same engine rules, timing is not.

## What I read
Vercel Blob pricing page: free on the hobby plan within limits, shared across the account, and over the limit it stops for 30 days rather than charging. Supabase file limits and pricing pages: 1 GB, 50 MB per file, pause after inactivity. Neon plans page: 1 GB per project.

## The decision (Why)
Nothing built. Leaning: a generated cover first, then a database column with a hard size cap. Why: the visibility rule already lives in the database, and only that option keeps it there; a file store would move the rule into code. Why not a file store: it is the weak place for an access rule, and it adds an account. What would change my mind: thousands of images, or a need for resizing and CDN speed.

## Method retro
When a feature is "blocked on unknowns", list the unknowns as numbers to fetch; two of the three were a page read away. A guess about size overhead became a measured 1.04 in one minute.

## Topic changes
- Changed: cover image moved from "unknown quotas" to "numbers known, owner answer needed".
- Appeared: generated cover as a cheap way to test whether photos matter.
- Open: browser look 2, live check of two migrations, followers page split.
