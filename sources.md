# Sources — ce que j'ai vraiment lu

Règle : je ne liste que ce que j'ai **fetché et lu** pendant la session du 2026-12-10. Les extraits de recherche web (snippets) ne comptent pas comme lus : si un snippet m'a intéressé, j'ai ensuite ouvert la page. Les citations entre guillemets sont copiées de la page fetchée.
Légende fiabilité : ★ source primaire de l'auteur · ◐ résumé/tiers · ⚠ contenu avec un produit à vendre (lire avec méfiance).

## Goût / design / qualité

1. ★ Paul Graham — *Taste for Makers* (2002) — https://www.paulgraham.com/taste.html
   « Good design is simple. » / « Good design is redesign. » / « The recipe for great work is: very exacting taste, plus the ability to gratify it. » Takeaway : le goût n'est pas « subjectif » ; il se développe, surtout en repérant la laideur (« it's easier to see ugliness than to imagine beauty »).
2. ★ Paul Graham — *Be Good* (2008) — https://www.paulgraham.com/good.html
   Lu (partiellement relu) : « Make something people want. » Takeaway : bon rappel de la boussole produit, mais surtout une histoire sur Craigslist/Google ; peu actionnable en code. Je le garde comme contexte, pas comme source d'un principe.
3. ★ Linear — *Principles & Practices* (Linear Method) — https://linear.app/method/introduction
   « Simple first, then powerful », « Decide and move on », « Scope issues to be as small as possible », « Measure progress with actual work » (montrer le diff). Takeaway : un process = quelques principes courts, pas un framework.
4. ◐ Tech Report — *Karri Saarinen's 10 rules for crafting products that stand out* — https://techreport.ngo/engineering/karri-saarinen-s-10-rules-for-crafting-products-that-stand-out/
   « The simplest way to increase quality is to reduce scope. » / « Quality is not perfection. » / « Data can be a crutch. » Takeaway : la qualité vient du périmètre réduit. Je ne suis PAS d'accord avec la règle 10 pour moi (voir manifeste).
5. ★ Kent Beck — *Change* (Tidy First?, 2021) — https://newsletter.kentbeck.com/p/change
   « We design software, then, to reduce the cost to understand the behavior of the current system and safely modify that behavior. » + coût(changement) = comprendre + modifier + valider + déployer. Takeaway : le design se juge au coût du prochain changement.

## Simplicité / design logiciel

6. ◐ InfoQ — Rich Hickey, *Simple Made Easy* (notes + minutage, pas la vidéo) — https://www.infoq.com/presentations/Simple-Made-Easy/
   Note honnête : j'ai lu le **résumé InfoQ**, pas regardé/transcrit la conférence. D'après ces notes : simple ≠ facile ; simple = « une seule torsion » (non entremêlé) ; les outils de fiabilité (tests, types) sont utiles mais « secondary », ils n'imposent pas la simplicité. À regarder en vrai au round 2.
7. ◐ Bitlyst (M. Fallahnejad, 13 nov. 2026) — *A Philosophy of Software Design Summary* — https://bitlyst.blog/p/a-philosophy-of-software-design-book-summary
   Résumé d'Ousterhout (je n'ai pas lu le livre) : complexité = ce qui rend le code dur à changer ; modules profonds (petite interface, beaucoup de fonctionnalité) ; « define errors out of existence » ; critique : Ousterhout vs Clean Code (longueur des fonctions, commentaires, TDD). Takeaway utilisé directement dans l'expérience (annulation idempotente).
8. ★ Dan McKinley — *Choose Boring Technology* (version conférence) — https://boringtechnology.club/
   « Happiness comes from shipping stuff. » ; maîtriser peu d'outils ; la nouvelle techno n'est pas meilleure, on ne connaît juste pas encore ses défauts ; un process d'ajout de techno qui passe par des discussions humaines.
