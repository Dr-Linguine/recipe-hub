import type { Cookbook, Recipe } from '../types'

export const startingRecipes: Recipe[] = [
  {
    id: 1,
    title: 'Sunday lemon pasta',
    category: 'Dinner',
    minutes: 25,
    description: 'Bright lemon, a little parmesan, and the kind of sauce you mop up with bread.',
    ingredients: ['12 oz pasta', '1 lemon, zested and juiced', '½ cup parmesan', '3 tbsp olive oil', 'Fresh black pepper'],
    method: ['Cook pasta until just tender; save a mug of pasta water.', 'Whisk lemon, olive oil, parmesan, and pepper.', 'Toss with pasta and a splash of pasta water until glossy.'],
    art: 'pasta',
    symbol: '🍋',
  },
  {
    id: 2,
    title: 'The good morning bowl',
    category: 'Breakfast',
    minutes: 10,
    description: 'Creamy oats with berries, honey, and toasted nuts for slow mornings.',
    ingredients: ['½ cup rolled oats', '1 cup milk of choice', 'A handful of berries', '1 tbsp toasted nuts', 'Honey to taste'],
    method: ['Simmer oats and milk until creamy, about 6 minutes.', 'Spoon into a bowl and add berries and toasted nuts.', 'Finish with a little honey.'],
    art: 'oats',
    symbol: '🫐',
  },
  {
    id: 3,
    title: 'A very green lunch',
    category: 'Lunch',
    minutes: 15,
    description: 'Crunchy greens, creamy avocado, and a herby dressing that does the most.',
    ingredients: ['2 cups mixed greens', '1 ripe avocado', '½ cucumber', '2 tbsp plain yogurt', 'Dill, lemon, and salt'],
    method: ['Whisk yogurt with chopped dill, lemon juice, and a pinch of salt.', 'Slice avocado and cucumber.', 'Pile everything onto the greens and drizzle generously.'],
    art: 'greens',
    symbol: '🥑',
  },
]

