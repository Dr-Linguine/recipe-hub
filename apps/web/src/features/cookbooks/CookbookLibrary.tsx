import { useEffect, useState } from 'react'
import CookbookSelector from './components/CookbookSelector'
import ConfirmDialog from '../../components/ui/ConfirmDialog'
import CreateCookbook from './components/CreateCookbook'
import RenameCookbook from './components/RenameCookbook'
import RecipeBook from '../recipes/components/RecipeBook'
import {
  createCookbook as createCookbookRequest,
  createRecipe,
  deleteCookbook as deleteCookbookRequest,
  deleteRecipe,
  editRecipe,
  getCookbookRecipes,
  getCookbooks,
  renameCookbook as renameCookbookRequest,
} from '../../services/recipeApi'
import type { Cookbook, Recipe } from '../../types'
import styles from './CookbookLibrary.module.css'

export default function CookbookLibrary() {
  const [cookbooks, setCookbooks] = useState<Cookbook[]>([])
  const [apiCookbookIds, setApiCookbookIds] = useState<Set<string>>(() => new Set())
  const [loadedRecipeCookbookIds, setLoadedRecipeCookbookIds] = useState<Set<string>>(() => new Set())
  const [recipeLoadError, setRecipeLoadError] = useState<{ cookbookId: string; message: string } | null>(null)
  const [recipeLoadAttempt, setRecipeLoadAttempt] = useState(0)
  const [loadingRecipesCookbookId, setLoadingRecipesCookbookId] = useState<string | null>(null)
  const [apiReady, setApiReady] = useState(false)
  const [cookbookLoadError, setCookbookLoadError] = useState('')
  const [cookbookLoadAttempt, setCookbookLoadAttempt] = useState(0)
  const [selectedCookbookId, setSelectedCookbookId] = useState('')
  const [formOpen, setFormOpen] = useState(false)
  const [createCookbookOpen, setCreateCookbookOpen] = useState(false)
  const [cookbookNotice, setCookbookNotice] = useState('')
  const [cookbookPendingRename, setCookbookPendingRename] = useState<Cookbook | null>(null)
  const [cookbookPendingDelete, setCookbookPendingDelete] = useState<Cookbook | null>(null)
  const selectedCookbook = cookbooks.find((cookbook) => cookbook.id === selectedCookbookId) ?? cookbooks[0]

  useEffect(() => {
    let cancelled = false

    async function loadCookbookList() {
      try {
        const summaries = await getCookbooks()
        if (cancelled) return

        const remoteIds = new Set(summaries.map((cookbook) => cookbook.id))
        const loadedCookbooks: Cookbook[] = summaries.map((cookbook) => ({ ...cookbook, recipes: [] }))

        setCookbooks(loadedCookbooks)
        setApiCookbookIds(remoteIds)
        setSelectedCookbookId((currentId) => (
          loadedCookbooks.some((cookbook) => cookbook.id === currentId) ? currentId : loadedCookbooks[0]?.id ?? ''
        ))
      } catch {
        if (!cancelled) setCookbookLoadError('The recipe API is unavailable. Your cookbooks could not be loaded.')
      } finally {
        if (!cancelled) setApiReady(true)
      }
    }

    void loadCookbookList()
    return () => { cancelled = true }
  }, [cookbookLoadAttempt])

  useEffect(() => {
    if (!apiReady || !selectedCookbook || !apiCookbookIds.has(selectedCookbook.id)) return
    if (loadedRecipeCookbookIds.has(selectedCookbook.id)) return

    let cancelled = false
    const cookbookId = selectedCookbook.id
    setLoadingRecipesCookbookId(cookbookId)
    setRecipeLoadError(null)

    async function loadSelectedCookbookRecipes() {
      try {
        const recipes = await getCookbookRecipes(cookbookId)
        if (cancelled) return
        setCookbooks((currentCookbooks) => currentCookbooks.map((cookbook) => (
          cookbook.id === cookbookId ? { ...cookbook, recipes } : cookbook
        )))
        setLoadedRecipeCookbookIds((currentIds) => new Set(currentIds).add(cookbookId))
      } catch (error) {
        if (cancelled) return
        setRecipeLoadError({
          cookbookId,
          message: error instanceof Error ? error.message : 'Recipes could not be loaded.',
        })
      } finally {
        if (!cancelled) setLoadingRecipesCookbookId(null)
      }
    }

    void loadSelectedCookbookRecipes()
    return () => { cancelled = true }
  }, [apiReady, selectedCookbook?.id, apiCookbookIds, loadedRecipeCookbookIds, recipeLoadAttempt])

  function retryLoadingRecipes() {
    setRecipeLoadError(null)
    setRecipeLoadAttempt((attempt) => attempt + 1)
  }

  async function createCookbook(name: string, description: string) {
    if (cookbooks.length >= 3) {
      setCookbookNotice('You can create up to 3 cookbooks.')
      return
    }
    if (cookbooks.some((cookbook) => cookbook.name.toLowerCase() === name.toLowerCase())) {
      setCookbookNotice('A cookbook with that name already exists.')
      return
    }

    try {
      const createdCookbook = await createCookbookRequest({ name, description })
      const newCookbook: Cookbook = { ...createdCookbook, recipes: [] }
      setCookbooks((currentCookbooks) => [...currentCookbooks, newCookbook])
      setApiCookbookIds((currentIds) => new Set(currentIds).add(newCookbook.id))
      setSelectedCookbookId(newCookbook.id)
      setCreateCookbookOpen(false)
      setFormOpen(false)
      setCookbookNotice(`“${name}” cookbook created.`)
    } catch (error) {
      setCookbookNotice(error instanceof Error ? error.message : 'The cookbook could not be created.')
    }
  }

  async function updateCookbookRecipes(cookbookId: string, recipes: Recipe[]): Promise<Recipe[]> {
    const cookbook = cookbooks.find((item) => item.id === cookbookId)
    if (!cookbook) throw new Error('The selected cookbook is no longer available.')
    if (!apiReady) throw new Error('The recipe API is still loading. Please try again in a moment.')

    let savedRecipes = recipes
    if (apiCookbookIds.has(cookbookId)) {
      const removedRecipe = cookbook.recipes.find((existing) => !recipes.some((recipe) => recipe.id === existing.id))
      const addedRecipe = recipes.find((recipe) => !cookbook.recipes.some((existing) => existing.id === recipe.id))
      const changedRecipe = recipes.find((recipe) => {
        const existing = cookbook.recipes.find((item) => item.id === recipe.id)
        return existing && existing !== recipe
      })

      if (removedRecipe) {
        await deleteRecipe(cookbookId, removedRecipe.id)
      } else if (addedRecipe) {
        const savedRecipe = await createRecipe(cookbookId, addedRecipe)
        savedRecipes = recipes.map((recipe) => recipe === addedRecipe ? savedRecipe : recipe)
      } else if (changedRecipe) {
        const { id, ...recipeInput } = changedRecipe
        const savedRecipe = await editRecipe(cookbookId, id, recipeInput)
        savedRecipes = recipes.map((recipe) => recipe.id === id ? savedRecipe : recipe)
      }
    }

    setCookbooks((currentCookbooks) => currentCookbooks.map((item) => (
      item.id === cookbookId ? { ...item, recipes: savedRecipes } : item
    )))
    return savedRecipes
  }

  async function deleteCookbook() {
    if (!cookbookPendingDelete) return
    try {
      await deleteCookbookRequest(cookbookPendingDelete.id)
    } catch (error) {
      setCookbookNotice(error instanceof Error ? error.message : 'The cookbook could not be deleted.')
      return
    }
    const remainingCookbooks = cookbooks.filter((cookbook) => cookbook.id !== cookbookPendingDelete.id)
    setCookbooks(remainingCookbooks)
    setApiCookbookIds((currentIds) => {
      const nextIds = new Set(currentIds)
      nextIds.delete(cookbookPendingDelete.id)
      return nextIds
    })
    if (selectedCookbookId === cookbookPendingDelete.id) setSelectedCookbookId(remainingCookbooks[0]?.id ?? '')
    setCookbookNotice(`“${cookbookPendingDelete.name}” cookbook deleted.`)
    setCookbookPendingDelete(null)
    setFormOpen(false)
    setCreateCookbookOpen(false)
  }

  async function renameCookbook(nextName: string) {
    if (!cookbookPendingRename) return
    const duplicateName = cookbooks.some((cookbook) => (
      cookbook.id !== cookbookPendingRename.id && cookbook.name.toLowerCase() === nextName.toLowerCase()
    ))
    if (duplicateName) {
      setCookbookNotice('A cookbook with that name already exists.')
      setCookbookPendingRename(null)
      return
    }

    try {
      await renameCookbookRequest(cookbookPendingRename.id, nextName)
    } catch (error) {
      setCookbookNotice(error instanceof Error ? error.message : 'The cookbook could not be renamed.')
      return
    }

    setCookbooks((currentCookbooks) => currentCookbooks.map((cookbook) => (
      cookbook.id === cookbookPendingRename.id ? { ...cookbook, name: nextName } : cookbook
    )))
    setCookbookNotice(`Cookbook renamed to “${nextName}”.`)
    setCookbookPendingRename(null)
  }

  return (
    <>
      {!apiReady ? (
        <section className={styles.loadState} role="status" aria-live="polite" aria-busy="true">
          <span className={styles.loadingSpinner} aria-hidden="true" />
          <h1>Loading your cookbooks…</h1>
          <p>Connecting to your recipe collection.</p>
        </section>
      ) : cookbookLoadError ? (
        <section className={styles.loadState} role="alert" aria-live="assertive">
          <span className={styles.loadStateIcon} aria-hidden="true">!</span>
          <h1>Your cookbooks aren’t available.</h1>
          <p>{cookbookLoadError}</p>
          <button className={styles.primaryLink} type="button" onClick={() => {
            setApiReady(false)
            setCookbookLoadError('')
            setCookbookLoadAttempt((attempt) => attempt + 1)
          }}>Try again</button>
        </section>
      ) : selectedCookbook && apiCookbookIds.has(selectedCookbook.id) && !loadedRecipeCookbookIds.has(selectedCookbook.id) ? (
        recipeLoadError?.cookbookId === selectedCookbook.id ? (
          <section className={styles.loadState} role="alert" aria-live="assertive">
            <span className={styles.loadStateIcon} aria-hidden="true">!</span>
            <h1>We couldn’t load your recipes.</h1>
            <p>{recipeLoadError.message}</p>
            <button className={styles.primaryLink} type="button" onClick={retryLoadingRecipes}>Try again</button>
          </section>
        ) : (
          <section className={styles.loadState} role="status" aria-live="polite" aria-busy="true">
            <span className={styles.loadingSpinner} aria-hidden="true" />
            <h1>{loadingRecipesCookbookId === selectedCookbook.id ? 'Gathering your recipes…' : 'Getting your cookbook ready…'}</h1>
            <p>Just a moment while we open your collection.</p>
          </section>
        )
      ) : (
        <>
          <CookbookSelector
            cookbooks={cookbooks}
            selectedCookbookId={selectedCookbook?.id ?? ''}
            maxCookbooks={3}
            onSelect={(cookbookId) => {
              setSelectedCookbookId(cookbookId)
              setFormOpen(false)
              setCreateCookbookOpen(false)
              setCookbookNotice('')
            }}
            onCreate={() => { setCookbookNotice(''); setCreateCookbookOpen(true) }}
            onRename={setCookbookPendingRename}
            onDelete={setCookbookPendingDelete}
          />
          {cookbookNotice && <p className="success-notice cookbook-notice" role="status">✳ {cookbookNotice}</p>}
          {createCookbookOpen && <CreateCookbook onCreate={createCookbook} onCancel={() => setCreateCookbookOpen(false)} />}
          {selectedCookbook && <RecipeBook
            key={selectedCookbook.id}
            cookbook={selectedCookbook}
            onRecipesChange={updateCookbookRecipes}
            formOpen={formOpen}
            onFormOpenChange={setFormOpen}
          />}
          {cookbookPendingDelete && <ConfirmDialog
            title="Delete this cookbook?"
            message={`“${cookbookPendingDelete.name}” and all ${cookbookPendingDelete.recipes.length} ${cookbookPendingDelete.recipes.length === 1 ? 'recipe' : 'recipes'} in it will be removed.`}
            confirmLabel="Delete cookbook"
            onConfirm={deleteCookbook}
            onCancel={() => setCookbookPendingDelete(null)}
          />}
          {cookbookPendingRename && <RenameCookbook
            cookbook={cookbookPendingRename}
            onRename={renameCookbook}
            onCancel={() => setCookbookPendingRename(null)}
          />}
        </>
      )}
    </>
  )
}
