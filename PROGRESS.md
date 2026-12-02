# PROGRESS.md — Suivi de progression Pharma Tiv

> Fichier de suivi permanent à maintenir à la racine du projet.
> Il doit être mis à jour **avant chaque modification**, puis après derrière chaque modification.
> Il doit rester commité sur Git pour servir de sauvegarde entre les machines et les sessions.

## 📌 Règles permanentes

1. Avant chaque modification :
   - mettre à jour « État actuel » avec la date et le statut « en cours » ;
   - décrire dans « 🔄 En cours » ce qui va être fait et pourquoi ;
   - mettre à jour « 🕐 Prochaine action immédiate ».
2. Après la modification :
   - mettre à jour « ✅ Terminé » ;
   - vider « 🔄 En cours » ;
   - mettre à jour « 🕐 Prochaine action immédiate ».
3. Si l'utilisateur dit « PAUSE » :
   - terminer proprement la modification en cours ;
   - mettre à jour PROGRESS.md avec l'état exact ;
   - faire un commit git : `chore: pause — [résumé de l'état]` ;
   - confirmer que la session peut être fermée.
4. Si l'utilisateur dit « LIS PROGRESS.md ET REPREND » :
   - lire PROGRESS.md ;
   - résumer en 3-4 lignes : où on en est, ce qui est bloqué, la prochaine action ;
   - demander confirmation avant de reprendre.

---

## État actuel

- **Dernière mise à jour** : 2026-12-02 15:24
- **Statut global** : v1.0 déployée en production — projet clôturé
- **Branche** : `main` (production)
- **Dernier commit connu** : commit de clôture v1.0 — voir `git log -1`
- **Phase 1** : ✅ TERMINÉE — migration Google Maps vers Leaflet/OpenStreetMap
- **Phase 2** : ✅ TERMINÉE — migration validée et déployée ; révocation Google non bloquante
- **Phase 3** : ✅ TERMINÉE — page Urgences finalisée (accordéons, suppression Police)
- **Production v1.0** : ✅ EN LIGNE
- **Modification en cours** : aucune — projet clôturé

---

## 🔄 En cours

Aucune — projet clôturé, v1.0 en production.

---

## ✅ Terminé

- 2026-12-02 12:15 — Création de `PROGRESS.md` à la racine du projet avec l'état initial : Phase 1 en attente de lancement, Phase 2 bloquée par la révocation Google.
- 2026-12-02 12:15 — Vérification que `PROGRESS.md` n'est pas exclu par `.gitignore` ; le fichier est destiné à être commité sur Git.
- 2026-12-02 12:22 — Création de `AGENTS.md` à la racine avec les règles permanentes fournies et les conventions du projet : stack, structure, données, UI/accessibilité, performance/PWA, validation et dette technique connue.
- 2026-12-02 12:22 — Commit `9d4bcbe docs: ajouter les règles de travail du projet` sur `staging`, incluant `AGENTS.md` et la mise à jour de `PROGRESS.md`.
- 2026-12-02 12:35 — Ajustement UI de l’accueil : suppression du padding bas du `body` et réduction du haut de `.map-section`, ajout du bloc centré `.home-transition` (« Tivaouane, à portée de main » + sous-texte), remplacement du message technique Google Maps par « Chargement de la carte… » / « Carte en cours d’initialisation. ». `npm run build` réussi.
- 2026-12-02 13:09 — Commit `3975028 fix: ajuster l’espace entre l’accueil et la carte` sur `staging` après validation utilisateur.
- 2026-12-02 13:14 — Phase 1 appliquée : `react-leaflet@5.0.0` + `leaflet@1.9.4` installés, `@vis.gl/react-google-maps` retiré, `MapCanvas` réécrit pour Leaflet/OpenStreetMap, icônes de carte en CSS avec `--green-dark`, `--blue` et `--white`, chunk `maps` ajusté. Sécurité : `.env` renommé `.env.disabled`, `.gitignore` renforcé, `.env.example` nettoyé. CSP `vercel.json` mise à jour pour OpenStreetMap et `AGENTS.md` aligné sur Leaflet. `npm run build` réussi ; plus aucune référence Google Maps dans `dist`. Modifications non commitées, en attente de validation.
- 2026-12-02 13:19 — Contrôles finaux OK : `.env` restauré physiquement à la racine et ignoré par Git ; rebuild réussi ; grep `AIza` + `VITE_GOOGLE_MAPS_API_KEY` dans `dist/` = 0 résultat ; dette npm ajoutée dans `PROGRESS.md`. Phase 1 prête pour commit.
- 2026-12-02 13:19 — Commit `4424bfc feat: migration Google Maps vers Leaflet (Phase 1)` sur `staging`.
- 2026-12-02 13:47 — Carte Leaflet fiabilisée : boucle de `<Marker>` avec `<Popup>` pour les pharmacies, repères et position utilisateur ; icônes PNG Leaflet pour hôpital/gare/zawiya ; `.user-pin` bleu ; anneau et `zIndexOffset` sur la pharmacie active ; recentrage conservé via `useImperativeHandle`. `npm run build` réussi. Tests navigateur dev/preview : 5 marqueurs, clic « Pharmacie Baol » et « Gare » déplace la carte, géolocalisation affiche le pin bleu, popup OK.
- 2026-12-02 14:36 — Page Urgences : suppression du bloc « Services de secours d’urgence » (contenait uniquement Police Centrale), puis première approche avec boutons et modale, remplacée à 14:55 par des accordéons.
- 2026-12-02 14:55 — Fiches de premiers secours transformées en accordéons : titres cliquables, chevron animé, `aria-expanded`/`aria-controls`, contenu replié avec transition `max-height`, une seule fiche ouverte à la fois. Tokens `--red`, `--red-dark`, `--red-light` conservés. `npm run build` réussi ; tests navigateur : bloc Police absent, 3 accordéons fermés par défaut, ouverture/fermeture, bascule entre fiches et contenu accessible OK.
- 2026-12-02 15:15 — Validation utilisateur reçue ; commit `17d22b8 feat: accordéons pour les premiers secours et suppression du bloc Police` sur `staging`.
- 2026-12-02 15:24 — Clôture v1.0 : toutes les phases terminées, application déployée en production sur `main`.