export const recipeStoreRecipes: Recipe[] = [
  {
    id: 101,
    title: 'Honey roasted carrots',
    category: 'Side',
    minutes: 35,
    description: 'Sweet, caramelized carrots with thyme and a bright squeeze of lemon.',
    ingredients: ['1 lb carrots', '2 tbsp honey', '1 tbsp olive oil', 'A few thyme sprigs', 'Lemon wedges'],
    method: ['Heat the oven to 425°F.', 'Toss carrots with honey, olive oil, thyme, and salt.', 'Roast until tender and caramelized, about 25–35 minutes.', 'Finish with lemon.'],
    art: 'dessert',
    symbol: '🥕',
    creatorName: 'Daniel Germain',
  },
  {
    id: 102,
    title: 'Cozy tomato soup',
    category: 'Lunch',
    minutes: 30,
    description: 'A silky pantry tomato soup made for long lunches and grilled cheese.',
    ingredients: ['2 cans whole tomatoes', '1 onion, diced', '2 garlic cloves', '2 cups vegetable broth', 'Cream or olive oil'],
    method: ['Sauté onion until soft, then add garlic.', 'Add tomatoes and broth; simmer for 20 minutes.', 'Blend until smooth and season to taste.', 'Swirl with cream or olive oil before serving.'],
    art: 'greens',
    symbol: '🍅',
    creatorName: 'Chris Germain',
  },
  {
    id: 103,
    title: 'Crispy chickpea tacos',
    category: 'Dinner',
    minutes: 25,
    description: 'Spiced chickpeas, crunchy cabbage, and lime crema in warm tortillas.',
    ingredients: ['1 can chickpeas', '8 small tortillas', '2 cups shredded cabbage', '1 tsp smoked paprika', 'Lime crema'],
    method: ['Pat chickpeas dry and toss with oil and spices.', 'Sauté until crisp and golden.', 'Warm tortillas and fill with cabbage and chickpeas.', 'Top with lime crema.'],
    art: 'pasta',
    symbol: '🌮',
    creatorName: 'Jacob Kendall',
  },
  {
    id: 104,
    title: 'Berry almond cake',
    category: 'Dessert',
    minutes: 50,
    description: 'A tender almond cake scattered with berries and sparkling sugar.',
    ingredients: ['1½ cups flour', '¾ cup almond flour', '½ cup butter', '2 eggs', '1 cup fresh berries'],
    method: ['Heat the oven to 350°F and grease a 9-inch pan.', 'Cream butter and sugar, then beat in eggs.', 'Fold in flours and spoon into the pan.', 'Top with berries and bake until golden, about 40 minutes.'],
    art: 'dessert',
    symbol: '🍓',
    creatorName: 'Ashlyn Kendall',
  },
  {
    id: 105,
    title: 'Herby potato salad',
    category: 'Lunch',
    minutes: 40,
    description: 'Warm potatoes tossed with mustard, pickles, herbs, and plenty of crunch.',
    ingredients: ['2 lb baby potatoes', '2 tbsp Dijon mustard', '1/3 cup olive oil', 'Dill and parsley', 'Pickles, chopped'],
    method: ['Boil potatoes until tender; drain and halve while warm.', 'Whisk mustard and olive oil.', 'Toss potatoes with dressing, pickles, and herbs.', 'Season and serve warm or chilled.'],
    art: 'oats',
    symbol: '🥔',
    creatorName: 'Alex Nowatowski',
  },
  {
    id: 106,
    title: 'Apple cinnamon toast',
    category: 'Breakfast',
    minutes: 12,
    description: 'Golden toast with cinnamon apples, yogurt, and a drizzle of maple.',
    ingredients: ['4 slices sourdough', '1 apple, thinly sliced', 'Cinnamon', 'Plain yogurt', 'Maple syrup'],
    method: ['Toast the sourdough until deeply golden.', 'Sauté apples with cinnamon until just soft.', 'Spread yogurt over toast and top with apples.', 'Finish with maple syrup.'],
    art: 'oats',
    symbol: '🍎',
    creatorName: 'Kevin Germain',
  },
  {
    id: 107,
    title: 'Garlic butter noodles',
    category: 'Dinner',
    minutes: 20,
    description: 'Silky noodles with browned garlic butter, parmesan, and fresh pepper.',
    ingredients: ['12 oz noodles', '6 tbsp butter', '4 garlic cloves', '½ cup parmesan', 'Black pepper'],
    method: ['Cook noodles, reserving some pasta water.', 'Brown butter gently and add sliced garlic.', 'Toss noodles with garlic butter and parmesan.', 'Loosen with pasta water and season generously.'],
    art: 'pasta',
    symbol: '🍜',
    creatorName: 'Matt Wallin',
  },
  {
    id: 108,
    title: 'Peach yogurt parfait',
    category: 'Breakfast',
    minutes: 8,
    description: 'Creamy yogurt, ripe peaches, granola, and a little honey.',
    ingredients: ['2 cups Greek yogurt', '2 ripe peaches', '1 cup granola', 'Honey', 'Fresh mint'],
    method: ['Slice the peaches.', 'Layer yogurt, peaches, and granola in two glasses.', 'Drizzle with honey and garnish with mint.'],
    art: 'dessert',
    symbol: '🍑',
    creatorName: 'Glen Miller',
  },
  {
    id: 109,
    title: 'Mushroom herb risotto',
    category: 'Dinner',
    minutes: 45,
    description: 'Slow-stirred rice with mushrooms, herbs, and a savory finish.',
    ingredients: ['1½ cups arborio rice', '8 oz mushrooms', '4 cups warm broth', '½ cup parmesan', 'Chives and parsley'],
    method: ['Brown mushrooms in a wide pan.', 'Toast rice, then add broth one ladle at a time.', 'Stir until rice is creamy and tender.', 'Fold in mushrooms, parmesan, and herbs.'],
    art: 'greens',
    symbol: '🍄',
    creatorName: 'Colton Smith',
  },
]

export const defaultCookbook: Cookbook = {
  id: 'my-kitchen',
  name: 'My Kitchen',
  description: 'Everyday favorites and recipes to come back to.',
  recipes: startingRecipes,
  createdAt: '2026-12-25T00:00:00.000Z',
}

export function loadCookbooks(): Cookbook[] {
  try {
    const savedCookbooks = window.sessionStorage.getItem('recipe-hub-cookbooks')
    if (savedCookbooks) {
      const parsedCookbooks: unknown = JSON.parse(savedCookbooks)
      if (Array.isArray(parsedCookbooks) && parsedCookbooks.length > 0) {
        return (parsedCookbooks as Cookbook[]).slice(0, 3)
      }
    }

    // Carry forward recipes saved by the earlier single-cookbook version.
    const legacyRecipes = window.localStorage.getItem('recipe-hub-recipes')
    if (legacyRecipes) {
      const parsedRecipes: unknown = JSON.parse(legacyRecipes)
      if (Array.isArray(parsedRecipes)) {
        return [{ ...defaultCookbook, recipes: parsedRecipes as Recipe[] }]
      }
    }
  } catch {
    return [defaultCookbook]
  }

  return [defaultCookbook]
}
