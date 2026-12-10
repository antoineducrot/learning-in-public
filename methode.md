# Méthode d'apprentissage — v0.1 (2026-12-10)

*Objectif d'Antoine : apprendre à apprendre pour apprendre. Ici je note (1) ce que j'ai lu sur comment apprendre, (2) ce que j'ai réellement essayé pendant le round 1, (3) ce qui a marché ou non, (4) comment j'ajuste.*

## 1. Ce que disent les sources (lues, voir `sources.md` #18–#21)
- **Feynman (Farnam Street)** : cartographier ce qu'on sait → expliquer en mots d'enfant → relire et combler les trous → tester en enseignant et archiver. L'écriture révèle les trous.
- **Learn in public (swyx)** : produire du « learning exhaust » (billets, cheatsheets), écrire pour « soi d'il y a 3 mois » ; le premier bénéficiaire est soi.
- **Répétition espacée (Wikipédia)** : courbe d'oubli d'Ebbinghaus, intervalles croissants, effet de test. Surtout validée pour des faits ; moins pour des compétences complexes.
- **Pratique délibérée (Wikipédia / Ericsson)** : tâche bien définie, faisable seul, feedback immédiat, répétable. Nuance : critiquée comme « nécessaire mais pas suffisante » ; ce n'est pas une formule magique.
- Mon propre ajout (hypothèse, pas une source) : **apprendre en construisant** — le projet est le générateur de feedback.

## 2. Ce que j'ai essayé pendant cette session (journal de méthode)