---

## 🕐 Prochaine action immédiate

- Aucune action bloquante : v1.0 est en production.
- Priorité de maintenance : corriger les 4 vulnérabilités npm signalées par `npm audit`.
- Planifier la v1.1 à partir de la section « Maintenance future ».

---

## 🔧 Maintenance future

### Dette technique
- Corriger les 4 vulnérabilités modérées signalées par `npm audit` (sans `npm audit fix --force`).
- Ajouter les scripts `lint` et `typecheck` absents, puis les intégrer à une CI.
- Passer la CSP de `Content-Security-Policy-Report-Only` à un mode bloquant après validation en production.
- Ajouter une couverture de tests automatisés (unitaire, composants, E2E).

### Améliorations envisagées (v1.1+)
- Brancher Supabase avec RLS et remplacer les données de démonstration par les données officielles.
- Compléter et vérifier les informations des pharmacies de garde, centres de santé et hôpital.
- Faire valider les libellés wolof par un locuteur natif avant publication.
- Réaliser un audit d’accessibilité complet (clavier, contraste, lecteurs d’écran, mobile).
- Mettre en place un suivi d’erreurs et des métriques respectueuses de la vie privée.
- Améliorer la stratégie de cache/PWA et les performances de chargement de la carte.

---

## 📝 Historique des sessions

- 2026-12-02 12:15 — Initialisation du suivi permanent : création et commit de `PROGRESS.md` sur `staging`. État enregistré : Phase 1 en attente de lancement ; Phase 2 bloquée par la révocation Google.
- 2026-12-02 12:22 — Création de `AGENTS.md` et mise à jour de `PROGRESS.md`. Règles permanentes et conventions du projet documentées et commitées sur `staging` (`9d4bcbe`).
- 2026-12-02 12:35 — Ajustement UI de l’accueil (espace hero/carte, texte de transition, message neutre de chargement) et build réussi. Modifications validées puis commitées.
- 2026-12-02 13:14 — Phase 1 appliquée : migration Leaflet, sécurité `.env.disabled`, variables CSS, CSP OpenStreetMap et build réussi. Modifications non commitées, en attente de validation.
- 2026-12-02 13:19 — Contrôles finaux Phase 1 : `.env` restauré à la racine, grep `dist/` = 0, dette npm consignée. Commit `4424bfc` effectué sur `staging`.
- 2026-12-02 13:47 — Correction carte : marqueurs, popups et recentrage fiabilisés et testés en dev et preview. Build OK ; modifications en attente de validation utilisateur.
- 2026-12-02 14:36 — Urgences : bloc Police supprimé et première approche modale mise en place, puis remplacée par des accordéons.
- 2026-12-02 14:55 — Urgences : fiches de premiers secours en accordéons accessibles, build et tests navigateur OK ; modifications en attente de validation utilisateur.
- 2026-12-02 15:15 — Validation utilisateur et commit `17d22b8` sur `staging`.
- 2026-12-02 15:24 — Clôture du projet v1.0 : application en production sur `main` ; dette npm et pistes d’amélioration documentées dans « Maintenance future ».
