# Pré-inscription DTM — lycées techniques et professionnels du Bénin

Application web réalisée par **Christian ADIKPETO** : présentation des lycées techniques, des curricula DTM et formulaire de pré-inscription générant une attestation imprimable en PDF, fidèle au canevas Word fourni (`docs/caneva-quittance.docx`).

- Dépôt : https://github.com/ChristianADIKPETO/preinscription-dtm
- Version en ligne : https://preinscription-dtm.vercel.app

## Fonctionnalités

- Pages Accueil, Lycées, Curricula DTM, Pré-inscription et Contact (navigation par ancres `#/...`)
- 15 lycées techniques et leurs métiers DTM : les filières proposées dépendent du lycée choisi
- Formulaire complet : numéro Educmaster (12 chiffres), identité, naissance, diplôme, établissement de provenance, téléphones avec indicatifs pays et formatage automatique, parent/tuteur, 3 choix de filières, message/motivation
- Validation côté navigateur : champs obligatoires, Educmaster, date de naissance, téléphones selon le pays, email, filières distinctes et proposées dans le lycée choisi
- Numéro de dossier généré localement (`DTM-AAAA-XXXXXX-C`, tirage cryptographique + chiffre de contrôle)
- Attestation PDF sur **une page A4** : armoiries, « REPUBLIQUE DU BENIN », barre tricolore, drapeau du Bénin, ministère, direction départementale, titre souligné, numéro de dossier, cadre arrondi avec les informations du candidat, mention et pied de page du canevas
- Panneau d'apparence (taille du texte, largeur, thème clair/sombre), affichage mobile

## Limite honnête

C'est une **démonstration locale**, pas le site officiel du ministère. Il n'y a aucun serveur : les données saisies restent dans le navigateur de l'utilisateur, ne sont envoyées nulle part et ne sont plus conservées après la session (aucune donnée personnelle en `localStorage`). Le numéro de dossier est généré localement et ne vaut pas enregistrement officiel auprès du ministère.

## Structure du projet

```
preinscription-dtm/
├── index.html                  # Structure des pages uniquement
├── assets/
│   ├── css/
│   │   ├── fonts.css           # Déclarations de polices (Inter)
│   │   ├── main.css            # Styles utilitaires compilés (Tailwind, généré)
│   │   ├── app.css             # Styles propres au projet
│   │   └── attestation.css     # Attestation imprimable A4
│   ├── js/
│   │   ├── donnees-lycees.js   # 15 lycées et leurs métiers DTM
│   │   ├── utilitaires.js      # Libellés, échappement HTML, dates
│   │   ├── navigation.js       # Navigation par ancres #/...
│   │   ├── formulaire.js       # État, filières dépendantes, établissements
│   │   ├── telephones.js       # Indicatifs pays et formatage
│   │   ├── validation.js       # Validation, numéro de dossier, confirmation
│   │   ├── attestation.js      # Génération de l'attestation PDF
│   │   └── apparence.js        # Taille du texte, largeur, thème
│   ├── img/                    # Armoiries (en-tête et attestation)
│   └── fonts/                  # Fichiers de police Inter (woff2)
├── docs/
│   ├── caneva-quittance.docx   # Canevas Word de l'attestation
│   └── captures/               # Captures d'écran de référence
├── CONTRIBUTING.md             # Travailler à plusieurs sur le projet
└── .gitignore
```

Les scripts sont des scripts classiques chargés dans l'ordre indiqué dans `index.html` ; ils partagent leurs fonctions globales. Ne pas changer cet ordre sans vérifier les dépendances.

## Lancement local

Servir le dossier avec un petit serveur local (les fichiers CSS/JS externes et la CSP `script-src 'self'` exigent une origine http) :

```sh
python3 -m http.server 8000
# puis ouvrir http://localhost:8000
```

Remplir le formulaire de pré-inscription, puis « Télécharger l'attestation (PDF) » ouvre l'attestation prête à imprimer ou enregistrer en PDF.

## Collaboration

Voir [CONTRIBUTING.md](CONTRIBUTING.md) : branches, pull requests et règles du projet.

## Captures

- `docs/captures/accueil.png` — page d'accueil
- `docs/captures/attestation.png` — attestation générée (données fictives), une page A4
