# Journal des corrections — Pharma Tiv

Document récapitulatif de l'ensemble des erreurs/problèmes corrigés, de leur cause et de la
solution appliquée. À tenir à jour au fil des interventions.

- Projet : Pharma Tiv (Vite + React + PWA, hébergement prévu sur Vercel)
- Dernière mise à jour : décembre 2026

---

## 1. Format mobile / affichage

| # | Problème | Cause | Correction | Fichier(s) |
|---|----------|-------|------------|------------|
| 1.1 | Pages légales non stylées (texte brut sous le header) | Classes `.legal-*` utilisées mais jamais définies dans le CSS | Ajout d'un bloc complet `.legal-page/.legal-container/.legal-back/.legal-title/.legal-intro/.legal-section/.legal-update` (responsive, padding, largeur max, `padding-top` header) | `src/styles.css` |
| 1.2 | En-tête sous l'encoche / barre d'état (PWA iOS `standalone`) | `viewport-fit=cover` mais aucune gestion de `safe-area-inset-top` | Variable `--header-total = calc(--header-h + env(safe-area-inset-top))` appliquée à `.topbar` (hauteur + padding-top), `.screen`, `.urgences-page`, `.legal-page` | `src/styles.css` |
| 1.3 | Carte Google « greedy » bloquait le scroll tactile | `gestureHandling="greedy"` capture le geste vertical | Passage à `gestureHandling="cooperative"` | `src/components/MapCanvas.jsx` |
| 1.4 | Carte hors du cadre mobile sur tablette/paysage | `.map-section` placée hors de `.screen` (max 430/800px) | Déplacement de `.map-section` **à l'intérieur** de `.screen` | `src/pages/Home.jsx` |
| 1.5 | Hero serré/chevauchement sur très petits écrans | Dimensions fixes (avatar 104px, contenu à `left:132px`) | Breakpoint `@media (max-width:380px)` : avatar réduit, `left` ajusté, paddings/fontes compactés, `map-points` en 1 colonne | `src/styles.css` |
| 1.6 | Cibles tactiles < 44px | `.dot-btn` 24px, contrôles 34px | `.dot-btn` 44×44, `.map-controls button` 44px, `.install-btn` 44px sur mobile | `src/styles.css` |
| 1.7 | Bouton « Installer » cassé sur iPhone | Dépend de `beforeinstallprompt` (jamais émis par iOS Safari) → bouton toujours désactivé | Détection iOS + panneau d'instructions (Partager → écran d'accueil), bouton masqué si déjà installé (`standalone`) | `src/components/Header.jsx`, `src/styles.css` |
| 1.8 | Intégration PWA iOS incomplète | Absence de métas Apple | Ajout `mobile-web-app-capable`, `apple-mobile-web-app-capable`, `apple-mobile-web-app-status-bar-style`, `apple-mobile-web-app-title` | `index.html` |
| 1.9 | Nav flottante pouvait recouvrir le contenu | `.body` ne réservait que 24px | `padding-bottom` incluant `--bottom-nav-space` + safe-area | `src/styles.css` |
| 1.10 | Risque de scroll horizontal parasite | Pas de garde-fou | `overflow-x: hidden` sur `body` | `src/styles.css` |

---

## 2. Sécurité / clés visibles

| # | Problème | Correction | Fichier(s) |
|---|----------|------------|------------|
| 2.1 | Aucun en-tête de sécurité HTTP | Ajout `X-Content-Type-Options`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, `Strict-Transport-Security` | `vercel.json` |
| 2.2 | Pas de CSP | Ajout d'une **`Content-Security-Policy-Report-Only`** (autorisant Google Maps), à basculer en `Content-Security-Policy` après validation en production | `vercel.json` |
| 2.3 | Clé Google Maps exposée dans le bundle **initial** | Refactor carte en chunk lazy : la clé n'est plus dans le JS initial (reste publique à l'ouverture de la carte, comportement normal Maps JS API) | `src/components/MapCanvas.jsx`, `src/pages/Home.jsx`, `vite.config.js` |
| 2.4 | `.env.example` incomplet (préparation Supabase) | Ajout des placeholders vides `VITE_SUPABASE_URL` / `VITE_SUPABASE_ANON_KEY` | `.env.example` |
| 2.5 | `vite-dev.log` non ignoré | Ajout au `.gitignore` | `.gitignore` |

> Rappel (action manuelle, hors code) : restreindre la clé Google Maps dans Google Cloud Console
> (restriction « HTTP referrers » sur les domaines + API « Maps JavaScript » uniquement).

---

## 3. Performance / fluidité

