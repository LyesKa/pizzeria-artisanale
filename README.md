# Site Vitrine — L'Artisanale (Pizzeria à Marseille)

Site internet statique complet, léger et responsive conçu pour la pizzeria **L'Artisanale**, située au **33 boulevard de Saint-Loup, 13010 Marseille**.

## Arborescence des fichiers

```text
/
├── index.html                  # Page d'accueil
├── pages/
│   ├── menu.html               # Notre carte (Sauce blanche & Sauce rouge)
│   ├── histoire.html           # Notre histoire (proposition rédactionnelle à valider)
│   ├── horaires.html           # Horaires d'ouverture & plan d'accès Google Maps
│   ├── contact.html            # Coordonnées directes & appel rapide
│   ├── mentions-legales.html   # Mentions légales (champs à compléter par le propriétaire)
│   └── confidentialite.html    # Politique de confidentialité
├── css/
│   └── style.css               # Styles complets, responsive et accessibles
├── js/
│   ├── data.js                 # Données structurées de la carte (noms, ingrédients, prix)
│   ├── menu.js                 # Affichage, recherche et filtrage de la carte
│   └── main.js                 # Menu mobile, indicateur d'ouverture en direct, animations
├── assets/
│   ├── images/                 # Visuels d'ambiance (pizzas et préparation)
│   └── icons/
│       └── favicon.svg         # Icône du site
├── sitemap.xml                 # Plan du site pour le référencement naturel
├── robots.txt                  # Directives pour les moteurs de recherche
└── README.md                   # Ce guide d'utilisation
```

## Comment modifier la carte (prix, ingrédients, nouvelles pizzas)

Toutes les recettes sont centralisées dans le fichier **`js/data.js`** afin de faciliter les mises à jour sans toucher au code HTML :

1. Ouvrez `js/data.js` avec un éditeur de texte (Bloc-notes, VS Code, TextEdit, etc.).
2. Repérez la section `blanche` (Pizzas à la sauce blanche) ou `rouge` (Pizzas à la sauce rouge).
3. Modifiez le `nom`, le `prix` ou les `ingredients` entre guillemets.
4. Enregistrez le fichier : la page `pages/menu.html` et la sélection sur `index.html` se mettront à jour automatiquement.

> **Note sur deux recettes :** Pour la **Tartiflette** (sauce blanche) et la **Di Buffala** (sauce rouge), une mention discrète signale que la liste complète des ingrédients est à confirmer auprès du propriétaire. Dès confirmation, complétez le champ `ingredients` et supprimez la ligne `note` dans `js/data.js`.

## Éléments à compléter par le propriétaire avant mise en ligne

- **`pages/mentions-legales.html`** : renseigner la raison sociale, le numéro SIRET, le nom du responsable de publication, l'adresse e-mail de contact (si souhaitée) et les coordonnées de l'hébergeur.
- **`pages/confidentialite.html`** : renseigner l'identité légale du responsable de traitement.
- **`pages/histoire.html`** : faire relire et valider le récit éditorial par le propriétaire (et retirer l'encadré de note éditoriale en haut de page une fois validé).
- **`sitemap.xml` et `robots.txt`** : remplacer `https://www.exemple-lartisanale-marseille.fr` par le nom de domaine définitif.

## Publication sur un hébergement web

Ce site fonctionne en **HTML5 / CSS3 / JavaScript vanilla**, sans base de données ni serveur complexe :

1. Décompressez l'archive ZIP.
2. Transférez l'ensemble des dossiers et fichiers à la racine de votre espace web (`public_html` ou `www`) via FTP/SFTP (ex. FileZilla) ou via le gestionnaire de fichiers de votre hébergeur (OVH, o2switch, Ionos, Hostinger, Netlify, etc.).
3. Activez le certificat SSL (HTTPS) chez votre hébergeur.
