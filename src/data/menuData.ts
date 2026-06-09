export type MenuCategory =
  | "entrees"
  | "africains"
  | "grillades"
  | "poissons"
  | "internationaux"
  | "desserts"
  | "boissons";

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: MenuCategory;
  image: string;
  popular?: boolean;
  isNew?: boolean;
  available?: boolean;
}

export const CATEGORIES: { id: MenuCategory | "all"; label: string }[] = [
  { id: "all", label: "Tous" },
  { id: "entrees", label: "Entrées" },
  { id: "africains", label: "Plats Africains" },
  { id: "grillades", label: "Grillades" },
  { id: "poissons", label: "Poissons & Fruits de Mer" },
  { id: "internationaux", label: "Plats Internationaux" },
  { id: "desserts", label: "Desserts" },
  { id: "boissons", label: "Boissons" },
];

const img = (q: string) =>
  `https://images.unsplash.com/${q}?auto=format&fit=crop&w=900&q=70`;

export const MENU: MenuItem[] = [
  // Entrées
  { id: "e1", category: "entrees", name: "Salade Fraîcheur Maison", description: "Tomates, avocat, crudités locales", price: 1500, image: img("photo-1540420773420-3366772f4999") },
  { id: "e2", category: "entrees", name: "Brochettes de Boeuf", description: "Marinées aux épices africaines, sauce piment", price: 2000, image: img("photo-1529193591184-b1d58069ecdd"), popular: true },
  { id: "e3", category: "entrees", name: "Soupe de Poisson Épicée", description: "Bouillon maison, légumes du marché", price: 1800, image: img("photo-1547592180-85f173990554") },

  // Africains
  { id: "a1", category: "africains", name: "Poulet Braisé Sauce Arachide", description: "Servi avec riz ou igname pilée", price: 3500, image: img("photo-1599043513900-ed6fe01d3833"), popular: true },
  { id: "a2", category: "africains", name: "Fufu & Sauce Gombo", description: "Recette togolaise traditionnelle", price: 2500, image: img("photo-1574484284002-952d92456975") },
  { id: "a3", category: "africains", name: "Tilapia à la Sauce Tomate", description: "Poisson frais, tomates, oignons, piment", price: 3800, image: img("photo-1601050690597-df0568f70950") },
  { id: "a4", category: "africains", name: "Riz Jollof Poulet", description: "Riz épicé ouest-africain, poulet grillé", price: 3200, image: img("photo-1604908176997-125f25cc6f3d"), popular: true },
  { id: "a5", category: "africains", name: "Attiéké Poisson Braisé", description: "Semoule de manioc, poisson entier grillé", price: 3500, image: img("photo-1565299585323-38d6b0865b47") },

  // Grillades
  { id: "g1", category: "grillades", name: "Côte de Boeuf Grillée", description: "Avec légumes de saison et frites maison", price: 7500, image: img("photo-1558030006-450675393462"), popular: true },
  { id: "g2", category: "grillades", name: "Poulet Entier Grillé", description: "Marinade maison, sauce tomate pimentée", price: 6000, image: img("photo-1598103442097-8b74394b95c6") },
  { id: "g3", category: "grillades", name: "Brochettes Mixtes (Boeuf + Poulet)", description: "Avec pain et salade", price: 4500, image: img("photo-1555939594-58d7cb561ad1") },
  { id: "g4", category: "grillades", name: "Tilapia Grillé Attiéké", description: "Poisson entier, citron, oignons", price: 4200, image: img("photo-1535140728325-a4d3707eee94"), isNew: true },

  // Poissons
  { id: "p1", category: "poissons", name: "Capitaine Frit", description: "Filet de poisson pané, sauce tartare maison", price: 4500, image: img("photo-1519708227418-c8fd9a32b7a2") },
  { id: "p2", category: "poissons", name: "Crevettes Sautées à l'Ail", description: "Beurre, ail, persil, riz blanc", price: 5500, image: img("photo-1565680018434-b513d5e5fd47"), isNew: true },
  { id: "p3", category: "poissons", name: "Plateau de Fruits de Mer", description: "Crevettes, calamars, poisson du jour", price: 9000, image: img("photo-1559737558-2f5a35f4523e") },

  // Internationaux
  { id: "i1", category: "internationaux", name: "Poulet Rôti aux Herbes", description: "Style français, jus de rôti, gratin", price: 5000, image: img("photo-1598103442097-8b74394b95c6") },
  { id: "i2", category: "internationaux", name: "Pasta Bolognaise Maison", description: "Pâtes fraîches, sauce tomate boeuf", price: 3800, image: img("photo-1551183053-bf91a1d81141") },
  { id: "i3", category: "internationaux", name: "Burger Maison Palmeira", description: "Steak haché, cheddar, salade, frites", price: 4000, image: img("photo-1568901346375-23c9450c58cd") },
  { id: "i4", category: "internationaux", name: "Omelette Jambon-Fromage", description: "Servie avec salade verte", price: 2500, image: img("photo-1525351484163-7529414344d8") },

  // Desserts
  { id: "d1", category: "desserts", name: "Tarte Maison du Jour", description: "Selon arrivage", price: 1500, image: img("photo-1565958011703-44f9829ba187") },
  { id: "d2", category: "desserts", name: "Glace Artisanale (2 boules)", description: "Vanille, chocolat ou fruit de la passion", price: 1200, image: img("photo-1501443762994-82bd5dace89a") },
  { id: "d3", category: "desserts", name: "Salade de Fruits Frais", description: "Fruits tropicaux de saison", price: 1500, image: img("photo-1490474504059-bf2db5ab2348") },
  { id: "d4", category: "desserts", name: "Moelleux au Chocolat", description: "Coeur fondant, crème anglaise", price: 2000, image: img("photo-1606313564200-e75d5e30476c"), popular: true },

  // Boissons
  { id: "b1", category: "boissons", name: "Jus Frais Bissap", description: "Hibiscus, sucre, menthe", price: 800, image: img("photo-1497534446932-c925b458314e"), popular: true },
  { id: "b2", category: "boissons", name: "Jus de Gingembre Maison", description: "Citron, miel", price: 800, image: img("photo-1556679343-c7306c1976bc") },
  { id: "b3", category: "boissons", name: "Eau Minérale (50cl)", description: "", price: 500, image: img("photo-1548839140-29a749e1cf4d") },
  { id: "b4", category: "boissons", name: "Bière Locale (Flag, Awooyo)", description: "", price: 1000, image: img("photo-1608270586620-248524c67de9") },
  { id: "b5", category: "boissons", name: "Soft Drinks", description: "Coca-Cola, Fanta, Sprite", price: 700, image: img("photo-1581636625402-29b2a704ef13") },
  { id: "b6", category: "boissons", name: "Café / Thé", description: "", price: 600, image: img("photo-1495474472287-4d71bcdd2085") },
];

export const GALLERY_IMAGES = [
  "photo-1414235077428-338989a2e8c0",
  "photo-1517248135467-4c7edcad34c4",
  "photo-1552566626-52f8b828add9",
  "photo-1559339352-11d035aa65de",
  "photo-1414235077428-338989a2e8c0",
  "photo-1555396273-367ea4eb4db5",
  "photo-1559925393-8be0ec4767c8",
  "photo-1600891964092-4316c288032e",
  "photo-1601050690597-df0568f70950",
  "photo-1565299585323-38d6b0865b47",
  "photo-1551218808-94e220e084d2",
  "photo-1530062845289-9109b2c9c868",
  "photo-1559339352-11d035aa65de",
  "photo-1535541183976-c4d44b4d1cc8",
  "photo-1485921325833-c519f76c4927",
  "photo-1559329007-40df8a9345d8",
].map((id, i) => ({
  id: `gal-${i}`,
  src: `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=70`,
}));
