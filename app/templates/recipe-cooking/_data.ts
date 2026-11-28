export const RECIPE_SITE = {
  name: "CookBook",
  basePath: "/templates/recipe-cooking",
  tagline: "Small kitchen, honest recipes.",
  description:
    "A warm recipe template with a browsable index, full recipe pages, and the story behind the kitchen.",
  contact: {
    email: "hello@cookbook.kitchen",
    location: "Kitchen No. 4, 18 Saffron Lane",
    hours: "Tuesday to Sunday, 10:00 - 21:00",
    note: "Recipe questions, workshop requests, and long notes about butter all arrive in the same inbox.",
  },
} as const;

export type DishKey =
  | "salmon"
  | "risotto"
  | "caesar"
  | "tiramisu"
  | "tomyum"
  | "wellington"
  | "bruschetta";

export type RecipeDifficulty = "Easy" | "Medium" | "Hard";

export interface RecipeCategory {
  name: string;
  count: number;
}

export const RECIPE_CATEGORIES: RecipeCategory[] = [
  { name: "All Recipes", count: 48 },
  { name: "Appetizers", count: 12 },
  { name: "Main Courses", count: 16 },
  { name: "Desserts", count: 8 },
  { name: "Soups", count: 6 },
  { name: "Salads", count: 4 },
  { name: "Beverages", count: 2 },
];

export interface Recipe {
  slug: string;
  title: string;
  category: string;
  description: string;
  cookTime: string;
  prepTime: string;
  servings: number;
  difficulty: RecipeDifficulty;
  rating: number;
  reviews: number;
  gradient: string;
  dish: DishKey;
  ingredients: string[];
  steps: string[];
  tips: string[];
}

export const FEATURED_RECIPE: Recipe = {
  slug: "pan-seared-salmon-lemon-butter",
  title: "Pan-Seared Salmon with Lemon Butter",
  category: "Main Courses",
  description:
    "A perfectly crispy salmon fillet drizzled with a luxurious lemon butter sauce, served alongside roasted asparagus and baby potatoes.",
  cookTime: "35 min",
  prepTime: "10 min",
  servings: 4,
  difficulty: "Medium",
  rating: 4.9,
  reviews: 328,
  gradient: "bg-gradient-to-br from-orange-400 to-rose-500",
  dish: "salmon",
  ingredients: [
    "4 salmon fillets (6 oz each)",
    "2 tbsp olive oil",
    "3 tbsp unsalted butter",
    "2 cloves garlic, minced",
    "Juice of 1 lemon",
    "1 tbsp fresh dill, chopped",
    "Salt and pepper to taste",
    "1 lb asparagus, trimmed",
    "1 lb baby potatoes, halved",
  ],
  steps: [
    "Pat salmon fillets dry and season generously with salt and pepper on both sides.",
    "Heat olive oil in a large skillet over medium-high heat until shimmering.",
    "Place salmon skin-side up and cook for 4 minutes until a golden crust forms.",
    "Flip carefully and cook for another 3 minutes for medium doneness.",
    "Remove salmon from pan and set aside on a warm plate.",
    "In the same pan, reduce heat to medium and add butter and garlic.",
    "Once butter is melted and garlic is fragrant, add lemon juice and dill.",
    "Drizzle the lemon butter sauce over the salmon and serve with roasted vegetables.",
  ],
  tips: [
    "Let the pan heat until the oil shimmers before the fish goes in. A cold pan steams the skin instead of crisping it.",
    "Rest the fillets for two minutes off the heat so the center finishes gently and stays moist.",
    "Spoon the lemon butter over the salmon at the table, not in the pan, so the dill keeps its color and bite.",
  ],
};

