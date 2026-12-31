# Contribuer au projet Pré-inscription DTM

Merci de vouloir travailler sur ce projet. Voici comment on s'organise pour travailler à plusieurs sans se marcher dessus.

## Avant de commencer

1. Cloner le dépôt : `git clone https://github.com/ChristianADIKPETO/preinscription-dtm.git`
2. Lancer le site en local : `python3 -m http.server 8000`, puis ouvrir http://localhost:8000
3. Lire la structure du projet dans le [README](README.md) : chaque partie a son fichier (données, navigation, formulaire, téléphones, validation, attestation, apparence, styles).

## Branches et pull requests

- Ne jamais pousser directement sur `main` : créer une branche par tâche, par exemple `fix/champ-message-mobile` ou `feat/nouveau-lycee`.
- Un changement = une pull request, avec une description claire : ce qui change, pourquoi, et une capture avant/après si c'est visuel.
- Christian relit et fusionne. En cas de conflit, celui qui propose le changement le résout sur sa branche.
- Garder les pull requests petites : une correction ou une fonctionnalité à la fois.

## Règles du projet

- **Aucune donnée personnelle** ne doit être conservée dans le navigateur (`localStorage`, cookies) ni envoyée à un serveur : c'est une démonstration locale.
- **Échapper tout texte saisi** avant de l'insérer dans la page ou l'attestation (`escapeHtml` dans `assets/js/utilitaires.js`) : protection anti-XSS.
- **Attestation** : une seule page A4, fidèle au canevas Word `docs/caneva-quittance.docx`. Tester l'impression PDF réelle avant de proposer un changement de `assets/css/attestation.css` ou `assets/js/attestation.js`.
- **Numéro de dossier** : garder le format `DTM-AAAA-XXXXXX-C`.
- **CSP** : `script-src 'self'` et `style-src 'self'` dans `index.html`. Pas de script ni de style en ligne, pas de ressource externe (polices et images sont locales dans `assets/`).
- **Mobile d'abord** : vérifier chaque écran en largeur téléphone (formulaire, confirmation, attestation) avant de proposer.
- Ne pas éditer `assets/css/main.css` à la main : c'est le fichier Tailwind compilé. Les styles du projet vont dans `assets/css/app.css`.
- Ne pas changer l'ordre de chargement des scripts dans `index.html` sans vérifier les dépendances entre modules.

## Tester avant de proposer

- Navigation entre les pages (`#/`, `#/lycees`, `#/curricula`, `#/inscription`, `#/contact`) sans erreur dans la console.
- Formulaire rempli avec des données fictives : filières selon le lycée, validations, confirmation, numéro de dossier.
- Attestation générée : une page A4, aucune coupure de texte, pied de page visible.
- Affichage mobile et thèmes clair/sombre.
