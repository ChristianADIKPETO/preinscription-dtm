# Pré-inscription DTM — lycées techniques et professionnels du Bénin

Application web en un seul fichier (`index.html`) réalisée par **Christian ADIKPETO** : présentation des lycées techniques, des curricula DTM et formulaire de pré-inscription générant une attestation imprimable en PDF, fidèle au canevas Word officiel fourni (`caneva-quittance.docx`).

## Fonctionnalités

- Pages Accueil, Lycées, Curricula DTM, Pré-inscription et Contact (navigation par ancres `#/...`)
- 15 lycées techniques et leurs métiers DTM : les filières proposées dépendent du lycée choisi
- Formulaire complet : numéro Educmaster (12 chiffres), identité, naissance, diplôme, établissement de provenance, téléphones avec indicatifs pays et formatage automatique, parent/tuteur, 3 choix de filières
- Validation côté navigateur : champs obligatoires, Educmaster, date de naissance, téléphones selon le pays, email, filières distinctes et proposées dans le lycée choisi
- Numéro de dossier généré localement (`DTM-AAAA-XXXXXX-C`, tirage cryptographique + chiffre de contrôle)
- Attestation PDF sur **une page A4** : armoiries, « REPUBLIQUE DU BENIN », barre tricolore, drapeau du Bénin, ministère, direction départementale, titre souligné, numéro de dossier, cadre arrondi avec les informations du candidat, mention et pied de page du canevas
- Panneau d'apparence (taille du texte, largeur, thème clair/sombre), affichage mobile

## Limite honnête

C'est une **démonstration locale**, pas le site officiel du ministère. Il n'y a aucun serveur : les données saisies restent dans le navigateur de l'utilisateur, ne sont envoyées nulle part et ne sont plus conservées après la session (aucune donnée personnelle en `localStorage`). Le numéro de dossier est généré localement et ne vaut pas enregistrement officiel auprès du ministère.

## Utilisation

Ouvrir `index.html` dans un navigateur, ou utiliser la version en ligne. Remplir le formulaire de pré-inscription, puis « Télécharger l'attestation (PDF) » ouvre l'attestation prête à imprimer ou enregistrer en PDF.

## Captures

- `captures/accueil.png` — page d'accueil
- `captures/attestation.png` — attestation générée (données fictives), une page A4
