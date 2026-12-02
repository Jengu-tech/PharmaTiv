# AGENTS.md — Règles de travail PharmaTiv

> Règles permanentes du projet, lues au début de chaque session et appliquées à toute modification.
> `AGENTS.md` décrit les règles (permanent) ; `PROGRESS.md` décrit l'état d'avancement (temporaire).
> En cas de doute ou de conflit entre deux règles, demander confirmation avant d'agir.

## 🛠️ Règles techniques
- Utiliser var(--...) pour toutes les couleurs, jamais de hex codé en dur
- Vérifier les versions (React, dépendances) AVANT toute installation
- Ne jamais installer une dépendance sans me demander confirmation
- Vérifier la compatibilité avant d'ajouter un paquet
- Privilégier les classes CSS existantes ; les styles inline restent réservés aux valeurs dynamiques (positions, dimensions calculées)
- Centraliser les valeurs partagées dans `src/config.js` ou des constantes locales explicites
- Pour le manifest PWA et les options hors CSS, centraliser les couleurs dans une constante plutôt que de les dupliquer

## 🔒 Règles sécurité
- JAMAIS de secret dans le code (clé API, mot de passe, token)
- Lire .env sans afficher les valeurs dans le terminal
- Si un secret apparaît dans un fichier, m'alerter IMMÉDIATEMENT
- Ne jamais commiter .env (vérifier .gitignore à chaque git add)
- Ne jamais afficher le contenu de `.env` ; si une vérification est nécessaire, inspecter uniquement les noms de variables et masquer les valeurs
- Utiliser exclusivement des variables `VITE_*` côté client, en sachant qu'elles sont publiques dans le bundle
- Ne jamais exposer une clé `service_role` Supabase côté client ; la RLS est obligatoire avant tout branchement réel
- Conserver `.env.example` à jour avec des placeholders vides, jamais de vraie valeur

