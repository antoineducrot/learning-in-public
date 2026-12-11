# Round 38: the follow form in a server-rendered page (01:45 CET)

**Topic:** UI for the follow graph in a private consumer social app: a follow-by-handle form and an "everyone / people I follow" switch.

**Method:** reuse the already-tested application functions; add only HTML and one route; one journey test through the real form endpoints.

**Prediction:** no new bug, because the rules live in the database and the application layer, not in the page. **Result:** confirmed, the test passed first time (41 tests). A prediction that comes true is weak evidence unless the test could have failed: this one would fail if the page bypassed the feed function or leaked an unfollowed host's event, and it checks the event is absent before following.

**Why server-rendered and no client code:** it keeps the page a thin view; an alternative (a client app calling the API) doubles the validation surface for no gain at this size.

**Smell noticed:** one error message string ("No such event or person") now serves two meanings. Cheap now, confusing later: split it when a third case appears.

**Topic changes:** closed, follow UI (R4 UI half); appeared, accept-requests screen for private accounts (not built yet).
