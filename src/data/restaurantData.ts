export interface MenuItem {
  id: string;
  name: string;
  category: string;
  description: string;
  price: string;
  image: string;
  tags?: string[];
  calories?: string;
}

export interface GalleryImage {
  id: string;
  title: string;
  category: string;
  url: string;
  span?: string;
}

export const RESTAURANT_INFO = {
  name: "La Terrazza Café & Restaurant",
  tagline: "An Elevated Dining Experience",
  address: "317, Third Floor, The Centaurus Mall, Jinnah Avenue, F-8/4, Islamabad, Pakistan",
  phone: "+92 51 8483663",
  website: "https://laterrazza.cafe/",
  hours: [
    { days: "Monday – Thursday", time: "12:00 PM – 11:30 PM" },
    { days: "Friday – Sunday", time: "11:00 AM – 12:30 AM" }
  ]
};

export const SIGNATURE_EXPERIENCES = [
  {
    id: "steaks",
    title: "Prime Aged Steaks",
    subtitle: "Meticulously Sourced & Perfectly Charred",
    description: "Savor our signature dry-aged cuts grilled to absolute perfection over open flame, served with truffle butter and artisan sides.",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "mediterranean",
    title: "Mediterranean Delicacies",
    subtitle: "Sun-Kissed Flavors of the Coast",
    description: "Fresh seafood, wood-fired flatbreads, vibrant mezze platters, and authentic herb-infused olive oils transporting you to the azure coast.",
    image: "https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "panasian",
    title: "Pan Asian Mastery",
    subtitle: "Wok-Tossed Artistry & Delicate Sushi",
    description: "An exquisite balance of umami, fire, and freshness featuring hand-crafted dim sum, aromatic curries, and masterfully seared robata.",
    image: "https://images.unsplash.com/photo-1552611052-33e04de081de?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "breakfast",
    title: "Regal Breakfast & Brunch",
    subtitle: "Morning Elegance with a Skyline View",
    description: "Start your day above Islamabad with artisan pastries, organic eggs benedict, fluffy brioche french toast, and fresh fruit parfaits.",
    image: "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "coffee",
    title: "Artisan Coffee & Patisserie",
    subtitle: "Single-Origin Roasts & Master Confections",
    description: "Immaculately crafted lattes, hand-poured specialty coffees, and French patisserie made fresh daily by our master pastry chefs.",
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=1200&q=80"
  }
];

export const MENU_CATEGORIES = [
  "All",
  "Starters",
  "Soups & Salads",
  "Steaks",
  "Main Course",
  "Mediterranean",
  "Pan Asian",
  "Pizza",
  "Desserts",
  "Beverages",
  "Coffee"
];