## 🌿 Règles Git
- JAMAIS de push direct sur main
- Workflow : feature/* → staging → main
- Messages de commit en français : "type: description courte"
- Toujours git status avant git add
- Toujours me montrer le diff avant un commit
- Ne pas pousser sans demande explicite
- Types de commit utilisés : `feat`, `fix`, `docs`, `chore`, `refactor`, `perf`, `style`, `test`
- Ne stager que les fichiers concernés ; ne jamais ajouter `.env`, `dist/` ou `node_modules/`

## 📝 Règles workflow
- Maintenir PROGRESS.md à jour AVANT et APRÈS chaque modif
- Demander confirmation avant toute action destructive
  (suppression, --force, rm -rf)
- Ne pas lancer npm run dev sans me prévenir
- Lister les fichiers touchés à la fin de chaque tâche
- Lire `AGENTS.md` et `PROGRESS.md` au début de chaque session
- Si « PAUSE » : terminer proprement, mettre `PROGRESS.md` à jour, commiter `chore: pause — [résumé]`, puis confirmer que la session peut être fermée
- Si « LIS PROGRESS.md ET REPREND » : résumer l'état en 3-4 lignes et demander confirmation avant de reprendre
- Fin de tâche : résumé en 3 lignes maximum, avec les fichiers touchés

## 🎨 Règles React/Vite
- Pas de console.log dans le code final
- Pas de process.env (utiliser import.meta.env)
- Composants fonctionnels + hooks uniquement
- Un fichier = un composant principal
- Les petits sous-composants privés (icônes, helpers d'affichage) peuvent rester dans le fichier du composant principal
- Utiliser les exports par défaut pour les pages/composants et les exports nommés pour les hooks/services/utilitaires
- Inclure l'extension dans les imports relatifs (`./Header.jsx`, `../hooks/usePharmacies.js`), comme dans le code existant
- Aucun nouveau gestionnaire d'état global sans validation ; l'état local et les hooks personnalisés suffisent pour l'instant
- Toute nouvelle bibliothèque doit être justifiée, compatible avec React 19 / Vite 8, et validée avant installation

## 🚀 Règles déploiement
- npm run build doit passer avant tout push
- Vérifier les variables d'environnement Vercel avant de déployer
- Ne pas déployer sur main sans avoir testé sur staging
- Ne pas modifier les en-têtes de sécurité de `vercel.json` sans vérifier la compatibilité avec Leaflet, OpenStreetMap et la carte
- La CSP est actuellement en `Content-Security-Policy-Report-Only` ; ne la passer en mode bloquant qu'après validation en production

## 📚 Comment me répondre
- Français, ton direct, sans jargon inutile
- Quand tu proposes plusieurs options : tableau comparatif + recommandation
- Quand tu as fini une tâche : résumé en 3 lignes max
- Quand tu es bloqué : dire clairement ce qui bloque et me poser UNE question

## 🧩 Conventions du projet

### Stack et structure
- React 19.3.1, Vite 8.4, `@vitejs/plugin-react` 6.3, `vite-plugin-pwa` 2.0, `leaflet` 1.9.4, `react-leaflet` 5.0.0
- `src/pages/` : pages principales (`Home`, `Urgences`, pages légales)
- `src/components/` : composants réutilisables (`Header`, `Footer`, `MapCanvas`)
- `src/hooks/` : hooks personnalisés (`usePharmacies`)
- `src/services/` : accès aux données (`getGuardPharmacies`)
- `src/data/` : données de démonstration (`demoPharmacies`)
- `src/config.js` : bascule globale `IS_DEMO`
- `src/i18n.js` : libellés français/wolof
- `src/styles.css` : styles globaux, variables CSS et media queries

### Données et architecture
- `getGuardPharmacies()` est l'unique point d'accès aux pharmacies ; ne pas appeler Supabase directement depuis les composants
- Le contrat `Pharmacy` est documenté en JSDoc dans `src/services/pharmacies.js` ; le respecter pour toute nouvelle source
- `IS_DEMO = true` tant que Supabase n'est pas branché ; les bandeaux de démonstration sont pilotés par cette valeur
- Ne pas remplacer les données fictives par des données réelles sans validation et sans mise à jour de `PROGRESS.md`
- Garder la séparation pages / composants / hooks / services / données

### UI, accessibilité et mobile
- Approche mobile-first, écran centré limité à 430 px sur grand écran
- Respecter les zones sûres iOS (`env(safe-area-inset-*)`) et le header fixe
- Cibles tactiles d'au moins 44×44 px quand c'est possible
- Maintenir les attributs d'accessibilité existants (`aria-label`, `aria-current`, `role`, focus visible)
- Respecter `prefers-reduced-motion` pour les animations et les défilements
- Textes d'interface en français ; le wolof doit rester validé avant publication

### Performance et PWA
- La carte Leaflet doit rester chargée en lazy loading et montée seulement à l'entrée dans le viewport
- Utiliser des images WebP avec dimensions explicites, `loading="lazy"` et `decoding="async"` quand pertinent
- Limiter les polices Fontsource aux subsets réellement utilisés (latin)
- Préserver le découpage Vite `react` / `maps` dans `manualChunks`
- Ne pas alourdir le precache PWA sans vérifier la taille finale

### Validation disponible
- Scripts actuels : `npm run dev`, `npm run build`, `npm run preview`
- Aucun script de lint ou de typecheck n'est configuré à ce jour
- Validation minimale avant commit : `npm run build`
- Pour un contrôle visuel : `npm run preview` (mobile 360 px, 390 px et paysage), après accord pour lancer un serveur

### Dette technique connue
- Des couleurs hex restent présentes dans `src/styles.css`, `Header.jsx` et `vite.config.js` ; toute nouvelle modification doit utiliser les variables CSS ou des constantes, et la tokenisation complète fera l'objet d'une tâche dédiée
- La source Supabase est préparée mais non active
- La CSP est en mode `Report-Only` et doit être durcie après validation en production
- La carte utilise Leaflet + OpenStreetMap sans clé API ; l'ancienne configuration Google Maps est conservée hors build dans `.env.disabled`, qui doit rester ignoré par Git
