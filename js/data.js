/* ==========================================================================
   L'ARTISANALE — DONNÉES DU SITE
   Fichier à modifier pour changer la carte, les photos, les avis, les horaires.
   ========================================================================== */
window.SITE = {
  phone: { display: "06 41 41 67 47", tel: "+33641416747" },
  address: "33 boulevard de Saint-Loup, 13010 Marseille",
  geo: { lat: 43.2820961, lng: 5.4296091 },
  mapsUrl: "https://maps.app.goo.gl/77uHcTQUnHeesVwSA",
  routeUrl: "https://www.google.com/maps/dir/?api=1&destination=43.2820961,5.4296091",
  embedUrl: "https://www.google.com/maps?q=43.2820961,5.4296091&z=16&output=embed",

  /* Horaires (dow : 0 = dimanche … 6 = samedi). Jour fermé : open: null, close: null. Une seule plage par jour. */
  hours: [
    { day: "Lundi",    dow: 1, open: null,    close: null },
    { day: "Mardi",    dow: 2, open: "11:00", close: "23:00" },
    { day: "Mercredi", dow: 3, open: "11:00", close: "23:00" },
    { day: "Jeudi",    dow: 4, open: "11:00", close: "23:00" },
    { day: "Vendredi", dow: 5, open: "11:00", close: "23:00" },
    { day: "Samedi",   dow: 6, open: "11:00", close: "23:00" },
    { day: "Dimanche", dow: 0, open: "11:00", close: "23:00" }
  ],

  /* ---------- PHOTOS DE L'ACCUEIL ----------
     Tant que les champs valent null, des illustrations dessinées sont affichées.
     hero  : photo de pizza vue de dessus, carrée, pizza centrée et remplissant le cadre (ex. "assets/images/hero-pizza.webp").
     build : 2 à 4 photos vue de dessus, MÊME cadrage, dans l'ordre : pâte seule, avec sauce, avec fromage, pizza finie
             (ex. ["assets/images/pate.webp", "assets/images/sauce.webp", "assets/images/fromage.webp", "assets/images/finie.webp"]). */
  photos: {
    hero: "assets/images/hero-pizza.webp",
    build: []
  },

  /* ---------- CARTE ----------
     Une ligne par pizza : { name, desc, price }. desc peut rester vide "".
     Pour ajouter une pizza, copier une ligne. Pour une catégorie, copier un bloc { id, title, items }.
     Recopié depuis la photo de la carte : la photo était coupée en bas, les lignes marquées (à compléter)
     ont une composition incomplète et la carte contient sans doute d'autres pizzas. */
  menu: [
    { id: "blanche", title: "Sauce blanche", items: [
      { name: "Méditerranéenne", desc: "Thon, persillade, câpres, mozzarella", price: 12 },
      { name: "Kebab", desc: "Kebab, oignons confits, mozzarella, emmental", price: 12 },
      { name: "Reine blanche", desc: "Jambon de dinde, champignons, emmental, mozzarella", price: 12 },
      { name: "Forestière", desc: "Poulet, champignons, emmental, mozzarella", price: 12 },
      { name: "Crémière", desc: "Emmental, mozzarella, Roquefort, chèvre", price: 12 },
      { name: "Maya", desc: "Emmental, chèvre, miel", price: 12 },
      { name: "Campagnarde", desc: "Poulet rôti, pommes de terre, oignons confits, mozzarella", price: 12 },
      { name: "Fraîcheur", desc: "Mozzarella, mélange de salade, tomate, parmesan, pesto, jambon de dinde", price: 12 },
      { name: "Boursin", desc: "Boursin, saumon, mozzarella", price: 12 },
      { name: "Océanne", desc: "Saumon, persillade", price: 13 },
      { name: "Paysanne", desc: "Jambon de dinde, pommes de terre, oignons confits, mozzarella", price: 13 },
      { name: "Boisé", desc: "Poulet, poivrons, mozzarella (sauce fromagère)", price: 13 },
      { name: "Suprême kebab", desc: "Kebab, oignons confits, mozzarella, emmental (sauce fromagère)", price: 13 },
      { name: "Génova crème", desc: "Crème, oignons confits, emmental, mozzarella, Roquefort, champignons", price: 13 },
      { name: "Tartiflette", desc: "Jambon de dinde, pommes de terre, oignons confits (à compléter)", price: 14 }
    ] },
    { id: "rouge", title: "Sauce rouge", items: [
      { name: "Anchois", desc: "", price: 9 },
      { name: "Fromage", desc: "", price: 9 },
      { name: "Moitié / Moitié", desc: "", price: 9 },
      { name: "Royale", desc: "Mozzarella, jambon de dinde, champignons, emmental", price: 11 },
      { name: "4 fromages", desc: "Emmental, mozzarella, Roquefort, chèvre", price: 12 },
      { name: "L'Orientale", desc: "Merguez, poivrons, emmental", price: 12 },
      { name: "Arménienne", desc: "Bœuf, persillade, oignons confits, huile", price: 12 },
      { name: "Viande hachée", desc: "Bœuf, persillade, oignons confits, huile, mozzarella, emmental", price: 12 },
      { name: "Chorizo poivrons", desc: "Mozzarella, emmental", price: 12 },
      { name: "Thon / Mozzarella", desc: "", price: 12 },
      { name: "Aubergine parmesane", desc: "Mozzarella, parmesan", price: 12 },
      { name: "Napolitaine", desc: "Mozzarella, anchois, câpres, pesto", price: 12 },
      { name: "La Reine Marguerite", desc: "Mozzarella fraîche italienne, huile, basilic aux noix, tomate cerise", price: 12 },
      { name: "Parmesane", desc: "Mozzarella, tomate cerise, pesto, parmesan, jambon", price: 13 },
      { name: "Thon persillade", desc: "Oignons confits", price: 13 },
      { name: "Végétarienne", desc: "Oignons confits, aubergine, poivron, mozzarella", price: 14 },
      { name: "Moussaka", desc: "Viande hachée, oignons confits, persil, aubergine, mozzarella", price: 14 },
      { name: "Di Buffala", desc: "Tomate, mélange de salade, jambon de dinde (à compléter)", price: 14 }
    ] }
  ],

  /* ---------- GALERIE ----------
     Remplacer src: null par "assets/images/nom-de-la-photo.webp" pour afficher une vraie photo.
     kind : pizza | dough | ingredients | four | facade | ambiance (illustration de remplacement). */
  gallery: [
    { kind: "pizza",       variant: "italienne", cls: "g1", src: null, alt: "Pizza à la tomate et au basilic", caption: "Les pizzas" },
    { kind: "dough",       cls: "g2", src: null, alt: "Pâte à pizza étalée sur un plan fariné", caption: "La pâte" },
    { kind: "four",        cls: "g3", src: null, alt: "Four à pizza et flammes", caption: "Le four" },
    { kind: "ingredients", cls: "g4", src: null, alt: "Tomates, mozzarella et basilic", caption: "Les ingrédients" },
    { kind: "facade",      cls: "g5", src: null, alt: "Devanture de la pizzeria, boulevard de Saint-Loup", caption: "La pizzeria" },
    { kind: "ambiance",    cls: "g6", src: null, alt: "Une pizza sur une table", caption: "Sur place" }
  ],

  /* ---------- AVIS ----------
     Un court extrait d'avis Google public, avec sa source. */
  rating: { value: "4,4", outOf: "5", source: "Google" },
  reviews: [
    { text: "Livraison au top, pizza généreuse et bon rapport qualité prix !", author: "Alison", date: "septembre 2023", source: "Avis Google" }
  ]
};