export const MENU_ITEMS: MenuItem[] = [
  // Starters
  {
    id: "m1",
    name: "Truffle & Wild Mushroom Arancini",
    category: "Starters",
    description: "Crispy risotto spheres infused with black truffle paste, wild forest mushrooms, and molten mozzarella center with saffron aioli.",
    price: "PKR 2,450",
    image: "https://images.unsplash.com/photo-1541529086526-db283c563270?auto=format&fit=crop&w=800&q=80",
    tags: ["Signature", "Vegetarian"]
  },
  {
    id: "m2",
    name: "Dynamite Crispy Prawns",
    category: "Starters",
    description: "Jumbo tiger prawns fried to golden crispness, tossed in our signature spicy creamy dynamite glaze with scallions and tobiko.",
    price: "PKR 2,890",
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=800&q=80",
    tags: ["Chef's Special"]
  },
  {
    id: "m3",
    name: "Pan-Seared Foie Gras",
    category: "Starters",
    description: "Delicate duck liver served on toasted brioche with spiced fig compote, aged balsamic reduction, and toasted pistachios.",
    price: "PKR 3,600",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80",
    tags: ["Exclusive"]
  },

  // Soups & Salads
  {
    id: "m4",
    name: "Roasted Wild Mushroom Velouté",
    category: "Soups & Salads",
    description: "Velvety cream soup of porcini and button mushrooms with white truffle oil drizzle and herb-buttered croutons.",
    price: "PKR 1,650",
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=800&q=80",
    tags: ["Vegetarian"]
  },
  {
    id: "m5",
    name: "La Terrazza Burrata & Heirloom Tomato",
    category: "Soups & Salads",
    description: "Fresh imported Italian burrata cheese, multi-colored heirloom tomatoes, basil pesto, pine nuts, and 25-year aged Modena balsamic glaze.",
    price: "PKR 2,750",
    image: "https://images.unsplash.com/photo-1592417817098-8f3d691a4bf5?auto=format&fit=crop&w=800&q=80",
    tags: ["Signature", "Vegetarian"]
  },
  {
    id: "m6",
    name: "Crispy Calamari & Quinoa Salad",
    category: "Soups & Salads",
    description: "Tender salt-and-pepper calamari over organic tri-color quinoa, baby spinach, avocado, cherry tomatoes, and citrus yuzu vinaigrette.",
    price: "PKR 2,300",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80",
    tags: ["Healthy Choice"]
  },

  // Steaks
  {
    id: "m7",
    name: "Wagyu Ribeye MB7+",
    category: "Steaks",
    description: "Exquisite marbling that melts in your mouth. Grilled over open fire with garlic herb butter, roasted shallots, and truffle fries.",
    price: "PKR 9,800",
    image: "https://images.unsplash.com/photo-1603048588665-791ca8aea617?auto=format&fit=crop&w=800&q=80",
    tags: ["Chef's Special", "Signature"]
  },
  {
    id: "m8",
    name: "Prime Australian Tenderloin",
    category: "Steaks",
    description: "Extremely tender 300g grass-fed tenderloin steak paired with wild mushroom cognac sauce and seasonal grilled asparagus.",
    price: "PKR 7,500",
    image: "https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=800&q=80",
    tags: ["Popular"]
  },
  {
    id: "m9",
    name: "Tomahawk MB5+ (For Two)",
    category: "Steaks",
    description: "A magnificent 1.2kg bone-in ribeye presented table-side with roasted bone marrow, chimichurri, and peppercorn jus.",
    price: "PKR 16,500",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80",
    tags: ["Signature", "For Two"]
  },

  // Main Course
  {
    id: "m10",
    name: "Pan-Roasted Chilean Sea Bass",
    category: "Main Course",
    description: "Melt-in-your-mouth sea bass fillet served atop saffron risotto, baby bok choy, and ginger-lemongrass beurre blanc.",
    price: "PKR 6,200",
    image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80",
    tags: ["Signature"]
  },
  {
    id: "m11",
    name: "Slow-Braised Lamb Shank",
    category: "Main Course",
    description: "New Zealand lamb shank cooked for 12 hours in rich aromatic red wine jus, served with creamy truffle mashed potatoes.",
    price: "PKR 4,950",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80",
    tags: ["Popular"]
  },
  {
    id: "m12",
    name: "Chicken Supreme with Morel Cream",
    category: "Main Course",
    description: "Pan-seared organic chicken breast stuffed with herb butter, served with wild morel mushroom cream sauce and baby vegetables.",
    price: "PKR 3,400",
    image: "https://images.unsplash.com/photo-1604908176997-125f2596f378?auto=format&fit=crop&w=800&q=80",
    tags: ["Halal"]
  },

  // Mediterranean
  {
    id: "m13",
    name: "Seafood Paella Valenciana",
    category: "Mediterranean",
    description: "Saffron-infused bomba rice simmered with tiger prawns, calamari, mussels, fresh fish, bell peppers, and Spanish paprika.",
    price: "PKR 4,800",
    image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=800&q=80",
    tags: ["Signature"]
  },
  {
    id: "m14",
    name: "Greek Lemon Herb Grilled Lamb Cutlets",
    category: "Mediterranean",
    description: "Marinated rack of lamb with oregano, garlic, and fresh lemon, served with tzatziki, Greek salad, and garlic pita bread.",
    price: "PKR 5,200",
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80",
    tags: ["Chef's Special"]
  },

  // Pan Asian
  {
    id: "m15",
    name: "Crispy Peking Duck Bao Buns",
    category: "Pan Asian",
    description: "Steamed fluffy bao buns filled with crispy duck confit, cucumber ribbons, scallions, and hoisin plum glaze.",
    price: "PKR 2,650",
    image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=800&q=80",
    tags: ["Popular"]
  },
  {
    id: "m16",
    name: "Black Cod in Sweet Miso",
    category: "Pan Asian",
    description: "Alaskan black cod marinated for 48 hours in Saikyo miso and sweet mirin, broiled to golden caramelized perfection.",
    price: "PKR 5,900",
    image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=800&q=80",
    tags: ["Signature"]
  },
  {
    id: "m17",
    name: "Dynamite Lobster & Avocado Roll",
    category: "Pan Asian",
    description: "Inside-out sushi roll with tempura lobster, avocado, cucumber, topped with spicy seared crab and unagi sauce.",
    price: "PKR 3,500",
    image: "https://images.unsplash.com/photo-1611143669185-af224c5e3252?auto=format&fit=crop&w=800&q=80",
    tags: ["Freshly Rolled"]
  },

  // Pizza
  {
    id: "m18",
    name: "Truffle & Prosciutto Wood-Fired Pizza",
    category: "Pizza",
    description: "Hand-stretched sourdough pizza with fior di latte, San Marzano tomatoes, aged prosciutto di Parma, wild arugula, and black truffle shaving.",
    price: "PKR 3,200",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80",
    tags: ["Wood-Fired", "Signature"]
  },
  {
    id: "m19",
    name: "Quattro Formaggi & Hot Honey",
    category: "Pizza",
    description: "Mozzarella, Gorgonzola dolce, Fontina, Parmigiano-Reggiano, finished with artisanal chili-infused wildflower honey.",
    price: "PKR 2,900",
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=800&q=80",
    tags: ["Vegetarian"]
  },

  // Desserts
  {
    id: "m20",
    name: "Artisan Tiramisu al Forno",
    category: "Desserts",
    description: "Classic Italian savoiardi soaked in single-origin espresso and Marsala wine, layered with velvety mascarpone cream and Valrhona cocoa.",
    price: "PKR 1,750",
    image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=800&q=80",
    tags: ["Signature"]
  },
  {
    id: "m21",
    name: "Molten Valrhona Chocolate Soufflé",
    category: "Desserts",
    description: "Warm dark chocolate soufflé with a flowing molten center, served with Madagascan vanilla bean gelato.",
    price: "PKR 1,950",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80",
    tags: ["Made to Order"]
  },

  // Beverages
  {
    id: "m22",
    name: "La Terrazza Royal Summer Cooler",
    category: "Beverages",
    description: "Muddled fresh passion fruit, mint leaves, elderflower cordial, lime juice, topped with sparkling artisanal tonic water.",
    price: "PKR 950",
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80",
    tags: ["Refreshing"]
  },
  {
    id: "m23",
    name: "Emerald Basil & Cucumber Fizz",
    category: "Beverages",
    description: "Fresh cucumber juice, sweet Thai basil leaves, squeezed lime, and organic agave nectar with ginger ale.",
    price: "PKR 890",
    image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=800&q=80",
    tags: ["Mocktail"]
  },

  // Coffee
  {
    id: "m24",
    name: "Spanish Saffron Latte",
    category: "Coffee",
    description: "Double shot of specialty artisan espresso infused with pure Kashmiri saffron threads, steamed milk, and condensed milk touch.",
    price: "PKR 950",
    image: "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=800&q=80",
    tags: ["Signature Coffee"]
  },
  {
    id: "m25",
    name: "Spanish Cortado & Valrhona Mocha",
    category: "Coffee",
    description: "Equal parts espresso and textured milk, paired with melted single-origin 70% dark chocolate.",
    price: "PKR 850",
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80",
    tags: ["Barista Pick"]
  }
];

