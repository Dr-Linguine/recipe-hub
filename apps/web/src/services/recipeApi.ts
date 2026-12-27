import type { Cookbook, Recipe } from '../types'

export type RecipeInput = Omit<Recipe, 'id'>
export type CookbookSummary = Omit<Cookbook, 'recipes'>
export type NewCookbook = Pick<Cookbook, 'name' | 'description'>

const apiBase = '/api'

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${apiBase}${path}`, {
    ...init,
    headers: {
      ...(init?.body ? { 'Content-Type': 'application/json' } : {}),
      ...init?.headers,
    },
  })

  const payload: unknown = await response.json().catch(() => null)
  if (!response.ok) {
    const message = isRecord(payload) && typeof payload.error === 'string'
      ? payload.error
      : `Request failed with status ${response.status}.`
    throw new Error(message)
  }

  return payload as T
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

export function getCookbooks(): Promise<CookbookSummary[]> {
  return request<CookbookSummary[]>('/cookbooks')
}

export function createCookbook(cookbook: NewCookbook): Promise<CookbookSummary> {
  return request<CookbookSummary>('/cookbooks', {
    method: 'POST',
    body: JSON.stringify(cookbook),
  })
}

export function renameCookbook(cookbookId: string, name: string): Promise<CookbookSummary> {
  return request<CookbookSummary>(`/cookbooks/${encodeURIComponent(cookbookId)}`, {
    method: 'PATCH',
    body: JSON.stringify({ name }),
  })
}

export function deleteCookbook(cookbookId: string): Promise<void> {
  return request<void>(`/cookbooks/${encodeURIComponent(cookbookId)}`, { method: 'DELETE' })
}

export function getCookbookRecipes(cookbookId: string): Promise<Recipe[]> {
  return request<Recipe[]>(`/cookbooks/recipes?cookbookId=${encodeURIComponent(cookbookId)}`)
}

export function getRecipeStoreRecipes(): Promise<Recipe[]> {
  return request<Recipe[]>('/recipe-store/recipes')
}

export async function createRecipe(cookbookId: string, recipe: RecipeInput): Promise<Recipe> {
  const result = await request<{ recipe: Recipe }>('/createRecipe', {
    method: 'POST',
    body: JSON.stringify({ ...recipe, cookbookId }),
  })
  return result.recipe
}

export async function addRecipe(cookbookId: string, recipeId: number): Promise<Recipe> {
  const result = await request<{ recipe: Recipe; alreadyAdded: boolean }>('/cookbook/addRecipe', {
    method: 'POST',
    body: JSON.stringify({ cookbookId, recipeId }),
  })
  return result.recipe
}

export async function editRecipe(cookbookId: string, recipeId: number, recipe: RecipeInput): Promise<Recipe> {
  const result = await request<{ recipe: Recipe }>('/editRecipe', {
    method: 'POST',
    body: JSON.stringify({ ...recipe, cookbookId, id: recipeId }),
  })
  return result.recipe
}

export function deleteRecipe(cookbookId: string, recipeId: number): Promise<void> {
  return request<void>(`/cookbooks/${encodeURIComponent(cookbookId)}/recipes/${recipeId}`, { method: 'DELETE' })
}
