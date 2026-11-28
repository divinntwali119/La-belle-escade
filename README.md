# La Belle Escade — site vitrine

## 1. Contenu du projet
- `index.html` : page d'accueil.
- `pages/` : chambres, expériences, restaurant, événements, bien-être, galerie, FAQ, contact/réservation et pages légales.
- `css/style.css` : styles personnalisés (palette blanc, crème et marron, sans dégradé).
- `js/main.js` : comportement du bandeau cookies et démonstration du formulaire.
- `assets/images/` : les 34 images extraites des archives ZIP fournies.
- `assets/images/IMAGE-ORIGINES.txt` : correspondance entre les noms originaux et les noms simplifiés.

## 2. Technologies utilisées
- HTML5 : structure et contenu des pages.
- CSS3 : couleurs, typographie, espacements et mise en page.
- Bootstrap 5.3 : grille responsive, navigation mobile et composants.
- JavaScript simple : bandeau cookies et message du formulaire.

Le code est volontairement séparé : le HTML décrit le contenu, le CSS contrôle l'apparence et le JavaScript gère les interactions. Les commentaires du JavaScript expliquent les actions.

## 3. Ouvrir le site
1. Extraire le dossier `La_Belle_Escade`.
2. Ouvrir `index.html` dans Chrome ou Firefox.
3. Une connexion Internet est nécessaire pour charger Bootstrap depuis le CDN. Pour une utilisation hors ligne, télécharger Bootstrap et adapter les liens dans les pages HTML.

## 4. Comprendre et modifier
- Pour changer les couleurs, modifier les variables au début de `css/style.css` (`--brown`, `--brown-dark`, `--sand`).
- Pour modifier les textes, ouvrir le fichier HTML de la page concernée.
- Pour remplacer une photo, déposer la nouvelle image dans `assets/images/`, puis modifier le chemin `src` dans le HTML.
- La page d'accueil utilise `assets/images/chambre-classique-bois.jpeg` comme image principale. Pour changer l'image de couverture, modifier `IMAGE_HERO` dans `css/style.css` (chercher le chemin actuel de l'image dans la règle `.hero:before`).
- Le menu et le pied de page sont répétés dans les fichiers HTML pour garder le projet simple à comprendre.

## 5. Points à finaliser avant publication
- Ajouter l'adresse exacte, le téléphone, l'e-mail et les horaires officiels.
- Confirmer les catégories de chambres, équipements, tarifs, disponibilités et services réellement proposés.
- Compléter les mentions légales avec l'identité juridique de l'exploitant et l'hébergeur.
- Faire valider les pages CGU et confidentialité selon le droit applicable.
- Connecter le formulaire à un backend ou à une solution de réservation sécurisée. À ce stade, le formulaire est une démonstration et n'envoie pas les demandes.
- Vérifier les droits d'utilisation de toutes les photographies.
- Ajouter un vrai mécanisme de consentement si des outils non essentiels (analytics, publicité, pixels) sont intégrés.
- Les textes légaux fournis sont des modèles de travail, pas un avis juridique.

## 6. Arborescence
```text
La_Belle_Escade/
├── index.html
├── css/style.css
├── js/main.js
├── assets/images/
└── pages/
    ├── chambres.html
    ├── experiences.html
    ├── galerie.html
    ├── contact.html
    ├── cgu.html
    ├── confidentialite.html
    ├── cookies.html
    └── mentions-legales.html
```


## Pages ajoutées
- restaurant.html : présentation du restaurant, carte et horaires à compléter.
- evenements.html : réceptions, réunions et célébrations.
- bien-etre.html : piscine, sport et détente.
- faq.html : réponses aux questions fréquentes.

Les tarifs, horaires, capacités, menus et équipements doivent être confirmés par l’établissement avant publication.
