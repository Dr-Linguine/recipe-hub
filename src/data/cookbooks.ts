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
