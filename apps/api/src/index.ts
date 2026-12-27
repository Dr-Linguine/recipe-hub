import express, { type Request, type Response } from 'express'
import { cookbooks, recipeStoreRecipes, recipesByCookbook } from './data.js'
import type { Recipe, RecipeInput } from './types.js'

const app = express()
const port = Number(process.env.PORT ?? 3001)

app.use(express.json({ limit: '100kb' }))

app.get('/api/health', (_request, response) => {
  response.json({ status: 'ok', service: 'recipe-hub-api' })
})

app.get('/api/cookbooks', (_request, response) => {
  response.json(cookbooks)
})

app.post('/api/cookbooks', (request, response) => {
  const body = asRecord(request.body)
  if (!body) {
    response.status(400).json({ error: 'Request body must be a JSON object.' })
    return
  }

  const name = nonEmptyString(body.name)
  const description = typeof body.description === 'string' ? body.description.trim() : ''
  if (!name) {
    response.status(400).json({ error: 'A cookbook name is required.' })
    return
  }
  if (cookbooks.some((cookbook) => cookbook.name.toLowerCase() === name.toLowerCase())) {
    response.status(409).json({ error: 'A cookbook with that name already exists.' })
    return
  }

  const id = createCookbookId(name)
  const cookbook = { id, name, description, createdAt: new Date().toISOString() }
  cookbooks.push(cookbook)
  recipesByCookbook.set(id, [])
  response.status(201).json(cookbook)
})

app.patch('/api/cookbooks/:cookbookId', (request, response) => {
  const cookbook = cookbooks.find((item) => item.id === request.params.cookbookId)
  if (!cookbook) {
    response.status(404).json({ error: `Cookbook "${request.params.cookbookId}" was not found.` })
    return
  }

  const body = asRecord(request.body)
  const name = body && nonEmptyString(body.name)
  if (!name) {
    response.status(400).json({ error: 'A cookbook name is required.' })
    return
  }
  if (cookbooks.some((item) => item.id !== cookbook.id && item.name.toLowerCase() === name.toLowerCase())) {
    response.status(409).json({ error: 'A cookbook with that name already exists.' })
    return
  }

  cookbook.name = name
  response.json(cookbook)
})

app.delete('/api/cookbooks/:cookbookId', (request, response) => {
  const index = cookbooks.findIndex((cookbook) => cookbook.id === request.params.cookbookId)
  if (index < 0) {
    response.status(404).json({ error: `Cookbook "${request.params.cookbookId}" was not found.` })
    return
  }

  const [deletedCookbook] = cookbooks.splice(index, 1)
  recipesByCookbook.delete(deletedCookbook.id)
  response.status(204).end()
})

app.get('/api/cookbooks/recipes', (request, response) => {
  const cookbookId = request.query.cookbookId
  if (typeof cookbookId !== 'string' || cookbookId.trim() === '') {
    response.status(400).json({ error: 'Query parameter cookbookId is required.' })
    return
  }

  const recipes = recipesByCookbook.get(cookbookId)
  if (!recipes) {
    response.status(404).json({ error: `Cookbook "${cookbookId}" was not found.` })
    return
  }

  response.json(recipes)
})

app.post('/api/createRecipe', (request, response) => {
  const body = asRecord(request.body)
  if (!body) {
    response.status(400).json({ error: 'Request body must be a JSON object.' })
    return
  }

  const cookbookId = nonEmptyString(body.cookbookId)
  if (!cookbookId) {
    response.status(400).json({ error: 'cookbookId is required.' })
    return
  }
  if (!cookbooks.some((cookbook) => cookbook.id === cookbookId)) {
    response.status(404).json({ error: `Cookbook "${cookbookId}" was not found.` })
    return
  }

  const parsedRecipe = parseRecipeInput(body)
  if ('error' in parsedRecipe) {
    response.status(400).json({ error: parsedRecipe.error })
    return
  }

  const recipe: Recipe = { id: nextRecipeId(), ...parsedRecipe.value }
  const cookbookRecipes = recipesByCookbook.get(cookbookId) ?? []
  recipesByCookbook.set(cookbookId, [recipe, ...cookbookRecipes])
  response.status(201).json({ recipe })
})

app.post('/api/cookbook/addRecipe', (request, response) => {
  const body = asRecord(request.body)
  if (!body) {
    response.status(400).json({ error: 'Request body must be a JSON object.' })
    return
  }

  const cookbookId = nonEmptyString(body.cookbookId)
  const recipeId = body.recipeId
  if (!cookbookId) {
    response.status(400).json({ error: 'cookbookId is required.' })
    return
  }
  if (typeof recipeId !== 'number' || !Number.isInteger(recipeId)) {
    response.status(400).json({ error: 'A numeric recipeId is required.' })
    return
  }

  const cookbookRecipes = recipesByCookbook.get(cookbookId)
  if (!cookbookRecipes) {
    response.status(404).json({ error: `Cookbook "${cookbookId}" was not found.` })
    return
  }

  const storeRecipe = recipeStoreRecipes.find((recipe) => recipe.id === recipeId)
  if (!storeRecipe) {
    response.status(404).json({ error: `Recipe-store recipe ${recipeId} was not found.` })
    return
  }

  const existingRecipe = cookbookRecipes.find((recipe) => recipe.id === recipeId)
  if (existingRecipe) {
    response.json({ recipe: existingRecipe, alreadyAdded: true })
    return
  }

  const cookbookRecipe = { ...storeRecipe }
  cookbookRecipes.unshift(cookbookRecipe)
  response.status(201).json({ recipe: cookbookRecipe, alreadyAdded: false })
})