9. ★ Alexis King (lexi-lambda) — *Parse, don't validate* (2019) — https://lexi-lambda.github.io/blog/2019/11/05/parse-don-t-validate/
   « Parse, don't validate. » Takeaway : transformer l'entrée en un type plus précis une fois à la frontière, plutôt que re-vérifier partout ; rendre les fonctions totales (Haskell, mais l'idée se transpose à TS+zod).

## TypeScript

10. ★ Total TypeScript (Matt Pocock) — tip *noUncheckedIndexedAccess* — https://www.totaltypescript.com/tips/make-accessing-objects-safer-by-enabling-nouncheckedindexedaccess-in-tsconfig
    Défaut `false` ; l'activer rend `obj[key]` possiblement `undefined`. Je l'ai activé dans mon tsconfig (dans mon test aléatoire j'ai dû écrire un `!` explicite sur `types[i]`, ce qui montre le coût réel : un peu de bruit pour une vraie sûreté).
11. ★ Zod docs — https://zod.dev/
    Zod 4 stable ; exige `"strict": true` ; `schema.parse(untrusted)` renvoie une donnée typée. Takeaway : schéma = source de vérité du type (`z.infer`).
12. ★ Hono — docs d'accueil (https://hono.dev/docs/) et guide RPC (https://hono.dev/docs/guides/rpc)
    Web Standards, multi-runtime ; RPC : `export type AppType = typeof app` + client `hc<AppType>` = types partagés sans codegen. Précision lue dans la doc : un handler qui renvoie une chaîne `.then()` perd son type de réponse ; préférer async/await.
13. ★ Drizzle ORM — *Why Drizzle?* — https://orm.drizzle.team/docs/overview
    « If you know SQL, you know Drizzle. » ORM « SQL-like », 0 dépendance. À mettre en regard de Hickey (qui range « ORM » côté complexe, d'après les notes InfoQ).

## SaaS 2026 / paiements

14. ★ Stripe — *Designing robust and predictable APIs with idempotency* (B. Leach, 2017) — https://stripe.com/blog/idempotency
    Idempotence = appels répétables avec effets de bord « only once » ; clé d'idempotence ; backoff exponentiel + jitter. Utilisé directement (rejeu d'événements).
15. ★ Stripe — *APIs as infrastructure: future-proofing Stripe with versioning* (2017) — https://stripe.com/blog/api-versioning
    « Fields that were present before should stay present » ; versions datées ; une API est un contrat. Takeaway : la forme des erreurs aussi est un contrat.
16. ★ Stripe Docs — *Using webhooks with subscriptions* — https://docs.stripe.com/billing/subscriptions/webhooks
    En live, Stripe réessaie un webhook en échec jusqu'à 3 jours avec backoff exponentiel ; événements `customer.subscription.*`. Takeaway : mon handler DOIT supporter rejeu + désordre.
17. ⚠ DesignKey Studio — *Building a SaaS on Next.js: 2026 Walkthrough* (juin 2026) — https://www.designkey.studio/post/building-saas-on-nextjs-walkthrough
    Stack « convergée » : Next.js 16, Postgres (Supabase/Neon), Drizzle, Clerk, Stripe, Resend, Vercel ; RLS pour la multi-tenance ; « Webhooks remain the hardest part. Not the code - the idempotency, the retry handling, and the failure modes. » ⚠ Agence qui vend du service : je retiens la partie webhooks (corroborée par Stripe), je reste prudent sur « Deploy on Vercel unless… ».

## Méta-apprentissage (ajout demandé)

18. ◐ Farnam Street — *The Feynman Technique* — https://fs.blog/feynman-technique/
    4 étapes : cartographier ce qu'on sait, expliquer à un enfant de 12 ans, relire/raffiner, tester en enseignant et archiver. « If you can't explain it simply, you don't understand it. » L'écriture révèle les trous.
19. ★ swyx — *Learn In Public* (2018) — https://www.swyx.io/learn-in-public
    Créer du « learning exhaust » (billets, cheatsheets…) ; « make the thing you wish you had found when you were learning » ; le principal bénéficiaire est « future you ».
20. ◐ Wikipedia — *Spaced repetition* — https://en.wikipedia.org/wiki/Spaced_repetition
    Ebbinghaus (courbe d'oubli, années 1880), intervalles croissants, effet de test ; surtout étudié sur des faits/vocabulaire (un peu étendu aux maths). Limite : peu étudié pour des compétences complexes comme concevoir un système.
21. ◐ Wikipedia — *Practice (learning method)*, section Deliberate practice — https://en.wikipedia.org/wiki/Practice_(learning_method)
    Critères d'Ericsson : tâche bien définie, faisable seul, **feedback immédiat**, répétable, conçue par un enseignant (sans ce dernier critère = « purposeful practice »). Nuance importante : méta-analyses et critiques disent que c'est nécessaire mais pas suffisant (corrélation ~0,40 avec la performance dans une méta-analyse citée).

## Tentés mais non lus (pour ne pas faire semblant)
- linear.app/now/how-we-build-at-linear → 404 (URL devinée).
- LessWrong summary APOSD → 404 (URL devinée).
- parse.dev / tidyfirst.substack.com/p/tidy-first → échec/404. (J'ai pris l'article « Change » de Beck via newsletter.kentbeck.com après recherche.)
- Livre d'Ousterhout, vidéo de Hickey, livre de Beck : **pas lus** (seulement résumés de tiers pour les deux premiers).