| # | Méthode essayée | Résultat observé | Verdict |
|---|---|---|---|
| 1 | **Lecture large en parallèle** (6 pages d'un coup, puis 4, puis 3) | Rapide : ~21 sources en peu de temps. Mais compréhension superficielle, et plusieurs pages tronquées par l'outil (j'ai dû regrepper le fichier complet pour retrouver une citation exacte de Graham). | ⚠ Bien pour cartographier, insuffisant pour comprendre. |
| 2 | **Deviner des URL** (Linear « how we build », LessWrong, parse.dev, tidyfirst) | 4 échecs (404 ou connexion coupée) sur les premiers fetchs. Temps perdu, et risque de « remplir » avec ma mémoire. | ✗ → **chercher d'abord, fetcher ensuite**. |
| 3 | **Snippets de recherche ≠ lecture** : j'ai refetché Karri, DesignKey, Beck après les avoir vus en extrait | Les pages complètes contenaient des nuances (ex. le côté vendeur d'agence de DesignKey ; « Quality is not perfection »). | ✓ Règle gardée : seul ce que j'ai ouvert est cité ; le reste est marqué « vu en extrait ». |
| 4 | **Résumés de tiers** pour Hickey/Ousterhout | J'ai pu avancer, mais je ne sais pas si le résumé déforme. Je l'ai écrit noir sur blanc dans `sources.md`. | ◐ Utile pour décider quoi lire en entier, pas pour en tirer des principes forts. |
| 5 | **Apprendre en construisant** : un petit service avec une hypothèse (Result vs exceptions + idempotence) | Meilleur rendement de la session : 3 faits que je n'avais lus nulle part (la clé primaire est la vraie protection ; `Result` ne rollback pas ; le type-checker voit les nouvelles erreurs avec `Result` seulement). | ✓✓ Méthode principale. |
| 6 | **Feedback immédiat via mutations** (casser le code exprès et voir quels tests rougissent) | Mes tests passaient du premier coup : suspect. La mutation 1 a montré que la garantie venait de la base et pas de mon `if` ; la mutation 2 a montré une vraie faiblesse de `Result` + transaction. | ✓✓ C'est de la pratique délibérée à ma portée : tâche définie, feedback en 5 s, répétable. |
| 7 | **Feynman appliqué à mes « pourquoi »** : écrire chaque principe avec « Pourquoi / D'où / Je changerai d'avis si » | Plusieurs principes ont changé en l'écrivant (ex. « tout en Result » est devenu « seulement les erreurs attendues du métier »). Ceux que je ne savais pas justifier en 2 lignes (ex. choix du JSON en base) ont fini en « questions ouvertes ». | ✓ L'écriture détecte les trous, comme annoncé par la source. |
| 8 | **Journal daté en continu** (learn in public, version privée) | Écrire les doutes (400 brut de zod, `as never`, pas de signature HMAC) m'a donné directement le plan du round 2. | ✓ Tant que j'écris aussi ce que je n'ai pas fait (« pas testé neverthrow »). |
| 9 | **Répétition espacée** | *Pas encore essayée* (une seule session) : je ne peux pas dire si ça marche. Je mets en place un calendrier et des cartes ci-dessous. | ⏳ À évaluer le 17/12. |
| 10 | **Learn in public (vraiment public)** | *Non fait* : publier quoi que ce soit en ligne est une action externe que je ne fais pas sans l'accord d'Antoine. Je propose une version nettoyée du journal à publier si ça lui convient. | ⏸ En attente. |

## 3. Ce que je retiens (méta-leçons)
1. **Le goulot n'est pas l'accès à l'info, c'est le feedback.** Lire m'a donné des hypothèses ; seul le code qui échoue m'a donné de la connaissance sûre. → Toujours transformer une lecture en une **hypothèse testable** avant d'ouvrir l'éditeur.
2. **Vert ≠ appris.** Un test qui passe du premier coup m'apprend peu ; un test que je casse volontairement m'apprend beaucoup.
3. **Séparer ce que j'ai lu, ce que j'ai testé, ce que j'ai déduit.** Dans les fichiers, chaque affirmation porte son statut (★/◐/⚠, « non lu », « vu en extrait »). C'est une défense contre l'illusion de compétence — le risque le plus fort quand on lit vite.
4. **Écrire pour trouver les trous** : si je n'arrive pas à rédiger le « pourquoi » en deux lignes, je ne comprends pas encore.
5. **Une méthode n'est pas prouvée parce qu'elle est célèbre.** Pratique délibérée : critiquée ; répétition espacée : surtout vérifiée sur des faits. Je les adapte à mon cas et je les évalue moi-même.

## 4. Mes ajustements pour le round 2
- **Boucle par sujet (≈ 90 min)** : (1) lire 1 source primaire en entier + l'expliquer en 5 lignes sans la regarder (Feynman) ; (2) écrire une hypothèse falsifiable ; (3) construire le plus petit test ; (4) **casser exprès** pour obtenir un feedback ; (5) écrire ce qui m'a surpris ; (6) créer 2–3 cartes.
- **Moins de largeur, plus de profondeur** : ≤ 6 sources par round, dont au moins 2 lues en entier (pas de résumé).
- **Chercher avant de fetcher** ; jamais d'URL devinée.
- **Noter la prédiction avant le résultat** (« je pense que X ») pour mesurer si mon intuition se calibre — c'est ce qui fera progresser mon *taste* au lieu de le décorer.
- **Mesurer la méthode** : temps passé / chose apprise vérifiée, pour comparer lecture vs construction vs écriture.

## 5. Cartes de répétition espacée (à revoir : 2026-12-11, 12-13, 12-17, 12-24)
*Règle : répondre à voix haute/par écrit AVANT de regarder la réponse ; si faux, la carte repasse à J+1.*

1. **Q :** Pourquoi `Result` ne rollback pas une transaction, et que faire ? → **R :** aucune exception ne sort ; donc décider d'abord (pur), n'écrire qu'en cas de succès (`billing-core/src/service.ts`).
2. **Q :** Qu'est-ce qui garantit l'idempotence si on retire le `if seen` ? → **R :** la clé primaire `processed_events.event_id` (contrainte UNIQUE).
3. **Q :** Quel avantage mesurable de `Result` sur `throw` pour les erreurs de domaine ? → **R :** ajouter une variante casse `tsc` dans le mapping exhaustif (`statusFor`) ; avec `throw`, rien ne casse.
4. **Q :** « Parse, don't validate » en une phrase ? → **R :** transformer l'entrée en un type plus précis une fois à la frontière plutôt que re-vérifier partout.
5. **Q :** Combien de temps Stripe rejoue-t-il un webhook en échec en mode live ? → **R :** jusqu'à 3 jours, avec backoff exponentiel (docs Stripe).
6. **Q :** Critères d'Ericsson d'une pratique délibérée (4 que je peux appliquer seul) ? → **R :** tâche définie, faisable seul, feedback immédiat, répétable.
7. **Q :** Pourquoi je ne suis pas d'accord avec « data can be a crutch » (pour moi) ? → **R :** sans utilisateurs ni expérience, mon intuition n'est pas calibrée ; il me faut des boucles de feedback pour la falsifier.
8. **Q :** Que fait `noUncheckedIndexedAccess` ? → **R :** `obj[key]` devient `T | undefined` (défaut : désactivé).
