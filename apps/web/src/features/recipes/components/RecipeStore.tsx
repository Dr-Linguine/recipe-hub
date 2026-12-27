import { useEffect, useMemo, useState } from 'react'
import { createRecipe, getCookbookRecipes, getCookbooks, getRecipeStoreRecipes } from '../../../services/recipeApi'
import type { Cookbook, Recipe } from '../../../types'
import ViewRecipe from './ViewRecipe'
import styles from './RecipeStore.module.css'

const categories = ['All recipes', 'Breakfast', 'Lunch', 'Dinner', 'Dessert', 'Side']

export default function RecipeStore() {
  const [recipes, setRecipes] = useState<Recipe[]>([])
  const [cookbooks, setCookbooks] = useState<Cookbook[]>([])
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [loadAttempt, setLoadAttempt] = useState(0)
  const [activeCategory, setActiveCategory] = useState('All recipes')
  const [search, setSearch] = useState('')
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null)
  const [pendingRecipe, setPendingRecipe] = useState<Recipe | null>(null)
  const [notice, setNotice] = useState('')
  const [saveError, setSaveError] = useState('')
  const [adding, setAdding] = useState(false)

  useEffect(() => {
    let cancelled = false

    async function loadStore() {
      setLoading(true)
      setLoadError('')
      try {
        const [summaries, storeRecipes] = await Promise.all([getCookbooks(), getRecipeStoreRecipes()])
        const cookbookRecipes = await Promise.all(summaries.map((cookbook) => getCookbookRecipes(cookbook.id)))
        if (cancelled) return

        const remoteCookbooks: Cookbook[] = summaries.map((cookbook, index) => ({
          ...cookbook,
          recipes: cookbookRecipes[index],
        }))
        setCookbooks(remoteCookbooks)
        setRecipes(storeRecipes)
      } catch (error) {
        if (cancelled) return
        setLoadError(error instanceof Error ? error.message : 'The recipe store could not be loaded.')
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    void loadStore()
    return () => { cancelled = true }
  }, [loadAttempt])

  const visibleRecipes = useMemo(() => recipes.filter((recipe) => {
    const matchesCategory = activeCategory === 'All recipes' || recipe.category === activeCategory
    const query = search.trim().toLowerCase()
    const matchesSearch = !query || `${recipe.title} ${recipe.description} ${recipe.category} ${recipe.creatorName ?? ''}`.toLowerCase().includes(query)
    return matchesCategory && matchesSearch
  }), [recipes, activeCategory, search])

  async function addToCookbook(cookbookId: string) {
    if (!pendingRecipe) return
    setAdding(true)
    setSaveError('')
    try {
      const savedRecipe = await createRecipe(cookbookId, pendingRecipe)
      setCookbooks((currentCookbooks) => currentCookbooks.map((cookbook) => {
        if (cookbook.id !== cookbookId) return cookbook
        if (cookbook.recipes.some((recipe) => recipe.id === savedRecipe.id || recipe.title === savedRecipe.title)) return cookbook
        return { ...cookbook, recipes: [savedRecipe, ...cookbook.recipes] }
      }))
      const cookbook = cookbooks.find((item) => item.id === cookbookId)
      setNotice(`“${pendingRecipe.title}” was added to “${cookbook?.name ?? 'your cookbook'}”.`)
      setPendingRecipe(null)
    } catch (error) {
      setSaveError(error instanceof Error ? error.message : 'The recipe could not be added.')
    } finally {
      setAdding(false)
    }
  }

  return (
    <section className={styles.storeSection} aria-labelledby="recipe-store-title">
      {loading ? (
        <div className={styles.loadState} role="status" aria-live="polite" aria-busy="true">
          <span className={styles.loadingSpinner} aria-hidden="true" />
          <h1>Setting the table…</h1>
          <p>Loading community recipes and your cookbooks.</p>
        </div>
      ) : loadError ? (
        <div className={styles.loadError} role="alert">
          <p>{loadError}</p>
          <button type="button" onClick={() => setLoadAttempt((attempt) => attempt + 1)}>Try again</button>
        </div>
      ) : (
        <>
      <div className={styles.storeHeading}>
        <div>
          <p className="eyebrow section-eyebrow"><span className="eyebrow-dot" /> COMMUNITY FAVORITES</p>
          <h1 id="recipe-store-title">Recipe Store<span>.</span></h1>
          <p>Discover recipes shared by the community and save them to any of your cookbooks.</p>
        </div>
        <div className={styles.storeCount}><strong>{recipes.length}</strong><span>recipes<br />to explore</span></div>
      </div>

      {notice && <p className="success-notice" role="status">✳ {notice}</p>}
      {saveError && <p className={styles.errorNotice} role="alert">{saveError}</p>}

      <div className={styles.libraryControls}>
        <div className={styles.categoryTabs} role="group" aria-label="Filter store recipes by category">
          {categories.map((category) => (
            <button
              key={category}
              className={`${styles.categoryTab}${activeCategory === category ? ` ${styles.active}` : ''}`}
              type="button"
              aria-pressed={activeCategory === category}
              onClick={() => setActiveCategory(category)}
            >{category}</button>
          ))}
        </div>
        <label className={styles.searchBox}>
          <span aria-hidden="true">⌕</span>
          <input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search the store..." aria-label="Search store recipes" />
        </label>
      </div>

      {visibleRecipes.length > 0 ? (
        <div className={styles.recipeGrid}>
          {visibleRecipes.map((recipe, index) => (
            <article className={styles.recipeCard} key={recipe.id}>
              <div className={`${styles.recipeArt} ${styles[recipe.art] ?? ''}`} aria-hidden="true">
                <span className={styles.recipeArtSymbol}>{recipe.symbol}</span>
                <span className={styles.recipeNumber}>{String(index + 1).padStart(2, '0')}</span>
                <span className={styles.recipeArtLabel}>COMMUNITY RECIPE</span>
              </div>
              <div className={styles.recipeCardContent}>
                <div className={styles.recipeMeta}><span>{recipe.category}</span><span>·</span><span>{recipe.minutes} min</span></div>
                {recipe.creatorName && <p className={styles.creator}>Shared by {recipe.creatorName}</p>}
                <h2>{recipe.title}</h2>
                <p>{recipe.description}</p>
                <div className={styles.cardActions}>
                  <button className={styles.viewRecipe} type="button" onClick={() => setSelectedRecipe(recipe)}>View recipe <span aria-hidden="true">↗</span></button>
                  <button className={styles.addRecipe} type="button" onClick={() => { setSaveError(''); setPendingRecipe(recipe) }}>＋ Add</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className={styles.emptyState}><span aria-hidden="true">✳</span><h2>No recipes found.</h2><p>Try another search or category.</p></div>
      )}

      <footer className="welcome-strip">
        <p><span className="strip-star">✳</span> Recipes worth passing around</p>
        <span className="strip-detail">COMMUNITY KITCHEN</span>
      </footer>

      {selectedRecipe && (
        <ViewRecipe
          recipe={selectedRecipe}
          onClose={() => setSelectedRecipe(null)}
          onDelete={() => setSelectedRecipe(null)}
          hideDelete
          onAdd={() => { const recipe = selectedRecipe; setSelectedRecipe(null); setSaveError(''); setPendingRecipe(recipe) }}
        />
      )}

      {pendingRecipe && (
        <div className={styles.backdrop} onMouseDown={(event) => { if (event.target === event.currentTarget) setPendingRecipe(null) }}>
          <section className={styles.picker} role="dialog" aria-modal="true" aria-labelledby="add-recipe-title">
            <div className={styles.pickerHeading}>
              <div><p className="eyebrow section-eyebrow">SAVE A FAVORITE</p><h2 id="add-recipe-title">Add “{pendingRecipe.title}”</h2></div>
              <button className={styles.close} type="button" aria-label="Close cookbook picker" onClick={() => setPendingRecipe(null)}>×</button>
            </div>
            <p className={styles.pickerCopy}>Choose a cookbook for this recipe.</p>
            {saveError && <p className={styles.errorNotice} role="alert">{saveError}</p>}
            <div className={styles.cookbookOptions}>
              {cookbooks.map((cookbook) => {
                const alreadyAdded = cookbook.recipes.some((recipe) => recipe.id === pendingRecipe.id || recipe.title === pendingRecipe.title)
                return (
                  <button key={cookbook.id} type="button" disabled={alreadyAdded || adding} onClick={() => addToCookbook(cookbook.id)}>
                    <span><strong>{cookbook.name}</strong><small>{cookbook.recipes.length} recipes</small></span>
                    <b>{adding ? 'Saving…' : alreadyAdded ? 'Added' : '＋'}</b>
                  </button>
                )
              })}
            </div>
          </section>
        </div>
      )}
        </>
      )}
    </section>
  )
}