export const RECIPES: Recipe[] = [
  {
    slug: "mushroom-risotto",
    title: "Mushroom Risotto",
    category: "Main Courses",
    description:
      "Arborio rice stirred slowly with stock, finished with butter and parmesan, and folded through mushrooms browned until their edges curl.",
    cookTime: "45 min",
    prepTime: "10 min",
    servings: 4,
    difficulty: "Medium",
    rating: 4.7,
    reviews: 214,
    gradient: "bg-gradient-to-br from-amber-300 to-yellow-500",
    dish: "risotto",
    ingredients: [
      "1 1/2 cups arborio rice",
      "5 cups warm vegetable stock",
      "12 oz mixed mushrooms, sliced",
      "1 small onion, finely chopped",
      "2 cloves garlic, minced",
      "1/2 cup dry white wine",
      "3 tbsp unsalted butter",
      "1/2 cup grated parmesan",
      "2 tbsp fresh parsley, chopped",
      "Salt and pepper to taste",
    ],
    steps: [
      "Brown the mushrooms in a wide pan with a little oil until their edges darken, then set them aside.",
      "Sweat the onion in the same pan until translucent, add the garlic, and cook for one more minute.",
      "Stir in the rice and toast it for two minutes so every grain is glossy.",
      "Pour in the wine and stir until the pan is nearly dry.",
      "Add the warm stock one ladle at a time, stirring, waiting for each addition to be absorbed.",
      "After about 18 minutes the rice should be tender with a slight bite in the center.",
      "Fold in the mushrooms, butter, parmesan, and parsley, then season and rest for two minutes.",
      "Spoon into warm bowls and finish with a little more parmesan.",
    ],
    tips: [
      "Keep the stock warm in a second pot. Cold stock stalls the cooking and makes the rice gluey.",
      "Stir with a wooden spoon at a steady pace. Risotto wants attention, not violence.",
      "The finished risotto should flow when you tap the bowl. If it stands in a mound, loosen it with stock.",
    ],
  },
  {
    slug: "caesar-salad",
    title: "Caesar Salad",
    category: "Salads",
    description:
      "Crisp romaine, torn sourdough croutons, and a sharp anchovy dressing emulsified by hand, finished with shaved parmesan.",
    cookTime: "15 min",
    prepTime: "10 min",
    servings: 2,
    difficulty: "Easy",
    rating: 4.5,
    reviews: 189,
    gradient: "bg-gradient-to-br from-green-300 to-emerald-500",
    dish: "caesar",
    ingredients: [
      "2 romaine hearts, leaves separated",
      "3 cups sourdough, torn into pieces",
      "4 tbsp olive oil",
      "2 anchovy fillets, mashed",
      "1 egg yolk",
      "1 tbsp Dijon mustard",
      "1 tbsp lemon juice",
      "1 small garlic clove, grated",
      "1/3 cup grated parmesan",
      "Black pepper to taste",
    ],
    steps: [
      "Toss the torn bread with two tablespoons of olive oil and toast until the edges are deep gold.",
      "Whisk the egg yolk, mustard, lemon juice, and grated garlic in a bowl.",
      "Add the mashed anchovy and whisk until the mixture is smooth.",
      "Stream in the remaining olive oil while whisking so the dressing thickens and holds.",
      "Stir in half of the parmesan and a generous grind of black pepper.",
      "Toss the romaine with just enough dressing to coat each leaf.",
      "Add the croutons, shave the rest of the parmesan over the top, and serve immediately.",
    ],
    tips: [
      "Dry the lettuce properly. Water on the leaves makes the dressing slide off instead of cling.",
      "Taste the dressing before it hits the salad. Anchovy, lemon, and salt should be balanced, not shy.",
      "Dress at the last moment so the croutons stay crunchy.",
    ],
  },
  {
    slug: "tiramisu",
    title: "Tiramisu",
    category: "Desserts",
    description:
      "Ladyfingers soaked in strong espresso, layered with mascarpone cream and finished with a bitter cocoa dusting. No baking, one overnight rest.",
    cookTime: "30 min",
    prepTime: "25 min",
    servings: 8,
    difficulty: "Medium",
    rating: 4.8,
    reviews: 402,
    gradient: "bg-gradient-to-br from-amber-600 to-yellow-800",
    dish: "tiramisu",
    ingredients: [
      "4 egg yolks",
      "1/2 cup sugar",
      "16 oz mascarpone, room temperature",
      "1 cup heavy cream",
      "1 1/2 cups strong espresso, cooled",
      "24 ladyfingers",
      "2 tbsp cocoa powder",
      "1 tsp vanilla extract",
      "A pinch of salt",
    ],
    steps: [
      "Whisk the yolks with the sugar and salt until pale and thick enough to ribbon.",
      "Fold the mascarpone into the yolks in three additions, keeping the mixture light.",
      "Whip the cream with the vanilla to soft peaks, then fold it through the mascarpone base.",
      "Dip each ladyfinger in the espresso for a single second, no longer.",
      "Line the base of a dish with half the soaked biscuits.",
      "Spread half the cream over them, add a second layer of biscuits, then the remaining cream.",
      "Cover and chill for at least six hours, preferably overnight.",
      "Dust with cocoa just before serving so it stays dry and bitter.",
    ],
    tips: [
      "Pull the mascarpone out of the fridge an hour ahead. Cold mascarpone splits when it is folded.",
      "One second per dip. Softer biscuits turn the whole dessert into pudding.",
      "Cocoa on top at the last minute keeps that dusty, sharp edge that cuts the cream.",
    ],
  },
  {
    slug: "tom-yum-soup",
    title: "Tom Yum Soup",
    category: "Soups",
    description:
      "A hot and sour broth built on lemongrass, lime leaves, and galangal, with shrimp and mushrooms added at the very end so they stay sweet.",
    cookTime: "25 min",
    prepTime: "10 min",
    servings: 4,
    difficulty: "Easy",
    rating: 4.6,
    reviews: 176,
    gradient: "bg-gradient-to-br from-red-400 to-orange-500",
    dish: "tomyum",
    ingredients: [
      "5 cups water or light chicken stock",
      "2 stalks lemongrass, bruised and cut into lengths",
      "6 kaffir lime leaves, torn",
      "4 slices galangal",
      "8 oz shrimp, peeled",
      "6 oz oyster mushrooms, halved",
      "3 tbsp fish sauce",
      "3 tbsp lime juice",
      "2 tbsp chili paste",
      "1 small tomato, cut into wedges",
      "Cilantro to finish",
    ],
    steps: [
      "Bring the water to a gentle boil with the lemongrass, lime leaves, and galangal.",
      "Simmer for eight minutes so the aromatics give up their flavor.",
      "Add the mushrooms and tomato and cook for three minutes.",
      "Stir in the chili paste and fish sauce and taste the broth.",
      "Slide the shrimp in and cook just until they curl and turn opaque.",
      "Take the pot off the heat and add the lime juice, tasting for the balance of hot and sour.",
      "Ladle into bowls and finish with cilantro.",
    ],
    tips: [
      "Add lime juice off the heat. Boiled lime turns dull and slightly bitter.",
      "Bruise the lemongrass with the back of a knife; the oils will not release otherwise.",
      "If the broth tastes flat, add fish sauce before adding more lime, then taste again.",
    ],
  },
  {
    slug: "beef-wellington",
    title: "Beef Wellington",
    category: "Main Courses",
    description:
      "A center-cut tenderloin seared, brushed with mushroom duxelles and prosciutto, wrapped in puff pastry, and baked until the crust is deep gold.",
    cookTime: "90 min",
    prepTime: "40 min",
    servings: 6,
    difficulty: "Hard",
    rating: 4.9,
    reviews: 267,
    gradient: "bg-gradient-to-br from-red-700 to-rose-900",
    dish: "wellington",
    ingredients: [
      "2 lb center-cut beef tenderloin",
      "1 lb mushrooms, finely chopped",
      "8 slices prosciutto",
      "2 sheets puff pastry",
      "2 tbsp Dijon mustard",
      "2 shallots, minced",
      "2 cloves garlic, minced",
      "3 tbsp butter",
      "1 egg, beaten",
      "Salt and pepper to taste",
    ],
    steps: [
      "Season the beef heavily and sear it on all sides in a hot pan, then brush it with mustard and chill.",
      "Cook the shallots, garlic, and mushrooms in butter until the mixture is dry, almost paste-like.",
      "Lay the prosciutto on plastic wrap, spread the duxelles over it, and roll the beef up tightly.",
      "Chill the wrapped beef for at least thirty minutes so it holds its shape.",
      "Roll the pastry out, unwrap the beef onto it, and seal the ends with beaten egg.",
      "Score the top lightly, brush with egg, and chill again for fifteen minutes.",
      "Bake at 425F for 35 to 40 minutes until the pastry is deep gold and the center reads 125F.",
      "Rest for ten minutes before carving with a sharp knife.",
    ],
    tips: [
      "The duxelles must be genuinely dry. Any moisture left in the mushrooms will steam the pastry from below.",
      "Chill at every stage. Warm beef and warm pastry are the two ways this dish collapses.",
      "Use a thermometer and trust it more than the clock; ovens disagree with each other.",
    ],
  },
  {
    slug: "bruschetta",
    title: "Bruschetta",
    category: "Appetizers",
    description:
      "Grilled sourdough rubbed with garlic, piled with ripe tomatoes, torn basil, and good olive oil. Five ingredients, no shortcuts.",
    cookTime: "10 min",
    prepTime: "10 min",
    servings: 4,
    difficulty: "Easy",
    rating: 4.4,
    reviews: 143,
    gradient: "bg-gradient-to-br from-rose-300 to-red-400",
    dish: "bruschetta",
    ingredients: [
      "8 slices sourdough, cut thick",
      "4 ripe tomatoes, diced",
      "1 clove garlic, halved",
      "12 basil leaves, torn",
      "3 tbsp extra virgin olive oil",
      "1 tsp flaky salt",
      "Black pepper to taste",
    ],
    steps: [
      "Dice the tomatoes, salt them lightly, and let them sit for ten minutes.",
      "Drain the liquid that collects and fold in the torn basil and olive oil.",
      "Grill or toast the bread until both sides are crisp and lightly charred.",
      "Rub the warm bread with the cut garlic while it is still hot.",
      "Spoon the tomatoes over the bread, adding a little of the juices.",
      "Finish with flaky salt, black pepper, and one more thread of olive oil.",
    ],
    tips: [
      "Salt the tomatoes first and pour off the water. Otherwise the bread turns soft before the first bite.",
      "Rub the garlic on the bread, never in the tomato bowl; raw garlic in the mix overwhelms everything.",
      "Use tomatoes you would eat on their own. This recipe has nowhere to hide them.",
    ],
  },
];