export const GALLERY_IMAGES: GalleryImage[] = [
  {
    id: "g1",
    title: "Main Dining Hall Interior",
    category: "Interior",
    url: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80",
    span: "col-span-1 md:col-span-2 row-span-2"
  },
  {
    id: "g2",
    title: "Signature Wagyu Steak",
    category: "Culinary",
    url: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80",
    span: "col-span-1 row-span-1"
  },
  {
    id: "g3",
    title: "Terrace Sunset View over Islamabad",
    category: "Atmosphere",
    url: "https://images.unsplash.com/photo-1578474846511-04ba529f0b88?auto=format&fit=crop&w=800&q=80",
    span: "col-span-1 row-span-1"
  },
  {
    id: "g4",
    title: "Artisan Coffee Bar",
    category: "Beverages",
    url: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=800&q=80",
    span: "col-span-1 row-span-1"
  },
  {
    id: "g5",
    title: "Wood-Fired Neapolitan Pizza",
    category: "Culinary",
    url: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1200&q=80",
    span: "col-span-1 md:col-span-2 row-span-1"
  },
  {
    id: "g6",
    title: "Fine Dining Ambiance",
    category: "Interior",
    url: "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=800&q=80",
    span: "col-span-1 row-span-1"
  },
  {
    id: "g7",
    title: "Exquisite Dessert Presentation",
    category: "Culinary",
    url: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=800&q=80",
    span: "col-span-1 row-span-1"
  }
];
