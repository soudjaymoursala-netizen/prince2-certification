# Révision PRINCE2 7 Foundation (FR)

Application web statique (un seul fichier `index.html`) pour préparer la certification PRINCE2 Project Management Foundation (version 7).

- 12 cours (vue d’ensemble, 7 principes, personnes et contexte, 7 pratiques, 7 processus, produits de management)
- Fiches de synthèse avec pièges d’examen et 20 moyens mnémotechniques
- 82 flashcards avec répétition espacée (Leitner, 5 boîtes)
- 111 questions originales : quiz par thème avec explications, examen blanc 60 questions / 60 min / 36 pour réussir, reprise après fermeture
- Suivi de progression : score projeté, maîtrise par thème, points faibles, historique, série de jours
- Connexion identifiant + mot de passe (local au navigateur, mot de passe haché SHA-256), export/import de la progression

## Publier sur GitHub Pages
1. Créer un dépôt, y déposer `index.html` (et `src/` pour les sources).
2. Settings → Pages → Deploy from a branch → `main` / root.

## Modifier le contenu
Tout le contenu est dans `src/data.js`. Reconstruire `index.html` : remplacer `/*DATA*/` dans `src/app.html` par le contenu de `src/data.js`.

Contenu rédigé pour cet outil, non officiel. PRINCE2® est une marque déposée de PeopleCert.

## Synchronisation en ligne (Cloudflare)
- `worker/worker.js` : API (inscription, connexion, sauvegarde de la progression), mots de passe hachés PBKDF2 (100 000 itérations), sessions de 60 jours, limitation des tentatives.
- `worker/schema.sql` : tables D1 (`users`, `sessions`, `progress`, `attempts`). Base `prince2-revision` déjà créée.
- `config.js` : mettre l’URL du Worker dans `window.P2_API`. Vide = mode local uniquement (comme avant).
- Déploiement en ligne de commande : `cd worker && npx wrangler deploy`.
