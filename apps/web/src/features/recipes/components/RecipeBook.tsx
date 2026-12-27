import { useMemo, useState, type FormEvent } from 'react'
import ConfirmDialog from '../../../components/ui/ConfirmDialog'
import OverflowMenu from '../../../components/ui/OverflowMenu'
import type { Cookbook, Recipe } from '../../../types'
import ViewRecipe from './ViewRecipe'
import RecipeEditorDialog from './RecipeEditorDialog'
import styles from './RecipeBook.module.css'

const categories = ['All recipes', 'Breakfast', 'Lunch', 'Dinner', 'Dessert']

type RecipeBookProps = {
  cookbook: Cookbook
  onRecipesChange: (cookbookId: string, recipes: Recipe[]) => Promise<Recipe[]>
  formOpen: boolean
  onFormOpenChange: (open: boolean) => void
}

export default function RecipeBook({ cookbook, onRecipesChange, formOpen, onFormOpenChange }: RecipeBookProps) {
  const recipes = cookbook.recipes
  const [activeCategory, setActiveCategory] = useState('All recipes')
  const [search, setSearch] = useState('')
  const [notice, setNotice] = useState('')
  const [saveError, setSaveError] = useState('')
  const [saving, setSaving] = useState(false)
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null)
  const [editingRecipe, setEditingRecipe] = useState<Recipe | null>(null)
  const [pendingDeleteRecipe, setPendingDeleteRecipe] = useState<Recipe | null>(null)

  const visibleRecipes = useMemo(() => recipes.filter((recipe) => {
    const matchesCategory = activeCategory === 'All recipes' || recipe.category === activeCategory
    const query = search.trim().toLowerCase()
    const matchesSearch = !query || `${recipe.title} ${recipe.description} ${recipe.category}`.toLowerCase().includes(query)
    return matchesCategory && matchesSearch
  }), [recipes, activeCategory, search])

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const formData = new FormData(form)
    const ingredients = String(formData.get('ingredients')).split('\n').map((item) => item.trim()).filter(Boolean)
    const method = String(formData.get('method')).split('\n').map((item) => item.trim()).filter(Boolean)
    const category = String(formData.get('category'))
    const symbols: Record<string, string> = { Breakfast: '🍓', Lunch: '🥬', Dinner: '🍝', Dessert: '🍰' }
    const artByCategory: Record<string, string> = { Breakfast: 'oats', Lunch: 'greens', Dinner: 'pasta', Dessert: 'dessert' }

    const newRecipe: Recipe = {
      id: editingRecipe?.id ?? Date.now(),
      title: String(formData.get('title')).trim(),
      category,
      minutes: Number(formData.get('minutes')),
      description: String(formData.get('description')).trim(),
      ingredients,
      method,
      art: artByCategory[category] ?? 'greens',
      symbol: symbols[category] ?? '🍽️',
    }

    setSaving(true)
    setSaveError('')
    try {
      const nextRecipes = editingRecipe
        ? recipes.map((recipe) => recipe.id === editingRecipe.id ? newRecipe : recipe)
        : [newRecipe, ...recipes]
      await onRecipesChange(cookbook.id, nextRecipes)
      setNotice(editingRecipe ? `“${newRecipe.title}” was updated.` : `“${newRecipe.title}” is in your cookbook.`)
      setEditingRecipe(null)
      setActiveCategory('All recipes')
      setSearch('')
      onFormOpenChange(false)
      form.reset()
    } catch (error) {
      setSaveError(error instanceof Error ? error.message : 'The recipe could not be saved.')
    } finally {
      setSaving(false)
    }
  }

  async function confirmRecipeDelete() {
    if (!pendingDeleteRecipe) return
    try {
      await onRecipesChange(cookbook.id, recipes.filter((recipe) => recipe.id !== pendingDeleteRecipe.id))
      setNotice(`“${pendingDeleteRecipe.title}” was deleted.`)
      setSelectedRecipe(null)
      setPendingDeleteRecipe(null)
    } catch (error) {
      setSaveError(error instanceof Error ? error.message : 'The recipe could not be deleted.')
      setPendingDeleteRecipe(null)
    }
  }

  function openEditRecipe(recipe: Recipe) {
    setSelectedRecipe(null)
    setEditingRecipe(recipe)
    onFormOpenChange(true)
  }

  function closeRecipeForm() {
    setEditingRecipe(null)
    onFormOpenChange(false)
  }

  return (
    <section className={styles.cookbookSection} id="cookbook" aria-labelledby="cookbook-title">
      <div className={styles.sectionHeading}>
        <div>
          <p className="eyebrow section-eyebrow"><span className="eyebrow-dot" /> YOUR RECIPE BOX</p>
          <h2 className={styles.cookbookTitle} id="cookbook-title">{cookbook.name}<span>.</span></h2>
          <p className={styles.sectionSubtitle}>{cookbook.description || 'A growing collection, made by you and for you.'}</p>
          <p className={styles.recipeCount}>{recipes.length} {recipes.length === 1 ? 'recipe' : 'recipes'} in this cookbook</p>
        </div>
        <button
          className={`add-button ${styles.sectionAdd}`}
          type="button"
          onClick={() => {
            if (formOpen) closeRecipeForm()
            else {
              setEditingRecipe(null)
              onFormOpenChange(true)
            }
          }}
        >
          <span aria-hidden="true">＋</span> {editingRecipe ? 'Cancel edit' : 'Add a recipe'}
        </button>
      </div>

      {formOpen && (
        <RecipeEditorDialog
          key={editingRecipe?.id ?? 'new-recipe'}
          recipe={editingRecipe}
          onSubmit={handleSubmit}
          onClose={closeRecipeForm}
          saving={saving}
        />
      )}

      {notice && <p className="success-notice" role="status">✳ {notice}</p>}
      {saveError && <p className={styles.errorNotice} role="alert">{saveError}</p>}

      <div className={styles.libraryControls}>
        <div className={styles.categoryTabs} role="group" aria-label="Filter recipes by category">
          {categories.map((category) => (
            <button key={category} className={`${styles.categoryTab}${activeCategory === category ? ` ${styles.active}` : ''}`} type="button" aria-pressed={activeCategory === category} onClick={() => setActiveCategory(category)}>{category}</button>
          ))}
        </div>
        <label className={styles.searchBox}>
          <span aria-hidden="true">⌕</span>
          <input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Find a favorite..." aria-label="Search recipes" />
        </label>
      </div>

      {visibleRecipes.length > 0 ? (
          <div className={styles.recipeGrid}>
          {visibleRecipes.map((recipe, index) => (
            <article className={styles.recipeCard} key={recipe.id}>
              <div className={`${styles.recipeArt} ${styles[recipe.art] ?? ''}`} aria-hidden="true">
                <span className={styles.recipeArtSymbol}>{recipe.symbol}</span>
                <span className={styles.recipeNumber}>{String(index + 1).padStart(2, '0')}</span>
                <span className={styles.recipeArtLabel}>FROM MY KITCHEN</span>
              </div>
              <div className={styles.recipeCardContent}>
                <div className={styles.cardTopLine}>
                  <div className={styles.recipeMeta}><span>{recipe.category}</span><span className={styles.metaDot}>·</span><span>{recipe.minutes} min</span></div>
                  <OverflowMenu
                    label={recipe.title}
                    updateLabel="Edit recipe"
                    deleteLabel="Delete recipe"
                    onRename={() => openEditRecipe(recipe)}
                    onDelete={() => setPendingDeleteRecipe(recipe)}
                  />
                </div>
                <h3>{recipe.title}</h3>
                <p>{recipe.description}</p>
                <div className={styles.cardActions}>
                  <button className={styles.viewRecipe} type="button" onClick={() => setSelectedRecipe(recipe)}>View recipe <span aria-hidden="true">↗</span></button>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
          <div className={styles.emptyState}>
          <span aria-hidden="true">✳</span>
          <h2>No recipes found just yet.</h2>
          <p>Try another search or category, or add something delicious to your cookbook.</p>
          <button className="add-button" type="button" onClick={() => { setActiveCategory('All recipes'); setSearch(''); onFormOpenChange(true) }}>Add a recipe</button>
        </div>
      )}

      <footer className="welcome-strip">
        <p><span className="strip-star">✳</span> A fresh start for your favorite things</p>
        <span className="strip-detail">MADE WITH A PINCH OF LOVE</span>
      </footer>
      {selectedRecipe && <ViewRecipe
        recipe={selectedRecipe}
        onClose={() => setSelectedRecipe(null)}
        onDelete={() => setPendingDeleteRecipe(selectedRecipe)}
      />}
      {pendingDeleteRecipe && <ConfirmDialog
        title="Delete this recipe?"
        message={`“${pendingDeleteRecipe.title}” will be removed from “${cookbook.name}”. This cannot be undone.`}
        confirmLabel="Delete recipe"
        onConfirm={confirmRecipeDelete}
        onCancel={() => setPendingDeleteRecipe(null)}
      />}
    </section>
  )
}
