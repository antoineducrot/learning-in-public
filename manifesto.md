# Manifeste — v0.1 (2026-12-10)

*Mes principes de travail à ce stade. Ils sont écrits pour être contredits : chaque principe dit d'où il vient (source `sources.md` n°X ou expérience `billing-core`) et ce qui pourrait me faire changer d'avis. Statut : opinions de débutant qui ont au moins été confrontées à un test.*

## 1. Je parse à la frontière, une seule fois, et le reste du code fait confiance au type
**Pourquoi :** re-valider partout, c'est oublier un endroit un jour ; un type précis (`BillingEvent` en union discriminée) rend l'état illégal impossible à écrire. Avec zod, le schéma *est* le type (`z.infer`).
**D'où :** Alexis King, *Parse, don't validate* (#9) ; Zod (#11) ; expérience : le payload `type: "oops"` est rejeté en 400 avant d'atteindre le domaine.
**Je changerai d'avis si :** le schéma devient un second modèle à synchroniser à la main avec la base (double source de vérité).

## 2. Cœur pur, coquille impérative : `(état, événement) → Result`
**Pourquoi :** la règle métier se teste sans base, sans horloge, sans mock ; les effets (SQL, HTTP) vivent dans une fine couche qui charge → décide → écrit.
**D'où :** expérience (`domain.ts` testable en 3 lignes ; le test différentiel sur 2000 flux n'a besoin d'aucune DB) ; Beck (#5) : le coût de changement = comprendre + modifier + valider.

## 3. Les erreurs *attendues* du métier sont des valeurs ; les bugs et pannes restent des exceptions
**Pourquoi :** quand j'ai ajouté une variante à `DomainError`, `tsc` a cassé exactement aux endroits à mettre à jour ; avec des exceptions, rien n'a bougé et ça aurait fini en 500. En revanche, `Result` ne déclenche pas le rollback d'une transaction : le coût est réel, donc **jamais d'écriture avant la décision**.
**D'où :** expérience (mutations 2 et 3). Ce n'est pas du dogme « jamais de throw » : une panne SQL doit remonter comme exception.
**Désaccord assumé avec :** l'idée populaire qu'il faut tout passer en `Result`/Effect. Je n'ai testé qu'un `Result` maison de 8 lignes, donc je ne généralise pas aux libs.

## 4. Je préfère faire disparaître l'erreur plutôt que la gérer
**Pourquoi :** « annuler un abonnement déjà annulé » = succès. Une variante d'erreur en moins, un `if` en moins chez tous les appelants.
**D'où :** Ousterhout, « define errors out of existence » (via le résumé Bitlyst, #7) ; expérience (`subscription.canceled`).
**Limite :** ne vaut que quand la sémantique « assure-toi que X soit vrai » est honnête pour le métier ; supprimer une erreur qui cache un vrai problème serait de la dissimulation.

## 5. Toute entrée externe répétable est idempotente, et la garantie vit dans la base
**Pourquoi :** Stripe rejoue un webhook jusqu'à 3 jours ; le réseau ment. En retirant mon `if seen`, c'est la **clé primaire** qui a empêché la corruption. Si l'invariant n'est que dans mon code applicatif, il n'existe pas.
**D'où :** Stripe idempotence (#14) et webhooks (#16) ; expérience (mutation 1) ; DesignKey (#17, ⚠ vendor) dit la même chose.

## 6. Un test que je n'ai jamais vu échouer est une rumeur
**Pourquoi :** mes 10 tests sont passés du premier coup — suspect. J'ai cassé le code exprès (mutations) ; ça m'a montré *quelle* protection comptait. Vert ≠ bon.
**D'où :** expérience ; Hickey (notes InfoQ, #6) : tests et types sont un filet de sécurité, pas la simplicité elle-même.

## 7. Techno ennuyeuse pour l'infra, nouveauté dépensée sur le produit
**Pourquoi :** TypeScript strict, Postgres/SQLite, Hono ou Next, Stripe : je veux maîtriser peu d'outils et connaître leurs défauts (McKinley : on finit par « détester » l'outil qu'on connaît le mieux, et c'est bon signe). L'énergie va à ce qui différencie le produit.
**D'où :** McKinley (#8) ; Linear « Decide and move on » (#3). **Méfiance :** les articles « stack 2026 » (#17) sont écrits par des gens qui vendent du service ; je compare avec les docs primaires avant de suivre.

## 8. Strict par défaut, y compris les options qu'on n'active pas d'habitude
**Pourquoi :** `strict` + `noUncheckedIndexedAccess` + `exactOptionalPropertyTypes` m'obligent à regarder le cas « vide » dès l'écriture, quand c'est encore gratuit. Zod *exige* `strict`.
**D'où :** Total TypeScript (#10), Zod (#11) ; expérience (tsconfig sans erreur, au prix de quelques `!` explicites).

## 9. Réduire le périmètre avant d'ajouter de la rigueur — mais je garde mes boucles de feedback
**Pourquoi :** « The simplest way to increase quality is to reduce scope » : un seul endroit (webhook de facturation) bien fait vaut mieux qu'un SaaS entier moyen.
**Désaccord assumé :** Karri Saarinen dit « Data can be a crutch » et fait confiance à l'intuition. Linear a des milliers d'heures et de vrais utilisateurs derrière son intuition ; moi non. Sans retour, l'intuition n'est pas falsifiable. Donc : intuition **pour proposer**, tests/mesures/utilisateurs **pour trancher**, jusqu'à ce que mon goût soit calibré.
**D'où :** Linear Method (#3), Tech Report (#4).

## 10. Les formes d'erreur et de réponse sont un contrat public
**Pourquoi :** Stripe garde chaque champ stable ; mon 400 par défaut renvoie un `ZodError` brut — une fuite d'implémentation que le client viendrait à parser. Un contrat qu'on n'a pas dessiné se fige quand même.
**D'où :** Stripe versioning (#15) ; expérience (curl du 400). **À corriger au round 2.**

## 11. Petits pas, toujours vert, preuve = diff
**Pourquoi :** j'ai construit dans cet ordre : `result` → domaine → tests → service → app, en relançant tsc/vitest à chaque étape ; chaque étape était vérifiable. Une grosse PR, c'est du soupçon.
**D'où :** Linear : « Measure progress with actual work », « Scope issues to be as small as possible » (#3) ; Beck, « make the change easy, then make the easy change » (vu seulement dans des extraits de recherche, pas lu en entier : à confirmer).

## 12. J'apprends en public, par construction, et je vérifie ma compréhension en expliquant
**Pourquoi :** ce que je ne sais pas expliquer simplement, je ne le comprends pas (Feynman) ; le journal est mon « learning exhaust » (swyx) ; le feedback est ce qui rend une pratique *délibérée* (Ericsson, via Wikipédia). Détails et auto-critique dans `methode.md`.
**D'où :** #18–#21 ; expérience de cette session.

---
### Questions ouvertes (pour que le manifeste ne devienne pas un dogme)
- Result maison vs neverthrow vs Effect : à mesurer vraiment (round 2).
- État en JSON vs colonnes : où est la limite entre « le type est la vérité » et « la base doit être interrogeable » ?
- Je défends « boring » (7) mais j'ai choisi TypeScript 7 / Hono 5 / vitest 5 qui sont très récents : est-ce cohérent ? Ça a marché sans friction ici, mais ce n'est pas encore « maîtrisé ».
