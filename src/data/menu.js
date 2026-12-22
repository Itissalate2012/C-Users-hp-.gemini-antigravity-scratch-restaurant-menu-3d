export const CATEGORIES = [
  { id: 'all', label: 'Tout le Menu' },
  { id: 'entrees', label: 'Entrées' },
  { id: 'plats', label: 'Plats Principaux' },
  { id: 'desserts', label: 'Desserts' },
  { id: 'boissons', label: 'Boissons' }
];

export const MENU_ITEMS = [
  {
    id: 'burger-wagyu',
    category: 'plats',
    name: 'Le Burger Signature Wagyu',
    price: 26,
    prepTime: '15 min',
    calories: '840 kcal',
    tags: ['Signature', 'Chaud'],
    isHot: true,
    description:
      'Pain brioché toasté au sésame, steak de bœuf Wagyu saisi à la plancha, cheddar affiné 18 mois, tomate cœur de bœuf, laitue croquante et frites maison.',
    ingredients: [
      { name: 'Pain Brioché', detail: 'Doré au beurre & graines de sésame' },
      { name: 'Bœuf Wagyu', detail: '180g saisi à point, jus caramélisé' },
      { name: 'Cheddar Affiné', detail: 'Fondu 18 mois, saveur intense' },
      { name: 'Garniture Fraîche', detail: 'Tomate, laitue croquante & oignons' },
      { name: 'Frites Maison', detail: 'Double cuisson, fleur de sel' }
    ]
  },
  {
    id: 'entrecote-poivre',
    category: 'plats',
    name: 'Entrecôte Maturée & Poivre',
    price: 34,
    prepTime: '18 min',
    calories: '790 kcal',
    tags: ['Chef', 'Sans Gluten'],
    isHot: true,
    description:
      'Entrecôte maturée 35 jours grillée au feu de bois, beurre maître d’hôtel, sauce au poivre de Kampot, tomates cerises rôties et pommes grenailles.',
    ingredients: [
      { name: 'Entrecôte 300g', detail: 'Maturée 35 jours, grillée au bois' },
      { name: 'Beurre Maître d’Hôtel', detail: 'Persil frais, ail doux & citron' },
      { name: 'Sauce Poivre Kampot', detail: 'Réduction de fond de veau & crème' },
      { name: 'Tomates Rôties', detail: 'Confiture au romarin & huile d’olive' }
    ]
  },
  {
    id: 'tagliatelles-truffe',
    category: 'plats',
    name: 'Tagliatelles à la Truffe Noire',
    price: 29,
    prepTime: '12 min',
    calories: '680 kcal',
    tags: ['Végétarien', 'Chaud'],
    isHot: true,
    description:
      'Pâtes fraîches aux œufs, émulsion crémeuse au Parmigiano Reggiano 24 mois, copeaux de truffe noire du Périgord et basilic frais.',
    ingredients: [
      { name: 'Tagliatelles Fraîches', detail: 'Pâte artisanale aux œufs fermiers' },
      { name: 'Crème Parmesan', detail: 'Émulsion au Parmigiano Reggiano 24m' },
      { name: 'Truffe Noire', detail: 'Copeaux frais du Périgord' },
      { name: 'Basilic Frais', detail: 'Feuilles cueillies minute' }
    ]
  },
  {
    id: 'sushi-omakase',
    category: 'entrees',
    name: 'Assortiment Sushi & Maki',
    price: 24,
    prepTime: '10 min',
    calories: '460 kcal',
    tags: ['Frais', 'Poisson Cru'],
    isHot: false,
    description:
      'Sélection du maître sushi sur ardoise : nigiris saumon Label Rouge et thon rouge, makis avocat-sésame, gingembre mariné et wasabi frais.',
    ingredients: [
      { name: 'Nigiri Saumon & Thon', detail: 'Poisson cru ultra-frais sur riz vinaigré' },
      { name: 'Maki Avocat Nori', detail: 'Algue nori grillée & riz koshihikari' },
      { name: 'Wasabi & Gingembre', detail: 'Condiments traditionnels japonais' },
      { name: 'Sauce Soja', detail: 'Fermentation naturelle, coupelle incluse' }
    ]
  },
  {
    id: 'burrata-figues',
    category: 'entrees',
    name: 'Burrata Crémeuse & Figues',
    price: 18,
    prepTime: '8 min',
    calories: '410 kcal',
    tags: ['Végétarien', 'Frais'],
    isHot: false,
    description:
      'Burrata des Pouilles au cœur coulant, figues fraîches de saison, tomates cerises, jeunes pousses de roquette, pignons torréfiés et crème de balsamique.',
    ingredients: [
      { name: 'Burrata des Pouilles', detail: '150g, cœur stracciatella fondant' },
      { name: 'Figues & Tomates', detail: 'Fruits de saison & tomates cerises' },
      { name: 'Roquette & Pignons', detail: 'Jeunes pousses & pignons grillés' },
      { name: 'Réduction Balsamique', detail: 'Vinaigre de Modène IGP vieilli' }
    ]
  },
  {
    id: 'tarte-citron',
    category: 'desserts',
    name: 'Tartelette Citron Meringuée',
    price: 13,
    prepTime: '6 min',
    calories: '390 kcal',
    tags: ['Végétarien', 'Pâtisserie'],
    isHot: false,
    description:
      'Pâte sucrée pur beurre croustillante, crémeux au citron de Menton, meringue italienne légèrement flambée au chalumeau et zestes de citron vert.',
    ingredients: [
      { name: 'Pâte Sucrée', detail: 'Fond sablé croustillant pur beurre' },
      { name: 'Crémeux Citron', detail: 'Jus & zestes de citrons de Menton' },
      { name: 'Meringue Italienne', detail: 'Pochée & caramélisée au chalumeau' },
      { name: 'Menthe & Zestes', detail: 'Touche de fraîcheur finale' }
    ]
  },
  {
    id: 'fondant-chocolat',
    category: 'desserts',
    name: 'Fondant Chocolat Grand Cru',
    price: 15,
    prepTime: '12 min',
    calories: '520 kcal',
    tags: ['Chaud', 'Végétarien'],
    isHot: true,
    description:
      'Cœur coulant au chocolat noir 70% Valrhona, accompagné d’une boule de glace vanille bourbon de Madagascar et framboises fraîches.',
    ingredients: [
      { name: 'Biscuit Coulant 70%', detail: 'Chocolat noir Grand Cru Valrhona' },
      { name: 'Ganache Chaude', detail: 'Cœur fondant servi tiède' },
      { name: 'Glace Vanille Bourbon', detail: 'Crème glacée artisanale à la gousse' },
      { name: 'Framboise & Menthe', detail: 'Fruit frais acidulé' }
    ]
  },
  {
    id: 'cocktail-passion',
    category: 'boissons',
    name: 'Élixir Passion & Basilic',
    price: 14,
    prepTime: '4 min',
    calories: '160 kcal',
    tags: ['Signature', 'Sans Alcool'],
    isHot: false,
    description:
      'Purée de fruit de la passion frais, jus de citron vert pressé, sirop de basilic maison, eau pétillante fine et glaçons cristallins.',
    ingredients: [
      { name: 'Nectar Passion', detail: 'Pulpe fraîche de maracuja' },
      { name: 'Basilic & Citron Vert', detail: 'Infusion herbacée & agrumes' },
      { name: 'Glaçons Cristallins', detail: 'Eau pure filtrée' },
      { name: 'Garniture Fraîche', detail: 'Rondelle de citron & feuille de basilic' }
    ]
  }
];