export const ALL_RECIPES: Recipe[] = [FEATURED_RECIPE, ...RECIPES];

export function getRecipe(slug: string) {
  return ALL_RECIPES.find((recipe) => recipe.slug === slug);
}

export function recipeHref(slug: string) {
  return `${RECIPE_SITE.basePath}/recipes/${slug}`;
}

export function recipesHref() {
  return `${RECIPE_SITE.basePath}/recipes`;
}

export function aboutHref() {
  return `${RECIPE_SITE.basePath}/about`;
}

export function homeHref() {
  return RECIPE_SITE.basePath;
}

export const ABOUT_STORY = {
  eyebrow: "Our story",
  heading: "Cooked slowly, written down properly.",
  lead: "CookBook began as a shared notebook between two cooks who kept losing their own recipes in group chats. The notebook is a website now, but the rule has not changed: nothing gets published until it has been cooked four times.",
  paragraphs: [
    "Once to see whether it works. Once to break it, badly, on purpose. Once with a timer running so the numbers stop being a guess. And once for people who are not being polite about it, which is the only test that matters.",
    "The kitchen is small. There is one good pan, a shelf of mismatched bowls, and a window that lets in too much afternoon light. Most of what lives here came out of that room on an ordinary weekday, not a photo shoot.",
    "The index stays short on purpose. If a recipe is on the shelf, someone still cooks it in the middle of a busy week, without a trip to a specialty shop.",
  ],
};

export interface KitchenPrinciple {
  title: string;
  body: string;
}

export const KITCHEN_PRINCIPLES: KitchenPrinciple[] = [
  {
    title: "Ingredients first",
    body: "Buy the good butter, the real parmesan, the lemon that actually smells like a lemon. Technique cannot rescue a shopping list.",
  },
  {
    title: "Times that tell the truth",
    body: "Prep time is what it takes a calm person with a clear counter. Cook time is measured with a timer, not with optimism.",
  },
  {
    title: "Written for the second attempt",
    body: "Every step says what to look for, not just what to do, so the recipe still works when your pan, your stove, or your evening runs hot.",
  },
];
