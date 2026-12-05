# Pizzeria L'Artisanale — site vitrine (Marseille 10)

Site statique (HTML, CSS, JavaScript natif) prêt pour **GitHub Pages**. Aucun backend, aucun framework, aucune étape de build.

## Publication sur GitHub Pages
1. Créez un dépôt GitHub (ex. `pizzeria-artisanale`) et envoyez-y **le contenu** de ce dossier (`index.html` doit être à la racine du dépôt).
2. Dépôt > **Settings > Pages** > Source : *Deploy from a branch* > branche `main`, dossier `/ (root)` > Save.
3. Au bout d'une minute, le site est en ligne sur `https://VOTRE-PSEUDO.github.io/NOM-DU-DEPOT/`.
4. **Remplacez l'adresse de base** : cherchez `https://VOTRE-PSEUDO.github.io/pizzeria-artisanale/` dans toutes les pages `index.html`, `robots.txt` et `sitemap.xml`, et remplacez-la par votre vraie URL (ou votre nom de domaine). Cette étape conditionne le SEO et l'aperçu de partage.
Tous les chemins sont relatifs : le site fonctionne dans un sous-répertoire comme à la racine d'un domaine.

## Structure
```
index.html                      accueil
carte/index.html                la carte (rendue depuis js/data.js)
notre-histoire/index.html       histoire
horaires/index.html             horaires
mentions-legales/ · politique-confidentialite/
css/    style.css · responsive.css · animations.css
js/     data.js (carte, horaires, galerie, avis) · art.js (illustrations SVG) · carte.js · menu.js (navigation) · main.js · scroll.js (animations au défilement)
assets/ images/ (og-image.png, vos photos) · icons/favicon.svg · fonts/
robots.txt · sitemap.xml · .nojekyll
```

## À confirmer par le propriétaire
- **Carte** : recopiée depuis la photo fournie, qui était coupée en bas. Les lignes « (à compléter) » (Tartiflette, Di Buffala) ont une composition incomplète, et la carte compte sans doute d'autres pizzas. Anchois, Fromage, Moitié/Moitié et Thon/Mozzarella n'avaient pas de composition lisible. Tout s'édite dans `menu` de `js/data.js`. Les astérisques de la carte papier n'ont pas été repris : dites-moi ce qu'ils signifient.
- **Horaires** : mardi au dimanche 11h–23h, fermé le lundi. À modifier dans `js/data.js` **et** dans `index.html` (JSON-LD) ; le pied de page est répété dans chaque page.
- **Depuis 1990 et page « Notre histoire »** : textes rédigés d'après vos indications (ouverture en 1990, savoir-faire de la pâte et des fromages). Vérifiez qu'ils sont exacts : la mention de 1990 apparaît aussi dans le tampon du hero (`js/art.js`).
- **Livraison** : l'encart « À emporter et en livraison » (accueil et page Horaires) contient 3 champs surlignés « À compléter par le propriétaire » (quartiers desservis, commande minimum, conditions). Les quartiers cités (Saint-Loup, Saint-Tronc, La Capelette, Sainte-Marguerite) sont des exemples, à confirmer. Modifiez le bloc `<aside class="delivery">` dans `index.html` et `horaires/index.html`.
- **Mentions légales / confidentialité** : champs surlignés « À COMPLÉTER ». Obligatoire avant publication.
- **Note 4,4/5 et avis** : relevés via Google, à vérifier. Un seul court extrait est affiché, avec sa source.

## Remplacer les illustrations par de vraies photos
Les visuels actuels sont des **illustrations SVG** générées par `js/art.js` (aucune photo n'a pu être utilisée légalement). Pour passer aux photos :
1. Exportez-les en WebP (≈ 1200 px de large, < 150 Ko) dans `assets/images/`.
2. Galerie : remplacez `src: null` par `src: "assets/images/photo.webp"` (vérifiez le texte `alt`).
3. Le hero utilise une pizza dessinée ; pour une photo, remplacez dans `js/main.js` la ligne `hp.innerHTML = …` par une balise `<img>` de votre photo détourée (PNG/WebP transparent).
4. `assets/images/og-image.png` (1200×630) est l'aperçu de partage : remplacez-le par une vraie photo si vous le souhaitez.

## Détails techniques
- Polices : Google Fonts (Fraunces, Hanken Grotesk), avec polices de secours. Pour un site 100 % sans service tiers, téléchargez-les dans `assets/fonts/` et déclarez-les avec `@font-face` ; mentionnez-le alors dans la politique de confidentialité.
- Google Maps ne se charge qu'au clic (performance et vie privée).
- Animations désactivées si le visiteur a `prefers-reduced-motion`. Navigation clavier, focus visibles, menu mobile avec piège de focus.
- SEO : titre, description, H1/H2/H3, JSON-LD `Restaurant`, sitemap, robots, canonical, Open Graph. Pensez à compléter votre fiche Google Business avec la même adresse, le même téléphone et les mêmes horaires.
- Test local : `python3 -m http.server` dans le dossier, puis http://localhost:8000.

## Animations au défilement (js/scroll.js)
Section épinglée où la pizza se construit (pâte, sauce, fromages, garnitures), hero avec parallaxe et ingrédients flottants, bandeau défilant, titres révélés mot à mot, galerie en cascade avec parallaxe, compteur « 1990 », barre de progression avec mini-pizza, boutons magnétiques (souris), transitions entre pages (navigateurs compatibles). Seules `transform` et `opacity` sont animées, dans une seule boucle `requestAnimationFrame`. Tout est désactivé pour les visiteurs ayant activé « réduire les animations » : le contenu reste alors complet et statique.
Pour modifier la durée de la section épinglée : `height: 320vh` dans `.js.anim .pin` (`css/style.css`). Pour changer le texte du bandeau : `build`-free, éditez le bloc `.marquee` de `index.html`.

## Accueil : classiques et avis
- **« Quelques classiques de la maison »** : liste `featured` dans `js/data.js` (noms identiques à la carte ; prix et ingrédients sont repris automatiquement de `menu`).
- **Emplacements d'avis** : `reviewSlots` dans `js/data.js`. Tant que `text` est vide, la carte est marquée « Exemple d'avis à remplacer par de vrais avis Google ». Renseignez `text`, `author` et `date` d'un vrai avis Google pour le publier (le bandeau disparaît).
- **Téléphone** : 06 41 41 67 47 partout (seul numéro relevé pour l'adresse). Pour le changer : rechercher/remplacer `06 41 41 67 47` et `+33641416747` dans tous les fichiers.
