/**
 * Données de la carte de L'Artisanale
 * Pizzeria — 33 boulevard de Saint-Loup, 13010 Marseille
 *
 * Guide rapide pour modifier la carte :
 * - Chaque pizza est un objet avec : nom, prix, ingredients, populaire (true/false), note (optionnel).
 * - Pour modifier un tarif ou un ingrédient, éditez simplement le texte entre guillemets.
 * - Pour ajouter une pizza, copiez un bloc { ... }, collez-le dans la bonne catégorie et séparez-le par une virgule.
 */

const MENU_ARTISANALE = {
  blanche: {
    titre: "Pizzas à la sauce blanche",
    sousTitre: "Base crème fraîche, fromages fondants et garnitures généreuses",
    pizzas: [
      {
        nom: "MÉDITERRANÉENNE",
        prix: "12,00 €",
        ingredients: "Thon, persillade, câpres, mozzarella.",
        populaire: true
      },
      {
        nom: "KEBAB",
        prix: "12,00 €",
        ingredients: "Kebab, oignons confits, mozzarella, emmental.",
        populaire: false
      },
      {
        nom: "REINE BLANCHE",
        prix: "12,00 €",
        ingredients: "Jambon de dinde, champignons, emmental, mozzarella.",
        populaire: false
      },
      {
        nom: "FORESTIÈRE",
        prix: "12,00 €",
        ingredients: "Poulet, champignons, emmental, mozzarella.",
        populaire: false
      },
      {
        nom: "CRÉMIÈRE",
        prix: "12,00 €",
        ingredients: "Emmental, mozzarella, Roquefort, chèvre.",
        populaire: false
      },
      {
        nom: "MAYA",
        prix: "12,00 €",
        ingredients: "Emmental, chèvre, miel.",
        populaire: true
      },
      {
        nom: "CAMPAGNARDE",
        prix: "12,00 €",
        ingredients: "Poulet rôti, pommes de terre, oignons confits, mozzarella.",
        populaire: false
      },
      {
        nom: "FRAÎCHEUR",
        prix: "12,00 €",
        ingredients: "Mozza, mélange de salade, tomate, parmesan, pesto, jambon de dinde.",
        populaire: false
      },
      {
        nom: "BOURSIN",
        prix: "12,00 €",
        ingredients: "Boursin, saumon, mozzarella.",
        populaire: false
      },
      {
        nom: "OCÉANE",
        prix: "13,00 €",
        ingredients: "Saumon, persillade.",
        populaire: false
      },
      {
        nom: "PAYSANNE",
        prix: "13,00 €",
        ingredients: "Jambon de dinde, pommes de terre, oignons confits, mozzarella.",
        populaire: false
      },
      {
        nom: "BOISÉ",
        prix: "13,00 €",
        ingredients: "Poulet, poivrons, mozza (sauce fromagère).",
        populaire: true
      },
      {
        nom: "SUPRÊME KEBAB",
        prix: "13,00 €",
        ingredients: "Kebab, oignons confits, mozza, emmental (sauce fromagère).",
        populaire: false
      },
      {
        nom: "GÉNOVA CRÈME",
        prix: "13,00 €",
        ingredients: "Crème, oignons confits, emmental, mozza, Roquefort, champignons.",
        populaire: false
      },
      {
        nom: "TARTIFLETTE",
        prix: "14,00 €",
        ingredients: "Jambon de dinde, pommes de terre, oignons confits.",
        note: "Composition complète à confirmer auprès de la pizzeria.",
        populaire: false
      }
    ]
  },
  rouge: {
    titre: "Pizzas à la sauce rouge",
    sousTitre: "Base sauce tomate cuisinée, recettes traditionnelles et spécialités maison",
    pizzas: [
      {
        nom: "ANCHOIS",
        prix: "9,00 €",
        ingredients: "",
        populaire: false
      },
      {
        nom: "FROMAGE",
        prix: "9,00 €",
        ingredients: "",
        populaire: false
      },
      {
        nom: "MOITIÉ / MOITIÉ",
        prix: "9,00 €",
        ingredients: "",
        populaire: true
      },
      {
        nom: "ROYALE",
        prix: "11,00 €",
        ingredients: "Mozza, jambon de dinde, champignons, emmental.",
        populaire: true
      },
      {
        nom: "4 FROMAGES",
        prix: "12,00 €",
        ingredients: "Emmental, mozza, Roquefort, chèvre.",
        populaire: false
      },
      {
        nom: "L'ORIENTALE",
        prix: "12,00 €",
        ingredients: "Merguez, poivrons, emmental.",
        populaire: false
      },
      {
        nom: "ARMÉNIENNE",
        prix: "12,00 €",
        ingredients: "Bœuf, persillade, oignons confits, huile.",
        populaire: true
      },
      {
        nom: "VIANDE HACHÉE",
        prix: "12,00 €",
        ingredients: "Bœuf, persillade, oignons confits, huile, mozza, emmental.",
        populaire: false
      },
      {
        nom: "CHORIZO POIVRONS",
        prix: "12,00 €",
        ingredients: "Mozzarella, emmental.",
        populaire: false
      },
      {
        nom: "THON / MOZZA",
        prix: "12,00 €",
        ingredients: "",
        populaire: false
      },
      {
        nom: "AUBERGINE PARMESANE",
        prix: "12,00 €",
        ingredients: "Mozza, parmesan.",
        populaire: false
      },
      {
        nom: "NAPOLITAINE",
        prix: "12,00 €",
        ingredients: "Mozza, anchois, câpres, pesto.",
        populaire: false
      },
      {
        nom: "LA REINE MARGUERITE",
        prix: "12,00 €",
        ingredients: "Mozza fraîche italienne, huile, basilic aux noix, tomate cerise.",
        populaire: false
      },
      {
        nom: "PARMESANE",
        prix: "13,00 €",
        ingredients: "Mozza, tomate cerise, pesto, parmesan, jambon.",
        populaire: false
      },
      {
        nom: "THON PERSILLADE",
        prix: "13,00 €",
        ingredients: "Oignons confits.",
        populaire: false
      },
      {
        nom: "VÉGÉTARIENNE",
        prix: "14,00 €",
        ingredients: "Oignons confits, aubergine, poivron, mozzarella.",
        populaire: false
      },
      {
        nom: "MOUSSAKA",
        prix: "14,00 €",
        ingredients: "Viande hachée, oignons confits, persil, aubergine, mozza.",
        populaire: false
      },
      {
        nom: "DI BUFFALA",
        prix: "14,00 €",
        ingredients: "Tomate, mélange de salade, jambon de dinde.",
        note: "Liste des ingrédients en cours de vérification avec la pizzeria.",
        populaire: false
      }
    ]
  }
};