| # | Problème | Correction | Fichier(s) |
|---|----------|------------|------------|
| 3.1 | Librairie Google Maps chargée dès le premier écran | Extraction dans `MapCanvas.jsx`, `React.lazy` + `Suspense`, montage seulement à l'entrée dans le viewport (`IntersectionObserver`), `focus` exposé via `forwardRef`/`useImperativeHandle` | `src/components/MapCanvas.jsx`, `src/pages/Home.jsx` |
| 3.2 | Pas de découpage vendor | `manualChunks` (React / maps) | `vite.config.js` |
| 3.3 | `avatar.png` 232 KB affiché ~104px | Conversion WebP **pleine résolution** 265×900, alpha, q≈90 → 47.5 KB ; `width/height/decoding="async"` | `src/assets/avatar.webp`, `src/pages/Home.jsx` |
| 3.4 | Photo hôpital lourde, chargée sans lazy | Conversion WebP q85 + `loading="lazy"`, `decoding="async"`, dimensions | `src/assets/hopital-tivaouane.webp`, `src/pages/Urgences.jsx` |
| 3.5 | Polices : subsets inutiles (latin-ext, vietnamien) + duplication base64 | Imports limités au **latin** (`plus-jakarta-sans/latin-{500,700,800}`, `outfit/latin-900`) | `src/main.jsx`, `src/styles.css` |
| 3.6 | `onScroll` du carrousel non throttlé | Throttle via `requestAnimationFrame` | `src/pages/Home.jsx` |
| 3.7 | Header re-render chaque seconde (horloge) | Extraction d'un composant `<LiveClock />` isolé | `src/components/Header.jsx` |
| 3.8 | Scroll de changement de page ignore `prefers-reduced-motion` | `behavior:'auto'` si mouvement réduit | `src/App.jsx` |
| 3.9 | Animation alerte non désactivée en mouvement réduit | Ajout `.urgent-icon` au bloc `prefers-reduced-motion` | `src/styles.css` |

---

## 4. Préparation données (Supabase) — sans activer

| # | Élément | Détail | Fichier(s) |
|---|---------|--------|------------|
| 4.1 | `IS_DEMO` centralisé | Bascule unique du mode démonstration (actuellement `true`) | `src/config.js` |
| 4.2 | Couche d'accès unique | `getGuardPharmacies()` = seul point de branchement ; renvoie la démo aujourd'hui, bloc `TODO Supabase` commenté + JSDoc `Pharmacy` | `src/services/pharmacies.js` |
| 4.3 | Hook de chargement | `usePharmacies()` → `{ pharmacies, loading, error }`, init démo (pas d'écran vide) | `src/hooks/usePharmacies.js` |
| 4.4 | Données renommées | `pharmacies` → `demoPharmacies` | `src/data/pharmacie.js` |
| 4.5 | Bandeaux « démonstration » | Avertissement données non officielles piloté par `IS_DEMO` | `src/pages/Home.jsx`, `src/pages/Urgences.jsx`, `src/styles.css` |
| 4.6 | Bandeau Home + clamp index | `active` réinitialisé si la liste change | `src/pages/Home.jsx` |

> Branchement futur : `npm i @supabase/supabase-js`, renseigner les variables d'env, implémenter le
> `TODO` de `src/services/pharmacies.js`, passer `IS_DEMO = false`. Ne jamais exposer la clé
> `service_role` côté client ; activer la RLS.

---

## 5. Erreurs rencontrées pendant la mise en œuvre (et résolution)

| # | Erreur | Cause | Résolution |
|---|--------|-------|------------|
| 5.1 | `TypeError: fetch failed / unknown scheme` | `@squoosh/cli` incompatible avec Node 24 (chargement WASM) | Remplacement par `sharp` via `npx sharp-cli` (one-off, aucune dépendance ajoutée au projet) |
| 5.2 | `TypeError: manualChunks is not a function` | Vite 8 utilise Rolldown, qui n'accepte pas la forme objet `manualChunks` | Réécriture en **fonction** `manualChunks(id)` avec normalisation des chemins |
| 5.3 | `System.Drawing` échoue sur les `.webp` | GDI+ ne gère pas le WebP | Vérification du WebP par lecture directe de l'en-tête RIFF/VP8X (alpha confirmé) |

---

## 6. Gains mesurés (après corrections)

| Métrique | Avant | Après |
|---|---|---|
| JS initial (gzip) | 92.5 KB | ~75 KB |
| Librairie Maps | dans le bundle initial | chunk `maps` 60 KB différé |
| CSS | 35.1 KB | 21.3 KB |
| Avatar | 232.7 KB (PNG) | 47.5 KB (WebP, full-res) |
| Photo hôpital | 117.5 KB (JPG) | 80.5 KB (WebP) |
| Precache PWA | 666 KiB / 27 entrées | 373 KiB / 23 entrées |
| `dist/` total | 936.8 KB | 579.7 KB |
| Clé Maps dans le bundle initial | oui | non (chunk lazy uniquement) |

---

## 7. Vérifications effectuées

- `npm run build` : succès, chunk `maps` séparé, tailles conformes au tableau ci-dessus.
- WebP : dimensions et canal alpha vérifiés (avatar `VP8X alpha=True`).
- Emplacement de la clé : présente uniquement dans le chunk lazy `MapCanvas`.

## 8. Actions manuelles restantes (hors code)

1. Restreindre la clé Google Maps (referrers + API) dans Cloud Console.
2. Déployer sur Vercel, contrôler la CSP `Report-Only` (aucune violation bloquante), puis la durcir
   en `Content-Security-Policy`.
3. Contrôle visuel mobile : `npm run preview` (360p, 390p, paysage) + parcours carte/géolocalisation.
4. Brancher Supabase avant toute publication publique (les données actuelles sont fictives).
