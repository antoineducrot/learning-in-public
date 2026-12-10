# Journal d'apprentissage

Format : une entrée par session, datée (heure de Paris). Écrit en français, code en anglais.
Objectif d'Antoine : devenir très bon, développer du *taste*, et surtout **apprendre à apprendre** (voir `methode.md`).

---

## 2026-12-10 — Round 1 (08:26 → ~08:35 CET)

### Point de départ
Je suis un autodidacte qui a appris TypeScript à l'école et qui veut construire des SaaS. Je n'ai pas encore d'opinions à moi : je répète ce que j'ai entendu. Le but de ce round : lire des gens très bons, **tester** au lieu de croire, et sortir des principes que je peux défendre.

### Lecture (≈21 sources, voir `sources.md`)
Ce qui m'a le plus marqué :
- **Paul Graham, *Taste for Makers*** : « taste is subjective » est un raccourci paresseux ; si le goût était juste une préférence, personne ne pourrait progresser. Et c'est plus facile de voir la laideur que d'imaginer la beauté → *cultiver la petite voix qui dit « quel hack »*, après avoir fait ses devoirs.
- **Kent Beck, *Change*** : le design se juge au coût du prochain changement (comprendre + modifier + valider + déployer). Ça donne un critère concret pour « bon code », beaucoup plus utile que « propre ».
- **Stripe (idempotence + webhooks)** : en live, un webhook en échec est rejoué jusqu'à 3 jours. Donc l'idempotence n'est pas un bonus, c'est la condition pour que le système converge.
- **Alexis King, *Parse, don't validate*** : l'idée qui me parle le plus pour TypeScript + zod.
- **Linear / Karri Saarinen** : « The simplest way to increase quality is to reduce scope. » Mais « Data can be a crutch » m'a fait tiquer (voir manifeste, désaccord n°1).
- **McKinley, Choose Boring Technology** : « Happiness comes from shipping stuff. » (et la fin de son essai sur la maîtrise : on déteste l'outil qu'on connaît le mieux parce qu'on en connaît tous les défauts).

Hickey et Ousterhout : je n'ai lu que des **résumés** (notes InfoQ, article Bitlyst). Je ne les citerai que comme tels. Les URL devinées ont fait 404 : leçon dans `methode.md`.

### Hypothèse à tester
> Un handler de webhook de facturation peut être petit, ennuyeux et *difficile à mal utiliser* si : (1) on parse à la frontière, (2) le cœur est pur et renvoie des `Result`, (3) l'idempotence est garantie par la base, (4) les erreurs de domaine sont exhaustives au niveau des types.
Et la sous-question de goût : **Result vs exceptions** — est-ce que ça change vraiment quelque chose, ou c'est de la mode ?

### Expérience : `experiments/billing-core/`
Stack : Hono 5 + zod 4 + Drizzle + better-sqlite3 (SQLite en mémoire pour les tests), TypeScript 7, vitest 5, pnpm. ~320 lignes (src + tests). `pnpm test` : 10 tests verts ; `pnpm typecheck` propre avec `strict`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`.

Ce que j'ai construit :
- `domain.ts` : machine à états d'abonnement (`trialing | active | past_due | canceled`) en union discriminée, `applyEvent(state, event): Result<Subscription, DomainError>` pure.
- `domain.throwing.ts` : **les mêmes règles** avec des exceptions, pour comparer.
- `service.ts` : charge → décide (pur) → persiste, dans une transaction ; clé primaire `processed_events.event_id` = idempotence.
- `app.ts` : Hono + `zValidator` ; `statusFor(error)` exhaustif ; client `hc<AppType>` typé dans les tests (pas de codegen).
- Test différentiel : 2000 flux aléatoires de 8 événements, les deux implémentations doivent s'accorder (même succès, même erreur ↔ même classe).

### Ce que j'ai mesuré / observé (faits, pas impressions)
1. **Mutation 1 — j'enlève le check d'idempotence** (`if (seen)`) : un test casse… mais l'erreur est `SqliteError: UNIQUE constraint failed`. → c'est la **clé primaire** qui protège vraiment les données ; le `select` préalable ne sert qu'à répondre proprement `duplicate`. Leçon : l'invariant doit vivre dans la base, pas seulement dans mon code.
2. **Mutation 2 — j'écris `processed_events` avant de vérifier l'erreur de domaine** : le test « ne brûle pas l'id d'événement en cas d'échec » casse. Et surtout : **avec `Result`, la transaction ne fait PAS de rollback toute seule** (aucune exception ne sort). Avec des exceptions, `db.transaction` rollback gratuitement. C'est un vrai coût caché de `Result` que je n'avais lu nulle part. Je dois garder la discipline « décider d'abord, écrire ensuite » (ce que fait la forme load → pure decide → persist).
3. **Ajout d'une variante `payment_method_missing` à `DomainError`** : `tsc` casse immédiatement dans `app.ts` (« Function lacks ending return statement ») ET dans le test qui construit la table classe↔variante. Avec la version à exceptions, **rien** ne casse : un nouveau `throw new X()` est invisible au type-checker, il finirait en 500. C'est l'avantage concret et mesurable de `Result` ici.
4. Test différentiel : les deux styles ont donné exactement la même sémantique sur 2000 flux → la différence est dans les **garanties de compilation**, pas dans le comportement.
5. Smoke test `curl` d'un vrai serveur (`pnpm dev`) : created → applied, rejeu → duplicate, `type: "oops"` → 400.

### Ce que j'ai aimé
- Le noyau pur est *agréable* : tests triviaux, aucune base nécessaire, la logique tient en 40 lignes.
- Hono + `hc` : un client typé sans générer de fichier ; ajouter un champ côté serveur casse le client à la compilation.
- Définir « annuler une souscription déjà annulée » comme un succès supprime une variante d'erreur et un `if` chez l'appelant (Ousterhout : *define errors out of existence*).
- Muter mes propres tests (casser volontairement le code et regarder si un test rougit) : ça m'a appris quelle protection était *réellement* en jeu (la clé primaire, pas mon `if`). Voir `methode.md`.

### Ce que j'ai moins aimé / doutes
- **La réponse 400 par défaut de `@hono/zod-validator` renvoie un `ZodError` brut** (`{"success":false,"error":{"name":"ZodError",...}}`). C'est une fuite d'implémentation et pas un contrat stable (cf. Stripe versioning : la forme des réponses est un contrat). À corriger au round 2 avec un hook de validation qui renvoie `{error:{code,fields}}`.
- Dans les tests, `json: json as never` pour contourner le typage de `hc` : un `as never` est un aveu d'échec, j'aurais dû écrire un petit helper typé.
- J'ai stocké l'état de domaine en **colonne JSON** : rapide et fidèle au type, mais on perd l'interrogeabilité (« tous les abonnements past_due »). Raccourci assumé, à challenger.
- `Result` maison de 8 lignes : suffisant ici, mais pas de `map`/`andThen` ; sur un flux plus long, je regretterai peut-être neverthrow/Effect. Je n'ai **pas** testé ces libs (j'ai juste ouvert la page GitHub de neverthrow qui n'a rien rendu d'utile) → je ne prétends rien dessus.
- Pas de vraie vérification de signature de webhook (Stripe signe ses requêtes) : mon handler accepte n'importe quel POST. Un trou majeur si c'était réel.

### Next steps — Round 2 (priorité décroissante)
1. **Corriger les doutes ci-dessus** : contrat d'erreur 400 stable ; helper de test typé ; signature HMAC du webhook (vérifier sur la doc Stripe) ; colonnes réelles vs JSON (comparer les deux sur une requête « past_due »).
2. **Passer à Postgres** (Docker ou PGlite) et tester la concurrence : deux workers qui traitent le même `event_id` en parallèle → vérifier que la contrainte unique suffit ; essayer `SELECT … FOR UPDATE` pour l'ordre des événements.
3. **Désordre des événements** : livrer `invoice.paid` avant `subscription.created` ; stratégies : rejeter (404 → Stripe rejoue), mettre en file, ou réconcilier en rappelant l'API (comparer, mesurer).
4. **Lire pour de vrai** : regarder *Simple Made Easy* en entier et prendre des notes (technique Feynman) ; lire les chapitres 4, 5, 10 d'Ousterhout ; la discussion Ousterhout × Martin (désaccord documenté).
5. **Comparer Result maison vs neverthrow vs Effect** sur le même module (lignes, lisibilité, rollback de transaction) — pour ne plus parler de ce que je n'ai pas essayé.
6. **Un vrai petit SaaS tranche verticale** : auth + org (multi-tenant, RLS Postgres) + paywall branché sur ce `billing-core`. Mesurer le temps de chaque étape.
7. **Méthode** : revoir les cartes de répétition espacée (voir `methode.md`, dates 11/12, 13/12, 17/12, 24/12) et tenir le journal en « learn in public » (proposer à Antoine de publier une version nettoyée — je ne publie rien sans son accord).