app.post('/api/editRecipe', (request, response) => {
  const body = asRecord(request.body)
  if (!body) {
    response.status(400).json({ error: 'Request body must be a JSON object.' })
    return
  }

  const id = body.id
  if (typeof id !== 'number' || !Number.isInteger(id)) {
    response.status(400).json({ error: 'A numeric recipe id is required.' })
    return
  }

  const parsedRecipe = parseRecipeInput(body)
  if ('error' in parsedRecipe) {
    response.status(400).json({ error: parsedRecipe.error })
    return
  }

  const cookbookId = typeof body.cookbookId === 'string' ? body.cookbookId : undefined
  const recipeCollection = findRecipe(id, cookbookId)
  if (!recipeCollection) {
    response.status(404).json({ error: `Recipe ${id} was not found.` })
    return
  }

  const updatedRecipe: Recipe = { id, ...parsedRecipe.value }
  recipeCollection.recipes[recipeCollection.index] = updatedRecipe
  response.json({ recipe: updatedRecipe })
})

app.delete('/api/cookbooks/:cookbookId/recipes/:recipeId', (request, response) => {
  const cookbookId = request.params.cookbookId
  const recipeId = Number(request.params.recipeId)
  if (!Number.isInteger(recipeId)) {
    response.status(400).json({ error: 'A numeric recipe id is required.' })
    return
  }

  const recipes = recipesByCookbook.get(cookbookId)
  if (!recipes) {
    response.status(404).json({ error: `Cookbook "${cookbookId}" was not found.` })
    return
  }
  const index = recipes.findIndex((recipe) => recipe.id === recipeId)
  if (index < 0) {
    response.status(404).json({ error: `Recipe ${recipeId} was not found.` })
    return
  }

  recipes.splice(index, 1)
  response.status(204).end()
})

app.get('/api/recipe-store/recipes', (_request, response) => {
  response.json(recipeStoreRecipes)
})

app.use((error: unknown, _request: Request, response: Response, _next: express.NextFunction) => {
  if (error instanceof SyntaxError) {
    response.status(400).json({ error: 'Request body contains invalid JSON.' })
    return
  }
  response.status(500).json({ error: 'An unexpected server error occurred.' })
})

function asRecord(value: unknown): Record<string, unknown> | null {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return null
  return value as Record<string, unknown>
}

function nonEmptyString(value: unknown): string | null {
  return typeof value === 'string' && value.trim() ? value.trim() : null
}

function parseRecipeInput(body: Record<string, unknown>): { value: RecipeInput } | { error: string } {
  const title = nonEmptyString(body.title)
  const category = nonEmptyString(body.category)
  const description = nonEmptyString(body.description)
  const art = nonEmptyString(body.art)
  const symbol = nonEmptyString(body.symbol)
  const minutes = body.minutes
  const ingredients = body.ingredients
  const method = body.method
  const creatorName = body.creatorName === undefined ? undefined : nonEmptyString(body.creatorName)

  if (!title || !category || !description || !art || !symbol) {
    return { error: 'title, category, description, art, and symbol are required non-empty strings.' }
  }
  if (typeof minutes !== 'number' || !Number.isFinite(minutes) || minutes <= 0) {
    return { error: 'minutes must be a positive number.' }
  }
  if (!isStringArray(ingredients) || ingredients.length === 0) {
    return { error: 'ingredients must be a non-empty array of strings.' }
  }
  if (!isStringArray(method) || method.length === 0) {
    return { error: 'method must be a non-empty array of strings.' }
  }
  if (body.creatorName !== undefined && !creatorName) {
    return { error: 'creatorName must be a non-empty string when provided.' }
  }

  return {
    value: {
      title,
      category,
      minutes,
      description,
      ingredients,
      method,
      art,
      symbol,
      ...(creatorName ? { creatorName } : {}),
    },
  }
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === 'string' && item.trim() !== '')
}

function nextRecipeId(): number {
  const cookbookIds = [...recipesByCookbook.values()].flatMap((recipes) => recipes.map((recipe) => recipe.id))
  return Math.max(0, ...cookbookIds) + 1
}

function createCookbookId(name: string): string {
  const baseId = name.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'cookbook'
  let id = baseId
  let suffix = 2
  while (cookbooks.some((cookbook) => cookbook.id === id)) id = `${baseId}-${suffix++}`
  return id
}

function findRecipe(id: number, cookbookId?: string) {
  const entries = cookbookId
    ? [[cookbookId, recipesByCookbook.get(cookbookId)] as const]
    : [...recipesByCookbook.entries()]

  for (const [currentCookbookId, recipes] of entries) {
    if (!recipes) continue
    const index = recipes.findIndex((recipe) => recipe.id === id)
    if (index >= 0) return { cookbookId: currentCookbookId, recipes, index }
  }

  return null
}

app.listen(port, () => {
  console.log(`Recipe Hub API listening on http://localhost:${port}`)
})
