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

- **Dernière mise à jour** : 2026-12-02 12:35
- **Statut global** : en attente de validation — modifications UI non commitées
- **Branche** : `staging`
- **Dernier commit connu** : `9d4bcbe docs: ajouter les règles de travail du projet`
- **Phase 1** : en attente de lancement — aucune modification lancée
- **Phase 2** : bloquée — révocation Google (accès/API/key à clarifier ou rétablir avant reprise)
- **Modification en cours** : aucune

---

## 🔄 En cours

(vide)

---

## ✅ Terminé

- 2026-12-02 12:15 — Création de `PROGRESS.md` à la racine du projet avec l'état initial : Phase 1 en attente de lancement, Phase 2 bloquée par la révocation Google.
- 2026-12-02 12:15 — Vérification que `PROGRESS.md` n'est pas exclu par `.gitignore` ; le fichier est destiné à être commité sur Git.
- 2026-12-02 12:22 — Création de `AGENTS.md` à la racine avec les règles permanentes fournies et les conventions du projet : stack, structure, données, UI/accessibilité, performance/PWA, validation et dette technique connue.
- 2026-12-02 12:22 — Commit `9d4bcbe docs: ajouter les règles de travail du projet` sur `staging`, incluant `AGENTS.md` et la mise à jour de `PROGRESS.md`.
- 2026-12-02 12:35 — Ajustement UI de l’accueil : suppression du padding bas du `body` et réduction du haut de `.map-section`, ajout du bloc centré `.home-transition` (« Tivaouane, à portée de main » + sous-texte), remplacement du message technique Google Maps par « Chargement de la carte… » / « Carte en cours d’initialisation. ». `npm run build` réussi.

---

## 🕐 Prochaine action immédiate

- Montrer le diff et le code à l’utilisateur et attendre sa validation.
- Après validation : commiter les modifications UI sur `staging`.
- Lancer la Phase 1 après confirmation de l'utilisateur.
- Ne pas démarrer la Phase 2 tant que le blocage lié à la révocation Google n'est pas levé.

---

## 📝 Historique des sessions

- 2026-12-02 12:15 — Initialisation du suivi permanent : création et commit de `PROGRESS.md` sur `staging`. État enregistré : Phase 1 en attente de lancement ; Phase 2 bloquée par la révocation Google.
- 2026-12-02 12:22 — Création de `AGENTS.md` et mise à jour de `PROGRESS.md`. Règles permanentes et conventions du projet documentées et commitées sur `staging` (`9d4bcbe`).
- 2026-12-02 12:35 — Ajustement UI de l’accueil (espace hero/carte, texte de transition, message neutre de chargement) et build réussi. Modifications non commitées, en attente de validation.
